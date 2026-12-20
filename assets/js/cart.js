// Module dùng chung: Menu mobile, Toast, Giỏ báo giá (localStorage) & SVG linh kiện

const CART_STORAGE_KEY = "autopart_fa_quote_cart_v1";

function formatVND(amount) {
  return new Intl.NumberFormat("vi-VN").format(Math.round(amount)) + "₫";
}

function calculateConfiguration(part, material, diameter, length, qty) {
  const matInfo = MATERIAL_LABELS[material];
  const diameterIndex = Math.max(0, part.diameters.indexOf(Number(diameter)));
  const sizeFactor = 1 + diameterIndex * 0.16;

  const rawUnitPrice =
    (part.basePrice + length * part.pricePerUnitLength) *
    matInfo.multiplier *
    sizeFactor;

  let discountRate = 0;
  if (qty >= 50) discountRate = 0.12;
  else if (qty >= 20) discountRate = 0.08;
  else if (qty >= 10) discountRate = 0.05;

  const finalUnitPrice =
    Math.round((rawUnitPrice * (1 - discountRate)) / 1000) * 1000;
  const total = finalUnitPrice * qty;

  let leadTime = part.leadTimeDays;
  if (qty >= 50) leadTime += 2;
  else if (qty >= 20) leadTime += 1;

  const sku = `${part.codePrefix}-${matInfo.code}-D${diameter}-L${length}`;
  return { sku, finalUnitPrice, discountRate, total, leadTime };
}

function getPartSvg(category) {
  if (category === "shaft") {
    return `
      <svg viewBox="0 0 240 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="20" y1="50" x2="220" y2="50" stroke="#94A3B8" stroke-dasharray="4 4"/>
        <rect x="34" y="34" width="172" height="32" rx="4" fill="#CBD5E1" stroke="#0F2942" stroke-width="2"/>
        <line x1="46" y1="34" x2="46" y2="66" stroke="#0F2942" stroke-width="1.5"/>
        <line x1="194" y1="34" x2="194" y2="66" stroke="#0F2942" stroke-width="1.5"/>
        <rect x="34" y="34" width="172" height="9" rx="2" fill="rgba(255,255,255,0.45)"/>
        <line x1="34" y1="80" x2="206" y2="80" stroke="#0F2942" stroke-width="1.5"/>
        <text x="120" y="93" text-anchor="middle" fill="#475569" font-size="10" font-family="JetBrains Mono, monospace">±g6 Precision Shaft</text>
      </svg>`;
  }

  if (category === "bearing") {
    return `
      <svg viewBox="0 0 240 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="120" cy="48" r="34" fill="#CBD5E1" stroke="#0F2942" stroke-width="2.5"/>
        <circle cx="120" cy="48" r="24" fill="#E2E8F0" stroke="#0F2942" stroke-width="1.5"/>
        <circle cx="120" cy="48" r="13" fill="#F8FAFC" stroke="#0F2942" stroke-width="2"/>
        <circle cx="120" cy="24" r="3.2" fill="#F5B700" stroke="#0F2942" stroke-width="1"/>
        <circle cx="144" cy="48" r="3.2" fill="#F5B700" stroke="#0F2942" stroke-width="1"/>
        <circle cx="120" cy="72" r="3.2" fill="#F5B700" stroke="#0F2942" stroke-width="1"/>
        <circle cx="96" cy="48" r="3.2" fill="#F5B700" stroke="#0F2942" stroke-width="1"/>
        <text x="120" y="95" text-anchor="middle" fill="#475569" font-size="10" font-family="JetBrains Mono, monospace">Ball Bearing P5</text>
      </svg>`;
  }

  if (category === "fastener") {
    return `
      <svg viewBox="0 0 240 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="64" y="26" width="28" height="40" rx="3" fill="#94A3B8" stroke="#0F2942" stroke-width="2"/>
        <rect x="92" y="36" width="90" height="20" rx="2" fill="#CBD5E1" stroke="#0F2942" stroke-width="2"/>
        <line x1="112" y1="36" x2="106" y2="56" stroke="#0F2942" stroke-width="1.4"/>
        <line x1="126" y1="36" x2="120" y2="56" stroke="#0F2942" stroke-width="1.4"/>
        <line x1="140" y1="36" x2="134" y2="56" stroke="#0F2942" stroke-width="1.4"/>
        <line x1="154" y1="36" x2="148" y2="56" stroke="#0F2942" stroke-width="1.4"/>
        <line x1="168" y1="36" x2="162" y2="56" stroke="#0F2942" stroke-width="1.4"/>
        <rect x="68" y="38" width="12" height="16" fill="#0F2942" rx="1"/>
        <text x="120" y="90" text-anchor="middle" fill="#475569" font-size="10" font-family="JetBrains Mono, monospace">ISO Metric Fastener</text>
      </svg>`;
  }

  return `
    <svg viewBox="0 0 240 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="28" y="44" width="184" height="20" rx="2" fill="#CBD5E1" stroke="#0F2942" stroke-width="2"/>
      <rect x="86" y="26" width="68" height="28" rx="4" fill="#F5B700" stroke="#0F2942" stroke-width="2"/>
      <circle cx="52" cy="54" r="3" fill="#0F2942"/>
      <circle cx="188" cy="54" r="3" fill="#0F2942"/>
      <line x1="100" y1="34" x2="140" y2="34" stroke="#0F2942" stroke-width="1.5"/>
      <text x="120" y="88" text-anchor="middle" fill="#475569" font-size="10" font-family="JetBrains Mono, monospace">Linear Guide System</text>
    </svg>`;
}

// ===== Toast =====
let sharedToastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(sharedToastTimer);
  sharedToastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2400);
}

// ===== Cart Store =====
const CartStore = {
  items: loadCart(),

  save() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
  },

  addItem(part, material, diameter, length, qty) {
    const result = calculateConfiguration(part, material, diameter, length, qty);
    const existing = this.items.find((item) => item.sku === result.sku);
    if (existing) {
      existing.qty += qty;
      const recalc = calculateConfiguration(
        part,
        material,
        diameter,
        length,
        existing.qty
      );
      existing.unitPrice = recalc.finalUnitPrice;
      existing.leadTime = recalc.leadTime;
    } else {
      this.items.push({
        sku: result.sku,
        partId: part.id,
        name: part.name,
        material,
        diameter,
        length,
        qty,
        unitPrice: result.finalUnitPrice,
        leadTime: result.leadTime,
      });
    }
    this.save();
    renderSharedCart();
    return result.sku;
  },

  updateQty(sku, delta) {
    const item = this.items.find((x) => x.sku === sku);
    if (!item) return;

    const nextQty = item.qty + delta;
    if (nextQty <= 0) {
      this.items = this.items.filter((x) => x.sku !== sku);
    } else {
      item.qty = nextQty;
      const part = FA_PARTS.find((p) => p.id === item.partId);
      if (part) {
        const recalc = calculateConfiguration(
          part,
          item.material,
          item.diameter,
          item.length,
          item.qty
        );
        item.unitPrice = recalc.finalUnitPrice;
        item.leadTime = recalc.leadTime;
      }
    }
    this.save();
    renderSharedCart();
  },

  remove(sku) {
    this.items = this.items.filter((x) => x.sku !== sku);
    this.save();
    renderSharedCart();
  },

  clear() {
    this.items = [];
    this.save();
    renderSharedCart();
  },
};

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function renderSharedCart() {
  const badge = document.getElementById("cartBadge");
  const subLabel = document.getElementById("cartSubLabel");
  const itemsWrap = document.getElementById("cartItems");
  const totalQtyEl = document.getElementById("cartTotalQty");
  const totalPriceEl = document.getElementById("cartTotalPrice");

  const totalQty = CartStore.items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = CartStore.items.reduce(
    (sum, item) => sum + item.unitPrice * item.qty,
    0
  );

  if (badge) badge.textContent = totalQty;
  if (subLabel) subLabel.textContent = `${CartStore.items.length} cấu hình đã chọn`;
  if (totalQtyEl) totalQtyEl.textContent = `${totalQty} cái`;
  if (totalPriceEl) totalPriceEl.textContent = formatVND(totalPrice);
  if (!itemsWrap) return;

  if (CartStore.items.length === 0) {
    itemsWrap.innerHTML = `
      <div class="cart-empty">
        Chưa có linh kiện nào trong giỏ báo giá.<br/>
        Vào trang <strong>Sản phẩm</strong> để chọn &amp; cấu hình.
      </div>`;
    return;
  }

  itemsWrap.innerHTML = CartStore.items
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-top">
          <div>
            <div class="cart-item-sku">${item.sku}</div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-spec">
              ${item.material} • Ø/M${item.diameter} • L${item.length}mm • Giao ${item.leadTime} ngày
            </div>
          </div>
          <button
            class="remove-btn"
            type="button"
            data-remove-sku="${item.sku}"
            aria-label="Xóa ${item.sku}"
          >✕</button>
        </div>
        <div class="cart-item-bottom">
          <div class="mini-qty">
            <button type="button" data-qty-sku="${item.sku}" data-delta="-1" aria-label="Giảm">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-sku="${item.sku}" data-delta="1" aria-label="Tăng">+</button>
          </div>
          <strong class="mono">${formatVND(item.unitPrice * item.qty)}</strong>
        </div>
      </div>`
    )
    .join("");
}

function openCartDrawer() {
  document.getElementById("cartDrawerBackdrop")?.classList.remove("hidden");
  document.getElementById("cartDrawer")?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  document.getElementById("cartDrawerBackdrop")?.classList.add("hidden");
  document.getElementById("cartDrawer")?.classList.add("hidden");
  document.body.style.overflow = "";
}

async function exportQuoteSummary() {
  if (CartStore.items.length === 0) {
    showToast("Giỏ báo giá đang trống!");
    return;
  }

  const lines = [
    "BẢNG BÁO GIÁ TẠM TÍNH (AutoPart FA)",
    "Người phụ trách: Nguyễn Hồng Phúc | SĐT: 0988523339 | Email: ngphuc1010.ict@gmail.com",
    "--------------------------------------",
    ...CartStore.items.map(
      (item, idx) =>
        `${idx + 1}. ${item.sku} | ${item.name} | SL: ${item.qty} | Đơn giá: ${formatVND(
          item.unitPrice
        )} | Thành tiền: ${formatVND(item.unitPrice * item.qty)}`
    ),
    "--------------------------------------",
    `Tổng tạm tính: ${formatVND(
      CartStore.items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0)
    )}`,
  ];

  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    showToast("Đã sao chép bảng báo giá vào clipboard!");
  } catch {
    showToast("Trình duyệt không cho phép sao chép tự động");
  }
}

// Khởi tạo sự kiện dùng chung trên mọi trang
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle?.addEventListener("click", () => {
    mainNav?.classList.toggle("open");
  });

  document.getElementById("openCartBtn")?.addEventListener("click", openCartDrawer);
  document.getElementById("closeCartBtn")?.addEventListener("click", closeCartDrawer);
  document
    .getElementById("cartDrawerBackdrop")
    ?.addEventListener("click", closeCartDrawer);

  document.getElementById("cartItems")?.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-remove-sku]");
    if (removeBtn) {
      CartStore.remove(removeBtn.dataset.removeSku);
      return;
    }
    const qtyBtn = event.target.closest("[data-qty-sku]");
    if (qtyBtn) {
      CartStore.updateQty(qtyBtn.dataset.qtySku, Number(qtyBtn.dataset.delta));
    }
  });

  document
    .getElementById("exportQuoteBtn")
    ?.addEventListener("click", exportQuoteSummary);

  document.getElementById("clearCartBtn")?.addEventListener("click", () => {
    if (CartStore.items.length === 0) return;
    CartStore.clear();
    showToast("Đã xóa toàn bộ giỏ báo giá");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCartDrawer();
    }
  });

  renderSharedCart();
});

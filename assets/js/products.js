// Logic riêng cho trang Sản phẩm (pages/products.html)

(function () {
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category");

  const productState = {
    category:
      initialCategory && CATEGORY_LABELS[initialCategory] ? initialCategory : "all",
    material: "all",
    search: "",
    sort: "default",
    activePart: null,
  };

  const els = {
    categoryTabs: document.getElementById("categoryTabs"),
    searchInput: document.getElementById("searchInput"),
    materialFilter: document.getElementById("materialFilter"),
    sortSelect: document.getElementById("sortSelect"),
    resultsCount: document.getElementById("resultsCount"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    productGrid: document.getElementById("productGrid"),
    emptyState: document.getElementById("emptyState"),

    configModal: document.getElementById("configModal"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    modalCategory: document.getElementById("modalCategory"),
    modalTitle: document.getElementById("modalTitle"),
    modalDesc: document.getElementById("modalDesc"),
    modalSvgWrap: document.getElementById("modalSvgWrap"),
    generatedSku: document.getElementById("generatedSku"),
    configForm: document.getElementById("configForm"),
    specMaterial: document.getElementById("specMaterial"),
    specDiameter: document.getElementById("specDiameter"),
    specDiameterLabel: document.getElementById("specDiameterLabel"),
    specLength: document.getElementById("specLength"),
    specLengthUnit: document.getElementById("specLengthUnit"),
    specLengthValue: document.getElementById("specLengthValue"),
    specLengthMin: document.getElementById("specLengthMin"),
    specLengthMax: document.getElementById("specLengthMax"),
    specQty: document.getElementById("specQty"),
    qtyMinusBtn: document.getElementById("qtyMinusBtn"),
    qtyPlusBtn: document.getElementById("qtyPlusBtn"),
    unitPrice: document.getElementById("unitPrice"),
    discountLabel: document.getElementById("discountLabel"),
    estLeadTime: document.getElementById("estLeadTime"),
    totalPrice: document.getElementById("totalPrice"),
  };

  function syncTabButtons() {
    els.categoryTabs.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.category === productState.category;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function getFilteredParts() {
    const keyword = productState.search.trim().toLowerCase();
    let list = FA_PARTS.filter((part) => {
      const matchCategory =
        productState.category === "all" || part.category === productState.category;
      const matchMaterial =
        productState.material === "all" ||
        part.materials.includes(productState.material);
      const matchSearch =
        !keyword ||
        part.name.toLowerCase().includes(keyword) ||
        part.codePrefix.toLowerCase().includes(keyword) ||
        part.description.toLowerCase().includes(keyword) ||
        part.materials.some((m) => m.toLowerCase().includes(keyword));
      return matchCategory && matchMaterial && matchSearch;
    });

    if (productState.sort === "price-asc") {
      list = [...list].sort((a, b) => a.basePrice - b.basePrice);
    } else if (productState.sort === "price-desc") {
      list = [...list].sort((a, b) => b.basePrice - a.basePrice);
    } else if (productState.sort === "leadtime-asc") {
      list = [...list].sort((a, b) => a.leadTimeDays - b.leadTimeDays);
    }
    return list;
  }

  function renderCatalog() {
    const filtered = getFilteredParts();
    els.resultsCount.textContent = `Hiển thị ${filtered.length} / ${FA_PARTS.length} linh kiện`;

    const hasFilter =
      productState.category !== "all" ||
      productState.material !== "all" ||
      productState.search.trim() !== "";
    els.resetFiltersBtn.classList.toggle("hidden", !hasFilter);

    if (filtered.length === 0) {
      els.productGrid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");
    els.productGrid.innerHTML = filtered
      .map(
        (part) => `
        <article class="product-card">
          <div class="card-visual">
            <span class="card-leadtime">Giao ${part.leadTimeDays} ngày</span>
            ${getPartSvg(part.category)}
          </div>
          <div class="card-body">
            <div><span class="badge-category">${CATEGORY_LABELS[part.category]}</span></div>
            <div class="card-code">Mã gốc: ${part.codePrefix} • Dung sai: ${part.tolerance}</div>
            <h3 class="card-title">${part.name}</h3>
            <div class="card-specs">
              ${part.materials.map((m) => `<span class="spec-chip">${m}</span>`).join("")}
              <span class="spec-chip">${part.length.min}–${part.length.max}mm</span>
            </div>
            <div class="card-footer">
              <div>
                <span class="price-label">Giá khởi điểm từ</span>
                <span class="card-price">${formatVND(part.basePrice)}</span>
              </div>
              <button class="btn btn-amber" type="button" data-open-part="${part.id}">
                Cấu hình &amp; Giá
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function openConfigModal(partId) {
    const part = FA_PARTS.find((item) => item.id === partId);
    if (!part) return;
    productState.activePart = part;

    els.modalCategory.textContent = CATEGORY_LABELS[part.category];
    els.modalTitle.textContent = part.name;
    els.modalDesc.textContent = part.description;
    els.modalSvgWrap.innerHTML = getPartSvg(part.category);

    els.specMaterial.innerHTML = part.materials
      .map((m) => `<option value="${m}">${MATERIAL_LABELS[m].name}</option>`)
      .join("");
    els.specDiameterLabel.textContent = part.diameterLabel;
    els.specDiameter.innerHTML = part.diameters
      .map((d) => `<option value="${d}">${d} mm</option>`)
      .join("");

    els.specLength.min = part.length.min;
    els.specLength.max = part.length.max;
    els.specLength.step = part.length.step;
    els.specLength.value = part.length.default;
    els.specLengthUnit.textContent = part.length.unit;
    els.specLengthMin.textContent = `${part.length.min} ${part.length.unit.split(" ")[0]}`;
    els.specLengthMax.textContent = `${part.length.max} ${part.length.unit.split(" ")[0]}`;
    els.specQty.value = 1;

    updateModalSummary();
    els.configModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeConfigModal() {
    els.configModal.classList.add("hidden");
    document.body.style.overflow = "";
    productState.activePart = null;
  }

  function updateModalSummary() {
    const part = productState.activePart;
    if (!part) return;
    const material = els.specMaterial.value;
    const diameter = Number(els.specDiameter.value);
    const length = Number(els.specLength.value);
    const qty = Math.max(1, Number(els.specQty.value) || 1);
    els.specQty.value = qty;

    els.specLengthValue.textContent = `${length} ${part.length.unit.split(" ")[0]}`;
    const result = calculateConfiguration(part, material, diameter, length, qty);
    els.generatedSku.textContent = result.sku;
    els.unitPrice.textContent = formatVND(result.finalUnitPrice);
    els.discountLabel.textContent =
      result.discountRate > 0 ? `-${Math.round(result.discountRate * 100)}%` : "0%";
    els.estLeadTime.textContent = `${result.leadTime} ngày làm việc`;
    els.totalPrice.textContent = formatVND(result.total);
  }

  function resetFilters() {
    productState.category = "all";
    productState.material = "all";
    productState.search = "";
    productState.sort = "default";
    els.searchInput.value = "";
    els.materialFilter.value = "all";
    els.sortSelect.value = "default";
    syncTabButtons();
    renderCatalog();
  }

  // Events
  els.categoryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    productState.category = btn.dataset.category;
    syncTabButtons();
    renderCatalog();
  });

  els.searchInput.addEventListener("input", (e) => {
    productState.search = e.target.value;
    renderCatalog();
  });

  els.materialFilter.addEventListener("change", (e) => {
    productState.material = e.target.value;
    renderCatalog();
  });

  els.sortSelect.addEventListener("change", (e) => {
    productState.sort = e.target.value;
    renderCatalog();
  });

  els.resetFiltersBtn.addEventListener("click", resetFilters);
  els.emptyResetBtn.addEventListener("click", resetFilters);

  els.productGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-part]");
    if (btn) openConfigModal(btn.dataset.openPart);
  });

  els.closeModalBtn.addEventListener("click", closeConfigModal);
  els.configModal.addEventListener("click", (e) => {
    if (e.target === els.configModal) closeConfigModal();
  });

  ["change", "input"].forEach((evt) => {
    els.specMaterial.addEventListener(evt, updateModalSummary);
    els.specDiameter.addEventListener(evt, updateModalSummary);
    els.specLength.addEventListener(evt, updateModalSummary);
    els.specQty.addEventListener(evt, updateModalSummary);
  });

  els.qtyMinusBtn.addEventListener("click", () => {
    els.specQty.value = Math.max(1, (Number(els.specQty.value) || 1) - 1);
    updateModalSummary();
  });

  els.qtyPlusBtn.addEventListener("click", () => {
    els.specQty.value = Math.min(999, (Number(els.specQty.value) || 1) + 1);
    updateModalSummary();
  });

  els.configForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!productState.activePart) return;
    const sku = CartStore.addItem(
      productState.activePart,
      els.specMaterial.value,
      Number(els.specDiameter.value),
      Number(els.specLength.value),
      Math.max(1, Number(els.specQty.value) || 1)
    );
    closeConfigModal();
    showToast(`Đã thêm ${sku} vào giỏ báo giá`);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeConfigModal();
  });

  syncTabButtons();
  renderCatalog();
})();

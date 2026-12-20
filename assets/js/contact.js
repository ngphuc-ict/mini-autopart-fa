// Logic riêng cho trang Liên hệ & Hỗ trợ (pages/contact.html)

(function () {
  const faqList = document.getElementById("faqList");
  const contactForm = document.getElementById("contactForm");

  if (faqList) {
    faqList.innerHTML = FAQ_ITEMS.map(
      (item, idx) => `
      <div class="faq-item">
        <button class="faq-question" type="button" data-faq-index="${idx}" aria-expanded="${idx === 0}">
          <span>${item.q}</span>
          <span>${idx === 0 ? "−" : "+"}</span>
        </button>
        <div class="faq-answer ${idx === 0 ? "" : "hidden"}">${item.a}</div>
      </div>`
    ).join("");

    faqList.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-question");
      if (!btn) return;
      const answer = btn.nextElementSibling;
      const isOpen = !answer.classList.contains("hidden");
      answer.classList.toggle("hidden", isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      btn.lastElementChild.textContent = isOpen ? "+" : "−";
    });
  }

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !phone || !message) {
      showToast("Vui lòng điền đầy đủ họ tên, số điện thoại và nội dung.");
      return;
    }

    contactForm.reset();
    showToast(`Cảm ơn ${name}! Yêu cầu hỗ trợ demo đã được ghi nhận.`);
  });
})();

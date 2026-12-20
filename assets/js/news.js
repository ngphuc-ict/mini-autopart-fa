// Logic riêng cho trang Tin tức (pages/news.html)

(function () {
  let activeCategory = "all";

  const tabs = document.getElementById("newsTabs");
  const grid = document.getElementById("newsGrid");
  const modal = document.getElementById("newsModal");
  const closeBtn = document.getElementById("closeNewsModalBtn");
  const modalBadge = document.getElementById("newsModalCategory");
  const modalTitle = document.getElementById("newsModalTitle");
  const modalDate = document.getElementById("newsModalDate");
  const modalBody = document.getElementById("newsModalBody");

  function renderNews() {
    const list =
      activeCategory === "all"
        ? NEWS_ARTICLES
        : NEWS_ARTICLES.filter((a) => a.category === activeCategory);

    grid.innerHTML = list
      .map(
        (article) => `
        <article class="news-card">
          <div class="news-thumb">
            <span class="badge-category">${article.category}</span>
            <span class="news-date">${article.date}</span>
          </div>
          <div class="news-body">
            <h3>${article.title}</h3>
            <p>${article.summary}</p>
            <button class="btn btn-outline" type="button" data-read-id="${article.id}">
              Đọc chi tiết
            </button>
          </div>
        </article>`
      )
      .join("");
  }

  function openArticle(id) {
    const article = NEWS_ARTICLES.find((a) => a.id === id);
    if (!article) return;
    modalBadge.textContent = article.category;
    modalTitle.textContent = article.title;
    modalDate.textContent = `Ngày đăng: ${article.date}`;
    modalBody.innerHTML = article.content.map((p) => `<p>${p}</p>`).join("");
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeArticle() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    activeCategory = btn.dataset.category;
    tabs.querySelectorAll(".tab-btn").forEach((item) => {
      item.classList.toggle("active", item === btn);
    });
    renderNews();
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-read-id]");
    if (btn) openArticle(btn.dataset.readId);
  });

  closeBtn.addEventListener("click", closeArticle);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeArticle();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeArticle();
  });

  renderNews();
})();

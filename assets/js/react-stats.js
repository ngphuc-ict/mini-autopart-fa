// Component React (không cần build step, dùng React 18 CDN + React.createElement)
// Hiển thị thanh thống kê nhanh & bộ lọc gợi ý theo vật liệu ngay trên trang Sản phẩm

(function () {
  const mountNode = document.getElementById("reactCatalogWidget");
  if (!mountNode || typeof React === "undefined" || typeof ReactDOM === "undefined") {
    return;
  }

  const h = React.createElement;

  function CatalogSummaryWidget() {
    const [selectedPreset, setSelectedPreset] = React.useState("all");
    const [showDetail, setShowDetail] = React.useState(true);

    // Thống kê số lượng linh kiện theo từng vật liệu từ dữ liệu FA_PARTS
    const materialCounts = React.useMemo(() => {
      const counts = {};
      Object.keys(MATERIAL_LABELS).forEach((key) => {
        counts[key] = FA_PARTS.filter((part) => part.materials.includes(key)).length;
      });
      return counts;
    }, []);

    // Đồng bộ lựa chọn từ React widget xuống bộ lọc vật liệu của trang
    function handleSelectMaterial(matKey) {
      setSelectedPreset(matKey);
      const selectEl = document.getElementById("materialFilter");
      if (selectEl) {
        selectEl.value = matKey;
        selectEl.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }

    const totalParts = FA_PARTS.length;
    const minPrice = Math.min(...FA_PARTS.map((p) => p.basePrice));
    const fastestDays = Math.min(...FA_PARTS.map((p) => p.leadTimeDays));

    return h(
      "section",
      { className: "react-widget", "aria-label": "Thống kê nhanh bằng React" },
      h(
        "div",
        { className: "react-widget-header" },
        h(
          "div",
          { className: "react-widget-title" },
          h("span", { className: "react-pill" }, "React Widget"),
          h("strong", null, "Thống kê nhanh & Chọn vật liệu")
        ),
        h(
          "button",
          {
            type: "button",
            className: "link-btn",
            onClick: () => setShowDetail((prev) => !prev),
          },
          showDetail ? "Thu gọn" : "Mở rộng"
        )
      ),
      showDetail &&
        h(
          "div",
          { className: "react-widget-body" },
          h(
            "div",
            { className: "react-mini-stats" },
            h(
              "div",
              { className: "react-stat" },
              h("span", null, "Tổng linh kiện"),
              h("strong", null, `${totalParts} mã`)
            ),
            h(
              "div",
              { className: "react-stat" },
              h("span", null, "Giá khởi điểm từ"),
              h("strong", { className: "mono" }, formatVND(minPrice))
            ),
            h(
              "div",
              { className: "react-stat" },
              h("span", null, "Giao nhanh nhất"),
              h("strong", null, `${fastestDays} ngày`)
            )
          ),
          h(
            "div",
            { className: "react-preset-chips" },
            h(
              "button",
              {
                type: "button",
                className: `chip-btn ${selectedPreset === "all" ? "active" : ""}`,
                onClick: () => handleSelectMaterial("all"),
              },
              `Tất cả (${totalParts})`
            ),
            Object.keys(MATERIAL_LABELS).map((matKey) =>
              h(
                "button",
                {
                  key: matKey,
                  type: "button",
                  className: `chip-btn ${selectedPreset === matKey ? "active" : ""}`,
                  onClick: () => handleSelectMaterial(matKey),
                },
                `${matKey} (${materialCounts[matKey]})`
              )
            )
          )
        )
    );
  }

  const root = ReactDOM.createRoot(mountNode);
  root.render(h(CatalogSummaryWidget));
})();

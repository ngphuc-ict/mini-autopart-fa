# AutoPart FA — Website đa trang Danh mục & Báo giá Linh kiện Tự động hóa

Web tĩnh mô phỏng nền tảng thương mại điện tử linh kiện tự động hóa (FA) được tổ chức rõ ràng theo cấu trúc **đa trang**, sử dụng **HTML, CSS, JavaScript thuần** kết hợp một **React 18 Widget** cho phần thống kê & lọc nhanh.

- **Live Demo:** https://ngphuc-ict.github.io/mini-autopart-fa/
- **Repository:** https://github.com/ngphuc-ict/mini-autopart-fa

## Cấu trúc thư mục
```text
mini-autopart-fa/
├── index.html                  # Trang chủ (Hero, danh mục nổi bật, điều hướng nhanh)
├── README.md                   # Mô tả dự án & hướng dẫn chạy/deploy
├── pages/
│   ├── about.html              # Trang Giới thiệu dự án, quy trình báo giá & cấu trúc
│   ├── products.html           # Trang Sản phẩm (24 linh kiện, bộ lọc, React widget, modal SKU/giá)
│   ├── news.html               # Trang Tin tức & kiến thức kỹ thuật (lọc + modal đọc bài)
│   └── contact.html            # Trang Liên hệ, hỗ trợ, FAQ & Google Maps
└── assets/
    ├── css/
    │   └── styles.css          # Styles dùng chung, tông xanh #004098 / vàng #FFD400 & responsive
    ├── js/
    │   ├── data.js             # Dữ liệu 24 linh kiện FA (4 nhóm), tin tức & FAQ
    │   ├── cart.js             # Giỏ báo giá dùng chung (localStorage + drawer)
    │   ├── products.js         # Logic lọc/tìm kiếm/sắp xếp & modal cấu hình SKU/giá
    │   ├── react-stats.js      # Widget React 18 (useState, useMemo) thống kê & lọc nhanh vật liệu
    │   ├── news.js             # Logic lọc & mở modal bài viết
    │   └── contact.js          # Logic form liên hệ & FAQ accordion
    └── img/                    # Thư mục sẵn để thêm hình ảnh/logo (nếu cần)
```

## Tính năng nổi bật
- **Trang Sản phẩm (24 linh kiện / 4 nhóm):** Tìm kiếm theo tên hoặc mã gốc, lọc đa tiêu chí (nhóm hàng, vật liệu `SUS304`, `S45C`, `SUJ2`, `AL6061`), sắp xếp theo giá hoặc thời gian giao hàng.
- **React 18 Widget (`react-stats.js`):** Thống kê nhanh tổng linh kiện, giá khởi điểm thấp nhất, thời gian giao nhanh nhất; hỗ trợ thu gọn/mở rộng và lọc nhanh theo từng vật liệu (chạy trực tiếp qua React 18 CDN, không cần build step).
- **Cấu hình thông số động (Realtime Configurator):** Chọn vật liệu, kích thước/đường kính, chiều dài và số lượng để tự sinh **mã SKU**, tính **đơn giá**, **chiết khấu theo số lượng** (5% / 8% / 12%) và **thời gian giao hàng dự kiến**.
- **Giỏ báo giá dùng chung:** Lưu trên `localStorage`, đồng bộ xuyên suốt cả 5 trang và hỗ trợ sao chép nhanh bảng báo giá dạng text.
- **Trang Tin tức & Liên hệ:** Đọc bài viết trong modal, form gửi yêu cầu hỗ trợ có kiểm tra dữ liệu, FAQ accordion và bản đồ **Google Maps** nhúng.
- **Thông tin liên hệ (Footer trên mọi trang):** Nguyễn Hồng Phúc • `0988523339` • `ngphuc1010.ict@gmail.com` • TP Hà Nội, Việt Nam.

## Cách chạy trên máy
Mở trực tiếp file `index.html` bằng trình duyệt bất kỳ (hoặc dùng extension **Live Server** trong VS Code).

## Deploy
Dự án không cần bước build — đẩy trực tiếp lên GitHub và bật **GitHub Pages** (`Settings → Pages → Branch: main / root`) hoặc import vào **Vercel**.

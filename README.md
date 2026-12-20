# AutoPart FA — Website đa trang Catalog & Báo giá Linh kiện Tự động hóa

Web tĩnh mô phỏng nền tảng thương mại điện tử linh kiện tự động hóa (FA) được tổ chức rõ ràng theo cấu trúc **đa trang** bằng **HTML, CSS và JavaScript thuần**.

## Cấu trúc thư mục
```text
mini-fa-parts-catalog/
├── index.html                  # Trang chủ (Hero, danh mục nổi bật, điều hướng)
├── README.md                   # Hướng dẫn dự án & cách deploy
├── pages/
│   ├── about.html              # Trang Giới thiệu dự án & quy trình báo giá
│   ├── products.html           # Trang Sản phẩm (lọc đa tiêu chí + cấu hình SKU/giá)
│   ├── news.html               # Trang Tin tức & kiến thức kỹ thuật (lọc + đọc chi tiết)
│   └── contact.html            # Trang Liên hệ, hỗ trợ, FAQ & Google Maps
└── assets/
    ├── css/
    │   └── styles.css          # Styles dùng chung & responsive
    ├── js/
    │   ├── data.js             # Dữ liệu linh kiện, tin tức, FAQ
    │   ├── cart.js             # Giỏ báo giá dùng chung (localStorage + drawer)
    │   ├── products.js         # Logic lọc/tìm kiếm/modal cấu hình giá & SKU
    │   ├── news.js             # Logic lọc & mở modal bài viết
    │   └── contact.js          # Logic form liên hệ & FAQ accordion
    └── img/                    # Thư mục để thêm hình ảnh/logo (nếu cần)
```

## Tính năng nổi bật
- **Điều hướng đa trang thống nhất** với header cố định, menu mobile và **footer kèm thông tin liên hệ + Google Maps nhúng** (Nguyễn Hồng Phúc • `0988523339` • TP Hà Nội, Việt Nam).
- **Trang Sản phẩm:** Tìm kiếm, lọc theo nhóm hàng & vật liệu (`SUS304`, `S45C`, `SUJ2`, `AL6061`), sắp xếp theo giá/giao hàng, modal cấu hình thông số động tự sinh mã SKU và chiết khấu số lượng.
- **Giỏ báo giá dùng chung:** Lưu bằng `localStorage`, không bị mất khi chuyển giữa các trang, hỗ trợ sao chép bảng báo giá.
- **Trang Tin tức:** Phân loại bài viết và đọc chi tiết trong modal.
- **Trang Liên hệ & Hỗ trợ:** Form gửi yêu cầu có kiểm tra dữ liệu, FAQ accordion và bản đồ Google Maps.

## Cách chạy & Deploy
- Mở trực tiếp `index.html` trên trình duyệt (hoặc Live Server trong VS Code).
- Đẩy thư mục lên GitHub rồi bật **GitHub Pages** (`Settings → Pages → main / root`) hoặc import vào **Vercel** để có link demo trực tuyến.

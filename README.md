# Hải BĐS – Website Bất Động Sản Ninh Bình

Website giới thiệu, tìm kiếm và lọc tin mua bán, cho thuê nhà đất, dự án bất động sản, Wiki BĐS và các công cụ tiện ích (tính lãi vay mua nhà, xem hướng phong thủy).

## Cấu trúc thư mục public (đẩy lên GitHub)

```text
haibds-website/
├── index.html              # Trang chủ & khung giao diện
├── .gitignore              # Chặn đẩy file quản trị nội bộ & file rác
├── .nojekyll               # Cấu hình phục vụ tệp tĩnh trên GitHub Pages
├── README.md               # Giới thiệu & hướng dẫn triển khai
├── css/
│   └── style.css           # Style tùy chỉnh
├── js/
│   ├── config.js           # Cấu hình thương hiệu, liên hệ, danh mục & bộ lọc
│   ├── data-images.js      # Ánh xạ đường dẫn ảnh
│   ├── data-properties.js  # Dữ liệu tin bất động sản, dự án & khu vực
│   ├── data-content.js     # Bài viết Wiki/Blog, đánh giá & giao dịch thành công
│   └── app.js              # Logic tìm kiếm, lọc, bản đồ, tiện ích & render trang
└── images/                 # Hình ảnh sử dụng trên website
```

> **Lưu ý:** Hai tệp `admin.html` và `js/admin.js` là công cụ quản trị cục bộ trên máy cá nhân, đã được thêm vào `.gitignore` để **không đẩy lên GitHub**.

## Quy trình cập nhật nội dung

1. Mở `admin.html` trực tiếp trên máy tính để Thêm / Sửa / Xóa tin BĐS, dự án, blog, đánh giá, cấu hình chung.
2. Bấm **Xuất file .js** để tải `data-properties.js` và `data-content.js` mới, sau đó chép đè vào thư mục `js/`.
3. Đẩy thay đổi lên GitHub:
   ```bash
   git add .
   git commit -m "Cap nhat du lieu BĐS"
   git push
   ```

## Triển khai GitHub Pages

1. Vào repository trên GitHub → **Settings** → **Pages**.
2. Mục **Source**: chọn **Deploy from a branch** → nhánh `main`, thư mục `/ (root)` → **Save**.
3. Sau 1–2 phút, website sẽ hoạt động tại địa chỉ GitHub Pages của repository.

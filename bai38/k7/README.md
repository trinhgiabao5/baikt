# Hiệu Ứng Parallax Scrolling (JavaScript)

Dự án minh họa hiệu ứng **Parallax Scrolling (Cuộn thị sai)** sử dụng HTML, CSS và JavaScript thuần (Vanilla JS).

## Cấu trúc thư mục
- `index.html`: Cấu trúc trang web gồm các vùng ảnh nền Parallax và các khối nội dung xen kẽ.
- `style.css`: Định dạng bố cục, lớp phủ (overlay) và tối ưu hóa hiển thị cho lớp nền chuyển động.
- `script.js`: Xử lý tính toán vị trí cuộn bằng `getBoundingClientRect()` kết hợp `requestAnimationFrame` và `translate3d`.

## Cách sử dụng
1. Giải nén file `.zip`.
2. Mở trực tiếp file `index.html` bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox, Safari).
3. Tùy chỉnh tốc độ cuộn thông qua thuộc tính `data-speed` trong `index.html` (ví dụ: `data-speed="0.5"` cho nền, `data-speed="-0.2"` cho nội dung).

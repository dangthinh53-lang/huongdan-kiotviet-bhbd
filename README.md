# Hướng dẫn nghiệp vụ KiotViet – BHBĐ

Trang web: https://dangthinh53-lang.github.io/huongdan-kiotviet-bhbd/

Toàn bộ nội dung nằm trong thư mục **`nguon/`**. Mỗi lần đẩy (push) lên nhánh `main`, GitHub Actions tự dựng lại: file Word từng tài liệu, **bản tổng hợp** (Word + PDF), **bộ câu hỏi kiểm tra** và trang web. Không sửa thư mục `docs/` (được sinh tự động, không lưu trong repo).

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `nguon/content.js` | Nội dung tất cả tài liệu (mỗi tài liệu một khối `module.exports.push({...})`) |
| `nguon/groups.js` | Thứ tự và nhóm tài liệu trên trang chủ, mục lục bản tổng hợp |
| `nguon/quiz.js` | Bộ câu hỏi kiểm tra (`a` = đáp án đúng, 0 = A) |
| `nguon/anh/` | Ảnh đã đánh số (JPG), tên file = tên dùng trong `img:` |
| `nguon/video/` | Video theo mã tài liệu (`04.mp4`…) |
| `nguon/baigiang.js`, `nguon/baigiang/<slug>/` | Bài giảng dạng slide (ảnh slide `s-01.jpg`… + file PDF), ví dụ Trưng bày theo Planogram |
| `nguon/build.js`, `nguon/mkmd.js` | Script dựng Word và trang web (không cần sửa) |

## Sửa một tài liệu

1. Mở `nguon/content.js`, tìm `code: "XX"` của tài liệu.
2. Sửa chữ trong `info`, `sections` (mỗi bước: `[số trên ảnh, "nội dung"]`, số 0 = gạch đầu dòng), `notes`.
3. Chữ đậm: `**chữ**`. Không xuống dòng trong một chuỗi.
4. Commit và push lên `main`. Xem tiến trình ở tab **Actions** (khoảng 3–4 phút); dấu ✓ xanh là xong.

## Thêm tài liệu mới

1. Chép một khối tài liệu có sẵn xuống cuối `content.js`, đổi `file`, `code`, `title`, nội dung.
2. Ảnh: đánh số bằng vòng tròn đỏ, lưu JPG vào `nguon/anh/`, khai báo `img: "ten_anh", cap: "Chú thích"` trong bước tương ứng.
3. Thêm mã tài liệu vào đúng nhóm trong `groups.js` và (nếu muốn) biểu tượng trong `ICON` của `mkmd.js`.
4. Push. Bản tổng hợp và trang chủ tự cập nhật.

## Quy ước nội dung

- Ảnh chụp trên chi nhánh **Demo_BHBĐ_NamĐịnh**; làm mờ tên cửa hàng thật, tên, số điện thoại khách, công nợ NCC.
- Văn phong: câu ngắn, mệnh lệnh; ghi rõ số tài liệu liên quan "(tài liệu 14)".
- Gửi cửa hàng dưới tên **Bộ phận Hệ thống BU BHBĐ**.

## Dựng thử trên máy (không bắt buộc)

Cần Node 20, LibreOffice, Python + `pip install mkdocs-material`:

```
cd nguon && npm install && ./make.sh && cd .. && mkdocs serve
```

Lỗi khi dựng (thiếu dấu phẩy, ngoặc) sẽ báo đỏ ở tab Actions; trang web giữ bản cũ cho đến khi sửa xong.

## Thêm bài giảng dạng slide (PowerPoint)

1. Xuất PowerPoint ra PDF, rồi ra ảnh từng slide (`pdftoppm -jpeg -scale-to-x 1400 -scale-to-y -1 file.pdf s`), đặt ảnh `s-01.jpg`… và file PDF vào `nguon/baigiang/<slug>/`.
2. Khai báo trong `nguon/baigiang.js`: `slug`, `title`, `desc`, `pdf`, các phần `parts`.
3. Push. Trang bài giảng tự có trên trang chủ (mục **Trưng bày cửa hàng**) và thanh menu.

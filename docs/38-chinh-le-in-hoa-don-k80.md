# In hóa đơn k80 bị co chữ, lệch lề: bỏ căn lề để bill ra đúng

<p class="doc-code">TÀI LIỆU 38 · HƯỚNG DẪN NGHIỆP VỤ KIOTVIET</p>

| Thông tin | Nội dung |
|---|---|
| **Mục đích** | Sửa lỗi hóa đơn in ra **bị co nhỏ, số tiền xuống dòng từng chữ**, có thêm **ngày giờ và đường link** ở đầu, cuối bill. |
| **Người thực hiện** | Cửa hàng trưởng, thu ngân (làm một lần trên mỗi máy tính bán hàng) |
| **Thời điểm** | Khi bill in ra sai như hình dưới, khi cài máy tính / máy in mới |

!!! tip "Cách đọc"
    Số trong **vòng tròn đỏ** trên ảnh tương ứng với mục <span class="num">1</span> <span class="num">2</span> <span class="num">3</span>… trong phần chữ của bước đó; **khung đỏ** khoanh vùng cần bấm hoặc cần kiểm tra.

## Nhận biết lỗi

<span class="num">1</span> Đầu bill có **ngày giờ** (ví dụ 11/30/26 8:57 AM): đây là **đầu trang** của trình duyệt.  
<span class="num">2</span> Cột tiền bị bóp hẹp, số **xuống dòng từng chữ** (9 / 0, / 27 / 7): do trình duyệt **chừa lề** và **thu nhỏ trang**.  
<span class="num">3</span> Cuối bill có **đường link bhbd.kiotviet.vn/sale** và số trang **1/1**: đây là **chân trang** của trình duyệt.  

<figure markdown="span">
  ![Bill in sai: có đầu/chân trang trình duyệt, cột tiền bị bóp](img/bill_loi.jpg){ loading=lazy width="300" }
  <figcaption>Hình 1. Bill in sai: có đầu/chân trang trình duyệt, cột tiền bị bóp</figcaption>
</figure>

## Nguyên nhân

!!! important "LỖI DO HỘP THOẠI IN CỦA TRÌNH DUYỆT, KHÔNG PHẢI DO KIOTVIET HAY MÁY IN"
    Trình duyệt (Chrome, Cốc Cốc, Edge) mặc định **Lề: Mặc định**: chừa khoảng 1 cm mỗi bên và in thêm đầu trang, chân trang (ngày giờ, đường link).

    Với giấy K80 (rộng 80 mm), phần lề chiếm gần 1/4 khổ giấy, nên nội dung bị thu nhỏ và cột tiền không đủ chỗ.

    Sửa một lần trong hộp thoại in; trình duyệt **tự nhớ** cho các lần in sau.


## Bước 1. Mở hộp thoại in

- Bán một hóa đơn thử (hoặc in lại hóa đơn cũ từ **Hóa đơn → chọn hóa đơn → In**).
- Khi cửa sổ **In** của trình duyệt hiện ra, làm tiếp Bước 2. Nếu máy đang in thẳng không hiện cửa sổ, bấm **Ctrl + P** trên trang in.

## Bước 2. Chỉnh lề trong hộp thoại in

Ở đầu khung bên phải, mục **Đích**: chọn đúng **máy in hóa đơn K80** (không chọn "Lưu dưới dạng PDF"). Sau đó:

<span class="num">1</span> Bấm **Chế độ cài đặt khác** để mở thêm các mục.  
<span class="num">2</span> **Khổ giấy**: chọn **80 mm** (tên tùy máy in: *80(72.1) x 297 mm*, *Roll Paper 80 x 297 mm*…). Không để A4.  
<span class="num">3</span> **Lề**: chọn **Không**. Đây là chỗ bỏ căn lề; khi chọn Không, dòng **ngày giờ** và **đường link** cũng không in ra nữa.  
<span class="num">4</span> **Tỷ lệ**: để **Mặc định**.  
<span class="num">5</span> **Đồ họa nền**: tick để in rõ logo, đường kẻ.  
<span class="num">6</span> Bấm **In** (khi đích là PDF, nút này ghi **Lưu**).  

Xem khung **xem trước** bên trái: cột tiền nằm trên **một dòng**, không còn ngày giờ / link. Trình duyệt **tự nhớ** thiết lập này cho các lần in sau trên máy đó.

<figure markdown="span">
  ![Hộp thoại in của trình duyệt: Lề chọn Không](img/in_hopthoai.jpg){ loading=lazy }
  <figcaption>Hình 2. Hộp thoại in của trình duyệt: Lề chọn Không</figcaption>
</figure>

## Bước 3. Kiểm tra thiết lập in trên KiotViet

Bấm biểu tượng **máy in** trên thanh trên cùng của màn hình bán hàng:

<span class="num">1</span> **Tự động in hóa đơn**: bật nếu cửa hàng in hóa đơn cho mọi khách.  
<span class="num">2</span> **Số bản in (Liên)**: để **1**.  
<span class="num">3</span> **Chọn mẫu in**: dùng mẫu hóa đơn chuẩn K80 của chuỗi, **không tự sửa mẫu in**.  
<span class="num">4</span> Bấm **Xong**.  

Chi tiết các thiết lập máy bán hàng ở tài liệu 23.

<figure markdown="span">
  ![Thiết lập in trên máy bán hàng](img/b3_thietlap_in.jpg){ loading=lazy }
  <figcaption>Hình 3. Thiết lập in trên máy bán hàng</figcaption>
</figure>

## Bước 4. Nếu vẫn sai: chỉnh khổ giấy của máy in trên Windows

- **Cài đặt → Bluetooth & thiết bị → Máy in & máy quét** → chọn máy in K80 → **Tùy chọn in (Printing preferences)**.
- **Paper Size / Khổ giấy**: chọn **80 mm** (hoặc 80 x 297 mm); **Margin / Lề** (nếu có) đặt **0**.
- Đặt máy in K80 làm **máy in mặc định** nếu máy tính chỉ dùng để bán hàng.
- Đóng hẳn trình duyệt, mở lại KiotViet và in thử.

## Lưu ý và lỗi thường gặp

| Tình huống | Cách xử lý |
|---|---|
| Máy tính có nhiều người dùng / nhiều trình duyệt | Thiết lập được nhớ theo từng trình duyệt; chỉnh lại trên trình duyệt đang dùng để bán hàng. |
| Không thấy khổ 80 mm trong danh sách | Chưa cài đúng driver máy in K80. Báo Bộ phận Hệ thống BU BHBĐ. |
| Bill in ra trắng hoặc mờ | Giấy in nhiệt lắp ngược mặt hoặc hết giấy (tài liệu 36). |
| Bill bị cắt mất chữ bên phải | Khổ giấy đang để 58 mm hoặc Tỷ lệ > 100; chọn 80 mm, Tỷ lệ Mặc định. |

**Phím tắt:** Ctrl + P: mở hộp thoại in

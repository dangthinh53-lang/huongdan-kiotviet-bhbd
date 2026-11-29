# Xử lý hàng cận date và hàng hỏng

<p class="doc-code">TÀI LIỆU 31 · HƯỚNG DẪN NGHIỆP VỤ KIOTVIET</p>

| Thông tin | Nội dung |
|---|---|
| **Mục đích** | Phát hiện sớm hàng **cận date** (còn dưới 30% vòng đời), xử lý hàng hỏng / hết hạn bằng phiếu **xuất hủy** đúng quy trình, giữ tồn kho và hao hụt đúng thực tế. |
| **Người thực hiện** | Cửa hàng trưởng, nhân viên kho / quầy |
| **Thời điểm** | Rà date hằng tuần; xuất hủy khi phát hiện hàng hỏng, hết hạn |

!!! tip "Cách đọc"
    Số trong **vòng tròn đỏ** trên ảnh tương ứng với mục <span class="num">1</span> <span class="num">2</span> <span class="num">3</span>… trong phần chữ của bước đó; **khung đỏ** khoanh vùng cần bấm hoặc cần kiểm tra.

## Thế nào là hàng cận date

!!! important "CẬN DATE = HẠN DÙNG CÒN LẠI DƯỚI 30% VÒNG ĐỜI SẢN PHẨM"
    **Vòng đời** = số ngày từ **ngày sản xuất** đến **ngày hết hạn** in trên bao bì.

    Ví dụ: vòng đời **100 ngày** → còn **30 ngày** hết hạn là **cận date**.

    Ví dụ: vòng đời **12 tháng (365 ngày)** → còn khoảng **110 ngày** là cận date.

    Ví dụ: sữa tươi vòng đời **10 ngày** → còn **3 ngày** là cận date.


## Phân loại và hướng xử lý

| Tình trạng | Hướng xử lý | Trên KiotViet |
|---|---|---|
| **Cận date** (còn dưới 30% vòng đời) | Báo TTĐH (Trung tâm đặt hàng BU) để có hướng xử lý: giảm giá, trả NCC | Không tự sửa giá bán; trả NCC theo tài liệu 15 khi TTĐH xác nhận |
| **Cận date khi nhận hàng** | Không nhận phần hàng đó, báo TTĐH | Không nhập phần cận date (tài liệu 28) |
| **Hỏng, hết hạn tại cửa hàng** | Xuất hủy, chụp ảnh lưu chứng từ | Phiếu xuất hủy (tài liệu 07) |
| **Khách trả hàng hỏng** | Làm trả hàng trước, sau đó xuất hủy | Trả hàng (tài liệu 02) rồi xuất hủy |

## Bước 1. Rà hàng cận date hằng tuần

- Kiểm tra theo kệ, ưu tiên hàng vòng đời ngắn: sữa, bánh, đồ tươi, đồ uống.
- Với mỗi mặt hàng: xem **NSX** và **HSD**, tính 30% vòng đời; còn dưới mức đó thì ghi vào danh sách cận date (**mã hàng, số lượng, HSD**).
- Gửi danh sách cận date cho **TTĐH** trong ngày để có hướng xử lý.
- Xếp hàng **hạn gần ra trước** (nhập trước – bán trước); hàng cận date không đặt thêm.

## Bước 2. Lập phiếu xuất hủy hàng hỏng, hết hạn

<span class="num">1</span> Rê chuột vào **Hàng hóa**.  
<span class="num">2</span> Chọn **Xuất hủy**, bấm **+ Xuất hủy**.  

<figure markdown="span">
  ![Hàng hóa → Xuất hủy](img/x0_menu_xuathuy.jpg){ loading=lazy }
  <figcaption>Hình 1. Hàng hóa → Xuất hủy</figcaption>
</figure>

### Nhập hàng hủy

<span class="num">1</span> Tìm đúng mặt hàng ở ô **Tìm hàng hóa (F3)**, đúng đơn vị tính.  
<span class="num">2</span> Nhập **SL hủy** đúng số thực tế.  
<span class="num">3</span> **Ghi chú**: lý do (hết hạn ngày…, móp, rách bao bì, hư hỏng…).  
<span class="num">4</span> Bấm **Hoàn thành** để trừ tồn kho (**Lưu tạm** nếu chưa kiểm xong).  

Chụp ảnh hàng hủy, lưu cùng mã phiếu **XH…**.

<figure markdown="span">
  ![Phiếu xuất hủy](img/x1_phieuhuy.jpg){ loading=lazy }
  <figcaption>Hình 2. Phiếu xuất hủy</figcaption>
</figure>

## Lưu ý và lỗi thường gặp

| Tình huống | Cách xử lý |
|---|---|
| Hủy nhầm sau khi Hoàn thành | Không nhập hàng để bù. Báo Bộ phận Hệ thống BU BHBĐ kèm mã phiếu XH. |
| Hủy nhiều mặt hàng | Gộp vào một phiếu theo ngày, mỗi dòng một mặt hàng; ảnh đặt tên theo mã hàng. |
| Tồn trên máy ít hơn số cần hủy | Kiểm tra phiếu nhập còn treo (tài liệu 26) trước; không hủy để ra tồn âm. |
| Bao bì không in NSX | Hỏi TTĐH vòng đời của mặt hàng để tính mốc cận date. |

**Phím tắt:** F3: tìm hàng hóa

# Mẫu báo cáo giai đoạn

Ghi vào `story/reviews/stages/P<k>.md`. Script đọc báo cáo theo đúng số mục, tên cột và thứ tự dưới đây.

````markdown
---
stage: P5
date: "YYYY-MM-DD"
verdict: "Nối tiếp chặt"
blocking: 0
---
# P5 · Tên giai đoạn
## 1. Độ phủ
Nguồn đã xét / tổng, mục bỏ qua kèm lý do · tài liệu --doc · sổ đầu vào lấy từ đâu · ai kiểm luật · dấu hiệu: n thành
phát hiện, n đã có lời giải (kèm chỗ dẫn) · bỏ qua n lỗi câu chữ.
## 2. Mạch giai đoạn
5–10 câu kể lại chuỗi nguyên nhân → hệ quả, để tác giả thấy người đọc hiểu truyện thế nào.
## 3. Phát hiện
### F1 · CAO · C5b, C2c · KẾ THỪA · Tên ngắn
**Chỗ vấp:** diễn biến nào, `file:dòng`. **Vì sao:** trái với điều gì đã xảy ra, `file:dòng`.
**Phép thử mức:** câu trả lời ở §4 của skill quyết định mức này.
**Hệ quả:** phần sau bị ảnh hưởng gì. **Hướng sửa:** thay đổi nhỏ nhất về diễn biến, và những nơi phải đổi theo.
### F2 · TRUNG BÌNH · C7b · ĐÃ SỬA YYYY-MM-DD · Tên ngắn
## 4. Đề xuất sắp xếp
### SX-1 · Đơn vị (sự kiện, tuyến, thần khí, bí cảnh…)
Hiện tại / Phương án / Vì sao chặt hơn / Kéo theo sửa gì / Kết luận: nên-làm-ngay | để-sau | giữ-nguyên
## 5. Bối cảnh theo thời gian
| Mã | Thời điểm | Vào / ra | Thần khí, bí cảnh, bí mật | Kết luận |
|---|---|---|---|---|
| CH-05·PC1 | 1999.02 | … | … | chặt · C4a: diễn biến cụ thể làm quy tắc thỏa (chỗ dẫn) |
| EVT-114 | 1999.03 | … | … | lỏng → F1 |
## 6. Sổ bàn giao
Trạng thái cuối giai đoạn, **đúng như truyện hiện có**. Dẫn phân cảnh hoặc EVT, không ghi số dòng.
- **Nhân vật:** ở đâu, theo ai, muốn gì, biết gì.
- **Tông môn, thế lực:** vị thế, quan hệ, đang giận ai.
- **Thần khí:** ai giữ.
- **Bí cảnh, địa điểm:** trạng thái.
- **Bí mật:** ai đã biết.
- **Món nợ:** điều giai đoạn sau phải trả. Mục phụ thuộc phát hiện chưa sửa thì ghi `(chờ Fn)`.
## 7. Quyết định
**Đã chấp nhận** – diễn biến · lý do người dùng đưa · ngày.
**Nhật ký sửa** – Fn · mã quy tắc nay thỏa nhờ đâu · chuyện gì nay là chuẩn · đã đổi ở đâu · ngày.
**Ghi nhận thêm** – chỉ từ `--again`; không bắt buộc sửa.
## 8. Đối chiếu yêu cầu
Chỉ khi có --doc. Rn: đạt / chưa / không thuộc giai đoạn / không kiểm được (cần gì).
## 9. Đối chiếu quy tắc
| Mã | Kết quả | Lý do | Chỗ dẫn |
|---|---|---|---|
| C1a | đạt | diễn biến cụ thể | EVT-114, `world/timeline.md:52` |
| C7b | lỏng → F2 | … | … |
## 10. Kết luận
Đạt hay chưa đạt, và 2–4 câu vì sao, dẫn các mã quy tắc quyết định.
Bắt buộc sửa còn lại: n · Nên sửa: n · Giai đoạn này có mọc ra từ giai đoạn trước không?
````

- Mục 7 giữ lại qua mọi lần cập nhật. Các mục 1–3, 5–7, 9, 10 luôn phải có; chưa có gì thì ghi "chưa có".
- Tiêu đề phát hiện: ID · mức · mã quy tắc · nhãn (`KẾ THỪA`, `LUẬT <điều>`) nếu có · `ĐÃ SỬA <ngày>` hoặc
  `ĐÃ CHẤP NHẬN <ngày>` khi đóng · tên ngắn đứng cuối.
- `blocking` = số phát hiện đang mở mà mức NGHIÊM TRỌNG, CAO, hoặc có nhãn.
- `verdict`: còn NGHIÊM TRỌNG hoặc sự kiện mở đầu giai đoạn không nối được → "Chưa nối tiếp được" · còn phát hiện khác đang
  mở → "Nối tiếp được, còn chỗ lỏng" · không còn → "Nối tiếp chặt".

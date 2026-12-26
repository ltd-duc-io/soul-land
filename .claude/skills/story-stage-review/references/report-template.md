# Mẫu báo cáo giai đoạn

Ghi vào `story/reviews/stages/<GĐ>.md`. Script đọc báo cáo theo đúng số mục, tên cột và thứ tự dưới đây. Sang vòng mới thì
viết lại báo cáo cũ của giai đoạn đó; riêng §7 giữ nguyên các quyết định cũ và ghi tiếp.

````markdown
---
stage: P5
round: 1
date: "YYYY-MM-DD"
verdict: "Nối tiếp chặt"
blocking: 0
---
# P5 · Tên giai đoạn
## 1. Độ phủ
Nguồn đã đọc trọn / tổng · dấu hiệu cần soi: n thành phát hiện, n đã có lời giải (kèm chỗ dẫn) · việc nhận từ hàng đợi (Qn) ·
bỏ qua n lỗi câu chữ.
## 2. Mạch giai đoạn
P: 5–10 câu kể lại chuỗi nguyên nhân → hệ quả. Tài liệu (đặt tên mục là "Tóm tắt tài liệu"): 5–10 câu tả hệ thống vận hành ra
sao, người chơi được gì, trả giá gì.
## 3. Phát hiện
### F1 · CAO · C5b, C2c · KẾ THỪA · ĐÃ SỬA YYYY-MM-DD · Tên ngắn
**Chỗ vấp:** ở đâu, `file:dòng`. **Vì sao:** trái với điều gì, `file:dòng`.
**Phép thử mức:** câu trả lời ở "Mức độ" của rules.md quyết định mức này.
**Hệ quả:** phần khác bị ảnh hưởng gì. **Các cách sửa:** A … · B …
### F2 · TRUNG BÌNH · C7b · Tên ngắn
## 4. Đề xuất sắp xếp
### SX-1 · Đơn vị
Hiện tại / Phương án / Vì sao chặt hơn / Kéo theo sửa gì / Kết luận: đã làm | để sau, vì sao
## 5. Bối cảnh theo thời gian
| Mã | Thời điểm | Vào / ra | Thần khí, bí cảnh, bí mật | Kết luận |
|---|---|---|---|---|
| CH-05·PC1 | 1999.02 | … | … | chặt · C4a: diễn biến cụ thể làm quy tắc thỏa (chỗ dẫn) |
| EVT-114 | 1999.03 | … | … | lỏng → F2 |
## 6. Sổ bàn giao
Trạng thái cuối giai đoạn, **đúng như truyện hiện có**. Dẫn phân cảnh hoặc EVT, không ghi số dòng.
- **Nhân vật:** ở đâu, theo ai, muốn gì, biết gì.
- **Tông môn, thế lực:** vị thế, quan hệ, đang giận ai.
- **Thần khí:** ai giữ.
- **Bí cảnh, địa điểm:** trạng thái.
- **Bí mật:** ai đã biết.
- **Món nợ:** điều giai đoạn sau phải trả.
## 7. Quyết định
**Đã chấp nhận** – chỉ điều người dùng nói là chủ ý.
- **F9** · diễn biến · người dùng nói: "…" · ngày.
**Nhật ký sửa**
- **F1** · C5b · Chọn: chuyện gì nay là chuẩn. Bỏ: phương án kia, vì sao không dùng. Vì sao: lý do chọn. Đổi ở: file nào. YYYY-MM-DD
**Ghi nhận thêm** – điều thấy mà không nhận làm phát hiện, gồm lỗi TRUNG BÌNH từ lượt kiểm lại thứ 4.
## 9. Đối chiếu quy tắc
| Mã | Kết quả | Lý do | Chỗ dẫn |
|---|---|---|---|
| C1a | đạt | diễn biến cụ thể | EVT-114, `world/timeline.md:52` |
| C7b | lỏng → F2 | … | … |
## 10. Kết luận
Đạt hay chưa, và 2–4 câu vì sao, dẫn các mã quy tắc quyết định.
## 11. Kiểm lại
| Lượt | Ngày | Nêu | Nhận | Bỏ, vì sao |
|---|---|---|---|---|
| 1 | YYYY-MM-DD | 3 | 2 | số 2: đã có lời giải ở `main-story/chapter-04.md:61` |
| 2 | YYYY-MM-DD | 0 | 0 | – |
````

**Giai đoạn tài liệu** (L, T, N, G, X) dùng cùng khung, khác ở hai mục:

````markdown
## 5. Kết luận từng mục
| Mã | Điểm chính | Kết luận |
|---|---|---|
| systems/soul-rings§2 | giới hạn hấp thụ | đạt · D2b: tính lại ví dụ R5 ra đúng 9 200 năm (chỗ dẫn) |
| SEC-04 | luyện khí | chưa đạt → F3 |
## 6. Dữ kiện chuẩn
Luật, con số, tên gọi mà giai đoạn khác phải theo sau lần sửa này. Mỗi dòng dẫn file nguồn.
````

- Các mục 1–3, 5–7, 9–11 luôn phải có (§11 chỉ cần từ lúc kiểm lại); chưa có gì thì ghi "chưa có".
- §5: mỗi mã trong "Danh sách phải kết luận" một dòng, cột cuối là kết luận. §9: mỗi mã của bộ quy tắc một dòng, kết quả là
  `đạt` · `lỏng → Fn` (chỉ còn mục TRUNG BÌNH) · `chưa đạt → Fn` · `không áp dụng`.
- Tiêu đề phát hiện: ID · mức · mã quy tắc · nhãn (`KẾ THỪA`, `LUẬT <điều>`) nếu có · trạng thái nếu có · tên ngắn đứng cuối.
  Trạng thái: `ĐÃ SỬA <ngày>`, `ĐÃ CHẤP NHẬN <ngày>` (chỉ khi người dùng nói), `CHỜ NGƯỜI DÙNG`.
- ID đánh tiếp từ số lớn nhất từng dùng ở giai đoạn đó, kể cả trong nhật ký cũ ở §7.
- `blocking` = số phát hiện đang mở mà mức NGHIÊM TRỌNG, CAO, hoặc có nhãn. Muốn khóa thì **mọi** phát hiện phải đóng.
- `verdict`: P: "Chưa nối tiếp được" · "Nối tiếp được, còn chỗ lỏng" · "Nối tiếp chặt". Tài liệu: "Chưa dùng được" · "Dùng được,
  còn chỗ thiếu" · "Đủ và khớp".

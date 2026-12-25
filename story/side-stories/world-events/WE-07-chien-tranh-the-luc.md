---
id: WE-07
type: world-event
name: "Chiến tranh giữa các thế lực"
category: conflict
trigger: "Một thế lực có cớ chiến hợp lệ (sect-development §7.3) VÀ AI chọn hành động 'tuyên chiến' (mục tiêu riêng là chinh phạt hoặc sinh tồn), HOẶC WE-03/WE-09 leo thang, HOẶC người chơi tuyên chiến"
frequency: "Mỗi tick, thế lực có cớ chiến: 5% (bình thường) · 10% (Hồn Triều dâng/chí cực, tài nguyên khan hiếm); sau Tân Ước giảm ½ do Thập Nhị Hội hòa giải"
factions: [SEC-01, SEC-02, SEC-03, SEC-06, SEC-09, FAC-01, FAC-02, FAC-03]
locations: [LOC-05, LOC-20, LOC-06, LOC-10, LOC-07]
related_events: [EVT-123, EVT-128, EVT-019, EVT-120]
chapters: [CH-07, CH-08, CH-10]
---

# WE-07 · Chiến tranh giữa các thế lực

## 1. Mô tả
Hai thế lực (cùng đồng minh của mỗi bên) đánh nhau có tổ chức, theo quy trình ở [sect-development §7.3](../../player-progression/sect-development.md). Đây là sự kiện lớn nhất trong nhóm conflict và có thể sinh WE-05, WE-09.

## 2. Thông số
| Thông số | Giá trị |
|---|---|
| Chuẩn bị | 7 ngày sau tuyên chiến; đồng minh (quan hệ ≥ 60 + hiệp ước tương trợ) được báo và có 80% tham chiến |
| Mục tiêu | Chiếm điểm tài nguyên · bồi thường · chư hầu (từ Đại Tông) · trả thù · tiêu diệt (điều kiện riêng; không bao giờ với thế lực giữ Nguyên Cốt) |
| Phủ quyết (sau Tân Ước) | Tuyên chiến với thế lực giữ Nguyên Cốt: Thập Nhị Hội bỏ phiếu trong 7 ngày chuẩn bị; **≥ 7/12 ghế chống thì phủ quyết**, chiến tranh không mở ([divine-weapons §5.1](../../systems/divine-weapons.md)) |
| Kết thúc | Điểm chiến ≥ 60, hoặc 90 ngày, hoặc đầu hàng |
| Sức mạnh trận | Σ CL × trận pháp × địa lợi; Định luật Hồn Áp tính theo từng cặp. Đội hình ≥ 5 người được "Phá Áp từng phần" (×0,3 thay vì ×0,1) theo [cultivation-realms §4.2](../../systems/cultivation-realms.md) |
| Chiến lợi phẩm | ≤ 20% tông khố; ≤ 1 Tông khí mỗi cấp; **không bao giờ** có Nguyên Cốt |
| Quan hệ | Tuyên chiến −30; mỗi tháng chiến tranh −5; hòa ước nâng quan hệ lên tối thiểu −19 (đình chiến, [faction-relationships §1](../../relationships/faction-relationships.md)) |

## 3. Diễn biến mặc định (không người chơi)
1. AI chọn mục tiêu theo khoảng cách sức mạnh: chênh > 30% → mục tiêu lớn (chư hầu/tiêu diệt nếu đủ điều kiện), chênh 10–30% → bồi thường hoặc trả thù, chênh < 10% → mục tiêu nhỏ (điểm tài nguyên/bồi thường).
2. Mỗi tick mô phỏng 1–3 trận; điểm chiến cộng theo sức mạnh trận cộng nhiễu ±15%.
3. Bên yếu có 20%/tick xin hòa khi điểm chiến đối phương ≥ 40.
4. Bên thứ ba có mục tiêu "chinh phạt" có 10% lợi dụng tấn công bên yếu hơn sau chiến tranh (sau khi bảo hộ đã hết).
5. Sau Tân Ước: nếu bên bị tuyên chiến giữ Nguyên Cốt, Hội bỏ phiếu phủ quyết trước (mỗi ghế bỏ phiếu theo quan hệ với hai bên và mục tiêu "giữ hòa bình"). Nếu chiến tranh vẫn mở, Thập Nhị Hội gửi sứ giả hòa giải ở tick 2. 50% hai bên chấp nhận hòa ước sớm (theo tỉ lệ điểm chiến hiện tại).

## 4. Người chơi can thiệp
| Vai trò | Hành động | Kết quả |
|---|---|---|
| Thành viên/đồng minh một bên | Tham gia trận then chốt (thủ trụ sở, đoạt điểm) | Điểm chiến ×1,5 cho trận người chơi thắng; cống hiến ×2; rủi ro tử vong thật |
| Tông chủ (tông người chơi) | Tuyên chiến / nhận chiến, chọn mục tiêu, kêu gọi đồng minh, đặt Hộ Tông Đại Trận | Quyết định cả chiến dịch |
| Trung gian | Thuyết phục hòa (cần danh vọng cá nhân ≥ 40 với cả hai bên, tức nửa trên của bậc Hữu hảo 20 … 59 trên thang −100 … +100 của [faction-relationships §1](../../relationships/faction-relationships.md)) | Hòa ước sớm; danh vọng + |
| Gián điệp / phá hậu cần | Nhiệm vụ ngầm (Thiên Cơ Lâu, Huyền Âm Các) | −10 sức mạnh trận một bên; bị lộ → bên kia có cớ chiến với người chơi |
| Lính đánh thuê (tán tu) | Nhận hợp đồng từ một bên | Hồn thạch; không ảnh hưởng quan hệ quá ±5 |

## 5. Hệ quả lên thế giới
- Lãnh địa đổi chủ; chư hầu nộp 10% sản lượng tài nguyên cho tông chủ quản trong 5 năm.
- Tử vong NPC vô danh; NPC có tên chỉ chết theo quy tắc ở [world-events/README §3](README.md). Người giữ Nguyên Cốt chết trong chiến tranh: kẻ giết không được nhận chủ, cốt đổi chủ theo di mệnh hoặc nghi lễ ([world-events/README §3](README.md)).
- Vùng chiến sự −20% sản lượng tài nguyên trong 6 tháng.
- Biên Niên `major`; Lâu Bảng cập nhật Bảng Tông Môn.

## 6. Ví dụ kịch bản
**Canon:** Chiêu Kinh chi chiến ([EVT-123](../../world/timeline.md)): phe Chiêu Nguyệt + SEC-03 + SEC-09 đánh phe Lệ Thừa Chu. Trận Vực Khởi Nguyên ([EVT-128](../../world/timeline.md)): liên quân các tông + FAC-03 đánh FAC-02. Huyết Sa Chi Biến ([EVT-019](../../world/timeline.md)) là mẫu lịch sử của "chiến tranh vì nghi kỵ".
**Động (HL 2006) – Lạc Nhật lần thứ hai:**
1. **Nguội dần.** Mấy năm sau Tân Ước, quan hệ Kiếm – Đao trôi từ +30 về gốc −10 (đặt sau đình chiến, [CH-06](../../main-story/chapter-06.md)). Hai người cúi đầu với nhau năm 1999 đã lui về: Lạc Thiên Hành dưỡng thương ở hậu sơn, Hạ Hầu Trấn phần lớn thời gian ngồi bên Bia Lưu Đày, việc môn để người dưới lo. Phe chủ chiến của Ô Liệt Sa và lớp trưởng lão cũ của Kiếm Các thì còn đó. Họ không ưa phân đường Hắc Thạch Bảo mọc lại ở Trung Nguyên, và càng không ưa chuyện hai người kế vị công khai tình cảm.
2. **Án mạng.** Một đệ tử Đao Môn canh tầng ngoài Lạc Nhật Cổ Thành (LOC-11) bị giết (−35). Tin đồn hung thủ mặc áo Kiếm Các lan đi trước cả xác người chết (−17). Quan hệ xuống −62 → Thù địch, SEC-02 có cớ chiến.
3. **Trò cũ.** [Lạc Thanh Y](../../characters/protagonists/CHR-002-lac-thanh-y.md) và [Hạ Hầu Liệt](../../characters/protagonists/CHR-003-ha-hau-liet.md) nhận ra ngay: cũng nơi này, cũng một tin đồn, năm 1998 Giáo từng làm thế với chiều ngược lại ([CH-03](../../main-story/chapter-03.md)). Nhưng Giáo chủ đã chết, Giáo đã tan, và hai người không có chứng cứ. Trong mắt phe chủ chiến, họ lại là hai kẻ có lý do để bênh nhau nhất. Hạ Hầu Trấn cũng ngờ, nhưng nếu ông không ký lời tuyên chiến thì Ô Liệt Sa sẽ tự kéo người đi. Ông ký, rồi bảo Liệt: "Con có bảy ngày."
4. **Bảy ngày.** Kiếm Các giữ Nguyên Cốt nên Thập Nhị Hội phải bỏ phiếu trong bảy ngày chuẩn bị (§2). Vài ghế không chịu bỏ phiếu chống chừng nào chưa biết ai giết người. Người chơi có bảy ngày ấy để tìm hung thủ: tàn dư Hoàn Nguyên Giáo, những kẻ muốn các tông thôi tin nhau ([WE-09 §1](WE-09-phan-boi.md); mở WE-10). Tìm ra thì Hội phủ quyết và hai tông cùng truy hung thủ. Không tìm ra thì phiếu chống có thể thiếu, và người chơi phải chọn phe hoặc cùng Thanh Y, Liệt xin hòa giữa cuộc chiến.

**Nhánh giấu thư ở [CH-06](../../main-story/chapter-06.md) (HL 2002):** không có đình chiến nên không có vụ 2006 như trên; chiến tranh tới sớm hơn.
1. **Lá thư lộ ra.** Chiếu của triều đình đã minh oan cho Hạ Hầu Viêm, nhưng Kiếm Các chưa từng nhận lỗi. Ở Lễ Khắc Bia năm 2002, khi khắc dòng minh oan, [Cốt Đà](../../characters/elders/CHR-402-cot-da.md) không im được nữa và nói rằng họ Lạc giữ bức thư suốt hơn 550 năm. Hạ Hầu Trấn tuyên chiến.
2. **Hội không chặn được.** Phủ quyết cần bảy phiếu chống, mà lần này bên có lỗi rõ ràng là Kiếm Các. Nhiều ghế bỏ trống phiếu, và số phiếu chống không đủ. Luật Tân Ước vẫn giữ một giới hạn: không bên nào được đánh để tiêu diệt bên kia.
3. **Cái giá.** [Lạc Thiên Hành](../../characters/leaders/CHR-301-lac-thien-hanh.md) ra trận khi vết thương chưa lành, vì cho rằng đây là nợ của mình, và chết trong đó. Cuộc chiến dừng khi Thanh Y tự nhận trước hai tông rằng chính nàng đã giấu bức thư. Người chơi quyết định nàng nói ra sớm hay muộn, và Liệt có đứng cạnh nàng lúc ấy không.

## 7. Ràng buộc
- Tân Lập Phái miễn bị tuyên chiến trong 2 năm đầu hoặc tới khi lên Tiểu Tông, tùy điều kiện nào đến trước (Dã Tông không được miễn); cấm tuyên chiến với tông thấp hơn ≥ 2 cấp ([sect-development §7.5](../../player-progression/sect-development.md)).
- Hai nhân vật cùng tài khoản ở hai phe không giao chiến trực tiếp với nhau ([character-switching §4](../../player-progression/character-switching.md)).
- **Khóa kịch bản:** trong HL 1998–2001 không có chiến tranh động giữa các tông có file. Chỉ có các chiến tranh kịch bản EVT-120, EVT-123, EVT-128. FAC-02 không bị tiêu diệt trước CH-10. Tông người chơi có thể chiến tranh với Dã Tông và tông NPC sinh động.
- **Khóa vĩnh viễn (sau Tân Ước):** thế lực giữ Nguyên Cốt không là mục tiêu "tiêu diệt"; tuyên chiến với họ bị phủ quyết khi ≥ 7/12 ghế chống; giết người giữ cốt không cho quyền nhận chủ ([divine-weapons §5.1](../../systems/divine-weapons.md)).

## 8. Chống khai thác
Theo [README §8.1](README.md).
- **Cooldown:** sau hòa ước, hai bên không tuyên chiến lại với nhau trong 2 năm thế giới. Một tông tấn công cùng một mục tiêu tối đa 1 lần / 3 năm.
- **Trần lợi ích:** chiến lợi phẩm và danh vọng từ thắng tông thấp hơn mình 1 cấp nhân ×0,5. Tông NPC mới lập ([WE-06](WE-06-tong-mon-moi-thanh-lap.md)) vừa hết bảo hộ chỉ cho tối đa 10% tông khố (thay vì 20%) trong năm đầu sau bảo hộ.
- **Cờ `player_caused`:** cớ chiến do chính người chơi dựng lên (khiêu khích để đối phương tuyên chiến, vu cáo bị lộ) thì bên người chơi không nhận danh vọng chiến thắng; nếu bị lộ, cớ chiến chuyển cho bên kia.

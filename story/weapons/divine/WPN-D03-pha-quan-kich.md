---
id: WPN-D03
type: weapon
name: Phá Quân Kích
tier: Thần-1
budget: 560
axes: {ST: 96, PT: 44, TD: 55, KC: 112, SS: 81, HT: 53, TH: 35}
special_cost: 105
drawback_refund: 21
style: "Xuyên phá, đội hình"
kit:
  - {slot: special, name: "Phá Trận", label: "Phá Áp", cd: 90, heavy: true, fx: [{t: dmg, m: 4, n: 3}, {t: pen, p: 0.5, share: 0.06}, {t: breakStruct}, {t: phaAp}], text: "đòn kích {0.m} đòn chuẩn, tối đa {0.n} mục tiêu, bỏ qua {1.p%} PT; **phá trận pháp, khiên và tường** trong bán kính 5 trượng. Không tác động lên Lĩnh Vực"}
  - {slot: skill, name: "Lôi Đình Quán Thể", cd: 15, heavy: true, fx: [{t: dmg, m: 3, n: 4}], text: "đâm thẳng 10 trượng, {0.m} đòn chuẩn, sét lan tối đa {0.n} mục tiêu"}
  - {slot: skill, name: "Bôn Lôi Thiên Quân", cd: 20, heavy: true, fx: [{t: mob, c: 1}, {t: dmg, m: 3}, {t: cc, k: knock, s: 0.8}], text: "xung phong tối đa 30 trượng, {1.m} đòn chuẩn, hất lùi {2.s} s"}
  - {slot: skill, name: "Trấn Quân Hiệu", cd: 30, fx: [{t: buff, stat: dmg, p: 0.1, dur: 8, n: 5}, {t: antiKnock, dur: 8}], text: "cắm kích xuống đất: đồng minh trong 15 trượng (tối đa {0.n}) +{0.p%} sát thương và kháng đẩy lùi {0.dur} s"}
  - {slot: drawback, name: "Khởi Thế Trì Trệ", fx: [{t: windup, s: 1.5}], text: "đặc năng và hai kỹ năng đầu cần {0.s} s vận lực; bị cắt ngang thì hồi chiêu vẫn tính"}
element: Lôi
form: kích
forged: 0
origin_event: EVT-008
owners:
  - {owner: "Mạnh Khiêu", from: 0, to: 72, note: "người giữ cốt đầu tiên; võ tướng thị tộc Mạnh"}
  - {owner: "Mạnh Hoành", from: 979, to: 1036, note: "gia chủ họ Mạnh thời Kiếp Hoàn Nguyên"}
  - {owner: "Mạnh Thiết Sơn", from: 1700, to: 1745, note: "anh hùng Bắc Cương Băng Kiếp; lập SEC-03 năm 1722"}
  - {owner: CHR-303, from: 1960, to: 2001, note: "Tông chủ đương nhiệm"}
  - {owner: CHR-107, from: 2001, to: null, attune: "2001-02", note: "cô họ Mạnh Hàn Sương trao tay ở buổi tổng động viên (2001.02); Mạnh Kình là con của Mạnh Úc, em họ bà"}
  - {owner: SEC-03, from: 1722, to: null, note: "quyền sở hữu tông môn; trước 1722 thuộc gia tộc Mạnh"}
events: [EVT-008, EVT-013, EVT-020, EVT-021, EVT-123, EVT-129]
chapters: [CH-08, CH-10]
summary: "Nguyên Cốt hình kích của Phá Quân Thương Tông; đặc năng Phá Trận mang nhãn Phá Áp, phá giáp và trận pháp, đổi lại khởi thế chậm."
---

# WPN-D03 · Phá Quân Kích

> *"Tường thành nào cũng có một viên gạch đầu tiên đổ."* – Mạnh Thiết Sơn, sau trận cuối của Băng Kiếp.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Trường kích dài 1,2 trượng, mũi thương thẳng kèm lưỡi nguyệt nha một bên; thân có vân sét bạc |
| Thuộc tính | Lôi |
| Tông môn sở hữu | [SEC-03 Phá Quân Thương Tông](../../factions/SEC-03-pha-quan-thuong-tong.md) |
| Người nhận chủ (HL 1998) | [Mạnh Hàn Sương](../../characters/leaders/CHR-303-manh-han-suong.md) |
| Người nhận chủ (từ 2001.02) | [Mạnh Kình](../../characters/supporting/CHR-107-manh-kinh.md) |

## 2. Nguồn gốc
Rèn từ **xương ống chân phải** của Nguyên Linh, đại cốt dày và nặng nhất. Trong Cốt Tranh, xương này phóng tia sét mỗi khi có người chạm vào. Mạnh Khiêu chỉ huy thị tộc Mạnh xuyên thủng ba phòng tuyến để giành nó. Khi chia cốt, họ Mạnh được giữ khúc xương này, đổi lại không nhận thêm đất. Ông chọn hình kích vì "chân là để tiến, kích là để phá đường". Công Dã Tử giữ độ đặc của xương làm lõi kích. Sức nặng ấy là nguồn gốc của nhược điểm khởi thế chậm.

## 3. Lịch sử
- **HL 0 – 72 · Mạnh Khiêu.** Thị tộc Mạnh không lập tông mà thành gia tộc võ tướng, phục vụ các Minh Chủ Hội Thề rồi phục vụ Đại Chiêu.
- **HL 979 – 1036 · Mạnh Hoành.** Tham gia nghi thức HL 1000 ([EVT-013](../../world/timeline.md)). Phá Trận của ông phá vỡ Cộng Minh Đài ở rìa Vực sau khi Mặc Vô Cực bị giết. Về sau họ Mạnh ngờ rằng chính chấn động của nhát phá đó làm Vô Danh Cốt rơi xuống Vực. Sử chính thống lại ghi cốt bị Thái Hằng cướp, nên gia tộc giữ kín nỗi ngờ và day dứt này (sự thật ở §11).
- **HL 1700 – 1745 · Mạnh Thiết Sơn (1655–1745).** Bắc Cương Băng Kiếp ([EVT-020](../../world/timeline.md)): trong hai năm, ông chặn hồn thú băng tại eo Hàn Khẩu. Năm 1722, hoàng triều phong cho họ Mạnh lập tông ([EVT-021](../../world/timeline.md)) và kích trở thành tài sản của SEC-03.
- **HL 1960 → 2001 · Mạnh Hàn Sương.** Tôn hiệu dân gian *Hàn Sương Kích Tôn* (chưa đạt R9 nên không có Hồn Danh). Bà dẫn quân Thương Tông chiếm lại Chiêu Kinh ([EVT-123](../../world/timeline.md)), với Phá Trận đánh vỡ lớp cuối của Cửu Trọng Cấm Trận quanh điện Thái Cực, sau khi âm công của Huyền Âm Các làm nhiễu các lớp ngoài và đội đường hầm phá trận nhãn ([CH-08](../../main-story/chapter-08.md)).
- **HL 2001 → · Mạnh Kình.** Con của Mạnh Úc, em họ Tông chủ; Mạnh Hàn Sương là cô họ của anh. Bà trao tay nhận chủ ở buổi tổng động viên tháng 2/2001, đủ 30 ngày đồng nhịp trước chí cực ([world-rules §1.4](../../world/world-rules.md)), để anh giữ vị trí D03 trong nghi thức ([EVT-129](../../world/timeline.md)). Bà vào trận với Thánh khí.

## 4. Tông môn sở hữu
Thuộc gia tộc Mạnh từ HL 0, thuộc SEC-03 từ 1722. Kích treo trong **Phá Quân Điện** ở Thiết Bích Quan; mỗi tân binh nhập quân phải chạm vào cán kích một lần.

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó. Phân bố cân đối, thiên về công kích và khống chế; chi phí đặc năng cao vì Phá Áp và phá trận pháp nằm ở đặc năng.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: KC 112 (hạng 3/12). Trục lớn nhất chiếm 20% ngân sách (trần 35%). Chi phí đặc năng 105 (hạng 3/12), hoàn trả nhược điểm 21.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Phá Trận (nhãn **Phá Áp**)** (hồi 90 s, khởi thế): đòn kích 4 đòn chuẩn, tối đa 3 mục tiêu, bỏ qua 50% PT; **phá trận pháp, khiên và tường** trong bán kính 5 trượng. Không tác động lên Lĩnh Vực.

**Nhược điểm – Khởi Thế Trì Trệ:** đặc năng và hai kỹ năng đầu cần 1,5 s vận lực; bị cắt ngang thì hồi chiêu vẫn tính.

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Lôi Đình Quán Thể* (hồi 15 s, khởi thế): đâm thẳng 10 trượng, 3 đòn chuẩn, sét lan tối đa 4 mục tiêu.
- *Bôn Lôi Thiên Quân* (hồi 20 s, khởi thế): xung phong tối đa 30 trượng, 3 đòn chuẩn, hất lùi 0,8 s.
- *Trấn Quân Hiệu* (hồi 30 s): cắm kích xuống đất: đồng minh trong 15 trượng (tối đa 5) +10% sát thương và kháng đẩy lùi 8 s.
<!-- /sinh:kit -->

Phá Trận mang nhãn Phá Áp ([cultivation-realms §4.2](../../systems/cultivation-realms.md)), nên không bị Định luật Hồn Áp giảm. Cắt Lĩnh Vực là chức năng của [Thiên Phong Kiếm](WPN-D01-thien-phong-kiem.md), không phải của kích. Chi phí đặc năng cao vì Phá Trận vừa là đòn diện rộng xuyên giáp, vừa phá được công trình. Đối thủ tốc độ cao có thể cắt ngang lúc vận lực.

**Chế độ Cộng Minh:** cảm nhận "đội hình" của các cốt khác như một trận thế. Trong nghi thức, D03 **giữ khoảng cách đều** giữa mười một vị trí quanh vòng, không để cộng minh bị kéo lệch.

## 7. Điều kiện sử dụng
- Nhận chủ ([divine-weapons §1.1](../../systems/divine-weapons.md)): người nhận chủ đương nhiệm trao tay hoặc để di mệnh; khi người nhận chủ chết không chỉ định, Thương Tông làm nghi lễ "Phá Quân Thệ" trước toàn quân (7 ngày); sau Tân Ước, nếu Thương Tông không còn thì Thập Nhị Hội làm thay ([divine-weapons §5.1](../../systems/divine-weapons.md)).
- Chiến Đấu R8+; Cộng Minh R4+.
- Hợp nhất với võ hồn Khí – Lôi hoặc cơ chế Xung Phong (C11).

## 8. Nâng cấp và tiến hóa
Chỉ tiến hóa ở chí cực Hồn Triều ([power-balance §6](../../systems/power-balance.md)). Hướng dự kiến: giảm thời gian khởi thế và mở rộng Phá Trận thành một trận địa lôi. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở công/thủ thành (hạng 2, 146); **yếu** ở thám hiểm (hạng 11, 81). Điểm tổng hợp 100 (trung bình nhóm 100). Đấu đơn thắng trung bình 50,2%; thuận lợi nhất trước D04 Thiên Công Đỉnh (55/45), bất lợi nhất trước D02 Huyết Nguyệt Đao (39/61).
<!-- /sinh:xep-hang -->

Khắc chế trận pháp, tường và thuẫn; thua đối thủ áp sát liên tục hay cắt ngang lúc vận lực. Đòn chủ lực cần vận lực nên kém trước cơ quan và phục kích trong bí cảnh.

## 10. Vai trò trong cốt truyện
Biểu tượng của quân đội trung thành. Thương Tông cứu Tần Mặc ở [CH-01](../../main-story/chapter-01.md), và Phá Trận đánh vỡ lớp cuối của Cửu Trọng Cấm Trận ở [CH-08](../../main-story/chapter-08.md). Ở [CH-10](../../main-story/chapter-10.md), D03 do Mạnh Kình cầm.

## 11. Bí mật và tin đồn
Họ Mạnh lưu truyền nội bộ rằng nhát Phá Trận năm 1003 đã làm Vô Danh Cốt rơi. Đây là ngộ nhận: Vô Danh Cốt chưa từng được mang tới đài. Xung kích của cú đảo chiều đánh vỡ Thủ Cốt Điện và hút cốt xuống Vực trước khi đài bị phá ([WPN-D12](WPN-D12-vo-danh-cot.md) §3), nhưng Huyền Thuẫn giấu sự thật ấy tới khi Thạch Kiên công khai. Mạnh Hàn Sương tới Hội Nghị Thiên Công khi vẫn tin vào phần lỗi của tổ tiên mình, nên đã quyết ủng hộ phá Cấm Ước từ trước khi Thạch Kiên lên tiếng ([CH-08](../../main-story/chapter-08.md)).

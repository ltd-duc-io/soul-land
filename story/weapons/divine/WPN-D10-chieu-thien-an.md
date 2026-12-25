---
id: WPN-D10
type: weapon
name: Chiêu Thiên Ấn
tier: Thần-1
budget: 560
axes: {ST: 85, PT: 91, TD: 39, KC: 101, SS: 58, HT: 117, TH: 22}
special_cost: 80
drawback_refund: 33
style: "Chỉ huy"
kit:
  - {slot: special, name: "Thiên Mệnh Sở Quy", cd: 90, loyal: true, fx: [{t: buff, stat: dmg, p: 0.15, dur: 20, n: 6}, {t: buff, stat: def, p: 0.15, dur: 20, n: 6}, {t: debuff, p: 0.15, dur: 20, n: 3, oath: true}], text: "vùng 30 trượng, {0.dur} s: người cầm và đồng minh đã thề trung thành (tối đa {0.n} người được tính trọn) +{0.p%} sát thương và +{1.p%} phòng thủ; tối đa {2.n} kẻ địch từng mang thề ước với hoàng triều mà phản bội −{2.p%} mọi chỉ số"}
  - {slot: skill, name: "Ấn Trấn Sơn Hà", cd: 20, fx: [{t: dmg, m: 2, n: 4}, {t: cc, k: hard, s: 1.5, n: 4}], text: "ấn giáng xuống vùng 10 trượng, {0.m} đòn chuẩn, choáng tối đa {1.n} mục tiêu {1.s} s"}
  - {slot: skill, name: "Kim Ô Hiệu Lệnh", cd: 60, loyal: true, fx: [{t: tele, team: true}], text: "gọi tối đa 10 đồng minh trung thành về quanh người cầm (dịch chuyển ngắn ≤ 50 trượng)"}
  - {slot: skill, name: "Phong Tước", cd: 45, loyal: true, fx: [{t: ulGive, p: 0.2, dur: 15, team: true}], text: "đóng dấu lên một đồng minh trung thành, chuyển cho người đó {0.p%} UL của người cầm trong {0.dur} s"}
  - {slot: drawback, name: "Cô Vương", fx: [{t: loyalScale, alone: 0.4, full: 10}, {t: fallenDrain, p: 0.03, dur: 30, max: 5}], text: "đặc năng, *Kim Ô Hiệu Lệnh* và *Phong Tước* tỉ lệ với số người trung thành trong vùng: đủ hiệu lực khi ≥ {0.full} người, {0.alone%} khi một mình. Trong quần chiến, mỗi người trung thành gục trong vùng làm người cầm −{1.p%} UL trong {1.dur} s (tối đa {1.max} tầng)"}
element: Quang
form: ngọc ấn
forged: 0
origin_event: EVT-008
owners:
  - {owner: "Tiêu Thừa Thiên", from: 0, to: 95, note: "Minh Chủ Hội Thề Thập Nhị, người giữ cốt đầu tiên"}
  - {owner: "Tiêu Hành Viễn", from: 978, to: 1003, note: "hậu duệ Tiêu Thừa Thiên, cha của Tiêu Liệt; tử trận trên Cộng Minh Đài, truyền di mệnh cho con (con đường 2)"}
  - {owner: CHR-704, from: 1003, to: 1088, note: "Tiêu Liệt nhận chủ năm 1003 theo di mệnh của cha tử trận ở Kiếp Hoàn Nguyên (con đường 2); lập Đại Chiêu năm 1010"}
  - {owner: "Bạch Thanh Nhai", from: 1850, to: 1959, note: "Quốc sư nhận chủ thay hoàng đế"}
  - {owner: CHR-404, from: 1960, to: 2001, note: "Quốc sư Vân Hạc nhận chủ thay hoàng đế; còn sống nên liên kết không đứt khi hoàng đế băng hà; trao tay bằng ấn ký cho Chiêu Nguyệt ở buổi tổng động viên (2001.02)"}
  - {owner: CHR-004, from: 2001, to: null, attune: "2001-02", note: "Vân Hạc đồng ý trao bằng ấn ký (2001.02) và nàng đồng nhịp từ xa; nhận chủ trọn khi giành lại và chạm vào ấn trong trận, rồi giữ vị trí D10 (2001.03)"}
  - {owner: FAC-01, from: 1010, to: 1998, note: "quyền sở hữu hoàng triều; trước 1010 thuộc dòng Minh Chủ họ Tiêu"}
  - {owner: CHR-202, from: 1998, to: 2000, custody: true, note: "Lệ Thừa Chu chiếm giữ vật lý sau chính biến (1998.12); không nhận chủ được – liên kết vẫn thuộc Vân Hạc"}
  - {owner: FAC-02, from: 2000, to: 2001, anomaly: "Giáo chiếm giữ; cốt truyện giải quyết ở CH-10", note: "chiếm giữ, không nhận chủ được (Lệ Thừa Chu giao cho Giáo 2000.02; cưỡng ép vô ích vì Vân Hạc còn sống)"}
  - {owner: FAC-01, from: 2001, to: null, note: "quyền sở hữu hoàng triều được khôi phục"}
events: [EVT-008, EVT-013, EVT-015, EVT-018, EVT-113, EVT-123, EVT-128, EVT-129, EVT-130]
chapters: [CH-04, CH-08, CH-10]
summary: "Nguyên Cốt hình ngọc ấn của Đại Chiêu Hoàng Triều; cường hóa người đã thề trung thành, mạnh khi có thuộc hạ và yếu khi đơn độc; bị Lệ Thừa Chu chiếm rồi giao cho Giáo."
---

# WPN-D10 · Chiêu Thiên Ấn

> *"Ấn không tự có uy. Uy là của người cúi đầu trước ấn."* – Tiêu Thừa Thiên.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Ngọc ấn vuông cỡ nắm tay, núm hình kim ô; đáy khắc tám chữ thề của Hội Thề Thập Nhị |
| Thuộc tính | Quang |
| Thế lực sở hữu | [FAC-01 Đại Chiêu Hoàng Triều](../../factions/FAC-01-dai-chieu-hoang-trieu.md) |
| Người nhận chủ (HL 1998) | Quốc sư [Vân Hạc](../../characters/elders/CHR-404-van-hac.md), nhận chủ thay hoàng đế [Tiêu Hoằng](../../characters/leaders/CHR-310-tieu-hoang.md) |
| Người nhận chủ (từ 2001.03) | [Tiêu Chiêu Nguyệt](../../characters/protagonists/CHR-004-tieu-chieu-nguyet.md) |

## 2. Nguồn gốc
Rèn từ **xương hàm dưới** của Nguyên Linh, chiếc xương "nói", từng phát ra giấc mơ thành lời. Trong Cốt Tranh, người đứng gần nó thấy lời mình nói vang xa hơn và dễ được nghe theo hơn. Tiêu Thừa Thiên là người thuyết phục các thị tộc ngừng chiến, nên được bầu làm **Minh Chủ** và nhận cốt này. Ông chọn hình ấn: vật dùng để đóng dấu lời thề. Tám chữ dưới đáy ấn là lời thề Hội Thề: *"Mười hai chia đều, không ai đứng trên."*

## 3. Lịch sử
- **HL 0 – 95 · Tiêu Thừa Thiên.** Minh Chủ Hội Thề; ấn được dùng để đóng dấu các điều ước giữa các tông.
- **HL 1003 · Kiếp Hoàn Nguyên** ([EVT-013](../../world/timeline.md)). Người giữ ấn khi ấy, **Tiêu Hành Viễn** (cha của Tiêu Liệt), tử trận trên Cộng Minh Đài. Trước khi chết, ông truyền di mệnh cho con trai; [Tiêu Liệt](../../characters/historical/CHR-704-tieu-liet.md), 28 tuổi, chạm vào ấn và nhận chủ ngay trên đài ([divine-weapons §1.1](../../systems/divine-weapons.md), con đường 2), ban đầu chỉ ở chế độ Cộng Minh. Ông dùng ấn đóng dấu **Cấm Ước Thập Nhị** ([EVT-015](../../world/timeline.md)), rồi thống nhất Trung Nguyên và lập Đại Chiêu ([EVT-018](../../world/timeline.md)). Từ đây ấn trở thành **quốc tỷ**.
- **Lệ Quốc sư.** Từ thế kỷ XII HL, các hoàng đế hiếm khi đạt R8, nên triều đình lập lệ để **Quốc sư** nhận chủ thay hoàng đế; hoàng đế giữ quyền sở hữu và quyền ra lệnh.
- **HL 1850 – 1959 · Quốc sư Bạch Thanh Nhai.** Thầy của Vân Hạc.
- **HL 1960 → 2001 · Quốc sư Vân Hạc.** Trong chính biến 1998.12 ([EVT-113](../../world/timeline.md)), Lệ Thừa Chu chiếm ấn ở Thái Miếu. Vân Hạc đã biết hắn nhắm vào ấn, nhưng theo lời thề phải có chiếu mới được dời; hoàng đế hẹn hạ chiếu vào sáng hôm sau thì chết trong đêm. Cảm được ấn bị nhấc khỏi bệ, Vân Hạc chọn đưa Chiêu Nguyệt ra. Không nhận chủ được, Lệ Thừa Chu dùng ấn như **con tin chính danh**: ai giữ quốc tỷ thì có quyền ban chiếu. Tháng 2 năm 2000, trước khi Chiêu Kinh thất thủ ([EVT-123](../../world/timeline.md)), y giao ấn cho Hoàn Nguyên Giáo. Giáo tin liên kết đã đứt theo cái chết của hoàng đế và tiến hành cưỡng ép kiểu Thái Hằng tới tận 2001.03, nhưng vô ích: người nhận chủ thật là Vân Hạc, và ông còn sống ([divine-weapons §1.1](../../systems/divine-weapons.md)).
- **HL 2001 → · Tiêu Chiêu Nguyệt.** Ở buổi tổng động viên tháng 2/2001, Vân Hạc trao tay nhận chủ cho Chiêu Nguyệt bằng ấn ký, dù ấn còn trong tay Giáo; nàng đồng nhịp với ấn từ xa suốt hơn 30 ngày. Trong trận, nhóm trẻ giành lại ấn tại Cộng Minh Đài và nàng giữ vị trí D10 ([EVT-129](../../world/timeline.md)). Sau Tân Ước ([EVT-130](../../world/timeline.md)), nàng là hoàng đế đầu tiên từ thời Tiêu Liệt tự mình nhận chủ quốc tỷ.

## 4. Thế lực sở hữu
FAC-01 từ HL 1010. Trước đó ấn thuộc dòng Minh Chủ họ Tiêu. Ấn đặt ở **Thái Miếu** trong Thái Cực Cung. Mọi sắc phong tông môn đều phải có dấu ấn này cho tới khi Thập Nhị Hội thay thế Sắc Phong.

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: HT 117 (hạng 2/12). Trục lớn nhất chiếm 20,9% ngân sách (trần 35%). Chi phí đặc năng 80 (hạng 9/12), hoàn trả nhược điểm 33.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Thiên Mệnh Sở Quy** (hồi 90 s): vùng 30 trượng, 20 s: người cầm và đồng minh đã thề trung thành (tối đa 6 người được tính trọn) +15% sát thương và +15% phòng thủ; tối đa 3 kẻ địch từng mang thề ước với hoàng triều mà phản bội −15% mọi chỉ số.

**Nhược điểm – Cô Vương:** đặc năng, *Kim Ô Hiệu Lệnh* và *Phong Tước* tỉ lệ với số người trung thành trong vùng: đủ hiệu lực khi ≥ 10 người, 40% khi một mình. Trong quần chiến, mỗi người trung thành gục trong vùng làm người cầm −3% UL trong 30 s (tối đa 5 tầng).

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Ấn Trấn Sơn Hà* (hồi 20 s): ấn giáng xuống vùng 10 trượng, 2 đòn chuẩn, choáng tối đa 4 mục tiêu 1,5 s.
- *Kim Ô Hiệu Lệnh* (hồi 60 s): gọi tối đa 10 đồng minh trung thành về quanh người cầm (dịch chuyển ngắn ≤ 50 trượng).
- *Phong Tước* (hồi 45 s): đóng dấu lên một đồng minh trung thành, chuyển cho người đó 20% UL của người cầm trong 15 s.
<!-- /sinh:kit -->

Đồng minh "đã thề trung thành" là người thề với người cầm hoặc với hoàng triều; thề ước với hoàng triều gồm sắc phong, quân lệnh, tước vị. Vương mất thần dân thì ấn cũng nặng đi: đó là lý do Cô Vương phạt người cầm khi thuộc hạ gục ngã.

**Chế độ Cộng Minh:** cảm nhận lời thề còn hiệu lực hay đã bị phá giữa các bên. Trong nghi thức, D10 là **lời thề của trận**: "đóng dấu" sự đồng thuận của 12 người cầm, không ai rút ra giữa chừng được.

## 7. Điều kiện sử dụng
- Nhận chủ theo [divine-weapons §1.1](../../systems/divine-weapons.md): người nhận chủ đương nhiệm (hoàng đế hoặc Quốc sư) trao tay hay để di mệnh, hoặc nghi lễ của hoàng triều (7 ngày) khi người nhận chủ chết không chỉ định; sau Tân Ước, nếu hoàng triều không còn thì Thập Nhị Hội làm thay ([divine-weapons §5.1](../../systems/divine-weapons.md)). Theo lệ triều đình, chỉ người huyết thống Tiêu hoặc Quốc sư được phong; đó là lệ, không phải điều kiện của cốt.
- **Điều kiện thực tế:** "đã thề trung thành" nghĩa là đã làm **lễ Thệ Ấn** (một ngày, trước ấn hoặc trước người cầm). Quân đội hoàng triều, cận vệ và đệ tử tông của người cầm thường đã thề; đồng minh ngẫu nhiên, lính đánh thuê, người của tông khác thì chưa. Đội 5 người (người cầm và 4 người đã thề) chỉ cho khoảng 64% hiệu lực đặc năng; cần 10 người đã thề mới trọn.
- **Khi thiếu người trung thành:** người cầm chơi như một hộ vệ khống chế (PT, *Ấn Trấn Sơn Hà*), đặc năng còn 40%. Kim Ô Hiệu Lệnh và Phong Tước vô dụng khi đơn độc.
- Chiến Đấu R8+; Cộng Minh R4+.
- Hợp nhất với võ hồn cơ chế Cộng Hưởng (C08).

## 8. Nâng cấp và tiến hóa
Chỉ tiến hóa ở chí cực Hồn Triều. Hướng dự kiến: lời thề với Thập Nhị Hội cũng được tính, mở rộng Thiên Mệnh Sở Quy ra toàn liên minh. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở quần chiến (hạng 3, 121), đánh boss (hạng 2, 108); **yếu** ở truy kích/đào thoát (hạng 10, 78). Điểm tổng hợp 98,8 (trung bình nhóm 100). Đấu đơn thắng trung bình 50%; thuận lợi nhất trước D01 Thiên Phong Kiếm (56/44), bất lợi nhất trước D03 Phá Quân Kích (46/54).
<!-- /sinh:xep-hang -->

Một mình thì đặc năng chỉ còn một phần hiệu lực (Cô Vương), nhưng vẫn đấu đơn ngang nhóm nhờ PT và *Ấn Trấn Sơn Hà*. Mạnh nhất khi có đông thuộc hạ trung thành.

## 10. Vai trò trong cốt truyện
Biểu tượng chính danh. Cướp ấn là cách Lệ Thừa Chu biến cuộc chính biến thành "hợp pháp" ở [CH-04](../../main-story/chapter-04.md). Mất ấn khiến Chiêu Nguyệt phải giành lại kinh đô mà không có quốc tỷ ở [CH-08](../../main-story/chapter-08.md). Nhận chủ ấn ở [CH-10](../../main-story/chapter-10.md) là lễ đăng cơ thật sự của nàng.

## 11. Bí mật và tin đồn
Hiệu lực trừng phạt kẻ phản thề của ấn **không** tác động lên Lệ Thừa Chu khi y cầm nó, vì y không nhận chủ. Khi Chiêu Nguyệt cầm ấn ở CH-10, nàng mới ở R4 nên chỉ dùng chế độ Cộng Minh: hiệu lực ấy không mở ra trong trận. Nó chỉ trở lại khi nàng, hoặc người kế, đạt R8.

---
id: WPN-D06
type: weapon
name: Huyền Quy Thuẫn
tier: Thần-1
budget: 560
axes: {ST: 29, PT: 187, TD: 33, KC: 71, SS: 119, HT: 41, TH: 20}
special_cost: 84
drawback_refund: 24
style: "Phòng thủ"
kit:
  - {slot: special, name: "Huyền Quy Phản Trấn", cd: 60, fx: [{t: reflect, p: 0.3, dur: 8}, {t: shieldFromHits, p: 0.2, dur: 8, n: 4, team: true}], text: "trong {0.dur} s, phản {0.p%} sát thương nhận vào và chuyển {1.p%} thành khiên cho tối đa {1.n} đồng minh sau lưng (quạt 120°, 10 trượng)"}
  - {slot: skill, name: "Huyền Vũ Trấn Thủy", cd: 15, fx: [{t: dmg, m: 1.5, n: 4}, {t: cc, k: knock, s: 0.8, n: 4}, {t: cc, k: slow, s: 3, n: 4}], text: "đập thuẫn tạo sóng nước – đá 8 trượng, {0.m} đòn chuẩn, hất lùi {1.s} s và làm chậm {2.s} s tối đa {0.n} mục tiêu"}
  - {slot: skill, name: "Bách Lý Quy Bích", cd: 45, fx: [{t: wall, s: 10, big: true}], text: "tường mai rùa dài 30 trượng, tồn tại {0.s} s, chặn mọi đạn không mang nhãn Phá Áp"}
  - {slot: skill, name: "Khiêu Chiến Chi Mai", cd: 30, fx: [{t: cc, k: taunt, s: 4, n: 5, team: true}], text: "buộc tối đa {0.n} địch nhắm vào người cầm {0.s} s"}
  - {slot: drawback, name: "Trọng Như Sơn", fx: [{t: slowSelf, p: 0.3}], text: "tốc độ di chuyển −{0.p%}; không Hư Bộ quá 50 trượng"}
element: "Thủy/Thổ"
form: thuẫn
forged: 0
origin_event: EVT-008
owners:
  - {owner: "Thạch Thủ Chân", from: 0, to: 110, note: "người giữ cốt đầu tiên, lập SEC-06, nhận trách nhiệm niêm phong Vô Danh Cốt; năm 110 trao tay (con đường 1) cho người kế; mất năm 212"}
  - {owner: "Thạch Bàn Vân", from: 941, to: 1003, note: "Tông chủ thời Kiếp Hoàn Nguyên; chết vì kiệt lực khi chắn xung kích cho liên quân trên Cộng Minh Đài"}
  - {owner: CHR-306, from: 1880, to: 1999, note: "Tông chủ; truyền di mệnh cho Thạch Kiên rồi tử trận khi Huyền Thuẫn Tông thất thủ (EVT-120)"}
  - {owner: CHR-102, from: 2001, to: null, attune: "2001-02", note: "người kế theo di mệnh của Thạch Trấn Nhạc; chạm vào thuẫn là nhận chủ khi đoạt lại tại Cộng Minh Đài (2001.03)"}
  - {owner: SEC-06, from: 0, to: 1999, note: "quyền sở hữu tông môn"}
  - {owner: FAC-02, from: 1999, to: 2001, anomaly: "Giáo cướp cốt; cốt truyện giải quyết ở CH-10", note: "chiếm giữ, không nhận chủ được (cưỡng ép Thái Hằng thất bại vì di mệnh của Thạch Trấn Nhạc còn hiệu lực)"}
  - {owner: SEC-06, from: 2001, to: null, note: "quyền sở hữu tông môn được khôi phục"}
events: [EVT-008, EVT-012, EVT-013, EVT-120, EVT-122, EVT-128, EVT-129]
chapters: [CH-07, CH-08, CH-10]
summary: "Nguyên Cốt hình thuẫn của Huyền Thuẫn Tông; phòng thủ chạm trần 35%, phản chấn và chia khiên; bị Hoàn Nguyên Giáo cướp năm 1999."
---

# WPN-D06 · Huyền Quy Thuẫn

> *"Thuẫn không để thắng. Thuẫn để người phía sau còn sống mà thắng."* – môn huấn của Huyền Thuẫn Tông.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Thuẫn lớn hình mai rùa, cao bằng người; mặt ngoài nổi 13 ô vân lục giác như mai Huyền Quy |
| Thuộc tính | Thủy / Thổ |
| Tông môn sở hữu | [SEC-06 Huyền Thuẫn Tông](../../factions/SEC-06-huyen-thuan-tong.md) |
| Người nhận chủ (HL 1998) | [Thạch Trấn Nhạc](../../characters/leaders/CHR-306-thach-tran-nhac.md) |
| Người nhận chủ (từ 2001.03) | [Thạch Kiên](../../characters/supporting/CHR-102-thach-kien.md) |

## 2. Nguồn gốc
Rèn từ **xương bả vai trái** của Nguyên Linh, chiếc xương phẳng và rộng nhất, che sau lưng trái tim. Thạch Thủ Chân là thủ lĩnh một thị tộc giữ đèo ở Cốt Sơn. Ông chọn hình thuẫn vì "xương này vốn đã che cho tim". Hội Thề giao cho ông thêm nhiệm vụ niêm phong đại cốt thứ 12, vì ở chí cực HL −1, chính ông là người chịu được tiếng gọi để mang nó ra khỏi miệng Vực.

## 3. Lịch sử
- **HL 0 – 110 · Thạch Thủ Chân.** Lập Huyền Thuẫn Tông tại Trấn Nhạc Sơn, xây **Thủ Cốt Điện** để niêm phong Vô Danh Cốt. Năm 110, ông trao tay (con đường 1, [divine-weapons §1.1](../../systems/divine-weapons.md)) cho người kế; ông mất năm 212.
- **HL 941 – 1003 · Thạch Bàn Vân.** Trong Hồn Triều HL 1000 ([EVT-012](../../world/timeline.md)), ông mang D06 tới nghi thức. Vô Danh Cốt vẫn ở lại Thủ Cốt Điện cùng các đệ tử canh giữ, vì theo kế hoạch của Thái Hằng nó chỉ được đưa xuống ở khoảnh khắc cuối. Khi Mặc Vô Cực đảo chiều cộng minh ([EVT-013](../../world/timeline.md)), xung kích lan dọc đại cốt Cốt Sơn, đánh vỡ Thủ Cốt Điện và hút D12 xuống Vực. Bàn Vân lúc ấy đang dùng Huyền Quy Thuẫn chắn xung kích cho liên quân trên Cộng Minh Đài, nên không về kịp. Ông chết vì kiệt lực. Năm 1004, cùng lúc ký Phần Thư Lệnh, bản ghi chính thức của tông viết rằng "**Vô Danh Cốt bị nghịch tông Thái Hằng cướp mất**" ([SEC-06](../../factions/SEC-06-huyen-thuan-tong.md)). Đó là lời nói dối nền móng và **nỗi nhục 1 000 năm** của Huyền Thuẫn.
- **HL 1880 → 1999 · Thạch Trấn Nhạc.** Hồn Danh *Trấn Nhạc Thuẫn Tôn*, người có PT cao nhất đại lục. Năm 1999.09, Vô Tướng, Ách và Hạ Hầu Tranh tấn công Trấn Nhạc Sơn ([EVT-120](../../world/timeline.md)). Đoạn Hoàn của Diệt Hồn Liêm mỗi lần chỉ phong ấn **một hồn kỹ** của ông, xoay vòng suốt nửa đêm, trong khi Lĩnh Vực của Ách quấy nhiễu khiên phản chấn. Đặc năng của thuẫn không bị khóa; thuẫn vô hiệu vì Trấn Nhạc **kiệt lực**, không còn hồn lực để giữ. Ông đánh sập cửa ngoài, và trong lúc Giáo phá đá, truyền **di mệnh** cho cháu nội Thạch Kiên ([divine-weapons §1.1](../../systems/divine-weapons.md), con đường 2). Trấn Nhạc tử trận, thuẫn bị cướp.
- **HL 1999 – 2001 · trong tay Hoàn Nguyên Giáo.** Ách cố cưỡng ép nhận chủ kiểu Thái Hằng suốt 18 tháng. Giáo không biết có di mệnh, vì Tô Vấn nói rằng họ tới muộn. Vì người kế theo di mệnh còn sống, thuẫn "đóng mai" và nghi thức thất bại dù kéo dài bao lâu ([divine-weapons §1.1](../../systems/divine-weapons.md)). Giáo chỉ dùng được thuẫn như một cốt **hiện diện** trong vòng đảo chiều, vốn không cần người nhận chủ ([divine-weapons §1.2](../../systems/divine-weapons.md)).
- **HL 2001 → · Thạch Kiên.** Nhóm trẻ đoạt lại thuẫn tại Cộng Minh Đài ([EVT-128](../../world/timeline.md)). Là người kế theo di mệnh, Kiên chạm vào thuẫn là nhận chủ (con đường 2) và giữ vị trí D06 ([EVT-129](../../world/timeline.md)).

## 4. Tông môn sở hữu
SEC-06 từ HL 0, gián đoạn 1999.09 – 2001.03. Ở [CH-08](../../main-story/chapter-08.md), Thạch Kiên công khai việc tông đã mất cả D06 lẫn D12 (D12 từ năm 1003) tại Hội Nghị Thiên Công ([EVT-122](../../world/timeline.md)).

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: PT 187 (hạng 1/12), SS 119 (hạng 2/12). Trục thấp: ST 29 (hạng 12/12), TĐ 33 (hạng 11/12). Trục lớn nhất chiếm 33,4% ngân sách (trần 35%). Chi phí đặc năng 84 (hạng 7/12), hoàn trả nhược điểm 24.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Huyền Quy Phản Trấn** (hồi 60 s): trong 8 s, phản 30% sát thương nhận vào và chuyển 20% thành khiên cho tối đa 4 đồng minh sau lưng (quạt 120°, 10 trượng).

**Nhược điểm – Trọng Như Sơn:** tốc độ di chuyển −30%; không Hư Bộ quá 50 trượng.

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Huyền Vũ Trấn Thủy* (hồi 15 s): đập thuẫn tạo sóng nước – đá 8 trượng, 1,5 đòn chuẩn, hất lùi 0,8 s và làm chậm 3 s tối đa 4 mục tiêu.
- *Bách Lý Quy Bích* (hồi 45 s): tường mai rùa dài 30 trượng, tồn tại 10 s, chặn mọi đạn không mang nhãn Phá Áp.
- *Khiêu Chiến Chi Mai* (hồi 30 s): buộc tối đa 5 địch nhắm vào người cầm 4 s.
<!-- /sinh:kit -->

Thuẫn là cốt rộng nhất và nặng chỉ sau Phá Quân Kích: Luật Đồng Lượng dồn cốt tủy vào độ bền, nên người cầm phải trả bằng tốc độ.

**Chế độ Cộng Minh:** che chắn dòng cộng minh khỏi nhiễu loạn bên ngoài. Trong nghi thức, D06 là **vỏ bọc** của trận.

## 7. Điều kiện sử dụng
- Nhận chủ theo [divine-weapons §1.1](../../systems/divine-weapons.md): người nhận chủ đương nhiệm trao tay hoặc để di mệnh; khi người nhận chủ chết không chỉ định, Huyền Thuẫn Tông làm nghi lễ nhận chủ của mình (7 ngày); sau Tân Ước, nếu Huyền Thuẫn Tông không còn thì Thập Nhị Hội làm thay ([divine-weapons §5.1](../../systems/divine-weapons.md)). Không có khóa huyết thống.
- Chiến Đấu R8+; Cộng Minh R4+.
- Hợp nhất với võ hồn cơ chế Phản Chấn (C06).

## 8. Nâng cấp và tiến hóa
Chỉ tiến hóa ở chí cực Hồn Triều. Hướng dự kiến: khiên lan rộng toàn đội, đổi một phần PT thành HT. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở công/thủ thành (hạng 1, 155); **yếu** ở truy kích/đào thoát (hạng 11, 68). Điểm tổng hợp 98 (trung bình nhóm 100). Đấu đơn thắng trung bình 50,7%; thuận lợi nhất trước D02 Huyết Nguyệt Đao (61/39), bất lợi nhất trước D04 Thiên Công Đỉnh (43/57).
<!-- /sinh:xep-hang -->

Khắc chế Huyết Nguyệt Đao và Thiên Phong Kiếm; thua Thiên Công Đỉnh và Phá Quân Kích (Phá Trận bỏ qua phòng thủ và phá tường). Chậm nên dễ bị thả diều. Diệt Hồn Liêm không khắc chế tuyệt đối vì Đoạn Hoàn chỉ khóa hồn kỹ, không khóa đặc năng thuẫn.

## 10. Vai trò trong cốt truyện
Bị cướp ở [CH-07](../../main-story/chapter-07.md) (TP5, phe chính nghĩa thua thật sự). Trung tâm của sự chuộc lỗi của Thạch Kiên. Được đoạt lại ở [CH-10](../../main-story/chapter-10.md).

## 11. Bí mật và tin đồn
Ô vân thứ 13 trên mặt thuẫn là một dấu ấn trống. Đó từng là "khóa" nối D06 với Vô Danh Cốt, để thuẫn luôn cảm ứng được cốt thứ 12. Từ năm 1003, ô này lạnh. Năm 1983, nó nóng lên trong một đêm (Bắc Cương Địa Chấn, [EVT-024](../../world/timeline.md)), và Thạch Trấn Nhạc hiểu rằng nút chặn dưới Vực vừa lung lay. Ông chỉ ghi vào nhật ký, vì nói ra là lộ chuyện năm 1003.

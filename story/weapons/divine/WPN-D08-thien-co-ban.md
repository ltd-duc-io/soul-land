---
id: WPN-D08
type: weapon
name: Thiên Cơ Bàn
tier: Thần-1
budget: 560
axes: {ST: 86, PT: 85, TD: 45, KC: 158, SS: 37, HT: 39, TH: 45}
special_cost: 92
drawback_refund: 27
style: "Khống chế địa hình"
kit:
  - {slot: special, name: "Thiên Cơ Biến Trận", cd: 120, fx: [{t: cc, k: hard, s: 6, n: 5}, {t: cc, k: slow, s: 30, n: 5}, {t: misdirect, p: 0.2, dur: 20, n: 5}, {t: dmg, m: 6, n: 5}, {t: breakStruct, shieldOnly: true}], text: "khắc sẵn 3 trận, đổi qua lại (8 s / lần) trên vùng 20 trượng trong tối đa 60 s. Tổng hiệu lực mỗi chu kỳ lên tối đa {0.n} địch: *Khốn Trận* giam {0.s} s và làm chậm 40% trong {1.s} s; *Mê Trận* {2.p%} đánh nhầm trong {2.dur} s; *Sát Trận* {3.m} đòn chuẩn và phá khiên (không phá trận pháp)"}
  - {slot: skill, name: "Bát Môn Tỏa", cd: 25, fx: [{t: cc, k: hard, s: 2}], text: "đóng 8 hướng quanh một mục tiêu, khóa Hư Bộ và lướt {0.s} s"}
  - {slot: skill, name: "Tinh Đồ Chỉ Lộ", cd: 60, fx: [{t: buff, stat: dmg, p: 0.1, dur: 15, n: 5}, {t: sense, v: 8}], text: "toàn đội (tối đa {0.n}) +{0.p%} sát thương {0.dur} s, thấy đường an toàn và điểm yếu trận địch"}
  - {slot: skill, name: "Thiên Cơ Phản Chiếu", cd: 45, fx: [{t: ccReflect}], text: "trả một hồn kỹ khống chế nhắm vào đồng minh trong trận về người dùng"}
  - {slot: drawback, name: "Bố Trận Cần Thời", fx: [{t: setup, s: 10, ambush: 0.3, dur: 20}], text: "lần bố trí đầu cần {0.s} s đứng yên khắc trận, không ra đòn; bị phục kích thì phải khắc trận giữa giao tranh và trận chỉ còn {0.ambush%} hiệu lực trong {0.dur} s đầu"}
element: "Quang/Thổ"
form: trận bàn
forged: 0
origin_event: EVT-008
owners:
  - {owner: "Cơ Vô Lượng", from: 0, to: 80, note: "mưu sĩ, người giữ cốt đầu tiên"}
  - {owner: "Cơ Tử Hành", from: 962, to: 1008, note: "gia chủ họ Cơ thời Kiếp Hoàn Nguyên; che giấu Mặc Ẩn"}
  - {owner: "Cơ Uyển", from: 1008, to: 1069, note: "con gái Cơ Tử Hành, vợ Mặc Ẩn; đồng sáng lập Thiên Cơ Lâu"}
  - {owner: CHR-308, from: 1900, to: 2001, note: "Lâu chủ đương nhiệm"}
  - {owner: CHR-101, from: 2001, to: null, attune: "2001-02", note: "Lâu chủ trao tay ở buổi tổng động viên (2001.02), lấy lại họ Mặc; theo Tân Ước, người giữ D08 không kiêm ghế người dẫn"}
  - {owner: SEC-08, from: 1010, to: null, note: "quyền sở hữu tông môn; trước 1010 thuộc gia tộc Cơ"}
events: [EVT-008, EVT-013, EVT-017, EVT-107, EVT-121, EVT-129]
chapters: [CH-02, CH-07, CH-10]
summary: "Nguyên Cốt hình trận bàn của Thiên Cơ Lâu; bố trí trước ba trận pháp và đổi qua lại, mạnh nhất khi có chuẩn bị, yếu khi bị phục kích."
---

# WPN-D08 · Thiên Cơ Bàn

> *"Trận thắng trước khi kiếm rút."* – khắc trên vành trận bàn.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Trận bàn tròn đường kính hai gang, 8 vòng đồng tâm xoay độc lập, khắc tinh đồ và bát quái; mặt sau là cốt trắng nguyên vẹn |
| Thuộc tính | Quang / Thổ |
| Tông môn sở hữu | [SEC-08 Thiên Cơ Lâu](../../factions/SEC-08-thien-co-lau.md) |
| Người nhận chủ (HL 1998) | [Cơ Huyền](../../characters/leaders/CHR-308-co-huyen.md) |
| Người nhận chủ (từ 2001.02) | [Tô Vấn (Mặc Vấn)](../../characters/supporting/CHR-101-to-van.md) |

## 2. Nguồn gốc
Rèn từ **xương ức** của Nguyên Linh, tấm xương phẳng ở chính giữa lồng ngực, nơi các xương sườn quy tụ. Trong Cốt Tranh, mọi đường địa mạch quanh khúc xương này đều uốn theo hình nan quạt. Cơ Vô Lượng là mưu sĩ đã vẽ phương án chia đất cho Hội Thề: các thị tộc buông cốt thì được đất. Ông không nhận phần nào cho họ Cơ, nên các bên chịu để ông giữ một cốt. Ông chọn hình trận bàn: "xương này là nơi mọi đường gặp nhau, thì phải là nơi tính mọi đường".

## 3. Lịch sử
- **HL 0 – 80 · Cơ Vô Lượng.** Gia tộc Cơ là mưu sĩ lang thang, phục vụ nhiều thế lực, không lập tông. Ông là bạn thân của Mặc Sơ (Thái Hằng) và hỗ trợ ông thiết kế 12 nút của Cộng Minh Đài (mười một góc và tâm đài).
- **HL 962 – 1008 · Cơ Tử Hành.** Giữ vị trí D08 trong nghi thức HL 1000 ([EVT-013](../../world/timeline.md)); khi cộng minh đảo chiều, ông đưa người họ Cơ rút khỏi đài, không tham chiến. Khi liên quân truy sát tàn dư Thái Hằng, ông dùng trận bàn giấu **Mặc Ẩn**, một đệ tử ngoại môn Thái Hằng, trong mê trận suốt 40 ngày.
- **HL 1008 – 1069 · Cơ Uyển.** Kết hôn với Mặc Ẩn. Năm 1010, hai người lập Thiên Cơ Lâu ([EVT-017](../../world/timeline.md)). Từ đó mọi Lâu chủ đều mang dòng máu Mặc và giữ truyền khẩu về nghi thức.
- **HL 1900 → 2001 · Cơ Huyền.** Hồn Danh *Thiên Cơ Tinh Tôn*. Năm 1998, bà công bố tiền triệu Hồn Triều ([EVT-107](../../world/timeline.md)) bằng phép thôi diễn trên trận bàn. Ở [CH-07](../../main-story/chapter-07.md), bà kể riêng thân phận dòng Mặc cho Tần Mặc, Tô Vấn và Thạch Kiên ([EVT-121](../../world/timeline.md)); ở [CH-08](../../main-story/chapter-08.md), bà công khai trước Hội Nghị ([EVT-122](../../world/timeline.md)).
- **HL 2001 → · Tô Vấn.** Cơ Huyền trao tay ở buổi tổng động viên tháng 2/2001 để Tô Vấn giữ vị trí D08 ([EVT-129](../../world/timeline.md)); anh lấy lại họ Mặc. Theo Tân Ước, người giữ D08 không được kiêm người dẫn ([divine-weapons §5.2](../../systems/divine-weapons.md)).

## 4. Tông môn sở hữu
Gia tộc Cơ từ HL 0; SEC-08 từ HL 1010. Trận bàn đặt trên tầng cao nhất của tòa lâu chính ở Vạn Tượng Thành. Tám vòng trận bàn được nối với Lâu Bảng.

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: KC 158 (hạng 1/12). Trục lớn nhất chiếm 28,2% ngân sách (trần 35%). Chi phí đặc năng 92 (hạng 6/12), hoàn trả nhược điểm 27.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Thiên Cơ Biến Trận** (hồi 120 s): khắc sẵn 3 trận, đổi qua lại (8 s / lần) trên vùng 20 trượng trong tối đa 60 s. Tổng hiệu lực mỗi chu kỳ lên tối đa 5 địch: *Khốn Trận* giam 6 s và làm chậm 40% trong 30 s; *Mê Trận* 20% đánh nhầm trong 20 s; *Sát Trận* 6 đòn chuẩn và phá khiên (không phá trận pháp).

**Nhược điểm – Bố Trận Cần Thời:** lần bố trí đầu cần 10 s đứng yên khắc trận, không ra đòn; bị phục kích thì phải khắc trận giữa giao tranh và trận chỉ còn 30% hiệu lực trong 20 s đầu.

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Bát Môn Tỏa* (hồi 25 s): đóng 8 hướng quanh một mục tiêu, khóa Hư Bộ và lướt 2 s.
- *Tinh Đồ Chỉ Lộ* (hồi 60 s): toàn đội (tối đa 5) +10% sát thương 15 s, thấy đường an toàn và điểm yếu trận địch.
- *Thiên Cơ Phản Chiếu* (hồi 45 s): trả một hồn kỹ khống chế nhắm vào đồng minh trong trận về người dùng.
<!-- /sinh:kit -->

*Mê Trận* còn đảo phương hướng và giả hình; trận bị phục kích nghĩa là trận chưa bố trí khi giao chiến bắt đầu.

**Chế độ Cộng Minh:** tính được vị trí của các cốt khác khi chúng cộng minh. Trong nghi thức, D08 **vẽ hình học của trận**: xác định mười một góc đứng và tâm đài chuẩn xác trên Cộng Minh Đài.

## 7. Điều kiện sử dụng
- Nhận chủ theo [divine-weapons §1.1](../../systems/divine-weapons.md): người nhận chủ đương nhiệm trao tay hoặc để di mệnh; khi người nhận chủ chết không chỉ định, Thiên Cơ Lâu làm nghi lễ nhận chủ của mình (7 ngày); sau Tân Ước, nếu Thiên Cơ Lâu không còn thì Thập Nhị Hội làm thay ([divine-weapons §5.1](../../systems/divine-weapons.md)). Lệ ngầm của Lâu chọn người dòng Mặc là lệ nội bộ, không phải điều kiện của cốt.
- Sau Tân Ước, dòng Mặc không giữ đặc quyền nào với ghế người dẫn, D11 hay D12 ([divine-weapons §5.2](../../systems/divine-weapons.md)).
- Chiến Đấu R8+; Cộng Minh R4+.
- Hợp nhất với võ hồn cơ chế Thôi Diễn (C13) hoặc Đánh Dấu (C03).

## 8. Nâng cấp và tiến hóa
Chỉ tiến hóa ở chí cực Hồn Triều. Hướng dự kiến: khắc tới 5 trận và rút ngắn thời gian bố trận. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở đấu đơn (hạng 3, 102); **yếu** ở đánh boss (hạng 10, 93). Điểm tổng hợp 97 (trung bình nhóm 100). Đấu đơn thắng trung bình 51,1%; thuận lợi nhất trước D01 Thiên Phong Kiếm (56/44), bất lợi nhất trước D06 Huyền Quy Thuẫn (47/53).
<!-- /sinh:xep-hang -->

Khống chế dày và *Bát Môn Tỏa* giúp đấu đơn. Trong quần chiến, trận vùng làm yếu cả đội hình địch nên đạt mức khá, miễn là kịp bố trận; bị phục kích thì mất hẳn nhịp đầu trận. Boss gần như miễn khống chế nên đánh boss yếu.

## 10. Vai trò trong cốt truyện
Thiên Cơ Bàn là "mắt" của Thiên Cơ Lâu. Lời tiên báo Hồn Triều của nó mở đầu [CH-02](../../main-story/chapter-02.md). Ở [CH-07](../../main-story/chapter-07.md), cái bẫy Cơ Huyền dựng cho Giáo bằng trận bàn thất bại, vì Giáo biết trước. Đó là gốc của nghi ngờ đối với Tô Vấn.

## 11. Bí mật và tin đồn
Mặt sau trận bàn khắc **sơ đồ gốc của Cộng Minh Đài** do Cơ Vô Lượng vẽ cùng Mặc Sơ. Phần Thư Lệnh đốt mọi bản vẽ, nhưng không ai nghĩ tới việc lật một Nguyên Cốt lên xem. Đây là mảnh tri thức thứ hai của nghi thức, cùng với truyền khẩu của dòng Mặc.

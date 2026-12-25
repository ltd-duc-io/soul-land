---
id: WPN-D04
type: weapon
name: Thiên Công Đỉnh
tier: Thần-1
budget: 560
axes: {ST: 74, PT: 114, TD: 20, KC: 71, SS: 64, HT: 118, TH: 3}
special_cost: 118
drawback_refund: 22
style: "Hỗ trợ, phòng tuyến"
kit:
  - {slot: special, name: "Đỉnh Luyện Vạn Vật", cd: 45, fx: [{t: absorb, s: 8}, {t: buff, stat: dmg, p: 0.12, dur: 20, n: 5}], text: "mở nắp {0.s} s, hút đạn, ám khí và hồn kỹ **tầm xa** trong 12 trượng phía trước; luyện thành +{1.p%} sát thương cho tối đa {1.n} đồng minh trong {1.dur} s"}
  - {slot: skill, name: "Địa Hỏa Phún Trào", cd: 20, fx: [{t: dmg, m: 3, n: 3}], text: "cột lửa hình nón 10 trượng, {0.m} đòn chuẩn, tối đa {0.n} mục tiêu"}
  - {slot: skill, name: "Tam Túc Trấn Địa", cd: 30, fx: [{t: wall, s: 6}, {t: shield, p: 0.03, dur: 6, n: 4}], text: "ba chân đỉnh cắm xuống tạo khiên lửa bán kính 6 trượng chặn đạn {0.s} s, giáp {1.p%} sinh lực cho tối đa {1.n} người"}
  - {slot: skill, name: "Khôi Lỗi Luyện Thành", cd: 60, fx: [{t: summon, c: 2, pw: 0.12, dur: 30}], text: "luyện {0.c} khôi lỗi lửa, mỗi con ≈ {0.pw%} chiến lực người cầm, tồn tại {0.dur} s"}
  - {slot: drawback, name: "Định Đỉnh", fx: [{t: immobile}], text: "khi đặc năng hoặc *Tam Túc Trấn Địa* đang hoạt động, người cầm không di chuyển được"}
element: Hỏa
form: đỉnh
forged: 0
origin_event: EVT-008
owners:
  - {owner: CHR-702, from: 0, to: 141, note: "Công Dã Tử – người rèn Thập Nhị Nguyên Cốt, tự giữ cốt thứ tư làm lò"}
  - {owner: "Công Dã Minh", from: 962, to: 1030, note: "Phủ chủ thời Kiếp Hoàn Nguyên; chủ nhà của lễ ký Cấm Ước tại Thiên Công Thành"}
  - {owner: CHR-304, from: 1935, to: 2001, note: "Phủ chủ đương nhiệm"}
  - {owner: CHR-105, from: 2001, to: null, attune: "2001-02", note: "Phủ chủ trao tay ở buổi tổng động viên (2001.02); giữ vị trí D04 trong nghi thức 2001.03"}
  - {owner: SEC-04, from: 0, to: null, note: "quyền sở hữu tông môn"}
events: [EVT-007, EVT-008, EVT-013, EVT-015, EVT-122, EVT-129, EVT-130]
chapters: [CH-08, CH-10]
summary: "Nguyên Cốt hình đỉnh ba chân của Thiên Công Lô Phủ; nuốt đạn và hồn kỹ tầm xa để luyện thành cường hóa, ngoài chiến đấu rèn được binh khí cấp Thánh."
---

# WPN-D04 · Thiên Công Đỉnh

> *"Mười một cốt kia để chiến đấu. Cốt này để mười một cốt kia tồn tại."* – Công Dã Tử.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Đỉnh ba chân cao ngang ngực; vỏ ngoài trắng ngà nứt vân lửa; bên trong cháy Địa Hỏa không tắt |
| Thuộc tính | Hỏa |
| Tông môn sở hữu | [SEC-04 Thiên Công Lô Phủ](../../factions/SEC-04-thien-cong-lo-phu.md) |
| Người nhận chủ (HL 1998) | [Công Dã Phồn](../../characters/leaders/CHR-304-cong-da-phon.md) |
| Người nhận chủ (từ 2001.02) | [Phó Viêm](../../characters/supporting/CHR-105-pho-viem.md) |

## 2. Nguồn gốc
Rèn từ **vòm xương sọ** của Nguyên Linh, chiếc xương rỗng duy nhất trong mười hai đại cốt. Đó là nơi từng chứa "giấc mơ" sinh ra thế giới. Trong Cốt Tranh ([EVT-007](../../world/timeline.md)), không thị tộc nào muốn nó vì nó không có cạnh sắc. [Công Dã Tử](../../characters/historical/CHR-702-cong-da-tu.md) xin giữ, lật ngược lên làm lò, và dùng chính chiếc lò ấy rèn mười một Nguyên Cốt còn lại tại Hội Thề Thập Nhị ([EVT-008](../../world/timeline.md)). Vì vậy Luật Đồng Lượng được kiểm chứng ngay trong lòng đỉnh: lò "cân" cốt tủy của từng cốt trước khi rèn.

## 3. Lịch sử
- **HL 0 – 141 · Công Dã Tử.** Lập Thiên Công Lô Phủ quanh miệng núi lửa; đặt luật "**không động binh trong Thiên Công Thành**". Ông ghi cấu trúc cộng minh của 12 cốt vào **Thập Nhị Cốt Phổ**, sổ rèn gốc được Lô Phủ giữ kín. **Đỉnh Văn Lục** là cuốn khác, ghi về chiếc đỉnh và phép cân cốt, về sau chỉ đại tượng sư được đọc.
- **HL 962 – 1030 · Công Dã Minh.** Mang đỉnh tới nghi thức HL 1000 ([EVT-013](../../world/timeline.md)) và giữ vị trí D04 trên Cộng Minh Đài; người của Lô Phủ lo hậu cần. Khi cộng minh đảo chiều, ông dùng đỉnh nuốt dòng hồn lực nhằm vào liên quân, cứu sống nhiều người. Năm 1004, ông làm chủ nhà của lễ ký **Cấm Ước Thập Nhị** ([EVT-015](../../world/timeline.md)) tại chính lò này; người đề xướng là Tiêu Liệt.
- **HL 1935 → 2001 · Công Dã Phồn.** Giữ đỉnh trung lập suốt 66 năm. Ở [CH-08](../../main-story/chapter-08.md), ông cho phép Âu Dã Bình mở Thập Nhị Cốt Phổ trước Hội Nghị Thiên Công ([EVT-122](../../world/timeline.md)). Đây là bằng chứng kỹ thuật cho nghi thức gia cố.
- **HL 2001 → · Phó Viêm.** Đệ tử thường dân đầu tiên nhận chủ Thiên Công Đỉnh, do Công Dã Phồn trao tay ở buổi tổng động viên tháng 2/2001 ([EVT-129](../../world/timeline.md)). Lần đầu tiên chiếc đỉnh không thuộc huyết thống Công Dã.

## 4. Tông môn sở hữu
SEC-04 từ HL 0. Đỉnh đặt giữa **Lò Thiên Công** ở trung tâm thành; Địa Hỏa của núi lửa và lửa trong đỉnh là một. Tân Ước Thập Nhị cũng được ký trước đỉnh ([EVT-130](../../world/timeline.md)).

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: PT 114 (hạng 2/12), HT 118 (hạng 1/12). Trục thấp: ST 74 (hạng 11/12), TĐ 20 (hạng 12/12), TH 3 (hạng 12/12). Trục lớn nhất chiếm 21,1% ngân sách (trần 35%). Chi phí đặc năng 118 (hạng 1/12), hoàn trả nhược điểm 22.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Đỉnh Luyện Vạn Vật** (hồi 45 s): mở nắp 8 s, hút đạn, ám khí và hồn kỹ **tầm xa** trong 12 trượng phía trước; luyện thành +12% sát thương cho tối đa 5 đồng minh trong 20 s.

**Nhược điểm – Định Đỉnh:** khi đặc năng hoặc *Tam Túc Trấn Địa* đang hoạt động, người cầm không di chuyển được.

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Địa Hỏa Phún Trào* (hồi 20 s): cột lửa hình nón 10 trượng, 3 đòn chuẩn, tối đa 3 mục tiêu.
- *Tam Túc Trấn Địa* (hồi 30 s): ba chân đỉnh cắm xuống tạo khiên lửa bán kính 6 trượng chặn đạn 6 s, giáp 3% sinh lực cho tối đa 4 người.
- *Khôi Lỗi Luyện Thành* (hồi 60 s): luyện 2 khôi lỗi lửa, mỗi con ≈ 12% chiến lực người cầm, tồn tại 30 s.
<!-- /sinh:kit -->

*Chế độ rèn* (luyện khí cấp Thánh; không phải điều kiện bắt buộc của Ngụy Thần Binh) được định nghĩa ở [divine-weapons §1](../../systems/divine-weapons.md) và [§6](../../systems/divine-weapons.md); nó không thuộc đặc năng chiến đấu và không tính vào chi phí.

**Chế độ Cộng Minh:** cảm nhận "trọng lượng cốt tủy" của các cốt khác, phát hiện một cốt bị tổn hại hoặc bị nhận chủ cưỡng ép. Trong nghi thức, D04 là **cái cân**: phân bổ năng lượng đều cho 12 vị trí.

## 7. Điều kiện sử dụng
- Nhận chủ theo [divine-weapons §1.1](../../systems/divine-weapons.md): người nhận chủ đương nhiệm trao tay hoặc để di mệnh; khi người nhận chủ chết không chỉ định, Lô Phủ làm nghi lễ nhận chủ của mình (7 ngày); sau Tân Ước, nếu Lô Phủ không còn thì Thập Nhị Hội làm thay ([divine-weapons §5.1](../../systems/divine-weapons.md)). Theo lệ nội bộ, hội đồng đại tượng sư chủ trì nghi lễ ấy thay mặt Lô Phủ; đó không phải một con đường riêng.
- Chiến Đấu R8+; Cộng Minh R4+.
- Chế độ rèn (R4+, không chiến đấu): định nghĩa ở [divine-weapons §1](../../systems/divine-weapons.md); điều kiện người rèn và lò của Ngụy Thần Binh ở [divine-weapons §6](../../systems/divine-weapons.md). Tâm pháp của Lô Phủ là Địa Hỏa Đoán Tâm Thuật.

## 8. Nâng cấp và tiến hóa
Chỉ tiến hóa ở chí cực Hồn Triều. Hướng dự kiến: luyện được vật liệu cấp Thần, tức tự tạo Ngụy Thần Binh mà không cần cộng minh với cốt khác. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở quần chiến (hạng 2, 124), công/thủ thành (hạng 3, 145); **yếu** ở thám hiểm (hạng 12, 73), truy kích/đào thoát (hạng 12, 61). Điểm tổng hợp 98,4 (trung bình nhóm 100). Đấu đơn thắng trung bình 47,8%; thuận lợi nhất trước D06 Huyền Quy Thuẫn (57/43), bất lợi nhất trước D11 Diệt Hồn Liêm (39/61).
<!-- /sinh:xep-hang -->

Vô hiệu hóa đối thủ tầm xa và giữ phòng tuyến cho cả đội; đứng yên khi hoạt động nên kém khi phải đuổi, thoát hay tự xoay xở trong bí cảnh, và thua cận chiến nhanh.

## 10. Vai trò trong cốt truyện
Đỉnh là "chủ nhà" trung lập: nơi ký Cấm Ước năm 1004, nơi phá Cấm Ước năm 2000, và nơi ký Tân Ước năm 2001. Thập Nhị Cốt Phổ của tổ sư là một trong các chứng cứ ở [CH-08](../../main-story/chapter-08.md).

## 11. Bí mật và tin đồn
Đỉnh Văn Lục có một trang Công Dã Tử viết riêng: "Cốt thứ mười hai không cân được. Nó nặng bằng mười một cốt kia cộng lại, nhưng ta chỉ lấy đúng một phần." Câu này gợi rằng Vô Danh Cốt không tham gia Luật Đồng Lượng theo cách thông thường. Chi tiết được giải thích ở [WPN-D12](WPN-D12-vo-danh-cot.md).

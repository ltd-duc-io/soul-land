---
id: WPN-D07
type: weapon
name: Thanh Mộc Châm
tier: Thần-1
budget: 560
axes: {ST: 99, PT: 45, TD: 84, KC: 83, SS: 48, HT: 105, TH: 12}
special_cost: 108
drawback_refund: 24
style: "Hồi phục / độc"
kit:
  - {slot: special, name: "Sinh Tử Nhất Niệm", cd: 0, head: "bị động, mỗi châm đổi trạng thái 1 lần / 6 s", fx: [{t: dot, dps: 0.15}, {t: antiHeal, p: 0.3}, {t: healRate, pps: 0.0012, n: 3}], text: "châm *Tử* gây độc {0.dps} đòn chuẩn/giây và giảm {1.p%} hồi phục của mục tiêu; châm *Sinh* hồi {2.pps%} sinh lực mỗi giây cho tối đa {2.n} người"}
  - {slot: skill, name: "Cửu Châm Phân Mạch", cd: 20, fx: [{t: dmg, m: 2}, {t: cc, k: silence, s: 2.5}], text: "phóng châm vào các huyệt của một mục tiêu, {0.m} đòn chuẩn; chế độ Tử câm lặng hồn kỹ {1.s} s"}
  - {slot: skill, name: "Thanh Liên Vũ", cd: 30, fx: [{t: heal, p: 0.03, n: 5}, {t: dmg, m: 1.5, n: 3}], text: "vùng 8 trượng, hồi {0.p%} sinh lực cho tối đa {0.n} đồng minh, {1.m} đòn chuẩn độc lên tối đa {1.n} địch"}
  - {slot: skill, name: "Bách Bệnh Tiêu", cd: 30, fx: [{t: cleanse, n: 1}, {t: debuff, p: 0.1, dur: 6}], text: "rút hiệu ứng xấu khỏi một đồng minh, đẩy sang một địch (−{1.p%} mọi chỉ số {1.dur} s)"}
  - {slot: drawback, name: "Châm Tận", fx: [{t: needleLoss}], text: "9 châm phải thu hồi; châm bị chặn, rơi xa hay bị giữ thì mất chức năng tương ứng tới khi thu lại"}
element: "Mộc/Ám"
form: bộ 9 châm
forged: 0
origin_event: EVT-008
owners:
  - {owner: "Ôn Tế", from: 0, to: 94, note: "thầy thuốc du hành, người giữ cốt đầu tiên"}
  - {owner: "Ôn Thanh Hà", from: 268, to: 352, note: "lập SEC-07 năm 300; năm 352 trao tay (con đường 1) cho người kế; mất năm 377"}
  - {owner: "Ôn Lạc", from: 990, to: 1041, note: "Cốc chủ thời Kiếp Hoàn Nguyên; cứu thương cho cả liên quân lẫn đệ tử Thái Hằng"}
  - {owner: CHR-307, from: 1975, to: 2001, note: "Cốc chủ đương nhiệm"}
  - {owner: CHR-103, from: 2001, to: null, attune: "2001-02", note: "mẹ trao tay ở buổi tổng động viên (2001.02); giữ vị trí D07 trong nghi thức 2001.03"}
  - {owner: SEC-07, from: 300, to: null, note: "quyền sở hữu tông môn; trước năm 300 thuộc dòng họ Ôn"}
events: [EVT-008, EVT-010, EVT-013, EVT-114, EVT-124, EVT-129]
chapters: [CH-05, CH-08, CH-10]
summary: "Nguyên Cốt hình bộ chín châm của Thanh Hà Dược Cốc; mỗi châm chọn Sinh hay Tử, hồi phục và độc trong một bộ binh khí."
---

# WPN-D07 · Thanh Mộc Châm

> *"Thuốc và độc là cùng một cây, khác nhau ở liều."* – Ôn Tế.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Chín châm dài một gang, màu xanh ngọc chuyển dần sang tím ở đầu mũi; cất trong ống trúc cốt |
| Thuộc tính | Mộc / Ám (độc tính thuộc hệ Ám) |
| Tông môn sở hữu | [SEC-07 Thanh Hà Dược Cốc](../../factions/SEC-07-thanh-ha-duoc-coc.md) |
| Người nhận chủ (HL 1998) | [Ôn Tố Tâm](../../characters/leaders/CHR-307-on-to-tam.md) |
| Người nhận chủ (từ 2001.02) | [Ôn Dư](../../characters/supporting/CHR-103-on-du.md) |

## 2. Nguồn gốc
Rèn từ **chín đốt xương ngón tay trái** của Nguyên Linh, chín mảnh nhỏ được tính chung là một đại cốt. Trong Cốt Tranh, những đốt xương này làm cây cỏ quanh nó vừa mọc tươi tốt vừa héo úa theo từng vòng. Ôn Tế, một thầy thuốc không thuộc thị tộc nào, được Hội Thề chọn vì ông đã cứu thương cho mọi phe suốt bốn năm Cốt Tranh. Ông giữ nguyên chín đốt thành chín châm. Theo Luật Đồng Lượng, tổng cốt tủy của chín châm bằng đúng một cốt; mất một châm là mất 1/9 chức năng.

## 3. Lịch sử
- **HL 0 – 94 · Ôn Tế.** Du hành chữa bệnh, không lập tông; truyền châm trong dòng họ Ôn.
- **HL 268 – 352 · Ôn Thanh Hà.** Lập Dược Cốc ở thung lũng sông xanh ([EVT-010](../../world/timeline.md)). Đặt lệ: "Học thuốc thì phải học cả độc." Năm 352, bà trao tay (con đường 1, [divine-weapons §1.1](../../systems/divine-weapons.md)) cho người kế; bà mất năm 377.
- **HL 990 – 1041 · Ôn Lạc.** Tại Kiếp Hoàn Nguyên ([EVT-013](../../world/timeline.md)), ông cứu hơn 200 người bị dòng hồn đảo chiều xé thương. Sau đó ông đứng trung lập trong Phần Thư Lệnh. Dược Cốc giữ lại một bản sao bệnh án của nạn nhân Kiếp Hoàn Nguyên mô tả "hồn bị kéo đi", bằng chứng y học hiếm hoi về Hoàn Nguyên.
- **HL 1975 → 2001 · Ôn Tố Tâm.** Tôn hiệu dân gian *Thanh Liên Y Tôn* (chưa đạt R9 nên không có Hồn Danh). Ở [CH-05](../../main-story/chapter-05.md), bà cùng con gái chứng minh kim châm ở Thanh Khê là hàng giả, không phải của Dược Cốc ([EVT-114](../../world/timeline.md)). Ở [CH-08](../../main-story/chapter-08.md), bà đối mặt với nội gián Trình Dĩ, đệ tử do chính bà dạy ([EVT-124](../../world/timeline.md)).
- **HL 2001 → · Ôn Dư.** Mẹ trao tay ở buổi tổng động viên tháng 2/2001 để Ôn Dư giữ vị trí D07 ([EVT-129](../../world/timeline.md)).

## 4. Tông môn sở hữu
Dòng họ Ôn từ HL 0; SEC-07 từ HL 300. Châm cất trong **Bách Thảo Viên**, ở chính giữa một vòng cây thuốc và cây độc trồng xen nhau.

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: HT 105 (hạng 3/12). Trục thấp: TH 12 (hạng 11/12). Trục lớn nhất chiếm 18,8% ngân sách (trần 35%). Chi phí đặc năng 108 (hạng 2/12), hoàn trả nhược điểm 24.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Sinh Tử Nhất Niệm** (bị động, mỗi châm đổi trạng thái 1 lần / 6 s): châm *Tử* gây độc 0,15 đòn chuẩn/giây và giảm 30% hồi phục của mục tiêu; châm *Sinh* hồi 0,12% sinh lực mỗi giây cho tối đa 3 người.

**Nhược điểm – Châm Tận:** 9 châm phải thu hồi; châm bị chặn, rơi xa hay bị giữ thì mất chức năng tương ứng tới khi thu lại.

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Cửu Châm Phân Mạch* (hồi 20 s): phóng châm vào các huyệt của một mục tiêu, 2 đòn chuẩn; chế độ Tử câm lặng hồn kỹ 2,5 s.
- *Thanh Liên Vũ* (hồi 30 s): vùng 8 trượng, hồi 3% sinh lực cho tối đa 5 đồng minh, 1,5 đòn chuẩn độc lên tối đa 3 địch.
- *Bách Bệnh Tiêu* (hồi 30 s): rút hiệu ứng xấu khỏi một đồng minh, đẩy sang một địch (−10% mọi chỉ số 6 s).
<!-- /sinh:kit -->

Mỗi châm đổi trạng thái Sinh / Tử tức thì bằng ý niệm, kể cả khi đang cắm trên người mục tiêu; châm Sinh còn giải độc, chế độ Sinh của *Cửu Châm Phân Mạch* thông kinh mạch. Châm thứ 9 (*Hồi Châm*) điều khiển việc thu hồi 8 châm kia; mất nó thì phải nhặt tay.

**Chế độ Cộng Minh:** cảm nhận "sức khỏe" của dòng hồn lực, phát hiện hồn bị kéo, bị Đoạt Hoàn hay bị Hồn Phệ. Trong nghi thức, D07 **chữa vết thương của trận**: khi một vị trí suy yếu, D07 truyền sinh khí vào.

## 7. Điều kiện sử dụng
- Nhận chủ theo [divine-weapons §1.1](../../systems/divine-weapons.md): người nhận chủ đương nhiệm trao tay hoặc để di mệnh; khi người nhận chủ chết không chỉ định, Dược Cốc làm nghi lễ nhận chủ của mình (7 ngày); sau Tân Ước, nếu Dược Cốc không còn thì Thập Nhị Hội làm thay ([divine-weapons §5.1](../../systems/divine-weapons.md)). Thử thách "Nhất Niệm" (phân biệt thuốc và độc chỉ bằng hồn cảm) là lệ nội bộ trước khi trao, không phải điều kiện của cốt.
- Chiến Đấu R8+; Cộng Minh R4+.
- Hợp nhất với võ hồn Thực vật hoặc cơ chế Chuyển Hóa (C07).

## 8. Nâng cấp và tiến hóa
Chỉ tiến hóa ở chí cực Hồn Triều. Hướng dự kiến: thêm trạng thái thứ ba "Hóa", chuyển độc trên địch thành hồi phục cho đồng minh. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở đánh boss (hạng 1, 110), hỗ trợ đội (hạng 3, 114); **yếu** ở đấu đơn (hạng 11, 95), công/thủ thành (hạng 10, 78). Điểm tổng hợp 97,9 (trung bình nhóm 100). Đấu đơn thắng trung bình 47,3%; thuận lợi nhất trước D04 Thiên Công Đỉnh (56/44), bất lợi nhất trước D11 Diệt Hồn Liêm (37/63).
<!-- /sinh:xep-hang -->

Phòng thủ cá nhân thấp, thua Diệt Hồn Liêm; bù lại là cốt hồi phục và gây độc tốt nhất cho trận đánh dài. Mất châm là mất sức mạnh.

## 10. Vai trò trong cốt truyện
Chứng cứ y học giúp gỡ tội cho Dược Cốc ở [CH-05](../../main-story/chapter-05.md). Ở [CH-08](../../main-story/chapter-08.md), châm "Sinh" của Ôn Tố Tâm giải loại độc từng giết hoàng đế, xác nhận lời thú nhận của Trình Dĩ.

## 11. Bí mật và tin đồn
Trình Dĩ từng lén lấy **một châm** trong ba ngày năm 1996 để nghiên cứu, rồi trả lại. Từ đó y học được cách điều chế một loại độc mà chính châm Sinh khó giải. Đó là thứ độc giết hoàng đế Tiêu Hoằng.

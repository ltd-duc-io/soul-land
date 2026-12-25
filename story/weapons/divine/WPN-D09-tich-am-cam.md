---
id: WPN-D09
type: weapon
name: Tịch Âm Cầm
tier: Thần-1
budget: 560
axes: {ST: 89, PT: 58, TD: 71, KC: 134, SS: 20, HT: 102, TH: 14}
special_cost: 96
drawback_refund: 24
style: "Hỗ trợ, câm lặng"
kit:
  - {slot: special, name: "Tịch Diệt Chi Âm", cd: 45, fx: [{t: cc, k: silence, s: 5, n: 5}], text: "một hợp âm câm lặng mọi hồn kỹ của tối đa {0.n} địch trong 15 trượng, {0.s} s (không ảnh hưởng đòn thường và chiến pháp)"}
  - {slot: skill, name: "Thanh Tâm Thất Điệu", cd: 0, channel: true, head: "duy trì", fx: [{t: healRate, pps: 0.0012, n: 5}, {t: antiCC, p: 0.15, n: 5}], text: "vùng 20 trượng, tối đa {0.n} đồng minh hồi {0.pps%} sinh lực mỗi giây và +{1.p%} kháng khống chế, kháng hiệu ứng tinh thần"}
  - {slot: skill, name: "U Minh Loạn Hồn", cd: 30, channel: true, head: "hồi {cd} s, duy trì tối đa {0.dur} s", fx: [{t: misdirect, p: 0.25, dur: 10, n: 5}], text: "tối đa {0.n} địch trong vùng có {0.p%} xác suất đánh nhầm mục tiêu"}
  - {slot: skill, name: "Dư Âm Hộ Thể", cd: 30, fx: [{t: shield, p: 0.05, dur: 10, n: 3}], text: "lưu nốt nhạc trên tối đa {0.n} đồng minh, nổ thành khiên {0.p%} sinh lực khi đồng minh bị đánh chí mạng"}
  - {slot: drawback, name: "Khúc Đoạn", fx: [{t: channelBreak}], text: "hiệu ứng duy trì cần tấu liên tục; bị choáng, đẩy lùi hoặc phải di chuyển nhanh thì mọi hiệu ứng duy trì biến mất"}
element: "Phong/Ám"
form: cầm
forged: 0
origin_event: EVT-008
owners:
  - {owner: "Tịch Nguyệt", from: 0, to: 140, note: "nhạc sư, người giữ cốt đầu tiên; ghi Âm Quyển từ tiếng ngâm của Mặc Sơ"}
  - {owner: "Tịch Lan Âm", from: 498, to: 560, note: "lập SEC-09 năm 520 để bảo tồn Âm Quyển"}
  - {owner: "Tịch Vô Thanh", from: 975, to: 1050, note: "Các chủ thời Kiếp Hoàn Nguyên"}
  - {owner: CHR-309, from: 1940, to: 2001, note: "Các chủ đương nhiệm"}
  - {owner: CHR-104, from: 2001, to: null, attune: "2001-02", note: "Các chủ trao tay ở buổi tổng động viên (2001.02); giữ vị trí D09 trong nghi thức 2001.03"}
  - {owner: SEC-09, from: 520, to: null, note: "quyền sở hữu tông môn; trước 520 thuộc dòng họ Tịch"}
events: [EVT-008, EVT-011, EVT-013, EVT-122, EVT-123, EVT-125, EVT-129]
chapters: [CH-08, CH-09, CH-10]
summary: "Nguyên Cốt hình đàn của Huyền Âm Các; câm lặng hồn kỹ diện rộng và hỗ trợ mạnh nhất nhóm, nhưng phải tấu liên tục."
---

# WPN-D09 · Tịch Âm Cầm

> *"Khúc hay nhất là khúc khiến cả chiến trường im lặng."* – Tịch Nguyệt.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Cổ cầm bảy dây; thân đàn là cốt trắng mảnh và dài, dây đàn là sợi hồn lực tự sinh khi người nhận chủ chạm vào |
| Thuộc tính | Phong / Ám (âm công đánh vào tinh thần thuộc hệ Ám) |
| Tông môn sở hữu | [SEC-09 Huyền Âm Các](../../factions/SEC-09-huyen-am-cac.md) |
| Người nhận chủ (HL 1998) | [Tịch Dao](../../characters/leaders/CHR-309-tich-dao.md) |
| Người nhận chủ (từ 2001.02) | [Cầm Vân Khanh](../../characters/supporting/CHR-104-cam-van-khanh.md) |

## 2. Nguồn gốc
Rèn từ **xương đòn trái** của Nguyên Linh, khúc xương mảnh và cong, "căng" như một dây cung giữa vai và lồng ngực. Khi gió thổi qua, nó ngân lên những âm thanh khiến người nghe mất ngủ. Tịch Nguyệt là nhạc sư lang thang, theo Hội Thề để ghi lại các lời thề thành ca dao. Bà chọn hình cầm. Công Dã Tử khoan bảy lỗ dọc thân xương theo đúng bảy âm vị bà chỉ ra.

## 3. Lịch sử
- **HL 0 – 140 · Tịch Nguyệt.** Bà nghe Mặc Sơ ngâm "nhịp cộng minh" khi ông ngâm thử bên 12 đại cốt trong đêm trước lễ rèn cốt ở Hội Thề, và ghi lại thành nhạc phổ: **Âm Quyển**. Bà không biết đó là chỉ dẫn nghi thức; chỉ thấy đó là khúc nhạc đẹp nhất mình từng nghe.
- **HL 498 – 560 · Tịch Lan Âm.** Lập Huyền Âm Các tại Vọng Nguyệt Hồ ([EVT-011](../../world/timeline.md)) để bảo tồn Âm Quyển như một khúc cầm thiêng, chỉ được tấu vào đêm trăng tròn.
- **HL 975 – 1050 · Tịch Vô Thanh.** Tại nghi thức HL 1000 ([EVT-013](../../world/timeline.md)), ông đứng ở vị trí D09 và nhận ra nhịp của Mặc Vô Cực **lệch** so với Âm Quyển một nhịp. Ông định cảnh báo thì cộng minh đã đảo chiều. Huyền Âm Các không ký Phần Thư Lệnh. Ông giấu việc Âm Quyển là nhịp nghi thức, chỉ dặn đời sau "không được tấu ngược", và nhờ vậy Âm Quyển thoát khỏi bị đốt.
- **HL 1940 → 2001 · Tịch Dao.** Tôn hiệu dân gian *U Minh Âm Tôn* (chưa đạt R9 nên không có Hồn Danh). Ở [CH-08](../../main-story/chapter-08.md), bà cho phép tấu Âm Quyển trước Hội Nghị Thiên Công ([EVT-122](../../world/timeline.md)) để đối chiếu với tàn quyển Thái Hằng.
- **HL 2001 → · Cầm Vân Khanh.** Tịch Dao trao tay ở buổi tổng động viên tháng 2/2001 để nàng giữ vị trí D09; Nhạc Linh hát Âm Quyển bên cạnh ([EVT-129](../../world/timeline.md)).

## 4. Tông môn sở hữu
Dòng họ Tịch từ HL 0; SEC-09 từ HL 520. Đàn đặt ở **Tịch Âm Đình** giữa đảo Huyền Âm. Mỗi đêm trăng tròn, Các chủ tấu Âm Quyển một lần, theo lệ suốt 1 478 năm không gián đoạn.

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: KC 134 (hạng 2/12). Trục lớn nhất chiếm 23,9% ngân sách (trần 35%). Chi phí đặc năng 96 (hạng 5/12), hoàn trả nhược điểm 24.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Tịch Diệt Chi Âm** (hồi 45 s): một hợp âm câm lặng mọi hồn kỹ của tối đa 5 địch trong 15 trượng, 5 s (không ảnh hưởng đòn thường và chiến pháp).

**Nhược điểm – Khúc Đoạn:** hiệu ứng duy trì cần tấu liên tục; bị choáng, đẩy lùi hoặc phải di chuyển nhanh thì mọi hiệu ứng duy trì biến mất.

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Thanh Tâm Thất Điệu* (duy trì): vùng 20 trượng, tối đa 5 đồng minh hồi 0,12% sinh lực mỗi giây và +15% kháng khống chế, kháng hiệu ứng tinh thần.
- *U Minh Loạn Hồn* (hồi 30 s, duy trì tối đa 10 s): tối đa 5 địch trong vùng có 25% xác suất đánh nhầm mục tiêu.
- *Dư Âm Hộ Thể* (hồi 30 s): lưu nốt nhạc trên tối đa 3 đồng minh, nổ thành khiên 5% sinh lực khi đồng minh bị đánh chí mạng.
<!-- /sinh:kit -->

Tịch Diệt Chi Âm không chạm tới đòn thường và chiến pháp, nên đối thủ thuần võ vẫn đánh được người cầm.

**Chế độ Cộng Minh:** nghe được nhịp của các cốt khác. Trong nghi thức, D09 là **nhịp chuẩn**: giữ cho 12 cốt cộng minh đúng Âm Quyển. Đây là thứ người dẫn năm 1003 đã cố tình làm lệch.

## 7. Điều kiện sử dụng
- Nhận chủ theo [divine-weapons §1.1](../../systems/divine-weapons.md): người nhận chủ đương nhiệm trao tay hoặc để di mệnh; khi người nhận chủ chết không chỉ định, Huyền Âm Các làm nghi lễ nhận chủ của mình (7 ngày); sau Tân Ước, nếu Huyền Âm Các không còn thì Thập Nhị Hội làm thay ([divine-weapons §5.1](../../systems/divine-weapons.md)). Việc người nhận phải tấu trọn Âm Quyển không sai nốt nào là lệ nội bộ trước khi trao, không phải điều kiện của cốt.
- Chiến Đấu R8+; Cộng Minh R4+.
- Hợp nhất với võ hồn Khí – nhạc cụ, Nguyên tố âm thanh, hoặc cơ chế Cộng Hưởng (C08) / Lĩnh Địa (C04).

## 8. Nâng cấp và tiến hóa
Chỉ tiến hóa ở chí cực Hồn Triều. Hướng dự kiến: người cầm có thể di chuyển chậm khi tấu mà không đứt khúc. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở quần chiến (hạng 1, 125), hỗ trợ đội (hạng 1, 124); **yếu** ở thám hiểm (hạng 10, 82). Điểm tổng hợp 100 (trung bình nhóm 100). Đấu đơn thắng trung bình 50,5%; thuận lợi nhất trước D04 Thiên Công Đỉnh (53/47), bất lợi nhất trước D11 Diệt Hồn Liêm (46/54).
<!-- /sinh:xep-hang -->

Câm lặng diện rộng khiến đối thủ dựa vào hồn kỹ khó thắng; người cầm dễ bị cắt khúc khi bị áp sát và yếu khi đi một mình trong bí cảnh.

## 10. Vai trò trong cốt truyện
Âm Quyển là **mảnh tri thức thứ ba** của nghi thức (bí mật S8, [story-overview](../../main-story/story-overview.md)), được hé lộ ở [CH-08](../../main-story/chapter-08.md). Tiếng đàn cùng Tâm Âm của Nhạc Linh giúp mở Diêu Quang Mộng Cảnh ở [CH-09](../../main-story/chapter-09.md) ([EVT-125](../../world/timeline.md)).

## 11. Bí mật và tin đồn
Theo truyền thuyết của Các, Âm Quyển thiếu "dây thứ bảy", phần Tịch Nguyệt không ghi được ([SEC-09](../../factions/SEC-09-huyen-am-cac.md)). Thực ra đó là phần của người dẫn: phải được ngân bởi một hồn có cộng minh với Nguyên Tâm. Nhạc Linh nghe được nó trong Mộng Cảnh ở CH-09; ở CH-10, khi Tần Mặc cầm Vô Danh Cốt, dây thứ bảy mới vang lên trọn vẹn lần đầu tiên.

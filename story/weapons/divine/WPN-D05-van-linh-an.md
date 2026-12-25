---
id: WPN-D05
type: weapon
name: Vạn Linh Ấn
tier: Thần-1
budget: 560
axes: {ST: 93, PT: 50, TD: 77, KC: 95, SS: 63, HT: 61, TH: 30}
special_cost: 103
drawback_refund: 12
style: "Triệu hồi toàn diện"
kit:
  - {slot: special, name: "Vạn Linh Hô Ứng", cd: 120, fx: [{t: summon, c: 3, pw: 0.2, dur: 30}, {t: sense, v: 10}], text: "triệu tối đa {0.c} hư ảnh hồn thú đã kết ước, mỗi hư ảnh ≈ {0.pw%} chiến lực bản thể, tồn tại {0.dur} s, chia sẻ giác quan với người cầm"}
  - {slot: skill, name: "Linh Đằng Phược", cd: 25, fx: [{t: cc, k: hard, s: 2, n: 3}], text: "rễ sáng trói tối đa {0.n} mục tiêu {0.s} s"}
  - {slot: skill, name: "Thú Hồn Phụ Thể", cd: 40, fx: [{t: buff, stat: dmg, p: 0.15, dur: 15}, {t: buff, stat: def, p: 0.1, dur: 15}], text: "mượn thú tính của một hồn thú ước {0.dur} s, +{0.p%} sát thương và +{1.p%} phòng thủ"}
  - {slot: skill, name: "Ước Văn Hộ Mệnh", cd: 120, fx: [{t: cheatDeath, p: 0.25}], text: "chặn một đòn chí tử (tối đa {0.p%} sinh lực) cho bản thân hoặc linh thú đồng hành"}
  - {slot: drawback, name: "Ước Phản", fx: [{t: summonBacklash, p: 0.05}, {t: contracts, need: 3, avail: 0.83}], text: "số hư ảnh bằng số giao ước với hồn thú ≥ 10 000 năm (tối đa {1.need}); người cầm chuẩn trung bình chỉ có {1.avail%} số giao ước đó sẵn sàng. Mỗi hư ảnh bị diệt gây phản phệ {0.p%} sinh lực"}
element: "Mộc/Vô"
form: vòng ấn
forged: 0
origin_event: EVT-008
owners:
  - {owner: "Linh Tê (đời thứ 41)", from: 0, to: 88, note: "thủ lĩnh Vạn Linh Ước Sứ tại Hội Thề Thập Nhị; 'Linh Tê' là danh hiệu truyền đời của thủ lĩnh Ước Sứ"}
  - {owner: "Mộc Sương", from: 970, to: 1060, note: "Ước Sứ trưởng thời Kiếp Hoàn Nguyên"}
  - {owner: CHR-305, from: 1890, to: 2001, note: "Cốc chủ đương nhiệm"}
  - {owner: CHR-106, from: 2001, to: null, attune: "2001-02", note: "Linh Hựu trao tay ở buổi tổng động viên (2001.02); Bạch Uyên giữ cốt với tư cách cá nhân, không thay mặt Thú Đình; quyền sở hữu vẫn thuộc SEC-05"}
  - {owner: SEC-05, from: 0, to: null, note: "quyền sở hữu tông môn (Vạn Linh Ước Sứ, sau là Vạn Linh Ngự Thú Cốc)"}
events: [EVT-006, EVT-008, EVT-013, EVT-114, EVT-116, EVT-129]
chapters: [CH-05, CH-10]
summary: "Nguyên Cốt hình vòng ấn đeo tay của Vạn Linh Ngự Thú Cốc; triệu hư ảnh hồn thú đã kết ước, toàn diện nhưng phụ thuộc giao ước."
---

# WPN-D05 · Vạn Linh Ấn

> *"Ấn này không ra lệnh. Ấn này nhắc lại lời hứa."* – lời Ước Sứ đọc khi nhận chủ.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Vòng ấn đeo cổ tay trái, bằng cốt trắng khắc 100 ước văn; khi kích hoạt mọc rễ sáng quấn quanh cánh tay |
| Thuộc tính | Mộc / Vô |
| Tông môn sở hữu | [SEC-05 Vạn Linh Ngự Thú Cốc](../../factions/SEC-05-van-linh-ngu-thu-coc.md) |
| Người nhận chủ (HL 1998) | [Linh Hựu](../../characters/leaders/CHR-305-linh-huu.md) |
| Người giữ cốt (từ 2001.02) | [Bạch Uyên](../../characters/supporting/CHR-106-bach-uyen.md) – với tư cách cá nhân |

## 2. Nguồn gốc
Rèn từ **xương cổ tay trái** của Nguyên Linh. Trong Cốt Tranh, hồn thú khắp vùng Cốt Sơn kéo đến vây quanh khúc xương này mà không tấn công ai. Thủ lĩnh Vạn Linh Ước Sứ, mang danh hiệu truyền đời **Linh Tê**, nhận ra đó là "tiếng gọi chung" của người và thú. Bà chọn hình vòng ấn, thứ đeo ở cổ tay giống như vòng ước người – thú trao nhau từ thời Ước Mãng Hoang ([EVT-006](../../world/timeline.md)). Thú Đình phản đối việc rèn cốt, nhưng chấp nhận để Ước Sứ giữ ấn với điều kiện **ấn không bao giờ được dùng để ép buộc hồn thú**.

## 3. Lịch sử
- **Trước HL 0.** Danh hiệu "Linh Tê" bắt nguồn từ người lập Ước Mãng Hoang năm -2400. Mỗi thủ lĩnh Ước Sứ kế thừa danh hiệu này, nên người giữ ấn tại Hội Thề là Linh Tê đời thứ 41.
- **HL 0 – 88 · Linh Tê đời 41.** Khắc 100 ước văn đầu tiên. Mỗi ước văn là một giao ước với một hồn thú cổ tự nguyện.
- **HL 970 – 1060 · Mộc Sương.** Tham gia nghi thức HL 1000 ([EVT-013](../../world/timeline.md)). Bà là người duy nhất trong liên quân phản đối Phần Thư Lệnh, vì Thú Đình từng kể với Ước Sứ rằng "Thái Hằng giữ lời của cô gái đã xuống Vực". Bà bị bác bỏ. Thú Đình ghi nhớ chuyện này.
- **HL 1890 → 2001 · Linh Hựu.** Hồn Danh *Vạn Linh Ước Tôn*. Che giấu công chúa Chiêu Nguyệt trong cốc. Ở [CH-05](../../main-story/chapter-05.md), bà dùng ấn triệu hư ảnh các hồn thú ước để ngăn trận hỗn chiến ở Thanh Khê ([EVT-114](../../world/timeline.md)), góp phần tái lập Ước Mãng Hoang ([EVT-116](../../world/timeline.md)).
- **HL 2001 → · Bạch Uyên.** Ở buổi tổng động viên tháng 2/2001, Linh Hựu trao tay cho hồn thú Tuyết Linh Miêu để bà giữ vị trí D05 trong nghi thức ([EVT-129](../../world/timeline.md)). Đây là **lần đầu tiên một hồn thú giữ Nguyên Cốt**. Bạch Uyên giữ với **tư cách cá nhân**, không thay mặt Thú Đình, nên lệ "Thú Đình không nhận Cốt" ([world-rules §3.5](../../world/world-rules.md)) không bị phá. Quyền sở hữu vẫn thuộc SEC-05 ([divine-weapons §5](../../systems/divine-weapons.md)).

## 4. Tông môn sở hữu
SEC-05 từ HL 0. Khi làm lễ kết ước, ấn được đặt trong hốc khắc trên **Ước Thạch** ở Vạn Linh Cốc. Hồn thú cổ đến ký ước đặt móng lên mặt đá bên cạnh, không chạm vào ấn, vì hồn thú cổ coi Nguyên Cốt là "hài cốt của tổ tiên chung" ([world-rules §3.5](../../world/world-rules.md)); người giữ ấn khắc ước văn theo dấu móng ấy. Hồn thú đầu tiên giữ ấn là Bạch Uyên, từ buổi tổng động viên 2001.02, với tư cách cá nhân (§3).

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó. Phân bố đều nhất nhóm, đúng phong cách toàn diện.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: KC 95 (hạng 5/12). Trục lớn nhất chiếm 17% ngân sách (trần 35%). Chi phí đặc năng 103 (hạng 4/12), hoàn trả nhược điểm 12.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Vạn Linh Hô Ứng** (hồi 120 s): triệu tối đa 3 hư ảnh hồn thú đã kết ước, mỗi hư ảnh ≈ 20% chiến lực bản thể, tồn tại 30 s, chia sẻ giác quan với người cầm.

**Nhược điểm – Ước Phản:** số hư ảnh bằng số giao ước với hồn thú ≥ 10 000 năm (tối đa 3); người cầm chuẩn trung bình chỉ có 83% số giao ước đó sẵn sàng. Mỗi hư ảnh bị diệt gây phản phệ 5% sinh lực.

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Linh Đằng Phược* (hồi 25 s): rễ sáng trói tối đa 3 mục tiêu 2 s.
- *Thú Hồn Phụ Thể* (hồi 40 s): mượn thú tính của một hồn thú ước 15 s, +15% sát thương và +10% phòng thủ.
- *Ước Văn Hộ Mệnh* (hồi 120 s): chặn một đòn chí tử (tối đa 25% sinh lực) cho bản thân hoặc linh thú đồng hành.
<!-- /sinh:kit -->

Ấn không thể triệu một hồn thú đã rút lại lời ước. Người mới nhận chủ thường có ít giao ước hơn người cầm chuẩn, nên yếu hơn hẳn người đã kết ước lâu năm (§7).

**Chế độ Cộng Minh:** nghe được "tiếng gọi chung" của mọi hồn mảnh trong vùng, cả người lẫn thú. Trong nghi thức, D05 **nối nhịp của hồn thú vào trận**, để phong ấn mới bao trùm cả bản hồn của hồn thú.

## 7. Điều kiện sử dụng
- Nhận chủ theo [divine-weapons §1.1](../../systems/divine-weapons.md): người nhận chủ đương nhiệm trao tay hoặc để di mệnh; khi người nhận chủ chết không chỉ định, Vạn Linh Cốc làm nghi lễ nhận chủ của mình (7 ngày); sau Tân Ước, nếu Vạn Linh Cốc không còn thì Thập Nhị Hội làm thay ([divine-weapons §5.1](../../systems/divine-weapons.md)). Mời Thú Đình hoặc hội đồng Ước Lão chứng kiến là lệ nội bộ, không phải điều kiện của cốt.
- Chiến Đấu R8+ (với hồn thú: niên hạn ≥ 50 000 năm tu); Cộng Minh R4+ (hồn thú ≥ 1 000 năm tu).
- Không thể dùng để cưỡng ép hồn thú. Mọi hành vi như vậy làm ấn tắt lập tức.
- **Điều kiện thực tế:** bảng cân bằng (khối `kit`, mô hình ở [power-balance §5.2](../../systems/power-balance.md)) giả định người cầm chuẩn có trung bình 83% số giao ước với hồn thú ≥ 10 000 năm tu sẵn sàng, tức khoảng 2,5/3. Một người cầm R8 mới nhận ấn thường chỉ có 0–1 giao ước như vậy, nên yếu hơn mức chuẩn; tích đủ ba là mục tiêu cả chục năm (nhiệm vụ Ước Thạch ở Vạn Linh Cốc).
- **Khi thiếu giao ước:** ô trống không triệu được hư ảnh nào (đúng như mô hình: số hư ảnh nhân `avail`). Người cầm thiếu giao ước chơi như một khống chế viên (*Linh Đằng Phược*) dựa trên phân bố đều của ấn.
- **Hồn thú cầm ấn:** hồn thú kết ước với hồn thú khác bằng Hồn Ngữ, theo cùng luật tự nguyện. Bạch Uyên (năm 2001 chỉ còn ≈ 26 000 năm tu sau Hoàn Ấn và thương tích ở CH-09, [CHR-106](../../characters/supporting/CHR-106-bach-uyen.md)) mới đủ chế độ Cộng Minh; bà giữ ấn cho nghi thức, không dùng chế độ Chiến Đấu.

## 8. Nâng cấp và tiến hóa
Chỉ tiến hóa ở chí cực Hồn Triều. Hướng dự kiến: ước văn tự sinh khi hồn thú tự nguyện kết ước, nâng số hư ảnh tối đa. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở đánh boss (hạng 3, 107); **yếu** ở đấu đơn (hạng 10, 95). Điểm tổng hợp 99,5 (trung bình nhóm 100). Đấu đơn thắng trung bình 47,3%; thuận lợi nhất trước D04 Thiên Công Đỉnh (51/49), bất lợi nhất trước D02 Huyết Nguyệt Đao (41/59).
<!-- /sinh:xep-hang -->

Toàn diện: ở các tình huống còn lại đều quanh mức trung bình. Phụ thuộc giao ước nên người mới nhận chủ yếu hơn hẳn người đã kết ước lâu năm (§7).

## 10. Vai trò trong cốt truyện
Biểu tượng của Ước Mãng Hoang. Trung tâm của [CH-05](../../main-story/chapter-05.md). Việc Bạch Uyên cầm ấn ở [CH-10](../../main-story/chapter-10.md) là bước hòa giải người – thú.

## 11. Bí mật và tin đồn
Ước văn thứ nhất trên ấn không phải của một hồn thú. Đó là dấu tay của Diêu Quang, được Thú Đình lưu giữ; sứ giả của họ trao riêng cho Linh Tê đời 41 ở Hội Thề, không kèm lời dặn nào, và bà khắc lại lên ấn. Linh Hựu biết điều này nhưng chưa hiểu ý nghĩa, cho tới khi Thú Đình kể lại ký ức về Diêu Quang ở CH-05.

---
id: WPN-D02
type: weapon
name: Huyết Nguyệt Đao
tier: Thần-1
budget: 560
axes: {ST: 145, PT: 80, TD: 97, KC: 20, SS: 136, HT: 0, TH: 62}
special_cost: 64
drawback_refund: 44
style: "Công thủ, hút máu"
kit:
  - {slot: special, name: "Huyết Nguyệt Luân Hồi", cd: 0, fx: [{t: lifesteal, lo: 0.05, hi: 0.3}], text: "hút máu trên sát thương đao, từ {0.lo%} khi đầy máu tới {0.hi%} khi dưới 25% sinh lực"}
  - {slot: skill, name: "Huyết Nguyệt Trảm", cd: 20, fx: [{t: dmg, m: 3, n: 3}], text: "chém vòng cung 180°, {0.m} đòn chuẩn, tối đa {0.n} mục tiêu, gây chảy máu (tính vào hút máu của đặc năng)"}
  - {slot: skill, name: "Nguyệt Thực Bộ", cd: 30, fx: [{t: mob, c: 1}, {t: shield, p: 0.15, dur: 4}, {t: selfCost, p: 0.05}], text: "lao xuyên qua mục tiêu, đổi {2.p%} sinh lực lấy giáp bằng {1.p%} sinh lực tối đa trong {1.dur} s"}
  - {slot: skill, name: "Xích Nguyệt Đương Không", cd: 45, fx: [{t: reflect, p: 0.5, dur: 6}], text: "nâng đao {0.dur} s tích sát thương nhận vào, rồi xả lại {0.p%} thành một nhát chém"}
  - {slot: drawback, name: "Huyết Phệ", fx: [{t: selfDmgPerSkill, p: 0.03}, {t: berserk, thr: 0.2, s: 5}], text: "mỗi lần dùng kỹ năng chủ động tốn {0.p%} sinh lực; dưới {1.thr%} sinh lực có nguy cơ cuồng hóa {1.s} s (mất phân biệt bạn thù)"}
element: "Hỏa/Ám"
form: đao
forged: 0
origin_event: EVT-008
owners:
  - {owner: "Hạ Hầu Tịch", from: 0, to: 58, note: "người giữ cốt đầu tiên; lập SEC-02 tại Hắc Thạch Bảo năm 40; năm 58 trao tay (con đường 1) cho người kế; mất năm 190"}
  - {owner: "Hạ Hầu Bá Lăng", from: 985, to: 1040, note: "Môn chủ thời Kiếp Hoàn Nguyên"}
  - {owner: "Hạ Hầu Thiết", from: 1421, to: 1478, note: "Môn chủ dẫn Đao Môn lưu vong sang Tây Lương sau Huyết Sa Chi Biến"}
  - {owner: CHR-302, from: 1931, to: 2001, note: "Môn chủ đương nhiệm"}
  - {owner: CHR-003, from: 2001, to: null, attune: "2001-02", note: "cha nuôi trao tay ở buổi tổng động viên (2001.02), đồng nhịp ≥ 30 ngày rồi giữ vị trí D02 trong nghi thức 2001.03"}
  - {owner: SEC-02, from: 40, to: null, note: "quyền sở hữu tông môn; trước năm 40 thuộc dòng họ Hạ Hầu"}
events: [EVT-008, EVT-031, EVT-013, EVT-019, EVT-028, EVT-119, EVT-129]
chapters: [CH-01, CH-06, CH-10]
summary: "Nguyên Cốt hình đao cong, thần binh công thủ hút máu của Huyết Nham Đao Môn; càng bị thương càng hút nhiều, cái giá là Huyết Phệ."
---

# WPN-D02 · Huyết Nguyệt Đao

> *"Máu chảy ra thì phải chảy về."* – câu nói của Hạ Hầu Tịch, nay là khẩu hiệu ở Huyết Nham Hiệp.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Đại đao lưỡi cong như trăng khuyết; sống đao đen, lưỡi đỏ thẫm |
| Thuộc tính | Hỏa / Ám |
| Tông môn sở hữu | [SEC-02 Huyết Nham Đao Môn](../../factions/SEC-02-huyet-nham-dao-mon.md) |
| Người nhận chủ (HL 1998) | [Hạ Hầu Trấn](../../characters/leaders/CHR-302-ha-hau-tran.md) |
| Người nhận chủ (từ 2001.02) | [Hạ Hầu Liệt](../../characters/protagonists/CHR-003-ha-hau-liet.md) |

## 2. Nguồn gốc
Rèn từ **xương sườn dưới bên trái** của Nguyên Linh, chiếc xương nằm sát Nguyên Tâm nhất trong lồng ngực sau Vô Danh Cốt. Khi khai quật, mặt cắt của nó rỉ ra một thứ chất lỏng đỏ sậm như máu khô. Hạ Hầu Tịch là thủ lĩnh một đoàn hộ tiêu vốn sống bằng nghề áp tải cho các đoàn buôn. Ông chọn hình đao cong vì "xương này đã cong sẵn để ôm lấy tim". Công Dã Tử giữ lại tính chất "rỉ máu" của khúc xương; nó thành nền của đặc năng hút máu.

## 3. Lịch sử
- **HL 0 – 58 · Hạ Hầu Tịch.** Lập Đao Môn tại **Hắc Thạch Bảo** gần Vạn Tượng Thành ([EVT-031](../../world/timeline.md)). Năm 58, ông trao tay (con đường 1, [divine-weapons §1.1](../../systems/divine-weapons.md)) cho người kế; ông mất năm 190.
- **HL 985 – 1040 · Hạ Hầu Bá Lăng.** Tham gia nghi thức HL 1000 và trận tấn công Mặc Vô Cực ([EVT-013](../../world/timeline.md)). Ông bị Huyết Phệ đẩy vào cuồng hóa ngay trên Cộng Minh Đài và chém nhầm hai đệ tử Huyền Thuẫn Tông. Đó là mầm đầu tiên của sự nghi kỵ giữa SEC-02 và SEC-06.
- **HL 1421 – 1478 · Hạ Hầu Thiết.** Năm 1450 ông không mang đao tới bãi cát vì Cấm Ước chỉ cho Kiếm Các hoặc Đao Môn đem cốt, và hai bên không nhường nhau. Thư báo nguy của em trai rơi vào tay Lạc Kinh Vân, nên ông không biết để tới cứu. Sau [Huyết Sa Chi Biến](../../world/timeline.md) (EVT-019), ông mang đao dẫn 2 000 đệ tử lưu vong qua Xích Sa Mạc; 312 người chết trên đường. Lưỡi đao từng được cắm xuống đất trước **Bia Lưu Đày** ở Huyết Nham Hiệp.
- **HL 1931 → 2001 · Hạ Hầu Trấn.** Hồn Danh *Huyết Nham Đao Tôn*. Con trưởng Hạ Hầu Tranh từng mơ được mang đao về Trung Nguyên. Khi cha bác kiến nghị minh oan cho Đao Môn (1995), Tranh ngả theo Giáo, rồi phản môn ([EVT-028](../../world/timeline.md)). Năm 1999, Trấn mang đao lên Thiên Phong Sơn đòi đấu ước, rồi chấp nhận đình chiến ([EVT-119](../../world/timeline.md)).
- **HL 2001 → · Hạ Hầu Liệt.** Ở buổi tổng động viên tháng 2/2001, Trấn trao tay nhận chủ cho con nuôi, đủ 30 ngày đồng nhịp trước chí cực theo thiết kế Tân Ước ([world-rules §1.4](../../world/world-rules.md)), để Liệt giữ vị trí D02 ([EVT-129](../../world/timeline.md)). Trấn vào trận chỉ với Thánh khí. Đây là sự công nhận mà Liệt chờ cả đời.

## 4. Tông môn sở hữu
Thuộc SEC-02 từ HL 40. Khi lưu vong, đao là thứ duy nhất Đao Môn mang theo nguyên vẹn. Vì vậy ở Huyết Nham Hiệp, đao được coi là "linh hồn của tông" hơn cả tông chủ.

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó. HT = 0: đao không hỗ trợ được ai.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: SS 136 (hạng 1/12). Trục thấp: KC 20 (hạng 12/12). Trục lớn nhất chiếm 25,9% ngân sách (trần 35%). Chi phí đặc năng 64 (hạng 12/12), hoàn trả nhược điểm 44.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Huyết Nguyệt Luân Hồi** (bị động): hút máu trên sát thương đao, từ 5% khi đầy máu tới 30% khi dưới 25% sinh lực.

**Nhược điểm – Huyết Phệ:** mỗi lần dùng kỹ năng chủ động tốn 3% sinh lực; dưới 20% sinh lực có nguy cơ cuồng hóa 5 s (mất phân biệt bạn thù).

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Huyết Nguyệt Trảm* (hồi 20 s): chém vòng cung 180°, 3 đòn chuẩn, tối đa 3 mục tiêu, gây chảy máu (tính vào hút máu của đặc năng).
- *Nguyệt Thực Bộ* (hồi 30 s): lao xuyên qua mục tiêu, đổi 5% sinh lực lấy giáp bằng 15% sinh lực tối đa trong 4 s.
- *Xích Nguyệt Đương Không* (hồi 45 s): nâng đao 6 s tích sát thương nhận vào, rồi xả lại 50% thành một nhát chém.
<!-- /sinh:kit -->

Không có hồi chiêu cho đặc năng; cái giá nằm ở Huyết Phệ. Không tâm pháp nào giảm được Huyết Phệ (nhược điểm đã được hoàn trả vào ngân sách); Đao Môn kiểm soát nó bằng luật chỉ dùng đặc năng khi có Chấp Pháp đứng bên ([SEC-02](../../factions/SEC-02-huyet-nham-dao-mon.md)).

**Chế độ Cộng Minh:** cảm ứng "nhịp đập" của các cốt khác. Trong nghi thức, D02 làm **trụ ổn định**, hút và tản dòng hồn lực dư thừa để vòng cộng minh không vỡ.

## 7. Điều kiện sử dụng
- Nhận chủ ([divine-weapons §1.1](../../systems/divine-weapons.md)): người nhận chủ đương nhiệm trao tay hoặc để di mệnh; khi người nhận chủ chết không chỉ định, Đao Môn làm nghi lễ "Huyết Thệ" trước Bia Lưu Đày (7 ngày); sau Tân Ước, nếu Đao Môn không còn thì Thập Nhị Hội làm thay ([divine-weapons §5.1](../../systems/divine-weapons.md)).
- Chiến Đấu R8+; Cộng Minh R4+.
- Võ hồn có cơ chế Tích Tụ (C02) hợp nhất.

## 8. Nâng cấp và tiến hóa
Tiến hóa Thần-2/3 chỉ ở chí cực Hồn Triều ([power-balance §6](../../systems/power-balance.md)). Hướng dự kiến: Huyết Phệ chuyển thành chia sẻ máu cho đồng đội, tức mở trục HT. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở đấu đơn (hạng 2, 108), thám hiểm (hạng 3, 123), truy kích/đào thoát (hạng 3, 127); **yếu** ở quần chiến (hạng 12, 64), công/thủ thành (hạng 12, 71), hỗ trợ đội (hạng 12, 78). Điểm tổng hợp 91,8 (trung bình nhóm 100). Đấu đơn thắng trung bình 53,8%; thuận lợi nhất trước D11 Diệt Hồn Liêm (61/39), bất lợi nhất trước D06 Huyền Quy Thuẫn (39/61).
<!-- /sinh:xep-hang -->

Bền trong trận kéo dài nhưng tự hao máu theo từng kỹ năng; mạnh khi một chọi một, gần như không đóng góp cho đội. Bị Huyền Quy Thuẫn khắc chế: phản chấn và giáp dày khiến đao chém càng nhiều càng mất máu.

## 10. Vai trò trong cốt truyện
Biểu tượng của danh dự lưu vong. Đao là trung tâm mâu thuẫn Hạ Hầu Tranh – Hạ Hầu Trấn, là vật Trấn mang tới cuộc đấu ước ở [CH-06](../../main-story/chapter-06.md), và là sự công nhận dành cho Liệt ở [CH-10](../../main-story/chapter-10.md).

## 11. Bí mật và tin đồn
- Thứ chất lỏng rỉ ra từ lưỡi đao khi trăng tròn không phải máu người cầm. Đó là dư tức của Nguyên Tâm, vì xương sườn này nằm sát tim nhất sau Vô Danh Cốt.
- Hạ Hầu Tranh tin rằng nếu cầm đao đủ lâu, Huyết Phệ sẽ biến người cầm thành "bất tử". Đó là lời dụ của Hoàn Nguyên Giáo, hoàn toàn sai.

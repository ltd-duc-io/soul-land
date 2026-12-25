---
id: WPN-D11
type: weapon
name: Diệt Hồn Liêm
tier: Thần-1
budget: 560
axes: {ST: 159, PT: 0, TD: 154, KC: 93, SS: 15, HT: 0, TH: 92}
special_cost: 70
drawback_refund: 23
style: "Ám sát, cắt hồn"
kit:
  - {slot: special, name: "Đoạn Hoàn", cd: 60, fx: [{t: dmg, m: 2}, {t: seal, s: 15}], text: "nhát liêm {0.m} đòn chuẩn, **phong ấn một hồn hoàn (một hồn kỹ)** do người cầm chọn trong **{1.s} s**. **Không** khóa được đặc năng thần binh hay chiến pháp"}
  - {slot: skill, name: "Hắc Nguyệt Liêm Ảnh", cd: 12, fx: [{t: dmg, m: 2, n: 2}], text: "ném ảnh liêm theo đường cong rồi quay về tay, {0.m} đòn chuẩn, xuyên tối đa {0.n} mục tiêu"}
  - {slot: skill, name: "Câu Hồn", cd: 18, fx: [{t: cc, k: knock, s: 1}, {t: antiKite}], text: "móc liêm kéo một mục tiêu trong 12 trượng về phía mình (khóa thả diều {0.s} s)"}
  - {slot: skill, name: "Vô Ảnh Bộ", cd: 20, fx: [{t: stealth, s: 2}, {t: dmg, m: 1.4}], text: "hòa vào bóng tối {0.s} s; đòn đầu tiên sau đó gây {1.m} đòn chuẩn"}
  - {slot: drawback, name: "Hồn Phệ", fx: [{t: ulDrainPerUse, p: 0.06, dur: 90, max: 2}, {t: lifespan}], text: "mỗi lần dùng Đoạn Hoàn, người cầm **−{0.p%} UL trong {0.dur} s** (cộng dồn tối đa {0.max} tầng). Ngoài trận: mất 1 năm thọ và tích một tầng *xói mòn bản ngã* (không hoàn trả)"}
element: Ám
form: liêm
forged: 0
origin_event: EVT-008
owners:
  - {owner: "Mặc Sơ", from: 0, to: 130, note: "người lập Thái Hằng Tông, giải mã Diêu Quang Bia, người dẫn đầu tiên được Hội Thề giao giữ nghi thức Thập Nhị Cộng Minh (chưa từng phải dùng nghi thức ấy); làm nghi thức nhận chủ cho mười một người giữ cốt năm HL 0"}
  - {owner: CHR-703, from: 860, to: 1003, note: "Mặc Vô Cực – tông chủ cuối của Thái Hằng; đảo chiều nghi thức ở Kiếp Hoàn Nguyên"}
  - {owner: "Mặc Uyên", from: 1003, to: 1150, note: "đệ tử Mặc Vô Cực, nhận chủ theo di mệnh thầy để lại trên đài (con đường 2), mang liêm trốn khỏi Cộng Minh Đài, lập Hoàn Nguyên Giáo năm 1005"}
  - {owner: CHR-201, from: 1860, to: 2001, note: "Giáo chủ Vô Tướng; chết trong nghi thức Thập Nhị Cộng Minh (2001.03)"}
  - {owner: "Thái Hằng Tông", from: 0, to: 1003, note: "quyền sở hữu tông môn (đã diệt vong)"}
  - {owner: FAC-02, from: 1005, to: 2001, note: "quyền sở hữu giáo phái"}
  - {owner: "Thập Nhị Hội", from: 2001, to: null, note: "giữ hộ; người giữ do Hội bầu ≥ 8/12 mỗi kỳ, nhận chủ qua nghi lễ của Hội và không được mở chế độ Chiến Đấu"}
events: [EVT-008, EVT-012, EVT-013, EVT-016, EVT-022, EVT-120, EVT-128, EVT-129]
chapters: [CH-07, CH-09, CH-10]
summary: "Nguyên Cốt hình lưỡi liêm của Thái Hằng Tông, trong tay Hoàn Nguyên Giáo tới HL 2001, nay do Thập Nhị Hội giữ hộ; Đoạn Hoàn phong ấn một hồn kỹ của mục tiêu và là công cụ Đoạt Hoàn, đổi lại Hồn Phệ."
---

# WPN-D11 · Diệt Hồn Liêm

> *"Ta chọn lưỡi liêm này không để gặt hồn người. Ta chọn nó để cắt sợi dây kéo hồn người đi."* – Mặc Sơ, theo truyền khẩu của dòng Mặc ở Thiên Cơ Lâu.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Lưỡi liêm cong dài, cán bằng cốt đen bóng; lưỡi trong suốt như băng đen, không phản chiếu ánh sáng |
| Thuộc tính | Ám |
| Thế lực sở hữu | Thái Hằng Tông (HL 0–1003) → không thế lực nào (1003–1005: Mặc Uyên giữ với tư cách cá nhân, nhận chủ theo di mệnh thầy) → [FAC-02 Hoàn Nguyên Giáo](../../factions/FAC-02-hoan-nguyen-giao.md) (1005–2001, [EVT-016](../../world/timeline.md)) → Thập Nhị Hội |
| Người nhận chủ (HL 1998) | [Mặc Thanh Hằng "Vô Tướng"](../../characters/antagonists/CHR-201-mac-thanh-hang.md) |

## 2. Nguồn gốc
Rèn từ **xương sườn dưới bên phải** của Nguyên Linh, cặp đối xứng với Huyết Nguyệt Đao. Mặc Sơ đã giải mã được rằng Nguyên Tâm "kéo" các hồn mảnh về bằng những sợi dây vô hình, và sẽ kéo mạnh nhất ở pha chí cực. Ông chọn hình **lưỡi liêm** để tượng trưng cho việc **cắt những sợi dây ấy**. Trong nghi thức gốc, người dẫn đứng ở trung tâm với Vô Danh Cốt, còn D11 do truyền nhân Thái Hằng được tông chủ trao tay (con đường 1, [divine-weapons §1.1](../../systems/divine-weapons.md)) giữ, đứng ở vị trí cuối vòng để "cắt" dòng kéo dư sau khi phong ấn đã được gia cố. Vì sinh ra để cắt hồn, chính liêm cũng dễ cắt vào hồn người cầm: đó là nguồn gốc của Hồn Phệ.

## 3. Lịch sử
- **HL 0 – 130 · Mặc Sơ.** Lập Thái Hằng Tông, giữ nghi thức Thập Nhị Cộng Minh ([EVT-008](../../world/timeline.md)); làm nghi thức nhận chủ cho mười một người giữ cốt (HL 0, [world-history](../../world/world-history.md)). Đặt lệ: **liêm không bao giờ được dùng lên người sống**.
- **HL 860 – 1003 · [Mặc Vô Cực](../../characters/historical/CHR-703-mac-vo-cuc.md).** Ông cầm liêm 143 năm (chỉ sau Mặc Uyên, 147 năm), và nhiều năm ở rìa Vực Khởi Nguyên chuẩn bị cho Hồn Triều HL 1000 ([EVT-012](../../world/timeline.md)). Thì thầm Hồi Quy và Hồn Phệ cộng dồn làm ông tin rằng mình có thể dùng liêm để "nối" thay vì "cắt" dòng hồn vào bản thân. Đó là Kiếp Hoàn Nguyên ([EVT-013](../../world/timeline.md)).
- **HL 1003 – 1150 · Mặc Uyên.** Trước khi tắt thở, Mặc Vô Cực chỉ định đệ tử thân truyền làm người kế; Mặc Uyên chạm vào liêm và nhận chủ theo **di mệnh** ([divine-weapons §1.1](../../systems/divine-weapons.md), con đường 2). Di mệnh ấy là lời trọn vẹn duy nhất ông nghe rõ; câu cuối của thầy thì ông chỉ nghe được nửa, vì bị hộ pháp kéo khỏi đài ([FAC-02](../../factions/FAC-02-hoan-nguyen-giao.md)). Mang liêm trốn khỏi Cộng Minh Đài; lập Hoàn Nguyên Giáo ([EVT-016](../../world/timeline.md)). Là người đầu tiên dùng Đoạn Hoàn lên người sống để Đoạt Hoàn, phá lệ của Mặc Sơ.
- **HL 1860 → 2001 · Mặc Thanh Hằng.** Nhận liêm khi kế vị ([EVT-022](../../world/timeline.md)). Đêm Trấn Nhạc Sơn ([EVT-120](../../world/timeline.md)), Đoạn Hoàn của bà khóa lần lượt từng hồn kỹ của Thạch Trấn Nhạc, mỗi lần một hồn kỹ; đặc năng Huyền Quy Phản Trấn không bị khóa. Ông gục vì kiệt lực sau nửa đêm giao chiến hai đấu một (cùng Ách). Tại rìa Vực ([EVT-128](../../world/timeline.md)), bà thấy sự thật về Hoàn Nguyên qua cộng minh và dừng tay. Trong nghi thức Tân Ước ([EVT-129](../../world/timeline.md)), bà tự đứng vào vị trí D11 và xoay lưỡi liêm về đúng ý nghĩa ban đầu: **cắt dây kéo hồn**. Vì đã từng mở chế độ Chiến Đấu với liêm, bà phải trả bằng toàn bộ hồn mảnh ([world-rules §1.4](../../world/world-rules.md)), và bà chết.
- **HL 2001 →.** Thập Nhị Hội giữ hộ liêm ([divine-weapons §5.2](../../systems/divine-weapons.md)). Mỗi kỳ, Hội bỏ phiếu ≥ 8/12 chọn người giữ; người đó nhận chủ qua nghi lễ của Hội và không được mở chế độ Chiến Đấu. D11 không gắn với ghế người dẫn hay với dòng Mặc.

## 4. Thế lực sở hữu
Thái Hằng Tông giữ đến HL 1003; từ 1003 tới 1005 liêm chỉ thuộc Mặc Uyên với tư cách cá nhân; Hoàn Nguyên Giáo giữ từ 1005 đến 2001, ở Vô Tướng Điện (LOC-26) tới đầu năm 2000 rồi ở Cốt Sơn (LOC-19). Đây là Nguyên Cốt duy nhất suốt 1 000 năm nằm ngoài vòng kiểm soát của Cấm Ước.

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó. HT = 0.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: ST 159 (hạng 2/12), TĐ 154 (hạng 1/12), TH 92 (hạng 1/12). Trục thấp: PT 0 (hạng 12/12), SS 15 (hạng 11/12). Trục lớn nhất chiếm 28,4% ngân sách (trần 35%). Chi phí đặc năng 70 (hạng 10/12), hoàn trả nhược điểm 23.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Đoạn Hoàn** (hồi 60 s): nhát liêm 2 đòn chuẩn, **phong ấn một hồn hoàn (một hồn kỹ)** do người cầm chọn trong **15 s**. **Không** khóa được đặc năng thần binh hay chiến pháp.

**Nhược điểm – Hồn Phệ:** mỗi lần dùng Đoạn Hoàn, người cầm **−6% UL trong 90 s** (cộng dồn tối đa 2 tầng). Ngoài trận: mất 1 năm thọ và tích một tầng *xói mòn bản ngã* (không hoàn trả).

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Hắc Nguyệt Liêm Ảnh* (hồi 12 s): ném ảnh liêm theo đường cong rồi quay về tay, 2 đòn chuẩn, xuyên tối đa 2 mục tiêu.
- *Câu Hồn* (hồi 18 s): móc liêm kéo một mục tiêu trong 12 trượng về phía mình (khóa thả diều 1 s).
- *Vô Ảnh Bộ* (hồi 20 s): hòa vào bóng tối 2 s; đòn đầu tiên sau đó gây 1,4 đòn chuẩn.
<!-- /sinh:kit -->

Đoạn Hoàn chỉ cắt được sợi nối giữa hồn hoàn và võ hồn, nên không khóa đặc năng thần binh hay chiến pháp (khớp đặc tả: Đoạn Hoàn khóa "1 hồn hoàn"). Khi mục tiêu bất động hoàn toàn (bị trói, bất tỉnh), Đoạn Hoàn có thể được duy trì đủ lâu để **Đoạt Hoàn** (cấm thuật, [soul-rings §3](../../systems/soul-rings.md)): giật hẳn hồn hoàn ra. Đoạt Hoàn gây thêm Hồn Phệ theo [soul-rings §3](../../systems/soul-rings.md).

Hậu quả ngoài trận của Hồn Phệ: ở 100 tầng xói mòn bản ngã, người cầm bắt đầu quên những ký ức gắn với chính mình. Vô Tướng mới tích khoảng 30 tầng: bà quên khuôn mặt thật của mình là do võ hồn Vô Tướng Diện, còn Hồn Phệ góp phần gây các vết nứt trên tay bà. Phần ngoài trận không được hoàn trả trong ngân sách.

**Chế độ Cộng Minh:** cảm nhận các "sợi dây" kéo hồn về Nguyên Tâm, và ở pha chí cực thì thấy chúng như những sợi tơ đen. Trong nghi thức, D11 là **lưỡi cắt cuối cùng**: cắt dòng kéo dư sau khi phong ấn đã khép. Nếu bị đảo chiều, D11 cắt **chính phong ấn**.

## 7. Điều kiện sử dụng
- Nhận chủ theo [divine-weapons §1.1](../../systems/divine-weapons.md). Lệ Thái Hằng chọn người dòng Mặc chỉ là lệ của tông đã mất; cốt không có khóa huyết thống. Sau Tân Ước: thủ tục ở [divine-weapons §5.2](../../systems/divine-weapons.md).
- Chiến Đấu R8+; Cộng Minh R4+.
- Bị coi là binh khí tà đạo; mang Diệt Hồn Liêm ở bất kỳ thành nào của chính thống là tội chết, cho tới Tân Ước.

## 8. Nâng cấp và tiến hóa
Chỉ tiến hóa ở chí cực Hồn Triều. Hướng dự kiến: Đoạn Hoàn có thể **trả lại** hồn hoàn đã bị Đoạt Hoàn cho nạn nhân, tức chuộc tội cho cấm thuật. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở đấu đơn (hạng 1, 108), thám hiểm (hạng 2, 129), truy kích/đào thoát (hạng 2, 150); **yếu** ở quần chiến (hạng 10, 74), công/thủ thành (hạng 11, 71), đánh boss (hạng 12, 83), hỗ trợ đội (hạng 11, 79). Điểm tổng hợp 95,4 (trung bình nhóm 100). Đấu đơn thắng trung bình 53,9%; thuận lợi nhất trước D07 Thanh Mộc Châm (63/37), bất lợi nhất trước D02 Huyết Nguyệt Đao (39/61).
<!-- /sinh:xep-hang -->

Khắc chế đối thủ dựa vào một hồn kỹ chủ lực và người chữa trị mỏng manh; thua Huyết Nguyệt Đao. Người cầm mỏng manh và mỗi lần dùng Đoạn Hoàn lại yếu đi, nên gần như không có chỗ trong trận đánh đội.

## 10. Vai trò trong cốt truyện
Binh khí của phản diện chính; công cụ của Đoạt Hoàn. Quyết định trận thất thủ của Huyền Thuẫn ở [CH-07](../../main-story/chapter-07.md). Ở [CH-10](../../main-story/chapter-10.md), lưỡi liêm được dùng đúng với lý do nó được rèn ra.

## 11. Bí mật và tin đồn
- Lịch sử chính thống gọi đây là "liêm gặt hồn của nghịch tông". Truyền khẩu của dòng Mặc (Thiên Cơ Lâu) giữ ý nghĩa thật. Hai cách hiểu này là hai nhánh của cùng một tông đã chết.
- Tín đồ Hoàn Nguyên Giáo tin rằng mỗi hồn hoàn bị Đoạt Hoàn qua liêm sẽ "được về nhà trước". Không có gì xảy ra như vậy: hồn hoàn chỉ chuyển sang kẻ thi triển.

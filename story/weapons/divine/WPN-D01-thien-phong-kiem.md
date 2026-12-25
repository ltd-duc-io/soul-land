---
id: WPN-D01
type: weapon
name: Thiên Phong Kiếm
tier: Thần-1
budget: 560
axes: {ST: 173, PT: 27, TD: 145, KC: 46, SS: 15, HT: 0, TH: 87}
special_cost: 83
drawback_refund: 16
style: "Công kích tốc độ"
kit:
  - {slot: special, name: "Đoạn Vực", cd: 40, fx: [{t: dmg, m: 5}, {t: domainCut, s: 4}], text: "nhát chém {0.m} đòn chuẩn **xuyên qua Lĩnh Vực** (Lĩnh Vực của đối thủ không giảm, không chặn, không làm chậm được nhát này) và vô hiệu Lĩnh Vực trúng phải {1.s} s. **Không** phá khiên, trận pháp hay tường (phá trận pháp và tường là phần riêng của D03)"}
  - {slot: skill, name: "Thiên Phong Lưu Ảnh", cd: 18, fx: [{t: mob, c: 2}, {t: dmg, m: 1.5}], text: "lướt tối đa {0.c} lần liên tiếp, mỗi lần để lại một kiếm ảnh chém trễ, tổng cộng {1.m} đòn chuẩn"}
  - {slot: skill, name: "Cửu Tiêu Phong Toàn", cd: 25, fx: [{t: dmg, m: 3, n: 4}, {t: cc, k: knock, s: 1, n: 4}], text: "lốc kiếm khí bán kính 8 trượng, {0.m} đòn chuẩn, đẩy lùi tối đa {1.n} mục tiêu {1.s} s"}
  - {slot: skill, name: "Chỉ Lộ", cd: 15, fx: [{t: dmg, m: 1}, {t: pen, p: 0.3, share: 0.08}, {t: sense, v: 4}], text: "đòn kế tiếp ({0.m} đòn chuẩn) bỏ qua {1.p%} PT; kiếm chỉ ra điểm yếu nhất trong phòng tuyến đối thủ"}
  - {slot: drawback, name: "Kiếm Tâm Bất Loạn", fx: [{t: speedLossOnCC, s: 5}], text: "bị khống chế (choáng, trói, câm lặng) thì mất toàn bộ thưởng TĐ của kiếm trong {0.s} s"}
element: Phong
form: kiếm
forged: 0
origin_event: EVT-008
owners:
  - {owner: "Lạc Phong", from: 0, to: 61, note: "người giữ cốt đầu tiên tại Hội Thề Thập Nhị; lập SEC-01 năm 12; năm 61 trao tay (con đường 1) cho người kế rồi ẩn cư tới khi mất năm 171"}
  - {owner: "Lạc Trường Không", from: 968, to: 1021, note: "Các chủ thời Kiếp Hoàn Nguyên; một trong những người tấn công Mặc Vô Cực trên Cộng Minh Đài"}
  - {owner: "Lạc Vân Tiêu", from: 1890, to: 1958, note: "cha của Lạc Thiên Hành và Lạc Kinh Hồng; chọn Thiên Hành kế vị"}
  - {owner: CHR-301, from: 1958, to: 1999, note: "nhận chủ khi kế vị (EVT-023); trọng thương 1999.07 thì trao lại"}
  - {owner: CHR-002, from: 1999, to: null, note: "cha trao nhận chủ ở lễ đình chiến EVT-119 (sau khi ông trọng thương ở EVT-118); chế độ Cộng Minh (R4); người giữ cốt của Thập Nhị Cộng Minh Trận từ 2001.03"}
  - {owner: SEC-01, from: 12, to: null, note: "quyền sở hữu tông môn; trước năm 12 thuộc dòng họ Lạc"}
events: [EVT-008, EVT-009, EVT-013, EVT-019, EVT-023, EVT-102, EVT-118, EVT-119, EVT-129]
chapters: [CH-01, CH-06, CH-10]
summary: "Nguyên Cốt hình kiếm, thần binh công kích tốc độ của Thiên Phong Kiếm Các; đặc năng Đoạn Vực chém xuyên qua Lĩnh Vực và vô hiệu nó trong chốc lát."
---

# WPN-D01 · Thiên Phong Kiếm

> *"Gió không chọn đường. Gió tìm khe hở."* – khắc trên chuôi kiếm, tương truyền là lời Lạc Phong.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (ngân sách 560) – xem [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Trường kiếm một lưỡi hẹp, thân trắng ngà vân xám như mây gió |
| Thuộc tính | Phong |
| Tông môn sở hữu | [SEC-01 Thiên Phong Kiếm Các](../../factions/SEC-01-thien-phong-kiem-cac.md) |
| Người nhận chủ (HL 1998) | [Lạc Thiên Hành](../../characters/leaders/CHR-301-lac-thien-hanh.md) |
| Người nhận chủ (từ 1999.07) | [Lạc Thanh Y](../../characters/protagonists/CHR-002-lac-thanh-y.md) |

## 2. Nguồn gốc
Rèn từ **xương ngón trỏ bàn tay phải** của Nguyên Linh, đại cốt mảnh và dài nhất trong mười hai. Khi được khai quật trong Cốt Tranh ([EVT-007](../../world/timeline.md)), khúc xương luôn tỏa ra một luồng gió hướng về một phía nhất định. Lạc Phong, người mang võ hồn kiếm hệ Phong, nói đó là "ngón tay chỉ đường". Ông không thuộc thị tộc nào, và cả hai phía Cốt Tranh đều tin ông vì ông chưa từng rút kiếm trước đối thủ yếu hơn; đó là lý do ông được chia cốt. Tại Hội Thề Thập Nhị ([EVT-008](../../world/timeline.md)), ông chọn hình kiếm, vì kiếm là thứ duy nhất cùng lúc "chỉ" và "cắt". Công Dã Tử giữ nguyên độ thon của khúc xương, nên đây là Nguyên Cốt nhẹ nhất. Theo Luật Đồng Lượng, phần cốt tủy dư ra không dồn vào sức nặng mà dồn vào tốc độ.

## 3. Lịch sử
- **HL 0 – 61 · Lạc Phong.** Mang kiếm đi khắp Trung Nguyên trong 12 năm rồi lập Kiếm Các trên Thiên Phong Sơn ([EVT-009](../../world/timeline.md)). Đặt lệ "**kiếm theo người, người theo Các**": chỉ Các chủ được nhận chủ. Năm 61, ông trao tay (con đường 1, [divine-weapons §1.1](../../systems/divine-weapons.md)) cho người kế rồi ẩn cư tới khi mất năm 171.
- **HL 968 – 1021 · Lạc Trường Không.** Có mặt tại nghi thức Hồn Triều HL 1000. Khi Mặc Vô Cực đảo chiều cộng minh ([EVT-013](../../world/timeline.md)), Đoạn Vực của ông là nhát chém đầu tiên phá Lĩnh Vực của Thái Hằng trên Cộng Minh Đài. Kiếm Các coi đó là chiến công, đồng thời là lý do họ ký **Phần Thư Lệnh** ([EVT-014](../../world/timeline.md)).
- **HL 1450 · Huyết Sa Chi Biến** ([EVT-019](../../world/timeline.md)). Kiếm khi ấy nằm trong tay Các chủ đương nhiệm ở Thiên Phong Sơn, **không** có mặt ở bãi cát: Huyền Quy Thuẫn đã ở Cốt Sơn, Cấm Ước chỉ cho thêm một cốt, mà Kiếm Các và Đao Môn không ai chịu nhường. Chính vì không có thần binh hỗ trợ, đội của Lạc Kinh Vân mới hoảng loạn rút chạy. Chi tiết này nằm trong lời sám hối của Lạc Kinh Vân, bị giấu cùng bức thư của Hạ Hầu Viêm ([EVT-117](../../world/timeline.md)).
- **HL 1890 – 1958 · Lạc Vân Tiêu.** Năm 1958, ông chọn trưởng tử Thiên Hành thay vì thứ tử thiên tài Kinh Hồng ([EVT-023](../../world/timeline.md)), vì "Kinh Hồng cầm kiếm để thắng, Thiên Hành cầm kiếm để giữ".
- **HL 1958 – 1999 · Lạc Thiên Hành.** Hồn Danh *Thiên Phong Kiếm Tôn*. Năm 1999.07, Lạc Kinh Hồng đoạt kiếm ngay tại lễ công bố bức thư ở Vấn Kiếm Đài ([EVT-118](../../world/timeline.md)). Thiên Hành giữ được kiếm nhưng kinh mạch bị Phệ Hồn Trùng cắn đứt. Ông trao nhận chủ cho con gái ở lễ đình chiến ([EVT-119](../../world/timeline.md)).
- **HL 1999 → · Lạc Thanh Y.** Ở R4, nàng chỉ dùng được chế độ Cộng Minh. Nàng để kiếm lại Thiên Phong Sơn khi dự Hội Nghị Thiên Công ([EVT-122](../../world/timeline.md)), mang kiếm tới tổng động viên 2001.02 và giữ vị trí D01 trong nghi thức Thập Nhị Cộng Minh ([EVT-129](../../world/timeline.md)).

## 4. Tông môn sở hữu
Thuộc SEC-01 từ HL 12. Kiếm được thờ ở **Vấn Kiếm Đài** khi không ai mang. Theo môn quy, kiếm chỉ rời núi khi Các chủ xuất chinh. Việc Thanh Y mang kiếm xuống núi tới tổng động viên năm 2001 là lần đầu tiên một người chưa phải Các chủ làm vậy.

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó.

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: ST 173 (hạng 1/12), TĐ 145 (hạng 2/12), TH 87 (hạng 2/12). Trục thấp: PT 27 (hạng 11/12), KC 46 (hạng 11/12), SS 15 (hạng 11/12). Trục lớn nhất chiếm 30,9% ngân sách (trần 35%). Chi phí đặc năng 83 (hạng 8/12), hoàn trả nhược điểm 16.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Đoạn Vực** (hồi 40 s): nhát chém 5 đòn chuẩn **xuyên qua Lĩnh Vực** (Lĩnh Vực của đối thủ không giảm, không chặn, không làm chậm được nhát này) và vô hiệu Lĩnh Vực trúng phải 4 s. **Không** phá khiên, trận pháp hay tường (phá trận pháp và tường là phần riêng của D03).

**Nhược điểm – Kiếm Tâm Bất Loạn:** bị khống chế (choáng, trói, câm lặng) thì mất toàn bộ thưởng TĐ của kiếm trong 5 s.

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Thiên Phong Lưu Ảnh* (hồi 18 s): lướt tối đa 2 lần liên tiếp, mỗi lần để lại một kiếm ảnh chém trễ, tổng cộng 1,5 đòn chuẩn.
- *Cửu Tiêu Phong Toàn* (hồi 25 s): lốc kiếm khí bán kính 8 trượng, 3 đòn chuẩn, đẩy lùi tối đa 4 mục tiêu 1 s.
- *Chỉ Lộ* (hồi 15 s): đòn kế tiếp (1 đòn chuẩn) bỏ qua 30% PT; kiếm chỉ ra điểm yếu nhất trong phòng tuyến đối thủ.
<!-- /sinh:kit -->

Đoạn Vực không mang nhãn Phá Áp: kiếm cắt được Lĩnh Vực (ý niệm của một hồn sư) nhưng không vượt được Định luật Hồn Áp. Phá trận pháp và tường là chức năng riêng của [Phá Quân Kích](WPN-D03-pha-quan-kich.md); phá khiên đơn thuần thì [Thiên Cơ Bàn](WPN-D08-thien-co-ban.md) cũng có (*Sát Trận*, giá ×0,5 theo [power-balance §5.1](../../systems/power-balance.md)). Kiếm Tâm Bất Loạn là lúc kiếm "ngừng gió" vì tâm người cầm bị giam.

**Chế độ Cộng Minh (R4+):** cảm ứng hướng các Nguyên Cốt khác trong 100 dặm như một làn gió kéo nhẹ. Trong nghi thức, giữ "nhịp mở" của trận: luồng gió đưa cộng minh từ cốt này sang cốt kia.

## 7. Điều kiện sử dụng
- Nhận chủ theo [divine-weapons §1.1](../../systems/divine-weapons.md): người nhận chủ đương nhiệm trao tay hoặc để di mệnh; khi người nhận chủ chết không chỉ định, Kiếm Các làm nghi lễ nhận chủ của mình (7 ngày); sau Tân Ước, nếu Kiếm Các không còn thì Thập Nhị Hội làm thay ([divine-weapons §5.1](../../systems/divine-weapons.md)). Lệ "kiếm theo người, người theo Các" (chỉ Các chủ được nhận chủ, §3) là lệ nội bộ, không phải điều kiện của cốt.
- Chiến Đấu: R8+. Ở R6–R7, kiếm hút cạn hồn lực trong vài giây.
- Cộng Minh: R4+.
- Hợp nhất với võ hồn Khí – Phong (+5% hiệu quả binh khí cùng loại, [martial-souls §1](../../systems/martial-souls.md)).

## 8. Nâng cấp và tiến hóa
Nguyên Cốt không cường hóa theo bậc thông thường. Tiến hóa **Thần-1 → Thần-2 → Thần-3** (ngân sách 560 → 680 → 820) chỉ xảy ra trong pha chí cực Hồn Triều khi có Thần Hoàn hoặc nghi thức Thập Nhị Cộng Minh ([power-balance §6](../../systems/power-balance.md)). Hướng dự kiến: Đoạn Vực mở rộng thành một đường chém dài và giảm hồi chiêu. **Không có trong phiên bản đầu.**

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở thám hiểm (hạng 1, 140), truy kích/đào thoát (hạng 1, 159); **yếu** ở quần chiến (hạng 11, 72), đánh boss (hạng 11, 88), hỗ trợ đội (hạng 10, 79). Điểm tổng hợp 100,5 (trung bình nhóm 100). Đấu đơn thắng trung bình 50,7%; thuận lợi nhất trước D07 Thanh Mộc Châm (59/41), bất lợi nhất trước D06 Huyền Quy Thuẫn (41/59).
<!-- /sinh:xep-hang -->

Kiếm nhanh khắc chế người chữa trị mỏng manh và các cốt dựa vào Lĩnh Vực; thua thuẫn, vì bị khống chế và phản chấn làm mất thưởng tốc độ. Mạnh khi được tự do di chuyển, yếu khi phải giữ một vị trí trong trận đánh đội.

## 10. Vai trò trong cốt truyện
Là mục tiêu của Lạc Kinh Hồng và Hoàn Nguyên Giáo ở [CH-06](../../main-story/chapter-06.md). Việc trao kiếm cho Thanh Y đánh dấu bước chuyển thế hệ của Kiếm Các. Ở [CH-10](../../main-story/chapter-10.md), Thanh Y cầm D01 mở đầu vòng cộng minh.

## 11. Bí mật và tin đồn
- Đệ tử đồn rằng kiếm "chỉ về Cốt Sơn" mỗi đêm trăng non. Thực chất đây là lực Hồi Quy yếu ớt mà mọi hồn mảnh đều có ([world-rules §1.2](../../world/world-rules.md)): ngón tay của Nguyên Linh luôn chỉ về Nguyên Tâm.
- Nhật ký của Lạc Trường Không trong Tàng Kiếm Lâu ghi rằng ông "nghe thấy Mặc Vô Cực khóc trước khi chết". Kiếm Các chưa từng công bố dòng này.

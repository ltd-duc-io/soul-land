---
id: WPN-D12
type: weapon
name: Vô Danh Cốt
tier: Thần-1
budget: 560
axes: {ST: 78, PT: 80, TD: 79, KC: 83, SS: 85, HT: 84, TH: 14}
special_cost: 67
drawback_refund: 10
style: "Khuếch đại, chìa khóa"
kit:
  - {slot: special, name: "Cộng Minh Vạn Hồn", cd: 60, fx: [{t: amp, p: 0.3, dur: 20, n: 5}], text: "vùng 20 trượng, {0.dur} s, hồn kỹ của tối đa {0.n} người trong vùng (kể cả người cầm) +{0.p%} uy lực. Chức năng nghi thức (khuếch đại, định hướng cộng minh của 11 cốt) thuộc chế độ Cộng Minh, không tính chi phí"}
  - {slot: skill, name: "Hư Tâm", cd: 25, fx: [{t: immune, vs: skill, s: 4}], text: "người cầm *trống rỗng* {0.s} s, mọi hồn kỹ nhắm vào mình xuyên qua không trúng"}
  - {slot: skill, name: "Vạn Hồn Hồi Hưởng", cd: 25, fx: [{t: echo, m: 4, team: true}], text: "lặp hồn kỹ cuối cùng một đồng minh vừa dùng, ở uy lực bằng {0.m} đòn chuẩn"}
  - {slot: skill, name: "Định Tâm", cd: 45, fx: [{t: cleanse, n: 4}], text: "xóa thì thầm Hồi Quy và hiệu ứng tinh thần cho tối đa {0.n} người trong 10 trượng"}
  - {slot: drawback, name: "Vô Chủ Chi Cốt", fx: [{t: willTest, fail: 0.2, s: 10}], text: "mỗi lần dùng đặc năng phải qua thử ý chí, {0.fail%} thất bại thì {0.s} s mất kiểm soát (không dùng được hồn kỹ, không phân biệt bạn thù). Ngoài trận: thì thầm Hồi Quy gấp ba (không hoàn trả)"}
element: Vô
form: cốt trượng
forged: 0
origin_event: EVT-008
owners:
  - {owner: SEC-06, from: 0, to: 1003, anomaly: "chỉ trông giữ theo Hội Thề Thập Nhị, không đứng tên sở hữu", note: "niêm phong trong Thủ Cốt Điện theo Hội Thề Thập Nhị; không ai nhận chủ"}
  - {owner: LOC-20, from: 1003, to: 2001, anomaly: "thất lạc – không ai sở hữu hay nhận chủ", note: "bị hút xuống Vực Khởi Nguyên trong Kiếp Hoàn Nguyên; kẹt ở thành vực làm nút chặn phong ấn; nứt năm 1983 do phong ấn rò rỉ, vết nứt tự liền"}
  - {owner: CHR-001, from: 2001, to: 2001, attune: "2000-11", note: "Tần Mặc nhận chủ với tư cách người dẫn (2001.03) theo con đường 4: cưỡng ép của Giáo lấy cậu làm vật dẫn từ 2000.11; mất liên kết khi tia Nguyên Tâm rút về Nguyên Tâm sau nghi thức"}
  - {owner: "Thập Nhị Hội", from: 2001, to: null, note: "giữ hộ sau Tân Ước; người dẫn do Hội bầu luân phiên nhận chủ qua nghi lễ của Hội"}
events: [EVT-008, EVT-012, EVT-013, EVT-024, EVT-112, EVT-125, EVT-127, EVT-128, EVT-129]
chapters: [CH-01, CH-04, CH-09, CH-10]
summary: "Đại cốt thứ mười hai, nằm sát Nguyên Tâm; không phải vũ khí mà là chìa khóa của người dẫn nghi thức. Thất lạc dưới Vực từ 1003; năm 1983 một tia Nguyên Tâm thoát qua vết nứt và cấy vào Tần Mặc."
---

# WPN-D12 · Vô Danh Cốt

> *"Cốt thứ mười hai không có tên, vì gọi tên nó là gọi nó tỉnh dậy."* – lời dặn của Thạch Thủ Chân khi niêm phong Thủ Cốt Điện.

## 1. Thông tin cơ bản
| Mục | Giá trị |
|---|---|
| Cấp bậc | Thần-1 (560) – [divine-weapons.md](../../systems/divine-weapons.md) |
| Hình thái | Cốt trượng dài ngang người, trắng trong như sứ; vết nứt năm 1983 đã liền, chỉ còn một đường vân mờ |
| Thuộc tính | Vô |
| Thế lực trông giữ | Không thế lực nào đứng tên sở hữu ([divine-weapons §1.1](../../systems/divine-weapons.md)). SEC-06 trông giữ theo Hội Thề (niêm phong, 0–1003) → thất lạc dưới [LOC-20](../../world/world-map.md) (1003–2001) → Thập Nhị Hội giữ hộ |
| Liên kết đặc biệt | Tia Nguyên Tâm thoát qua vết nứt năm 1983, cấy trong [Tần Mặc](../../characters/protagonists/CHR-001-tan-mac.md), tạo nên võ hồn [Không Hồn](../../systems/martial-souls.md) (đến 2001) |

## 2. Nguồn gốc
Đây là **xương bao quanh Nguyên Tâm**, nằm chính giữa lồng ngực, đại cốt duy nhất chạm trực tiếp vào trái tim. Cốt này không có hình dạng gợi ý; nó "trống", giống như một chỗ dành sẵn. Mặc Sơ đọc được ở tầng thứ tám của Diêu Quang Bia rằng nghi thức cần "một dẫn", và cốt thứ 12 chính là vật của người dẫn: nó **khuếch đại cộng minh của 11 cốt kia** và hướng chúng vào phong ấn.

Trong Cốt Tranh ([EVT-007](../../world/timeline.md)), nó không trồi hẳn như mười một cốt kia mà chỉ nhô một đầu ở miệng Vực vào lúc chí cực HL −1. Tiếng gọi ở đó mạnh tới mức không thị tộc nào giữ nổi. Công Dã Tử cắt lấy một đoạn, và Thạch Thủ Chân mang đoạn ấy ra; cách ông giữ mình trên quãng đường đó về sau thành "khẩu quyết giữ cốt" của [SEC-06](../../factions/SEC-06-huyen-thuan-tong.md). Hội Thề quyết định không ai giữ nó trong đời thường. [Công Dã Tử](../../characters/historical/CHR-702-cong-da-tu.md) chỉ rèn nó thành một cốt trượng đơn giản, không khắc gì. Theo **Luật Đồng Lượng**, ông lấy đúng một phần cốt tủy như mọi cốt khác (ngân sách 560). Phần dư thừa của xương này vẫn gắn với Nguyên Tâm. Câu Công Dã Tử viết riêng trong Đỉnh Văn Lục, "nó nặng bằng mười một cốt kia cộng lại" ([WPN-D04](WPN-D04-thien-cong-dinh.md)), nói về **trọng lượng cốt tủy** (thứ mà cái cân D04 cảm được), không phải sức nặng của thớ xương: phần lớn cốt tủy ấy là phần dư gắn với Nguyên Tâm, không đi vào cốt trượng, nên cốt trượng cầm nhẹ như sứ và chỉ số vẫn theo ngân sách 560; về thớ xương, đại cốt dày và nặng nhất vẫn là D03. Phần dư ấy cũng là lý do khi rơi xuống Vực, nó tự "bám" vào thành vực và trở thành nút chặn.

## 3. Lịch sử
- **HL 0 – 1003 · Thủ Cốt Điện.** Niêm phong ở Trấn Nhạc Sơn ([SEC-06](../../factions/SEC-06-huyen-thuan-tong.md)). Chỉ được đưa ra ở khoảnh khắc cuối của nghi thức, trao cho người dẫn Thái Hằng. Vài tháng trước đó, người dẫn làm nghi thức nhận chủ (con đường 4, [divine-weapons §1.1](../../systems/divine-weapons.md)) với cốt ngay trong điện; nhận chủ chỉ hoàn tất khi ông chạm vào cốt trên đài. Lần duy nhất làm theo lệ này là cuối năm 1002 tới 1003.03, và Mặc Vô Cực chết trước khi chạm vào cốt, nên D12 vẫn chưa từng có chủ.
- **HL 1000 – 1003 · Hồn Triều HL 1000** ([EVT-012](../../world/timeline.md)) và **Kiếp Hoàn Nguyên** ([EVT-013](../../world/timeline.md)). Mặc Vô Cực đảo chiều cộng minh trước khi D12 được mang tới. Thiếu D12, vòng không đủ 11 cốt hiện diện quanh D11 nên đảo chiều **không trọn** ([world-rules §1.4](../../world/world-rules.md)): phong ấn không mở, nhịp lệch dội ngược thành xung kích. Xung kích lan qua Cốt Sơn, đánh vỡ Thủ Cốt Điện, và D12 bị hút xuống Vực. Nó kẹt ở thành vực, **vô tình làm nút chặn**, nên phong ấn Diêu Quang không vỡ dù không được gia cố.
- **HL 1983 · Bắc Cương Địa Chấn** ([EVT-024](../../world/timeline.md)). Giữa hai kỳ triều, phong ấn **rò rỉ** (tiền lệ: Băng Kiếp 1720). Áp lực tích tụ do rò rỉ dồn lên chỗ D12 đang làm nút chặn và làm cốt nứt ([world-rules §3.4](../../world/world-rules.md)). Qua vết nứt, **một tia Nguyên Tâm** (không phải mảnh xương của cốt) thoát ra, đi theo **Bắc Mạch** của Cốt Mạch ([world-map](../../world/world-map.md)) lên Sương Khẩu và cấy vào một trẻ sơ sinh, tạo nên "vết khuyết" Không Hồn của Tần Mặc. D12 không mất cốt tủy; vết nứt tự liền trong vài năm.
- **HL 1998 · Bia cộng minh** ([EVT-112](../../world/timeline.md)). Diêu Quang Bia gốc phản ứng với tia Nguyên Tâm trong Tần Mặc. Trong ảo ảnh, cậu thấy một ngọn núi đen vỡ toác và một khúc xương trắng rơi xuống vực (gợi S6). Khi ấy cậu chưa hiểu mình thấy gì. Ngoài Huyền Thuẫn Tông (biết qua ô vân thứ 13 của thuẫn) và Hoàn Nguyên Giáo, chỉ Thiên Cơ Lâu ngờ D12 còn đó, từ sau Lạc Nhật (CH-03); vì sao cốt rơi xuống vực thì tới [CH-07](../../main-story/chapter-07.md) mới được nói ra.
- **HL 2000 · Mộng Cảnh và bắt cóc** ([EVT-125](../../world/timeline.md), [EVT-127](../../world/timeline.md)). Diêu Quang tiết lộ vai trò của D12. Hoàn Nguyên Giáo bắt Tần Mặc vì cậu là "nam châm" duy nhất kéo D12 khỏi thành vực. Từ tháng 11, Giáo xích cậu ở rìa Vực và tiến hành **cưỡng ép Thái Hằng** trên D12, lấy vết khuyết của cậu làm vật dẫn ([divine-weapons §1.1](../../systems/divine-weapons.md), con đường 4). D12 thật sự vô chủ nên lần cưỡng ép này hợp lệ, khác với D06 và D10.
- **HL 2001.03 · Người dẫn** ([EVT-128](../../world/timeline.md), [EVT-129](../../world/timeline.md)). Tần Mặc kéo D12 lên, chạm vào trước Vô Tướng, nhận chủ theo con đường 4 và dẫn nhịp Thập Nhị Cộng Minh. Sau nghi thức, tia Nguyên Tâm rút khỏi cậu về **Nguyên Tâm**, liên kết nhận chủ biến mất. Thập Nhị Hội giữ hộ cốt.

## 4. Thế lực sở hữu
Không thế lực nào được giữ D12 để dùng. Huyền Thuẫn Tông chỉ niêm phong. Thập Nhị Hội giữ hộ nó cho người dẫn được bầu luân phiên mỗi kỳ Hồn Triều ([divine-weapons §5.2](../../systems/divine-weapons.md)); không thế lực hay dòng máu nào độc quyền.

## 5. Chỉ số
Số liệu chuẩn (bảy trục, chi phí đặc năng, hoàn trả, khối `kit` của đặc năng và kỹ năng) nằm ở **frontmatter file này**, là nguồn duy nhất. Bảng [divine-weapons §2](../../systems/divine-weapons.md), bảng [§4](../../systems/divine-weapons.md) và các khối sinh tự động trong file này đều sinh từ đó. Phân bố đều; vai trò người dẫn nghi thức không tính vào chi phí chiến đấu ([divine-weapons §2](../../systems/divine-weapons.md)).

<!-- sinh:truc · sinh bằng tools/balance-sim.mjs --write -->
Trục nổi bật: SS 85 (hạng 3/12). Trục lớn nhất chiếm 15,2% ngân sách (trần 35%). Chi phí đặc năng 67 (hạng 11/12), hoàn trả nhược điểm 10.
<!-- /sinh:truc -->

## 6. Kỹ năng đặc biệt
<!-- sinh:kit · nguồn: khối kit ở frontmatter, sinh bằng tools/balance-sim.mjs --write -->
**Đặc năng – Cộng Minh Vạn Hồn** (hồi 60 s): vùng 20 trượng, 20 s, hồn kỹ của tối đa 5 người trong vùng (kể cả người cầm) +30% uy lực. Chức năng nghi thức (khuếch đại, định hướng cộng minh của 11 cốt) thuộc chế độ Cộng Minh, không tính chi phí.

**Nhược điểm – Vô Chủ Chi Cốt:** mỗi lần dùng đặc năng phải qua thử ý chí, 20% thất bại thì 10 s mất kiểm soát (không dùng được hồn kỹ, không phân biệt bạn thù). Ngoài trận: thì thầm Hồi Quy gấp ba (không hoàn trả).

**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):
- *Hư Tâm* (hồi 25 s): người cầm *trống rỗng* 4 s, mọi hồn kỹ nhắm vào mình xuyên qua không trúng.
- *Vạn Hồn Hồi Hưởng* (hồi 25 s): lặp hồn kỹ cuối cùng một đồng minh vừa dùng, ở uy lực bằng 4 đòn chuẩn.
- *Định Tâm* (hồi 45 s): xóa thì thầm Hồi Quy và hiệu ứng tinh thần cho tối đa 4 người trong 10 trượng.
<!-- /sinh:kit -->

*Trong nghi thức*, Cộng Minh Vạn Hồn khuếch đại và định hướng cộng minh của mọi Nguyên Cốt khác. Nó bắt buộc phải có để **gia cố** theo thiết kế Tân Ước; nghi thức đảo chiều chỉ cần D12 hiện diện ([divine-weapons §1.2](../../systems/divine-weapons.md)). Chức năng này thuộc chế độ Cộng Minh, không tính vào chi phí chiến đấu. Vô Chủ Chi Cốt bắt nguồn từ việc cốt chưa từng thuộc về ai và chống lại việc bị sở hữu. Điều kiện nhận chủ nằm ở §7, không phải nhược điểm.

**Chế độ Cộng Minh:** cảm nhận tất cả Nguyên Cốt trên đại lục, không giới hạn 100 dặm, và cảm nhận nhịp của Nguyên Tâm.

## 7. Điều kiện sử dụng
- Nhận chủ (chuẩn): người dẫn do Thập Nhị Hội bầu học "khẩu quyết giữ cốt" (SEC-06) và dây thứ bảy của Âm Quyển (SEC-09), rồi nhận chủ qua nghi lễ của Hội ([divine-weapons §5.2](../../systems/divine-weapons.md)). Không có điều kiện huyết thống.
- Vết khuyết (Không Hồn) và huyết mạch Mặc (mang truyền khẩu nghi thức) chỉ giúp **đồng nhịp nhanh hơn**, không phải con đường nhận chủ.
- **Lần nhận chủ năm 2001** đi theo con đường 4 (cưỡng ép Thái Hằng), con đường duy nhất mở với một cốt chưa từng có chủ trước khi có Thập Nhị Hội (năm HL 0, mười một cốt kia cũng nhận chủ lần đầu theo con đường này, xem [world-history EVT-008](../../world/world-history.md)). Nghi thức do Vô Tướng chủ trì, lấy Tần Mặc làm vật dẫn từ 2000.11, nên khi chín (sau bốn tháng) cốt đồng nhịp với cả hai. Ai chạm vào trước thì nhận chủ. Tần Mặc, vừa được cắt xích và đã học khẩu quyết từ Thạch Kiên, chạm vào trước ([CH-10](../../main-story/chapter-10.md)). Bốn tháng làm vật dẫn cũng là thời gian đồng nhịp ≥ 30 ngày ([divine-weapons §1.2](../../systems/divine-weapons.md)).
- Hoàn Nguyên Giáo cần Tần Mặc vì vết khuyết là "nam châm" duy nhất kéo D12 khỏi thành vực; nghi thức đảo chiều chỉ cần D12 hiện diện ([divine-weapons §1.2](../../systems/divine-weapons.md)).
- Chiến Đấu R8+; Cộng Minh R4+. Tần Mặc ở R4-T8 chỉ dùng chế độ Cộng Minh.
- **Điều kiện thực tế:** người giữ D12 là người dẫn, mà người dẫn phải chưa từng mở chế độ Chiến Đấu để đứng được trong nghi thức ([world-rules §1.4](../../world/world-rules.md)). Vì vậy Thập Nhị Hội cấm người dẫn mở chế độ Chiến Đấu với D12; kẻ cướp được cốt cũng không mở được, vì cướp không phải là nhận chủ ([divine-weapons §1](../../systems/divine-weapons.md)). Chỉ số Chiến Đấu của D12 chỉ làm mốc so sánh cho Ngụy Thần Binh.
- **Khi không mở chế độ Chiến Đấu:** người dẫn dùng D12 ở chế độ Cộng Minh (cảm ứng mọi Nguyên Cốt, nghe nhịp Nguyên Tâm) và chiến đấu bằng binh khí riêng.
- Sau Tân Ước, Hằng Hồn của Tần Mặc **không còn** cộng minh được với Nguyên Cốt.

## 8. Nâng cấp và tiến hóa
Không thể cường hóa. Tiến hóa Thần-2/3 về lý thuyết đòi hỏi Thần Hoàn từ chính Nguyên Tâm. **Không có trong phiên bản đầu.** Móc nối: phần cốt tủy dư vẫn gắn với Nguyên Tâm có thể là chìa khóa để hiểu Hồn Triều trong các bản mở rộng.

## 9. Điểm mạnh và điểm yếu
<!-- sinh:xep-hang · sinh bằng tools/balance-sim.mjs --write -->
Theo mô phỏng ([divine-weapons §3](../../systems/divine-weapons.md)): **mạnh** ở hỗ trợ đội (hạng 2, 120); **yếu** ở đấu đơn (hạng 12, 94). Điểm tổng hợp 99,1 (trung bình nhóm 100). Đấu đơn thắng trung bình 46,9%; thuận lợi nhất trước D06 Huyền Quy Thuẫn (52/48), bất lợi nhất trước D11 Diệt Hồn Liêm (40/60).
<!-- /sinh:xep-hang -->

*Hư Tâm* vô hiệu đối thủ dựa vào hồn kỹ; *Cộng Minh Vạn Hồn* nâng cả đội. Là vật không thể thay thế của nghi thức.

## 10. Vai trò trong cốt truyện
Là **trục** của cốt truyện chính. Nó được gợi ra ở [CH-01](../../main-story/chapter-01.md) qua Không Hồn, hé lộ ở [CH-04](../../main-story/chapter-04.md), giải thích ở [CH-09](../../main-story/chapter-09.md), và giữ vai trò người dẫn ở [CH-10](../../main-story/chapter-10.md).

## 11. Bí mật và tin đồn
- Tên "Vô Danh" không phải vì không ai đặt tên. Trên Diêu Quang Bia, cốt này được gọi bằng một chữ. Mặc Sơ đọc nó cho Thạch Thủ Chân nghe, và ông, vốn không biết chữ, không bao giờ dám nhắc lại, vì khi nghe nó, ông nghe thấy nhịp tim dưới chân Cốt Sơn.
- Ô vân thứ 13 trên [Huyền Quy Thuẫn](WPN-D06-huyen-quy-thuan.md) là khóa nối với cốt này; nó nóng lên trong đêm Bắc Cương Địa Chấn.

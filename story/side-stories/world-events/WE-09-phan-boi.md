---
id: WE-09
type: world-event
name: "Phản bội"
category: politics
trigger: "NPC đệ tử hoặc trưởng lão vào nhánh Phản bội theo đúng điều kiện ở disciple-management §5 (đệ tử) và §7.3 (trưởng lão), HOẶC đủ điều kiện đảo chính nội bộ hay người giữ Nguyên Cốt bỏ tông (§2), HOẶC đồng minh phá hiệp ước, HOẶC FAC-02 cài gián điệp (trước Tân Ước), HOẶC tàn dư Giáo mạo danh một tông để mua chuộc (sau Tân Ước)"
frequency: "Mỗi tick, NPC đủ điều kiện: 3%; nếu thế lực đối địch chủ động mua chuộc: 8%; trước Tân Ước FAC-02 có 1 hành động 'cài người' mỗi 6 tick"
factions: [FAC-02, SEC-01, SEC-02, SEC-07, SEC-08, FAC-01, FAC-03]
locations: [LOC-06, LOC-10, LOC-18, LOC-05, LOC-13]
related_events: [EVT-028, EVT-115, EVT-118, EVT-113, EVT-120]
chapters: [CH-01, CH-04, CH-05, CH-06, CH-07]
---

# WE-09 · Phản bội

## 1. Mô tả
Một người hoặc một thế lực quay lưng: đệ tử Phản Tông, trưởng lão bán tin, đồng minh xé hiệp ước. Phản bội là nguồn chính của cớ chiến và thù hận nhiều thế hệ. Trong cốt truyện chính, phản bội là chủ đề lặp lại (EVT-028, EVT-113, EVT-115, EVT-118, EVT-120).

**Tàn dư Hoàn Nguyên Giáo (sau Tân Ước).** Phần lớn tín đồ đã tan rã. Một nhóm nhỏ không chịu tin rằng Giáo chủ tự bước vào ô Diệt Hồn Liêm; với họ, liên minh đã hại bà rồi bịa ra câu chuyện ấy ([CH-10](../../main-story/chapter-10.md)). Họ không còn Nguyên Cốt, không còn cường giả, và kỳ triều sau còn cách gần một nghìn năm. Việc duy nhất họ làm được là khiến mười hai bên thôi tin nhau, để tới kỳ ấy không còn đủ người cùng ngân cốt. Vì vậy họ không tự xưng tên: họ nuôi thổ phỉ ([WE-05 §6](WE-05-the-luc-bi-tieu-diet.md)), giết người rồi đổ cho tông khác ([WE-07 §6](WE-07-chien-tranh-the-luc.md)), và mượn danh tông này đi mua người của tông kia (§6).

## 2. Các dạng
| Dạng | Điều kiện | Hệ quả trực tiếp |
|---|---|---|
| **Đệ tử Phản Tông** | Nhánh Phản bội của đệ tử ([disciple-management §5](../../player-progression/disciple-management.md)), có nơi đến | Bí truyền bị phong ấn hoàn toàn, kẻ phản không dùng được; tông cũ phát "Phế Pháp" ([sect-switching §2](../../player-progression/sect-switching.md)). Tông nhận chỉ được bản chép làm tài liệu nghiên cứu (§8) |
| **Trưởng lão bán tin** | Nguy cơ phản bội cấp trưởng lão ([disciple-management §7.3](../../player-progression/disciple-management.md)) với sự kiện châm ngòi là bị mua chuộc | Đối thủ nhận tình báo: +20% sức mạnh trận trong 1 WE-07 kế tiếp |
| **Đảo chính nội bộ** | Trưởng lão Tham vọng ≥ 85 + phe phái ≥ 40% trưởng lão | Thách thức tông chủ; thắng thì thay tông chủ (điều kiện chỉ ghi ở đây; phe phái theo [disciple-management §7.3](../../player-progression/disciple-management.md)) |
| **Đồng minh phá ước** | Quan hệ trôi < 30 + lợi ích lớn hơn từ phía kia | Quan hệ −40; cớ chiến cho bên bị phản |
| **Người giữ Nguyên Cốt bỏ tông** | Người giữ cốt rời mà không qua nghi lễ chuyển giao | Trường hợp đặc biệt, §3 |

## 3. Trường hợp đặc biệt: người giữ Nguyên Cốt
- Trước Tân Ước: tông chủ quản tuyên bố truy nã toàn đại lục và có thể nhờ đồng minh (quan hệ ≥ 60) giúp truy hồi. Cấm Ước Thập Nhị chỉ cấm tập hợp từ 3 Nguyên Cốt ([world-rules §4.1](../../world/world-rules.md)), không buộc tông nào tham gia.
- Sau Tân Ước: mọi thế lực ký Tân Ước **có nghĩa vụ truy hồi**. Kẻ giữ cốt bỏ tông không thể gia nhập tông nào trong Thập Nhị Hội. Nếu tới kỳ cộng minh kế tiếp (≈ HL 2999) cốt vẫn chưa về thì vị trí đó bị coi là khuyết ([world-rules §1.4](../../world/world-rules.md)); trước đó không hệ số Hồn Triều nào thay đổi.
- Cốt không mất quyền năng (nhận chủ là quan hệ cá nhân) nhưng **không dùng được trong Thập Nhị Cộng Minh** nếu người giữ không được Hội công nhận.
- **Truy hồi không mở đường cướp cốt** ([divine-weapons §5.1](../../systems/divine-weapons.md)): nếu kẻ bỏ tông bị giết trong lúc truy hồi, kẻ giết không được nhận chủ. Cốt về thế lực đứng tên qua nghi lễ của họ (7 ngày), hoặc về Thập Nhị Hội nếu thế lực đó không còn. Người chơi tham gia truy hồi chỉ nhận thưởng của Hội, không bao giờ nhận cốt.
- **Biến thể Chiêu Nguyệt (thoái vị):** nếu người chơi điều khiển [Tiêu Chiêu Nguyệt](../../characters/protagonists/CHR-004-tieu-chieu-nguyet.md) và muốn rời FAC-01 sau HL 2001 thì phải thoái vị: chọn người kế vị, rồi trao nhận chủ [Chiêu Thiên Ấn](../../weapons/divine/WPN-D10-chieu-thien-an.md). Nếu bỏ đi mà không thoái vị thì FAC-01 rơi vào khủng hoảng kế vị: 50% một trọng thần lập phe đảo chính (tái hiện EVT-113 động). Ấn vẫn "ngủ" trong chiến đấu tới khi người giữ đạt R8; kể cả khi đó, nhược điểm *Cô Vương* khiến người đã bỏ ngai chỉ còn khoảng 40% hiệu lực đặc năng.

## 4. Diễn biến mặc định
1. Kẻ phản bội hành động: lấy tài nguyên (≤ 5% tông khố), tin tức hoặc người theo.
2. Tông bị phản phát hiện ngay (50%) hoặc sau 1–3 tick.
3. Phát hiện → truy đuổi (nhiệm vụ "Phế Pháp"/truy nã). Tông nhận kẻ phản: quan hệ −40 với tông bị phản và cấp cớ chiến.
4. Trung thành mọi đệ tử của tông bị phản −5 (hoang mang); nếu tông chủ xử lý tốt (bắt được) +5.

## 5. Người chơi can thiệp
| Hành động | Kết quả |
|---|---|
| Phát hiện sớm (điều tra dấu hiệu: Trung thành thấp, gặp người lạ) | Chặn trước; có thể cảm hóa (Trung thành +20 nếu giải được mục tiêu cá nhân) |
| Bắt kẻ phản | Danh vọng +; quyết định: xử, giam, tha (tha: đệ tử có đặc điểm "Trung hậu" Gắn bó +5; đệ tử "Công bằng" Trung thành −5, theo bảng đặc điểm [disciple-management §2](../../player-progression/disciple-management.md)) |
| Che chở kẻ phản (vì lý do riêng) | Cớ chiến cho tông cũ; có thể là đúng nếu kẻ phản bị oan (móc WE-10) |
| Chính người chơi phản | Áp [sect-switching](../../player-progression/sect-switching.md) mục Phản Tông |
| Mua chuộc người tông khác | Cần tình báo; bị lộ → danh vọng −500 |

## 6. Ví dụ kịch bản
**Canon:** [Hạ Hầu Tranh](../../characters/antagonists/CHR-204-ha-hau-tranh.md) phản môn ([EVT-028](../../world/timeline.md)); Xích Vẫn phản Thú Đình ([EVT-115](../../world/timeline.md)); [Lạc Kinh Hồng](../../characters/antagonists/CHR-203-lac-kinh-hong.md) đoạt kiếm ([EVT-118](../../world/timeline.md)); [Trình Dĩ](../../characters/disciples/CHR-504-trinh-di.md) bỏ Thanh Hà Dược Cốc theo Giáo; Hàn Thất, Chấn Tọa Thiên Cơ Lâu, bán tin cho Giáo ([EVT-120](../../world/timeline.md)).
**Động (HL 2007):** một trưởng lão Tàng Kinh của tông người chơi (Tham vọng 80, Quan hệ với tông chủ −35, mục tiêu "Tri thức") được một người tự xưng là sứ giả Huyền Âm Các hứa cho xem bí truyền âm luật, đổi lấy bí truyền của tông. Người ấy thật ra là tàn dư Hoàn Nguyên Giáo (§1). Mấy trang âm luật y đưa ra làm tin chỉ chép từ lớp dạy Âm Quyển mà Huyền Âm Các mở cho mọi tông. Nếu vụ mua bán vỡ lở, người chơi sẽ quay sang thù Huyền Âm Các, đúng điều Giáo muốn. Dấu hiệu: vị trưởng lão hay rời tông vào ban đêm, Trung thành tụt 4 điểm mỗi tháng. Người chơi có thể chặn, cảm hóa bằng cách mua tài liệu tương đương, hoặc dùng y làm kênh tin giả. Đem mấy trang ấy hỏi [Tịch Dao](../../characters/leaders/CHR-309-tich-dao.md) hay [Cầm Vân Khanh](../../characters/supporting/CHR-104-cam-van-khanh.md) thì trò mạo danh lộ ngay, và Huyền Âm Các cùng người chơi giăng bẫy bắt kẻ đưa tin.

## 7. Ràng buộc
- Phản bội không tước Lớp 1 (cảnh giới, hồn hoàn). Bí truyền chỉ bị xóa khi thua người thi hành "Phế Pháp".
- **Khóa kịch bản:** trong HL 1998–2001 nhân vật có tên không phản bội ngoài kịch bản. Các phản bội kịch bản đã cố định (EVT-028, EVT-113, EVT-115, EVT-118, EVT-120).
- **Khóa vĩnh viễn (sau Tân Ước):** phản bội không là đường để cốt đổi chủ ngoài bốn con đường ở [divine-weapons §1.1](../../systems/divine-weapons.md); xem §3.

## 8. Chống khai thác
Theo [README §8.1](README.md). Mục tiêu: không chuyền đệ tử qua lại để rửa bí truyền hay lấy thưởng bắt kẻ phản.
- **Cooldown:** ngoài kịch bản, một tông chịu tối đa 1 WE-09 dạng "Đệ tử Phản Tông" hoặc "Trưởng lão bán tin" mỗi 6 tick. Cùng một kẻ phản chỉ được cảm hóa (Trung thành +20) 1 lần.
- **Trần lợi ích:** thưởng bắt kẻ phản tối đa 3 lần mỗi năm thế giới cho mỗi nhân vật. Bí truyền của kẻ phản luôn bị phong ấn ([sect-switching §2](../../player-progression/sect-switching.md)). Bản chép kẻ phản mang theo chỉ được tông nhận dùng làm **tài liệu nghiên cứu** bí truyền riêng ([sect-development §3](../../player-progression/sect-development.md)), và chỉ khi tông đó không cùng tài khoản, không là chư hầu hay đồng minh có hiệp ước với tông cũ.
- **Cờ `player_caused`:** kẻ phản là đệ tử mà người chơi cố ý hạ Trung thành, hoặc bị nhân vật cùng tài khoản mua chuộc, thì người chơi không nhận thưởng bắt hay cảm hóa; "Phế Pháp" vẫn áp như thường.

---
id: WE-12
type: world-event
name: "Liên hôn / hôn ước"
category: politics
trigger: "Hai thế lực quan hệ ≥ 30 và có lợi ích chung (cùng kẻ thù, tranh chấp cần giải quyết) VÀ mỗi bên có người phù hợp (độc thân, cảnh giới tương đương ±1 đại cảnh giới), HOẶC người chơi cầu hôn/được cầu hôn, HOẶC thế lực mạnh ép hôn để thâu tóm"
frequency: "Mỗi tick, cặp thế lực đủ điều kiện: 2%; nhân ×2 khi cùng chịu áp lực bên ngoài (chiến tranh, thú triều)"
factions: [SEC-01, SEC-06, FAC-01, SEC-09, SEC-03]
locations: [LOC-06, LOC-07, LOC-05]
related_events: [EVT-030, EVT-122]
chapters: [CH-04, CH-08]
---

# WE-12 · Liên hôn / hôn ước

## 1. Mô tả
Hai thế lực gắn kết bằng hôn nhân giữa hai thành viên. Đây là công cụ ngoại giao mạnh nhất ngoài liên minh ([faction-relationships §1](../../relationships/faction-relationships.md): hôn ước **+20**). Nó cũng là nguồn xung đột cá nhân: hôn ước gượng ép, hủy ước, tranh giành.

## 2. Thông số
| Thông số | Giá trị |
|---|---|
| Quan hệ khi ký hôn ước | +20 (một lần); trạng thái `marriage_pact` ngăn quan hệ trôi xuống dưới +40 khi hôn ước còn hiệu lực |
| Hủy thuận tình | Gỡ `marriage_pact`, quan hệ −10 nếu hôn ước đã kéo dài ≥ 3 năm (như SEC-01 ↔ SEC-06 tại EVT-122, hôn ước từ HL 1994: +70 → +60). Hủy trước 3 năm thì trả lại cả +20 lúc ký: tổng −30 |
| Hủy đơn phương | Quan hệ −40 (= phản bội) và cấp cớ chiến |
| Kết hôn (hoàn tất) | +10 thêm; hai bên nhận quyền "đổi đệ tử giao lưu" như liên minh |
| Con cái (NPC, sau ≥ 2 năm) | 30% thừa hưởng võ hồn cha/mẹ (cùng loại, phẩm ±1); không bao giờ thừa hưởng võ hồn Đặc biệt hay bí truyền tự động |

## 3. Diễn biến mặc định
1. AI đề nghị hôn ước. Người được chọn có ý kiến theo tính cách ([disciple-management §2](../../player-progression/disciple-management.md)): "Kiêu ngạo" hoặc "Cô độc" có 40% phản đối; "Tình cảm" đang gắn bó với người khác có 70% phản đối.
2. Phản đối nhưng bị ép: Trung thành của người đó −20, có thể thành WE-09 (bỏ trốn).
3. Đồng ý: hôn ước kéo dài 1–5 năm đến hôn lễ. Trong thời gian này bên thứ ba có thể phá (cầu hôn cạnh tranh, ám sát, bôi nhọ).
4. Thế lực mạnh ép hôn thế lực yếu (chênh ≥ 2 cấp): bên yếu thành bán-chư hầu, nộp 5% sản lượng.

## 4. Người chơi can thiệp
| Vai trò | Hành động | Kết quả |
|---|---|---|
| Người trong cuộc (nhân vật của người chơi) | Chấp nhận / từ chối / thương lượng | Chấp nhận: +20 quan hệ (quyền giao lưu chỉ có khi kết hôn, §2). Từ chối: −10 (lịch sự) hoặc −20 (sỉ nhục công khai) |
| Tông chủ (tông người chơi) | Đề nghị liên hôn cho đệ tử/trưởng lão | Người được chọn phải đồng ý; ép → Trung thành −20 |
| Người ngoài | Giúp đôi bên trốn hôn ước ép buộc | Quan hệ −20 với bên ép; Gắn bó cao với người được cứu |
| Người ngoài | Phá hôn ước để chen vào | Quan hệ −30 với hai bên nếu bị lộ |
| Người mai mối | Kết nối hai tông thù địch | Cần quan hệ ≥ 30 sau hòa giải; thành công: dịch gốc quan hệ +10 |

**Quy tắc hôn nhân của người chơi:** nhân vật người chơi kết hôn với NPC chỉ khi NPC có Gắn bó ≥ 80 và tự nguyện. Hai nhân vật cùng tài khoản kết hôn với nhau không tính +20 quan hệ thế lực (chống tự nuôi, [character-switching §4](../../player-progression/character-switching.md)).

## 5. Hệ quả lên thế giới
- Cụm liên minh vững hơn (khó phá bởi WE-09 dạng "đồng minh phá ước").
- Trong WE-07, tông có `marriage_pact` với một bên được 90% tham chiến thay vì 80%.
- Biên Niên ghi hôn ước/hôn lễ (mức `minor`, trừ khi là liên hôn hoàng tộc: `major`).

## 6. Ví dụ kịch bản
**Canon:** Hôn ước Lạc – Thạch ([EVT-030](../../world/timeline.md)) giữa [Lạc Thanh Y](../../characters/protagonists/CHR-002-lac-thanh-y.md) và [Thạch Kiên](../../characters/supporting/CHR-102-thach-kien.md), hủy thuận tình ở Hội Nghị Thiên Công ([EVT-122](../../world/timeline.md)). [Tiêu Chiêu Nguyệt](../../characters/protagonists/CHR-004-tieu-chieu-nguyet.md) từng bị ép hôn với cháu [Lệ Thừa Chu](../../characters/antagonists/CHR-202-le-thua-chu.md), lý do cô trốn cung ([story-overview §11](../../main-story/story-overview.md)).
**Động (HL 2004) – ba lời cầu hôn:** bỏ Sắc Phong xong, triều đình mất phí ghi danh và quyền gọi quân các tông. Ba năm sau quốc khố cạn dần, và một nhóm triều thần cũ bàn nhau đưa Tiêu Diễn lên thay. Cậu bé từng bị Lệ Thừa Chu dựng làm ấu chúa, nay là thân vương mười ba tuổi; nhóm ấy cho rằng cậu dễ bảo hơn nữ đế. Đúng lúc đó ba tông ngỏ lời cầu hôn Chiêu Nguyệt, mỗi tông hứa đứng sau ngai của cô để đổi lấy một ưu tiên trong Thập Nhị Hội.

Cô không nhận lời ai mà cũng chưa từ chối. Năm 1996 cô trốn khỏi cung vì một cuộc hôn nhân do người khác định; nay cô phải tự quyết có đem chính mình ra đổi hay không. Cô cũng không muốn động tới Tiêu Diễn, vì cậu bị người ta dùng làm quân cờ như cô ngày trước. Cô hỏi người chơi: có cách nào giữ ngai mà không phải gả không? Có ba lối: chọn một lời cầu hôn; tìm nguồn thu mới và lộ mặt nhóm triều thần; hoặc cho Tiêu Diễn một chỗ đứng công khai để không ai mượn tên cậu được nữa.

Liên hôn chưa đổi sức mạnh của cô, vì Chiêu Thiên Ấn còn "ngủ" trong chiến đấu tới khi cô đạt R8; nhưng nó quyết định bao nhiêu người chịu thề trung thành, tức hiệu lực của ấn về sau (nhược điểm *Cô Vương*). Người chơi có thể làm cố vấn, ứng viên (nếu nhân vật phù hợp và Gắn bó ≥ 80), hoặc kẻ phá đám.

## 7. Ràng buộc
- Hôn nhân không chuyển sức mạnh: không chia hồn lực, không chia hồn hoàn, không chia Nguyên Cốt.
- Không có cơ chế "song tu" tăng tốc tu luyện. Hôn nhân không là nguồn hệ số B hay hệ số tốc độ ([cultivation-realms](../../systems/cultivation-realms.md)).
- **Khóa kịch bản:** HL 1998–2001 không có hôn ước động liên quan nhân vật có tên; hôn ước Lạc – Thạch tuân EVT-030/EVT-122.

## 8. Chống khai thác
Theo [README §8.1](README.md). Mục tiêu: không lặp "ký – hủy thuận tình" để nuôi quan hệ.
- **Cooldown:** mỗi cặp thế lực ký tối đa 1 hôn ước mới mỗi 5 năm thế giới. Mỗi nhân vật của người chơi chỉ có 1 hôn ước hiệu lực cùng lúc.
- **Trần lợi ích:** +20 khi ký chỉ tính nếu cặp thế lực không có hôn ước bị hủy trong 10 năm trước đó. Mai mối cùng một cặp tông thù địch: dịch gốc quan hệ +10 chỉ ở lần thành công đầu tiên.
- **Cờ `player_caused`:** hôn ước người chơi dựng lên rồi tự phá (cầu hôn cạnh tranh, bôi nhọ bằng nhân vật cùng tài khoản) không cho thưởng quan hệ cho bên người chơi, và tính như hủy đơn phương nếu bị lộ.

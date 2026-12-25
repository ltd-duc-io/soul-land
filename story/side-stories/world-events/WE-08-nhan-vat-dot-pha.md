---
id: WE-08
type: world-event
name: "Nhân vật đạt cảnh giới mới"
category: growth
trigger: "NPC có tên hoặc NPC sinh động đủ hồn lực lên tầng 9 và vượt quan ải đại cảnh giới (R5 Kiến Tướng, R7 Ngộ Ý, R9 Hồn Danh...), HOẶC hấp thu hồn hoàn vượt mức an toàn (rủi ro), HOẶC đột phá trong Hồn Triều"
frequency: "Theo tốc độ tu luyện (disciple-management §4.1). Chỉ đột phá R6+ được công bố công khai: ~3–6 lần/năm trên đại lục, ×2 trong Hồn Triều dâng/chí cực"
factions: [SEC-01, SEC-02, SEC-03, SEC-05, SEC-08, FAC-03]
locations: [LOC-01, LOC-04, LOC-06, LOC-09]
related_events: [EVT-105, EVT-112]
chapters: [CH-01, CH-04]
---

# WE-08 · Nhân vật đạt cảnh giới mới

## 1. Mô tả
Một nhân vật bước lên đại cảnh giới mới. Với R6+ đây là tin tức đổi cán cân: tông có thêm cường giả, Lâu Bảng cập nhật, đối thủ dè chừng. Sự kiện còn là **điểm rủi ro**, vì đột phá có thể thất bại (tẩu hỏa) và kẻ thù có thể phá ngang.

## 2. Xác suất đột phá
Tỉ lệ thất bại cơ bản và hậu quả lấy nguyên từ [cultivation-realms §7](../../systems/cultivation-realms.md): 10% ở R2, tăng dần tới 40% ở R9. Hậu quả theo bậc: Hồn Thương, tụt tầng, tẩu hỏa 5% / 10% / 25% ở R7 / R8 / R9.

**Hệ số điều chỉnh** (Hồn Căn, quan ải, hộ pháp, trận pháp, đan dược, hồn hoàn vượt mức, Hồn Triều, phá ngang +20) và giới hạn hấp thụ: chỉ có một bảng, ở [sect-development §6](../../player-progression/sect-development.md). WE-08 không đặt hệ số riêng.

## 3. Diễn biến mặc định
1. NPC bế quan (1–3 tick, ẩn khỏi bản đồ). Tông tăng phòng thủ.
2. Kẻ thù có quan hệ ≤ −60 và biết tin (tình báo): 15% phá ngang. Phá ngang chỉ thành công khi không có trưởng lão hộ pháp hoặc trận pháp.
3. Thành công: công bố (R6+), danh vọng tông +100 × (R−5), Lâu Bảng cập nhật; quan hệ với các tông yếu hơn +5 (dè chừng/kết thân).
4. Thất bại: tin đồn; đối thủ có thể nhân lúc yếu mà gây WE-03/WE-07.

## 4. Người chơi can thiệp
| Hành động | Kết quả |
|---|---|
| Làm hộ pháp (người chơi đủ cảnh giới) | −5 tỉ lệ thất bại; quan hệ +15 với NPC; NPC nợ ân tình (có thể Hiến Hoàn, truyền chiêu, làm trưởng lão khách) |
| Tìm cơ duyên quan ải cho đệ tử tông mình | Nhiệm vụ riêng; mở khả năng thử đột phá |
| Phá ngang đối thủ | Ám sát bế quan; bị phát hiện → danh vọng −300, cớ chiến cho tông nạn nhân |
| Bảo vệ khỏi kẻ phá ngang | Trận phòng thủ; tránh +20 tỉ lệ thất bại |
| Bản thân người chơi đột phá | WE-08 áp lên chính người chơi: NPC kẻ thù có thể phá ngang nếu người chơi không có hộ pháp/trận pháp |

## 5. Hệ quả lên thế giới
- Thay đổi sức mạnh thế lực: tiêu chí ①, ③ và ④ của cấp tông ([sect-development §1.1](../../player-progression/sect-development.md)).
- Đột phá R9 (Chí Tôn Cảnh, nhận Hồn Danh): Biên Niên `major`; mọi thế lực đánh giá lại quan hệ.
- NPC đột phá có thể kích hoạt nhánh mới: Tham vọng ≥ 80 + R6 → [WE-06](WE-06-tong-mon-moi-thanh-lap.md); bất mãn → [WE-09](WE-09-phan-boi.md).

## 6. Ví dụ kịch bản
**Canon:** Bạch Uyên Hiến Hoàn cho Tần Mặc ([EVT-105](../../world/timeline.md)) là một "đột phá ngoại lệ" có giá: [Bạch Uyên](../../characters/supporting/CHR-106-bach-uyen.md) mất 2 000 năm tu, tụt tạm thời từ ≈R7-T4 xuống ≈R7-T3 (hồi lại sau vài tháng; mức ≈R7-T1 cuối truyện là do vết thương ở EVT-127), [Tần Mặc](../../characters/protagonists/CHR-001-tan-mac.md) mở hồn hoàn đầu.
**Động (khoảng HL 2006–2007):** [Mạnh Kình](../../characters/supporting/CHR-107-manh-kinh.md) (R5-T3 ở HL 2001.03; khoảng 8 tháng/tầng tới hết thoái triều, sau đó khoảng 10 tháng/tầng) đạt R5-T9, tích đủ hồn lực để lên R6 và phải lấy hồn hoàn 5 000+ năm ở Bắc Cương. Thoái triều đã hết từ 2003; nếu Bắc Mạch đang dâng Mạch Triều ([WE-11 §2.1](WE-11-thu-trieu.md)) thì hồn thú bạo động và chuyến săn khó gấp đôi. Người chơi có thể đi cùng săn hoàn, làm hộ pháp, hoặc (nếu theo phe đối địch) phá ngang.

## 7. Ràng buộc
- Mọi đột phá tuân UL công thức và quan ải ở [cultivation-realms](../../systems/cultivation-realms.md); không có đột phá "nhảy 2 đại cảnh giới".
- R10 không thể đạt bằng sự kiện ngẫu nhiên. Đó là cảnh giới cốt truyện ([world-rules](../../world/world-rules.md)).
- **Khóa kịch bản:** trong HL 1998–2001, NPC có tên chỉ đột phá và chết theo frontmatter của họ (cột "Cảnh giới" và "Kết" trong [registry](../../registry.md)). Không tử vong ngoài kịch bản, không đột phá vượt mốc.

## 8. Chống khai thác
Theo [README §8.1](README.md). Mục tiêu: không lặp hộ pháp và đột phá để lấy ân tình, danh vọng.
- **Cooldown:** mỗi lần đột phá của NPC chỉ một người chơi nhận thưởng hộ pháp. Mỗi NPC trao ân tình lớn (Hiến Hoàn, truyền chiêu, làm trưởng lão khách) tối đa 1 lần cho mỗi người chơi trong mỗi đại cảnh giới của NPC.
- **Trần lợi ích:** thưởng hộ pháp (quan hệ +15 và ân tình) tối đa 3 lần mỗi năm thế giới cho mỗi nhân vật. Danh vọng tông +100 × (R−5) chỉ tính lần đầu mỗi nhân vật đạt cảnh giới đó; tụt tầng rồi đột phá lại không cho thêm.
- **Cờ `player_caused`:** kẻ phá ngang do người chơi thuê hoặc là nhân vật cùng tài khoản thì người chơi không nhận thưởng "bảo vệ"; bị lộ thì áp hậu quả phá ngang (danh vọng −300, cớ chiến cho tông nạn nhân).

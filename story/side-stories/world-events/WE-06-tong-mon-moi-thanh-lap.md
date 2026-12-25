---
id: WE-06
type: world-event
name: "Tông môn mới thành lập"
category: politics
trigger: "Người chơi hoàn thành Lập Tông Thử Thách, HOẶC NPC kích hoạt nhánh 'Lập thế lực riêng' (R6+, Tham vọng ≥ 80, ≥ 3 người theo), HOẶC người sống sót của WE-05 tái lập tông"
frequency: "Phụ thuộc điều kiện; NPC: ~1 tông mới / 2 năm thế giới trước Tân Ước (Sắc Phong khắt khe), ~2–3 tông / năm sau Tân Ước"
factions: [FAC-01, SEC-03, SEC-04, SEC-08]
locations: [LOC-32, LOC-01, LOC-12, LOC-14]
related_events: [EVT-021, EVT-130]
chapters: [CH-10]
---

# WE-06 · Tông môn mới thành lập

## 1. Mô tả
Một tông môn mới xuất hiện và phải tìm chỗ đứng. Tông của người chơi đi qua sự kiện này ở bước "Khai tông đại lễ" ([sect-founding §8](../../player-progression/sect-founding.md)). Tông NPC mới đi qua cùng quy trình, mô phỏng tự động.

## 2. Diễn biến (cho cả tông người chơi và tông NPC)
| Bước | Nội dung |
|---|---|
| Thử thách 30 ngày (tông người chơi đã xong trước khi WE-06 mở; tông NPC mô phỏng ở bước này) | [sect-founding §6](../../player-progression/sect-founding.md): vượt thì thành Tân Lập Phái; tông NPC trượt thì tan rã (§3), không thử lại như tông người chơi |
| Khai tông đại lễ | Thế lực quan hệ ≥ 20 với người sáng lập gửi lễ vật (tài nguyên nhỏ, +quan hệ 5) |
| Vấn Tông thư | Thế lực lân cận quan hệ ≤ −20, hoặc có mục tiêu "chinh phạt", gửi thư khiêu chiến danh dự trong 3 tick |
| Định vị | AI các tông lớn đánh giá tông mới: tôn chỉ, người sáng lập, lãnh địa. Quan hệ khởi điểm theo [faction-relationships §5](../../relationships/faction-relationships.md) và tôn chỉ ([sect-founding §5](../../player-progression/sect-founding.md)) |
| Ghi nhận | Ghi Biên Niên; AI tông NPC bắt đầu tính tới tông mới khi danh vọng tông lên Có Tiếng ([sect-development §8](../../player-progression/sect-development.md)) |

## 3. Diễn biến mặc định với tông NPC mới
- Tông NPC mới được sinh hồ sơ: tên, biểu tượng, tôn chỉ, profile binh khí hợp lệ (tổng 100, trần 35 và đạt kiểm [power-balance §3.8](../../systems/power-balance.md)), người sáng lập (NPC có hồ sơ), 3–10 đệ tử.
- 30% tông NPC mới thất bại thử thách và tan rã trong năm đầu; 50% tồn tại ở Tân Lập Phái – Tiểu Tông; 20% phát triển lên Trung Tông trong 10 năm.
- Tông NPC do **đệ tử cũ của người chơi** lập có quan hệ khởi điểm với tông người chơi theo cách họ rời đi, cùng thang với người chơi rời tông NPC ([sect-switching §2](../../player-progression/sect-switching.md)): Xuất Sư +10, Thoát Ly −30, Phản Tông −60 (đối thủ).

## 4. Người chơi can thiệp (với tông NPC mới)
| Hành động | Kết quả |
|---|---|
| Gửi lễ vật | Quan hệ +10 (một lần mỗi tông mới); ký liên minh khi quan hệ đạt 60 và tông mới đã lên Tiểu Tông |
| Gửi Vấn Tông thư (tông người chơi Tiểu Tông+) | Thắng → danh vọng +; tông thắng từ Đại Tông có thể đòi tông mới làm chư hầu khi họ thua 3/3 |
| Bảo trợ ghi danh (sau Tân Ước) | Nộp thay bảo chứng 20 000 hồn thạch, hoặc thuyết phục một thế lực trong Thập Nhị Hội đứng ra bảo lãnh ([sect-founding §4](../../player-progression/sect-founding.md)); quan hệ +20, tông mới mang nợ ân tình (dễ thành đồng minh) |
| Phá hoại thử thách | Bí mật xúi thổ phỉ / hồn thú; nếu bị phát hiện, danh vọng −, Thập Nhị Hội cảnh cáo |

## 5. Hệ quả lên thế giới
- Bản đồ chính trị thêm một thế lực; lãnh địa Linh Mạch bị chiếm.
- Thay đổi cán cân vùng: nhiều tông mới ở Ngọa Long Lĩnh → Đại Chiêu và Vân Trạch tranh quyền ghi danh (trước Tân Ước) hoặc Thập Nhị Hội lập "Ngọa Long Hội" điều phối (sau Tân Ước, móc nối nội dung).
- Biên Niên ghi năm lập tông, người sáng lập, tôn chỉ.

## 6. Ví dụ kịch bản
**Canon:** Phá Quân Thương Tông được phong lập sau Bắc Cương Băng Kiếp ([EVT-021](../../world/timeline.md)). Tân Ước ([EVT-130](../../world/timeline.md)) mở làn sóng lập tông vì thay Sắc Phong bằng Thập Nhị Hội.
**Động (HL 2003):** người được Kiếm Các cử trông Thạch Lâm Kiếm Trủng từ năm trước ([WE-01 §7](WE-01-bi-canh-xuat-hien.md)), một cựu đệ tử chân truyền, xin xuất sư để ở lại hẳn bên mộ. Dân quanh đồi bị thổ phỉ quấy nhiễu tìm tới xin học kiếm, và ông lập "Lưu Vân Kiếm Phái" ở Ngọa Long Lĩnh với profile S01 cải biên. Trước Tân Ước ông sẽ phải xin Sắc Phong của triều đình; nay chỉ cần Kiếm Các đứng ra bảo lãnh trước Thập Nhị Hội. SEC-01 gửi lễ vật (Xuất Sư); tông người chơi lân cận có thể kết minh hoặc cạnh tranh Linh Mạch.

## 7. Ràng buộc
- Mọi tông mới phải có profile binh khí hợp lệ (như §3) và không trùng tên/biểu tượng.
- **Khóa kịch bản:** trong HL 1998.12 – 2000.03 Sắc Phong bị đình chỉ (chính biến), nên tông NPC mới trên đất Đại Chiêu chỉ có thể là Dã Tông.

## 8. Chống khai thác
Theo [README §8.1](README.md). Mục tiêu: tông NPC mới không thành nguồn "nuôi" cho tông người chơi.
- **Cooldown:** mỗi tông chỉ được gửi Vấn Tông thư tới cùng một tông mới 1 lần / năm; thắng Vấn Tông với tông mới cho danh vọng tối đa 3 lần / năm.
- **Trần lợi ích:** năm đầu sau khi tông NPC mới hết bảo hộ, chiến lợi phẩm từ nó tối đa 10% tông khố ([WE-07 §8](WE-07-chien-tranh-the-luc.md)); đòi làm chư hầu chỉ khi tông thắng từ Đại Tông trở lên, họ thua 3/3 và tông thắng chưa có quá 2 chư hầu.
- **Cờ `player_caused`:** tông NPC do đệ tử cũ của người chơi lập sau khi bị trục xuất hoặc bị ép rời, hoặc tông mà người chơi bí mật phá thử thách: tông người chơi không nhận chiến lợi phẩm hay danh vọng khi đánh bại nó trong 5 năm.

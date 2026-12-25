# TỔNG QUAN THẾ GIỚI – NGUYÊN GIỚI

## 1. Một câu
Một thế giới mà mọi linh hồn đều là mảnh vỡ của một vị thần đã chết. Cứ một nghìn năm, trái tim vị thần đập một nhịp và kéo các mảnh vỡ trở về. Lần này, những người duy nhất biết cách ngăn lại đã bị chính lịch sử xóa tên.

## 2. Chủ đề
| Chủ đề | Thể hiện |
|---|---|
| **Cá thể và hợp nhất** | Hoàn Nguyên hứa "đưa mọi linh hồn về nhà" nhưng cái giá là xóa mọi cá thể. Nhân vật chính phải chọn giữ sự chia cắt và những bất toàn của nó |
| **Lịch sử do kẻ thắng viết** | Thái Hằng Tông bị gọi là nghịch tông; Đao Môn bị vu oan; Huyền Thuẫn giấu thất bại. Sự thật bị chôn vùi là nguyên nhân của xung đột hiện tại |
| **Cái giá của sức mạnh** | Săn hoàn là giết chóc; Hiến Hoàn là con đường đạo đức nhưng chậm; Đoạt Hoàn là lối tắt tà ác. Không sức mạnh nào miễn phí |
| **Cân bằng thay vì độc quyền** | Luật Đồng Lượng khiến 12 thần binh ngang nhau. Muốn cứu thế giới cần 12 bên **cùng** hành động, không ai một mình làm được |

## 3. Giọng điệu
Tu luyện trưởng thành, có bi kịch nhưng không u ám tuyệt vọng. Phản diện có lý tưởng. Tông môn chính thống có vết nhơ. Chiến đấu tôn trọng cảnh giới: thiên tài vượt được một bậc nhỏ, không vượt nổi hai đại cảnh giới.

## 4. Trụ cột thiết kế
1. **Thế giới tồn tại trước và sau người chơi.** Lịch sử có hệ quả; thế giới vận hành theo tick tháng ([world-events](../side-stories/world-events/README.md)).
2. **Con đường mở.** 4 nhân vật chính, nhân vật tự tạo, 9 tông môn và 3 thế lực đều cân bằng; người chơi có thể chuyển tông và lập tông.
3. **Cân bằng có nguồn gốc trong thế giới.** Luật Đồng Lượng (thần binh), định luật Hồi Quy (giới hạn hấp thụ hồn hoàn), cái giá của mọi sức mạnh.
4. **Bí mật nhiều tầng.** Mỗi chương mở một lớp sự thật; mỗi tông môn có một bí mật gắn với lịch sử chung.

## 5. Ánh xạ nguyên tắc bắt buộc → tài liệu

| Nguyên tắc (đặc tả §12) | Nơi bảo đảm |
|---|---|
| 1. Cảnh giới là nền tảng | [cultivation-realms.md](../systems/cultivation-realms.md) – công thức UL |
| 2. Võ hồn quyết định thiên phú & phong cách | [martial-souls.md](../systems/martial-souls.md) – cơ chế lõi |
| 3. Công pháp quyết định cách tu & kỹ năng | [cultivation-techniques.md](../systems/cultivation-techniques.md) |
| 4. Binh khí quyết định phong cách chiến đấu | [weapons.md](../systems/weapons.md), [power-balance.md](../systems/power-balance.md) |
| 5. Tông môn quyết định tài nguyên, bí truyền, xã hội | `factions/*` – mục Dữ liệu gameplay |
| 6. Thần binh cùng cấp tương đương | [divine-weapons.md](../systems/divine-weapons.md) – ngân sách 560 |
| 7. Không tông nào độc quyền sức mạnh tối thượng | Luật Đồng Lượng + Ngụy Thần Binh |
| 8. Chuyển tông không mất toàn bộ tiến trình | [sect-switching.md](../player-progression/sect-switching.md) – mô hình 3 lớp |
| 9. Tự lập tông | [sect-founding.md](../player-progression/sect-founding.md) |
| 10. Đệ tử & trưởng lão tự phát triển | [disciple-management.md](../player-progression/disciple-management.md) |
| 11. NPC có mục tiêu riêng | file nhân vật (mục 16) + mô phỏng thế giới |
| 12. Sự kiện có nhân – quả | `causes/effects` trong [timeline.md](timeline.md), được script kiểm tra |
| 13. Tuyến truyện riêng liên kết cốt truyện chính | mục Tuyến truyện riêng + `chapters` trong frontmatter |
| 14. Không có hệ thống trùng chức năng | xem §6 dưới đây |
| 15. Không tùy tiện đổi quy tắc | [CHANGELOG.md](../CHANGELOG.md) |

## 6. Phân tách chức năng các hệ thống (chống trùng lặp)

| Hệ thống | Chức năng duy nhất | KHÔNG làm |
|---|---|---|
| Cảnh giới | Nền sức mạnh (UL), số hồn hoàn tối đa, mở khóa năng lực chung | Không cho kỹ năng cụ thể |
| Võ hồn | Cơ chế lõi + thuộc tính + hệ số thiên phú | Không cho chỉ số trang bị |
| Hồn hoàn | Mỗi vòng = 1 hồn kỹ; niên hạn quyết định uy lực kỹ năng | Không tăng cảnh giới trực tiếp (chỉ là điều kiện) |
| Hồn kỹ | Kỹ năng chủ động/bị động cá nhân, theo người suốt đời | Không phụ thuộc tông môn |
| Công pháp – Tâm pháp | Tốc độ tu luyện, dung lượng hồn lực, 1 bị động | Không cho kỹ năng tấn công |
| Công pháp – Chiến pháp | Kỹ năng gắn **loại binh khí** (kiếm pháp, đao pháp…) | Không gắn võ hồn |
| Binh khí | Phân bổ ngân sách 7 trục + đặc năng | Không cho hồn kỹ |
| Pháp bảo | Ô phụ: phòng hộ, di chuyển, tiện ích | Không thay binh khí |
| Tông môn | Tài nguyên, bí truyền, tông khí, quan hệ | Không độc quyền cấp sức mạnh |

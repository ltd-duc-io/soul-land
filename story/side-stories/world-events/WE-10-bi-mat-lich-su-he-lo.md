---
id: WE-10
type: world-event
name: "Bí mật lịch sử được hé lộ"
category: revelation
trigger: "Người chơi/NPC thu đủ manh mối của một bí mật (tàn quyển, ký ức hồn thú, tầm nhìn bia, lời khai) ≥ ngưỡng, HOẶC tàn tích/bí cảnh (WE-01) chứa văn khố, HOẶC kẻ bị bắt (WE-09) khai, HOẶC Thiên Cơ Lâu công bố"
frequency: "Theo manh mối; ngoài cốt truyện ~1 bí mật nhỏ/năm thế giới được hé lộ tự nhiên. Bí mật lớn (cấp Biên Niên major) chỉ qua chuỗi nhiệm vụ"
factions: [SEC-08, SEC-01, SEC-02, SEC-06, FAC-02, FAC-03]
locations: [LOC-06, LOC-09, LOC-21, LOC-19, LOC-11]
related_events: [EVT-117, EVT-121, EVT-014, EVT-019]
chapters: [CH-03, CH-06, CH-07, CH-09]
---

# WE-10 · Bí mật lịch sử được hé lộ

## 1. Mô tả
Một sự thật bị chôn vùi được đưa ra ánh sáng và thay đổi cách các thế lực nhìn nhau. Lịch sử Nguyên Giới có nhiều lớp bị xóa hoặc viết lại (Phần Thư Lệnh – [EVT-014](../../world/timeline.md)), nên hé lộ bí mật là động cơ tự sự lâu dài của thế giới bền vững.

## 2. Cấu trúc một bí mật
| Thành phần | Nội dung |
|---|---|
| Sự thật | Mệnh đề lịch sử (ví dụ "X vu oan Y") |
| Manh mối | 3–6 mảnh, rải ở địa điểm, NPC, vật phẩm. Mỗi mảnh có trọng số; đạt tổng ≥ 100 thì hé lộ |
| Người giữ | NPC/thế lực muốn giữ kín (có thể ngăn cản, mua chuộc, thủ tiêu manh mối) |
| Người hưởng lợi | Thế lực được minh oan / có cớ đòi bồi thường |
| Mức | **Nhỏ** (cá nhân, gia tộc) · **Vừa** (một tông) · **Lớn** (nhiều thế lực, đổi quan hệ gốc) |

## 3. Diễn biến mặc định
- Bí mật nhỏ: NPC tự khám phá với tỉ lệ 2%/tick khi có NPC mang mục tiêu "Tri thức" hoặc đặc điểm "Uyên bác" ([disciple-management §2–3](../../player-progression/disciple-management.md)) ở gần manh mối.
- Bí mật vừa/lớn không tự hé lộ. Chúng chờ người chơi, hoặc Thiên Cơ Lâu bán tin (giá theo mức) cho thế lực có lợi.
- Khi hé lộ: quan hệ các bên đổi theo bảng §5; gốc quan hệ có thể dịch chuyển vĩnh viễn (như thù Kiếm – Đao sau EVT-117/119).

## 4. Người chơi can thiệp
| Hành động | Kết quả |
|---|---|
| Thu thập manh mối, công bố | Danh vọng + (mức Lớn: +500); bên hưởng lợi +20; bên giữ bí mật −30 |
| Công bố có chọn lọc / bán cho một bên | Hồn thạch hoặc ân tình; bên mua có thể dùng làm cớ chiến (WE-07) |
| Giấu bí mật (vì ổn định) | Bên giữ bí mật +20 với người chơi; nếu sau này lộ do người khác: −40 với bên hưởng lợi |
| Phá hủy manh mối | Bí mật mất vĩnh viễn trong thế giới này; Thiên Cơ Lâu −20 |
| Bị bên giữ bí mật săn đuổi | Nhiệm vụ phụ: thoát truy sát hoặc thương lượng |

## 5. Hệ quả lên thế giới
| Mức | Quan hệ | Khác |
|---|---|---|
| Nhỏ | ±5–10 giữa cá nhân/gia tộc | Mở hội thoại, nhiệm vụ phụ |
| Vừa | ±15–25 với một tông; Trung thành nội bộ tông ±10 | Có thể gây đảo chính nội bộ (WE-09) |
| Lớn | ±20–40; dịch gốc quan hệ ±10–20 | Biên Niên `major`; Lâu Bảng đính chính sử; có thể mở bí truyền thất truyền (từ WE-05) |

Bí mật đã hé lộ đi vào **danh mục kiến thức tài khoản** ([character-switching §5](../../player-progression/character-switching.md)).

## 6. Ví dụ kịch bản
**Canon:** S5 Chân tướng Huyết Sa ([EVT-117](../../world/timeline.md)): Đao Môn bị vu oan, quan hệ Kiếm – Đao chuyển từ chiến tranh lạnh sang đình chiến. S7 thân phận [Cơ Huyền](../../characters/leaders/CHR-308-co-huyen.md) và [Tô Vấn](../../characters/supporting/CHR-101-to-van.md) ([EVT-121](../../world/timeline.md)): Thiên Cơ Lâu là chi sống sót của Thái Hằng. Cả mười một bí mật S1–S11 ở [story-overview §6](../../main-story/story-overview.md) là bản kịch bản của WE-10.
**Động (HL 2005):** ở tàn tích Hắc Phong Trại (ví dụ WE-05) có sổ sách của một phân đàn Hoàn Nguyên Giáo cũ. Một trang ghi việc năm HL 1890 ([EVT-029](../../world/timeline.md)): người của Giáo mách cho một trưởng lão Thanh Hà Dược Cốc ngày Vạn Linh Ngự Thú Cốc để tang chủ cũ, và lấy lại một tấm bản đồ dược điền. Dược Cốc vốn đã muốn mở vườn ở Bách Thảo Nguyên; Giáo chọn giúp họ lúc gây thù nhiều nhất. Hơn trăm năm nay [Linh Hựu](../../characters/leaders/CHR-305-linh-huu.md) vẫn không quên họ đã chọn đúng lúc ấy. Đây là chi tiết động lấp khoảng trống, không phải canon.
- **Người muốn giấu:** Đại trưởng lão Kha Liên của Dược Cốc, người chủ trương mở rộng sang Bách Thảo Nguyên, sợ mất phần vườn đã được chia. Ông tới gặp riêng người chơi, đổi một bí truyền dược đạo lấy sự im lặng.
- **Người muốn nói:** [Ôn Tố Tâm](../../characters/leaders/CHR-307-on-to-tam.md) đã một lần trả giá vì tin rằng trong Cốc không có kẻ phản bội. Nghe chuyện, bà chỉ xin người chơi đợi vài ngày, để bà tự báo cho Linh Hựu trước khi cả thiên hạ biết.
- **Kết quả:** công bố thì SEC-05 +15 với SEC-07 (vụ 1890 có bàn tay thứ ba), nhưng uy tín SEC-07 −20 với dư luận. Đợi Ôn Tố Tâm tự nói thì vẫn được +15 mà không mất uy tín. Nhận lời Kha Liên thì áp luật "Giấu bí mật" ở §4, và khi lộ ra, Ôn Tố Tâm là người giận nhất.

## 7. Ràng buộc
- Bí mật động không được mâu thuẫn với dữ liệu khóa ([world-history](../../world/world-history.md), [timeline](../../world/timeline.md)). Chúng chỉ thêm chi tiết vào khoảng trống, không viết lại EVT đã có.
- Bí truyền thất truyền được tìm lại vẫn chịu giới hạn +25% của bí truyền ([cultivation-techniques §2](../../systems/cultivation-techniques.md)).
- **Khóa kịch bản:** S1–S11 chỉ hé lộ ở chương quy định; người chơi tìm manh mối sớm chỉ được "nghi vấn", không được hé lộ toàn phần.

## 8. Chống khai thác
Theo [README §8.1](README.md).
- **Cooldown và trần lợi ích:** thưởng công bố một bí mật chỉ cho người công bố đầu tiên. Bán cùng một bí mật cho bên thứ hai trở đi: giá ×0,25, và bên mua trước −20 với người bán.
- **Phá hủy manh mối:** ở single-player, bí mật mất vĩnh viễn như §4. Trên máy chủ nhiều người ([world-time §5](../../player-progression/world-time.md)), một người không được xóa nội dung của cả máy chủ: manh mối bị phá sinh lại ở vị trí khác sau 2 năm thế giới (độ khó +1), người phá vẫn chịu Thiên Cơ Lâu −20.
- **Cờ `player_caused`:** "bí mật" sinh ra từ chính hành động của người chơi (gây thảm sát rồi tự "phát hiện" chứng cứ) không cho thưởng công bố; nếu lộ, người chơi thành bên giữ bí mật.

---
id: WE-01
type: world-event
name: "Bí cảnh xuất hiện"
category: exploration
trigger: "Nền: luôn kiểm ở mọi pha, kể cả pha 'bình thường'; tăng khi pha Hồn Triều khác 'bình thường' HOẶC vùng đang có Mạch Triều (WE-11 §2.1); HOẶC Linh Mạch / tàn tích cổ bị đánh thức (địa chấn, chiến tranh lớn, nghi thức)"
frequency: "Nền 2%/tick toàn đại lục; nhân hệ số Hồn Triều (dâng triều ×2,5 → ~5%/tick); vùng Mạch Triều ×1,5 cho bí cảnh Tiểu/Trung; tối đa 3 bí cảnh mở cùng lúc"
factions: [SEC-08, SEC-01, SEC-02, SEC-06, FAC-02]
locations: [LOC-01, LOC-04, LOC-11, LOC-12, LOC-15, LOC-19, LOC-32]
related_events: [EVT-106, EVT-125]
chapters: [CH-02, CH-03, CH-09]
---

# WE-01 · Bí cảnh xuất hiện

## 1. Mô tả
Một vùng không gian bị khóa từ trước (tàn tích Thái Hằng, hang hồn thú cổ, ký ức hồn mảnh) lộ ra. Bí cảnh có **thời hạn mở** (1–6 tick), **giới hạn cảnh giới vào** (thường chặn người trên một mức để bảo vệ cấu trúc), và phần thưởng theo cấp. Đây là nguồn chính của Cổ Hoàn, công pháp Thiên phẩm và vật liệu Thánh. Bí cảnh mở trong thoái triều hoặc trong Mạch Triều ([WE-11 §2.1](WE-11-thu-trieu.md)) còn cho Triều Tinh.

## 2. Điều kiện kích hoạt và tham số
| Tham số | Giá trị |
|---|---|
| Vị trí ứng viên | Tàn tích Kiếp Hoàn Nguyên (LOC-32, quanh LOC-19), sa mạc (LOC-12), sông băng (LOC-01/04), đáy hồ (LOC-15) |
| Cấp bí cảnh | Tiểu (R2–R4) · Trung (R4–R6) · Đại (R6–R8) · Cổ (không giới hạn, chỉ trong chí cực) |
| Giới hạn vào | Thường "≤ R(n)"; cường giả vượt giới hạn làm sụp bí cảnh (khóa này giúp người chơi cảnh giới thấp có chỗ cạnh tranh) |
| Thông báo | Thiên Cơ Lâu bán tin (1 tick trước khi công khai); Lâu Bảng công bố khi mở |

## 3. Các bên tham gia mặc định
AI các tông trong bán kính 10 ngày đường cử đội theo mục tiêu (§3 README). SEC-08 luôn mua và bán tin. FAC-02 ưu tiên bí cảnh có dấu vết Thái Hằng (khóa kịch bản trước HL 2001).

## 4. Diễn biến mặc định (không có người chơi)
1. Tick mở: các đội vào, mô phỏng khai phá theo Sức mạnh sự kiện.
2. Phần thưởng chia theo tỉ lệ sức mạnh: đội mạnh nhất lấy ~50%, phần còn lại chia đều.
3. 20% khả năng xảy ra xung đột giữa hai đội có quan hệ ≤ −20 → ghi nhận "tranh chấp bí cảnh", quan hệ −5.
4. Hết hạn: bí cảnh đóng; người còn bên trong bị đẩy ra và mất 1 tầng (do bị bí cảnh đẩy).

## 5. Người chơi can thiệp
| Hành động | Kết quả |
|---|---|
| Vào khai phá | Màn chơi bí cảnh; phần thưởng theo đóng góp |
| Mua tin sớm từ Thiên Cơ Lâu | Vào trước 1 tick, nhận phòng đầu chưa ai chạm |
| Liên kết với một tông | Đội chung, chia thưởng theo thỏa thuận, quan hệ +5 |
| Phá cơ quan cốt lõi | Đóng bí cảnh sớm (ngăn đối thủ như FAC-02 lấy vật quan trọng); mất phần thưởng còn lại |
| (Tông Đại Tông+) Trấn giữ tiểu bí cảnh lộ ra trong thoái triều hoặc Mạch Triều | Biến tiểu bí cảnh thành nơi tu luyện riêng; giữ 3 năm kể từ lúc trấn giữ, kể cả khi pha đã kết thúc ([sect-development §9](../../player-progression/sect-development.md)) |

**Đòn bẩy:** mảnh bản đồ (đấu giá Vạn Tượng như [EVT-108](../../world/timeline.md)), người có "Tâm Âm" hoặc cộng minh (mở phòng ẩn), khóa huyết mạch (bí cảnh Thái Hằng mở với dòng Mặc).

## 6. Hệ quả lên thế giới
- Phần thưởng thay đổi sức mạnh tông (tông khố, công pháp mới trong Tàng Kinh Các).
- Có thể sinh [WE-02](WE-02-than-binh-co-binh-phat-hien.md) hoặc [WE-10](WE-10-bi-mat-lich-su-he-lo.md) (20% / 10% với bí cảnh Đại và Cổ).
- Có thể sinh [WE-03](WE-03-tranh-doat-tai-nguyen.md) nếu hai tông tranh quyền trấn giữ.
- Ghi Biên Niên: tông nào khai phá, ai thu được gì.

## 7. Ví dụ kịch bản
**Bí cảnh "Thạch Lâm Kiếm Trủng"** lộ ra ở Ngọa Long Lĩnh (LOC-32) năm HL 2002 (thoái triều). Đây là mộ kiếm của các đệ tử Kiếm Các chết trong Kiếp Hoàn Nguyên, giới hạn ≤ R5. Họ ngã xuống trong trận chặn hậu của tàn quân Thái Hằng ([EVT-013](../../world/timeline.md)).

- **Kẻ tới vì của:** thổ phỉ Ngọa Long Lĩnh nghe tin trước, muốn vơ kiếm đem bán.
- **Kẻ tới vì người chết:** SEC-01 coi đây là đất tổ, muốn đưa kiếm về Phong Mộ rồi phong bế cửa. Phân đường Hắc Thạch Bảo của SEC-02 xin vào cùng: năm 1003 Đao Môn cũng ở trong liên quân, và có người đi rồi không về. Đó là lần đầu hai tông có việc chung kể từ Tân Ước. Thanh Y muốn mở cửa cho họ, còn lớp trưởng lão cũ của Kiếm Các không muốn người Đao Môn chạm vào mộ tổ.
- **Người chơi** giúp giữ cửa mộ trước thổ phỉ, và có thể thuyết phục Kiếm Các cho Đao Môn vào tìm di cốt. Cùng SEC-01 thu nhặt di cốt và an táng thì quan hệ +15 với SEC-01, đồng thời nhận Phong Lôi Kiếm cổ (Thánh-1). Cửa mộ mở cho Đao Môn thì quan hệ Kiếm – Đao +5.
- **Về sau:** hết hạn, bí cảnh khép lại, và SEC-01 cử người ở lại trông cửa mộ (dẫn sang ví dụ của [WE-06](WE-06-tong-mon-moi-thanh-lap.md)). Đám thổ phỉ hụt mẻ này không giải tán (dẫn sang ví dụ của [WE-05](WE-05-the-luc-bi-tieu-diet.md)).

## 8. Ràng buộc cân bằng
- Phần thưởng binh khí ≤ Thánh-3; hồn hoàn tuân giới hạn hấp thụ (Cổ Hoàn có thể vượt chuẩn nhưng người nhận vẫn phải đủ trợ lực).
- Triều Tinh trong bí cảnh: lượng lớn trong thoái triều (HL 2001.05–2003 và các kỳ sau, kỳ kế tiếp sau chí cực ≈ HL 2999), lượng nhỏ trong Mạch Triều. Ngoài bí cảnh, Cốt Mạch sinh Triều Tinh liên tục dưới Cốt Sơn và Thập Nhị Hội chia hạn ngạch, đấu giá ([divine-weapons §6](../../systems/divine-weapons.md), [world-map – Cốt Mạch](../../world/world-map.md)). Triều Tinh bí cảnh Mạch Triều được tính vào sản lượng năm của Cốt Mạch (xem WE-11 §2.1).
- **Khóa kịch bản:** LOC-11 (CH-02–03) và LOC-22 (CH-09) do cốt truyện điều khiển; trình sinh không tạo bí cảnh trùng vị trí trong HL 1998–2001.

## 9. Chống khai thác
Theo [README §8.1](README.md). Mục tiêu: bí cảnh không thành điểm farm Cổ Hoàn và Triều Tinh.
- **Cooldown:** mỗi vị trí ứng viên mở tối đa 1 bí cảnh mỗi 12 tick. Bí cảnh đã đóng (hết hạn hoặc bị phá cơ quan cốt lõi) không mở lại ở cùng vị trí trong 5 năm thế giới, trừ bí cảnh đang được trấn giữ (mỗi tông trấn giữ tối đa 1, trong 3 năm).
- **Trần lợi ích:** mỗi nhân vật nhận tối đa 1 Cổ Hoàn và 1 công pháp Thiên phẩm từ WE-01 mỗi năm thế giới; Triều Tinh từ bí cảnh tối đa 1 viên mỗi nhân vật và 2 viên mỗi tông mỗi năm thế giới (phần vượt trần về đấu giá Thiên Công, [divine-weapons §6](../../systems/divine-weapons.md)). Danh vọng "khai phá" chỉ tính lần đầu vào mỗi bí cảnh.
- **Cờ `player_caused`:** cố ý làm sụp bí cảnh bằng nhân vật vượt giới hạn vào (kể cả nhân vật cùng tài khoản) thì cả tài khoản mất phần thưởng của bí cảnh đó, quan hệ −10 với mọi tông có đội bên trong. Nhân vật cùng tài khoản không được vào một bí cảnh trong hai đội khác nhau.

# SỰ KIỆN THẾ GIỚI ĐỘNG – MÔ HÌNH MÔ PHỎNG

> Đặc tả §11: thế giới có sự kiện diễn ra độc lập với người chơi; sự kiện thay đổi lịch sử và trạng thái thế giới; người chơi có thể tham gia, bỏ qua hoặc thay đổi kết quả. Nguyên tắc §12.11–12: NPC có mục tiêu riêng, sự kiện có nhân – quả. Giả định A2 ([README §7](../../README.md)): thế giới bền vững, vận hành theo tick tháng. Đồng hồ thế giới, tỉ lệ giờ chơi và quy tắc instance khi có nhiều người chơi: [world-time](../../player-progression/world-time.md).

## 1. Tổng quan

```
           ┌──────────── TRẠNG THÁI THẾ GIỚI ────────────┐
           │ quan hệ thế lực · sở hữu lãnh địa/binh khí   │
           │ cấp tông · NPC (cảnh giới, chỉ số ẩn)        │
           │ pha Hồn Triều · cờ cốt truyện (S1–S11, …)    │
           └───────────────┬──────────────────────────────┘
                           │ mỗi tick tháng
   ┌───────────────────────▼───────────────────────┐
   │ 1. Cập nhật nền (tu luyện NPC, tài nguyên)     │
   │ 2. AI thế lực chọn hành động theo mục tiêu     │
   │ 3. Kiểm tra điều kiện kích hoạt WE-01…WE-12    │
   │ 4. Sinh sự kiện → mở cho người chơi (thời hạn) │
   │ 5. Hết hạn → giải quyết mặc định (mô phỏng)    │
   │ 6. Ghi Biên Niên + áp hệ quả vào trạng thái    │
   └────────────────────────────────────────────────┘
```

Cốt truyện chính (EVT-101 → EVT-130) là sự kiện **kịch bản** chèn vào cùng dòng thời gian này. Trong thời gian HL 1998–2001, trình sinh sự kiện **không** được tạo sự kiện mâu thuẫn với kịch bản (ví dụ không cho FAC-02 bị tiêu diệt trước CH-10, không cho Nguyên Cốt đổi chủ ngoài kịch bản). Các ràng buộc này được khai báo là **khóa kịch bản** trong mỗi file WE.

## 2. Tick tháng

| Bước | Nội dung |
|---|---|
| 1. Nền | NPC tu luyện theo [disciple-management §4.1](../../player-progression/disciple-management.md); tài nguyên tông cộng/trừ; quan hệ trôi về gốc 1 điểm ([faction-relationships §1](../../relationships/faction-relationships.md)) |
| 2. AI thế lực | Mỗi thế lực (tông NPC, tông người chơi ở chế độ tự quản, FAC) chọn **1 hành động chính** từ danh sách theo mục tiêu (§3) |
| 3. Kích hoạt | Mỗi WE có `trigger` (điều kiện) và `frequency` (xác suất mỗi tick khi điều kiện đúng). Hệ số Hồn Triều nhân xác suất các WE thuộc nhóm exploration, disaster |
| 4. Mở sự kiện | Sự kiện hiển thị trên bản đồ + Lâu Bảng / tin đồn với **thời hạn** (thường 1–3 tick). Người chơi có quan hệ hoặc ở gần được thông báo ưu tiên |
| 5. Giải quyết | Nếu người chơi tham gia: kết quả theo hành động. Nếu không: mô phỏng §4 |
| 6. Ghi nhận | Sự kiện được ghi vào **Biên Niên Thế Giới** (§6) với nhân – quả |

Trên máy chủ chung, tick chạy theo nhịp 4 giờ thực, còn năm HL hiển thị, pha Hồn Triều, Mạch Triều, tuổi cùng tu luyện và đột phá của NPC có tên, và việc xét cấp tông canon chạy theo Niên Lịch chậm hơn ([world-time §5.4](../../player-progression/world-time.md)).

**Hệ số Hồn Triều:** tiền triệu ×1,5 · dâng triều ×2,5 · chí cực ×3 · thoái triều ×1,5 · bình thường ×1 ([world-rules §1.2](../../world/world-rules.md)).

## 3. Mục tiêu AI của thế lực và NPC

Mỗi thế lực có **hai mục tiêu có trọng số**; bảng dưới là nguồn duy nhất, file tông không ghi lại. Mục tiêu riêng ở bảng có trọng số 60, mục tiêu chung "sinh tồn & mở rộng kinh tế" có trọng số 40; đảo thành 40/60 khi thế lực đang bị tuyên chiến hoặc tông khố dưới ngưỡng ⑤ của cấp hiện tại ([sect-development §1.1](../../player-progression/sect-development.md)). SEC-02 có mục tiêu riêng trùng mục tiêu chung nên dồn thành 100. Tông NPC mới và tông người chơi tự quản lấy mục tiêu riêng theo tôn chỉ: Danh Dự như SEC-01, Sinh Tồn như SEC-02, Bảo Hộ như SEC-03, Thịnh Vượng như SEC-04, Cộng Sinh như SEC-05, Tri Thức như SEC-08, Chinh Phạt theo dòng "Chinh phạt"; Tự Do chỉ có mục tiêu chung (100). FAC-01 và FAC-03 không có cấp tông nên chỉ đảo trọng số khi bị tuyên chiến. Hành động được chấm điểm theo mức đóng góp vào mục tiêu nhân trọng số, trừ rủi ro.

| Mục tiêu mẫu | Hành động ưu tiên | Ví dụ thế lực |
|---|---|---|
| Bảo toàn danh dự | Vấn Tông, trừng phạt kẻ xúc phạm, từ chối thỏa hiệp | SEC-01 |
| Sinh tồn & mở rộng kinh tế | Tranh đoạt mỏ, nhận hợp đồng lính đánh thuê | SEC-02 |
| Trấn giữ biên cương | Phòng thủ, trinh sát Bắc Cương, ủng hộ hoàng triều chính danh | SEC-03 |
| Trung lập, thịnh vượng | Giao thương, đấu giá, từ chối chiến tranh | SEC-04 |
| Giữ Ước Mãng Hoang | Hòa giải người – thú, chống săn trộm | SEC-05, FAC-03 (phe chủ hòa) |
| Bảo hộ / chuộc lỗi | Canh Cốt Sơn; trước Tân Ước: tìm Vô Danh Cốt; sau Tân Ước: canh Thập Nhị Cộng Minh Trận, giám sát khai thác Cốt Tinh và Triều Tinh | SEC-06 |
| Mở rộng vườn thuốc | Tranh Bách Thảo Nguyên, giao thương dược liệu | SEC-07 |
| Thu thập tin, canh chừng Giáo (sau Tân Ước: tàn dư Giáo) | Gài gián điệp, mua bán tin | SEC-08 |
| Giữ hòa âm | Liên minh mềm, biểu diễn cung đình | SEC-09 |
| Tập quyền (trước Tân Ước) / củng cố ngai vàng (sau Tân Ước) | Trước: siết Sắc Phong, thu thuế, chiêu mộ tông. Sau: vận động phiếu ở Thập Nhị Hội, giao thương, liên hôn | FAC-01 |
| Hoàn Nguyên | Thu thập Nguyên Cốt, gài nội gián, dụ dỗ kẻ bất mãn | FAC-02 (trước Tân Ước) |
| Chia rẽ Thập Nhị Hội | Nuôi thổ phỉ, giết người rồi đổ cho tông khác, mạo danh để mua chuộc ([WE-09 §1](WE-09-phan-boi.md)) | Tàn dư FAC-02 (sau Tân Ước); chỉ là nhóm nhỏ, không có cấp tông |
| Chinh phạt | Tuyên chiến, buộc làm chư hầu, cướp người | Tông NPC mới và tông người chơi tự quản có tôn chỉ Chinh Phạt |
| Giữ hòa bình | Bỏ phiếu phủ quyết, gửi sứ giả hòa giải | Thập Nhị Hội (sau Tân Ước) |
| Phe chủ chiến hồn thú | Vượt ranh giới, trả thù săn trộm | FAC-03 (phe Xích Vẫn, trước EVT-115) |

**NPC có tên** (file trong `characters/`) có mục tiêu cá nhân (mục 16 của file). Ngoài khóa kịch bản, NPC được phép theo đuổi mục tiêu đó: đột phá ([WE-08](WE-08-nhan-vat-dot-pha.md)), rời tông, kết thân. **NPC có tên không chết ngoài kịch bản** trong HL 1998–2001. Sau Tân Ước, họ có thể chết trong sự kiện có người chơi tham gia. Nếu người chết là người giữ Nguyên Cốt, kẻ giết **không** được nhận chủ: cốt chỉ đổi chủ theo di mệnh, nghi lễ của thế lực sở hữu, hoặc nghi lễ của Thập Nhị Hội khi thế lực đó không còn; kẻ giết bị mọi bên ký Tân Ước truy nã ([divine-weapons §1.1, §5.1](../../systems/divine-weapons.md)).

## 4. Giải quyết mặc định (khi người chơi không can thiệp)

- **Xung đột giữa các bên:** so sánh **Sức mạnh sự kiện** = Σ CL người tham gia (áp [Định luật Hồn Áp](../../systems/cultivation-realms.md) theo cặp) × hệ số chuẩn bị × hệ số địa lợi × ngẫu nhiên(0,85–1,15). Bên cao hơn thắng; mức chênh quyết định thắng lớn / thắng sát / hòa.
- **Sự kiện không đối kháng** (đột phá, phát hiện): xác suất theo bảng trong file WE.
- **Hai nhân vật chơi được của cùng tài khoản ở hai phe:** luôn giải quyết bằng mô phỏng ([character-switching §4](../../player-progression/character-switching.md)).
- Kết quả mặc định của các sự kiện tương tự cốt truyện chính đi theo **canon** ([story-overview §8.3](../../main-story/story-overview.md)).

## 5. Người chơi tham gia, bỏ qua, thay đổi kết quả

| Lựa chọn | Hệ quả |
|---|---|
| **Tham gia** | Chơi sự kiện (chiến đấu, đàm phán, điều tra). Kết quả theo hành động. Phần thưởng và danh vọng theo đóng góp |
| **Đứng về một phe** | Quan hệ + với phe được giúp, − với phe kia (thường ±5 … ±20) |
| **Bỏ qua** | Mô phỏng §4; người chơi chỉ nhận tin tức |
| **Thay đổi kết quả** | Mỗi WE có 2–4 "đòn bẩy": hành động cho phép đổi kết quả mà không cần thắng trực diện, ví dụ tìm chứng cứ, phá trận trước, thuyết phục NPC then chốt |
| **Phá sự kiện** | Một số sự kiện có thể bị chặn từ trước (ví dụ ngăn phản bội bằng cách nâng Trung thành của NPC) |

Người chơi **không thể** thay đổi khóa kịch bản của cốt truyện chính qua sự kiện động. Những thay đổi trong phạm vi cho phép đã được liệt kê ở story-overview §8.3.

## 6. Biên Niên Thế Giới (lịch sử động)

- Mỗi sự kiện đã giải quyết được ghi với ID `EVT-P<năm>-<số>` (ví dụ `EVT-P2003-017`), có trường `causes`, `effects`, `participants` **cùng schema** với [timeline.md](../../world/timeline.md). Lịch sử động và lịch sử gốc vì vậy so sánh được và vẽ được lên sơ đồ.
- Sự kiện có tác động lớn (thế lực bị diệt, tông lên Thượng Tông, chiến tranh lớn, bí mật lịch sử hé lộ) được đánh dấu `major`. NPC sẽ nhắc tới sự kiện `major` trong hội thoại, và Thiên Cơ Lâu đưa nó lên Lâu Bảng.
- Biên Niên **không bao giờ xóa**. Sự kiện sau có thể đảo ngược hệ quả của sự kiện trước, nhưng phải tham chiếu nó trong `causes`.

## 7. Danh mục mẫu sự kiện

| ID | Tên | Nhóm | Sự kiện canon liên quan (= `related_events`: phiên bản kịch bản hoặc tiền đề) |
|---|---|---|---|
| [WE-01](WE-01-bi-canh-xuat-hien.md) | Bí cảnh xuất hiện | exploration | EVT-106, EVT-125 |
| [WE-02](WE-02-than-binh-co-binh-phat-hien.md) | Cổ binh / thần binh được phát hiện | exploration | EVT-007, EVT-110 (tàn quyển; không phải binh khí) |
| [WE-03](WE-03-tranh-doat-tai-nguyen.md) | Tranh đoạt tài nguyên | conflict | EVT-029, EVT-114, EVT-116 |
| [WE-04](WE-04-thien-tai-xuat-the.md) | Thiên tài xuất thế | growth | EVT-102, EVT-107 |
| [WE-05](WE-05-the-luc-bi-tieu-diet.md) | Thế lực bị tiêu diệt | conflict | EVT-013, EVT-101 |
| [WE-06](WE-06-tong-mon-moi-thanh-lap.md) | Tông môn mới thành lập | politics | EVT-021, EVT-130 |
| [WE-07](WE-07-chien-tranh-the-luc.md) | Chiến tranh giữa các thế lực | conflict | EVT-019, EVT-120, EVT-123, EVT-128 |
| [WE-08](WE-08-nhan-vat-dot-pha.md) | Nhân vật đạt cảnh giới mới | growth | EVT-105, EVT-112 |
| [WE-09](WE-09-phan-boi.md) | Phản bội | politics | EVT-028, EVT-113, EVT-115, EVT-118, EVT-120 |
| [WE-10](WE-10-bi-mat-lich-su-he-lo.md) | Bí mật lịch sử được hé lộ | revelation | EVT-014, EVT-019, EVT-117, EVT-121 |
| [WE-11](WE-11-thu-trieu.md) | Thú triều | disaster | EVT-020, EVT-114, EVT-115 |
| [WE-12](WE-12-lien-hon-hon-uoc.md) | Liên hôn / hôn ước | politics | EVT-030, EVT-122 |

## 8. Ràng buộc cân bằng chung
- Không sự kiện nào tạo Nguyên Cốt mới ([world-rules §5](../../world/world-rules.md)) hoặc trao Nguyên Cốt làm phần thưởng.
- Phần thưởng binh khí tối đa **Thánh-3** từ sự kiện; con đường cấp Thần duy nhất là Ngụy Thần Binh ([divine-weapons §6](../../systems/divine-weapons.md)).
- Phần thưởng hồn hoàn luôn tuân giới hạn hấp thụ ([soul-rings §2](../../systems/soul-rings.md)).
- Sự kiện không đẩy nhân vật vượt đại cảnh giới; tối đa cho "tu luyện ×n trong thời hạn".
- Tông người chơi Tân Lập Phái được bảo hộ khỏi WE-05 và WE-07 với tư cách mục tiêu trong 2 năm đầu hoặc tới khi lên Tiểu Tông, tùy điều kiện nào đến trước; Dã Tông không được bảo hộ ([sect-development §7.5](../../player-progression/sect-development.md)).
- **Khóa Nguyên Cốt vĩnh viễn sau Tân Ước** ([divine-weapons §5.1](../../systems/divine-weapons.md)), áp cho mọi WE, cả khi người chơi tham gia:
  - thế lực đứng tên sở hữu một Nguyên Cốt không thể bị tiêu diệt ([WE-05](WE-05-the-luc-bi-tieu-diet.md)); nếu tự sụp đổ, cốt về Thập Nhị Hội giữ hộ;
  - giết người giữ cốt không cho quyền nhận chủ (§3);
  - tuyên chiến với thế lực giữ cốt bị phủ quyết nếu ≥ 7/12 ghế Thập Nhị Hội bỏ phiếu chống ([WE-07](WE-07-chien-tranh-the-luc.md), [sect-development §7.3](../../player-progression/sect-development.md)).

### 8.1. Chống khai thác
Ba công cụ dùng chung; mỗi file WE ghi giá trị cụ thể trong mục "Chống khai thác":
- **Cooldown** theo cặp thế lực, theo vùng hoặc theo địa điểm: sau khi sự kiện xảy ra, cùng điều kiện không kích hoạt lại trong một khoảng thời gian thế giới.
- **Trần lợi ích mỗi người chơi**: tổng phần thưởng (danh vọng, quan hệ, hồn hoàn, chiến lợi phẩm) một nhân vật nhận từ cùng một loại WE mỗi năm thế giới có giới hạn.
- **Cờ `player_caused`**: sự kiện kích hoạt do chính hành động của người chơi (hoặc nhân vật khác cùng tài khoản) được đánh dấu. Người gây ra không nhận phần thưởng "giải quyết" sự kiện đó, chỉ nhận hậu quả. Cờ được ghi vào Biên Niên.
- Trên máy chủ nhiều người ([world-time §5](../../player-progression/world-time.md)), không hành động của một người nào được kích hoạt sự kiện ở quy mô cả máy chủ. Điều kiện dựa trên "danh vọng chung" dùng giá trị trung vị của người chơi trong vùng, không dùng giá trị của một người.
- Trên máy chủ chung, "năm" trong cooldown và trần lợi ích của mọi WE là 12 tick; riêng trần Triều Tinh (WE-01, WE-02) tính theo Niên Lịch, cùng lịch với sản lượng và đấu giá ([world-time §5.4](../../player-progression/world-time.md)).
- **Danh vọng chung của loài người với Thú Đình:** ở single-player là trung bình điểm quan hệ của FAC-03 với SEC-01 … SEC-09 và FAC-01, nên cũng trôi về gốc 1 điểm/tháng; trên máy chủ là trung vị như trên. Hệ quả ghi "±n với loài người" cộng vào từng quan hệ đó.


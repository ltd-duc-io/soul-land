---
id: WE-02
type: world-event
name: "Cổ binh / thần binh được phát hiện"
category: exploration
trigger: "Kết quả phụ của WE-01 (bí cảnh Đại/Cổ), HOẶC khai thác mỏ sâu (LOC-27; ở LOC-19 chỉ đợt khai thác Cốt Tinh theo hạn ngạch do SEC-06 giám sát, không tông nào sở hữu mỏ), HOẶC thoái triều hoặc Mạch Triều để lại Triều Tinh ngoài Cốt Sơn"
frequency: "20% mỗi bí cảnh Đại/Cổ; 1%/tick ở mỏ đang khai thác; điểm Triều Tinh ngoài Cốt Sơn: 3–6 điểm mỗi kỳ thoái triều, 1–2 điểm mỗi Mạch Triều"
factions: [SEC-04, SEC-02, SEC-06, SEC-08, FAC-01]
locations: [LOC-27, LOC-19, LOC-21, LOC-11, LOC-08, LOC-24]
related_events: [EVT-110, EVT-007]
chapters: [CH-03, CH-08]
---

# WE-02 · Cổ binh / thần binh được phát hiện

## 1. Mô tả
Một binh khí cổ, một nguyên liệu hiếm hoặc một điểm Triều Tinh được phát hiện, kéo theo tranh giành. Tên sự kiện theo đặc tả là "thần binh được phát hiện". **Theo Luật Đồng Lượng** ([world-rules §3, §5](../../world/world-rules.md)), thế giới chỉ có 12 Nguyên Cốt. Vì vậy "thần binh" ở đây luôn thuộc một trong ba dạng:

| Dạng | Cấp | Ví dụ |
|---|---|---|
| **Cổ binh** | Bảo-1 … **Thánh-3** | Binh khí của hồn sư cổ, của Thái Hằng Tông, của các dòng họ đã tuyệt |
| **Nguyên liệu và bản vẽ hiếm** | – | Triều Tinh (rèn Ngụy Thần, [divine-weapons §6](../../systems/divine-weapons.md)); Cốt Tinh (đột phá và cường hóa cấp Thánh, [weapons §4](../../systems/weapons.md)); bản vẽ Thánh khí của Thiên Công thời cổ |
| **Tin đồn Nguyên Cốt giả** | – | Một binh khí được đồn là "Nguyên Cốt thứ 13". Sự kiện kết thúc bằng việc lộ ra đó là Cổ binh Thánh hoặc đồ giả (đòn bẩy cốt truyện cho sự kiện lừa đảo) |

## 2. Điều kiện và tham số
- Cấp Cổ binh = cấp bí cảnh / độ sâu mỏ: Tiểu → Bảo, Trung → Bảo-3/Thánh-1, Đại/Cổ → Thánh-1…3.
- Cổ binh hệ Hỏa có thể trôi dạt từ [Nam Viêm Chư Đảo](../../world/world-map.md) (LOC-24) về bờ Vân Trạch; loại này mang profile của thị tộc biển thay vì dòng tông cổ.
- Cổ binh mang profile của dòng tông cổ (một profile mới hợp lệ: tổng 100, trần 35 và đạt kiểm [power-balance §3.8](../../systems/power-balance.md)), **không** có Tông Ý (không tông nào có bí truyền tương ứng), trừ khi gặp lại bí truyền thất truyền qua [WE-10](WE-10-bi-mat-lich-su-he-lo.md).

## 3. Diễn biến mặc định
1. Tin lan ra (Thiên Cơ Lâu bán trong 1 tick).
2. Các thế lực có mục tiêu liên quan (SEC-04 thu thập để nghiên cứu, SEC-02 cần vũ khí, FAC-01 sung quốc khố) cử người.
3. Nếu ở thành trung lập (LOC-08) → tổ chức **đấu giá**. Giá theo cấp; thế lực giàu nhất thắng.
4. Nếu ở vùng vô chủ → mô phỏng tranh đoạt; người thắng sở hữu; quan hệ giữa bên thắng và bên thua −10.

## 4. Người chơi can thiệp
| Hành động | Kết quả |
|---|---|
| Tự đoạt | Giao chiến / giải đố; sở hữu như Tư khí |
| Tham gia đấu giá | Cần hồn thạch; có thể liên kết tông để chia giá |
| Giám định trước | Nhờ NPC giám định ([Phùng chưởng quầy](../../characters/npcs/CHR-601-phung-chuong-quay.md) – võ hồn Thông Bảo Tiền, hoặc SEC-04) → phát hiện đồ giả hoặc đặc tính ẩn |
| Trả về chủ cũ (nếu Cổ binh thuộc dòng tông còn tồn tại) | Quan hệ +20 với tông đó, có thể nhận bí truyền bậc 1 làm quà tạ ơn |
| Bán cho Thiên Công Lô Phủ | Hồn thạch + quan hệ +5 với SEC-04 |

## 5. Hệ quả lên thế giới
- Thay đổi sở hữu binh khí (ghi vào Biên Niên; không ảnh hưởng [weapon-ownership](../../relationships/weapon-ownership.md) vì đó chỉ dành cho Nguyên Cốt).
- Triều Tinh tập trung vào một tông → tông đó tiến gần Ngụy Thần Binh hoặc Thánh Mạch; có thể kích hoạt [WE-03](WE-03-tranh-doat-tai-nguyen.md).
- Tin đồn "Nguyên Cốt thứ 13" làm quan hệ của bên bị lừa với bên tung tin −20 khi vỡ lở.

## 6. Ví dụ kịch bản
Năm HL 2002, thợ mỏ Tinh Thiết Khoáng Mạch (LOC-27) đào trúng **"Liệt Diễm Trường Đao"**, đao Thánh-2 của Đao Môn, cùng một mảnh giáp khắc chữ Hạ Hầu và một bộ xương ngồi quay mặt ra cửa hang. Đó là một đội trưởng từng theo Hạ Hầu Viêm ([CHR-705](../../characters/historical/CHR-705-ha-hau-viem.md)). Năm 1451, trên đường lưu vong, ông ở lại một mình chặn quân truy sát của triều đình cho đoàn người đi tiếp. Không ai trong đoàn biết ông sống hay chết, nên Bia Lưu Đày không có tên ông. SEC-02 coi thanh đao là thánh vật; SEC-04 viện quyền khai thác. Người chơi có thể: (a) trao cho SEC-02, và ở Lễ Khắc Bia năm ấy Cốt Đà cho khắc thêm một cái tên sau 312 tên cũ, với dấu "đoạn hậu"; (b) bán cho SEC-04; (c) giữ cho mình (Tư khí, cả hai tông −10).

## 7. Ràng buộc cân bằng
- **Tuyệt đối không tạo Nguyên Cốt mới** và không trao Nguyên Cốt làm phần thưởng.
- Cổ binh tối đa **Thánh-3**, ngân sách đúng bảng [power-balance §2](../../systems/power-balance.md) và qua checklist §7.
- **Nguồn Triều Tinh:** WE-02 chỉ sinh các điểm Triều Tinh lộ ra **ngoài** Cốt Sơn (thoái triều, Mạch Triều), mỗi điểm 1 viên. Nguồn chính là dòng liên tục từ Cốt Mạch dưới Cốt Sơn, do Thập Nhị Hội khai thác có kiểm soát rồi chia hạn ngạch và đấu giá ([divine-weapons §6](../../systems/divine-weapons.md)); WE-02 không sinh ở LOC-19 với vật phẩm Triều Tinh.
- Triều Tinh chỉ là **một phần** điều kiện của Ngụy Thần Binh; vẫn cần binh khí Thánh-3, một lần cộng minh Nguyên Cốt được phép và người rèn đủ tâm pháp ([divine-weapons §6](../../systems/divine-weapons.md)).
- **Khóa kịch bản:** trong HL 1998–2001, WE-02 không sinh ở LOC-11, LOC-21, LOC-22.

## 8. Chống khai thác
Theo [README §8.1](README.md). Mục tiêu: tỉ lệ 1%/tick ở mỏ không thành máy sinh Cổ binh.
- **Cooldown:** 1%/tick chỉ áp cho mỏ có sản lượng tháng thật (thợ mỏ hoặc đệ tử được giao việc). Mỗi mỏ tối đa 1 phát hiện mỗi 24 tick; sau một phát hiện, tỉ lệ ở mỏ đó còn 0,5%/tick trong 5 năm thế giới (mạch cạn). Mỗi tông chỉ tính 2 mỏ cho xác suất WE-02 dù sở hữu nhiều hơn.
- **Trần lợi ích:** mỗi tông nhận tối đa 1 Cổ binh cấp Thánh từ WE-02 mỗi năm thế giới. Điểm Triều Tinh ngoài Cốt Sơn: mỗi nhân vật thu tối đa 1 điểm, mỗi tông tối đa 2 điểm mỗi kỳ thoái triều hoặc Mạch Triều. "Trả về chủ cũ" cho quan hệ +20 và bí truyền tạ ơn tối đa 1 lần mỗi tông chủ cũ mỗi 10 năm; "Bán cho Thiên Công Lô Phủ" cho quan hệ +5 tối đa 2 lần mỗi năm.
- **Cờ `player_caused`:** binh khí do người chơi (hoặc nhân vật cùng tài khoản) chôn hay đánh rơi rồi "phát hiện" lại không sinh WE-02. Người tung tin đồn "Nguyên Cốt thứ 13" không được lợi từ phiên đấu giá liên quan và chịu quan hệ −20 khi vỡ lở.

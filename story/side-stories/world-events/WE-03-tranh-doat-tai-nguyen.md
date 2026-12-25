---
id: WE-03
type: world-event
name: "Tranh đoạt tài nguyên"
category: conflict
trigger: "Hai thế lực cùng đòi một điểm tài nguyên (mỏ, linh điền, Linh Mạch, bãi săn) VÀ quan hệ ≤ 19, HOẶC điểm tài nguyên mới lộ ra ở vùng giáp ranh"
frequency: "5%/tick cho mỗi cặp có tranh chấp đang mở (LOC-27: SEC-02–SEC-04; LOC-28: SEC-05–SEC-07); ×1,5 trong Hồn Triều"
factions: [SEC-02, SEC-04, SEC-05, SEC-07, FAC-03]
locations: [LOC-27, LOC-28, LOC-32]
related_events: [EVT-029, EVT-114, EVT-116]
chapters: [CH-05]
---

# WE-03 · Tranh đoạt tài nguyên

## 1. Mô tả
Phiên bản động của các tranh chấp lịch sử như Tinh Thiết Khoáng Mạch (LOC-27) và Bách Thảo Nguyên (LOC-28) ([faction-relationships §3](../../relationships/faction-relationships.md)). Sự kiện leo thang theo bậc: **va chạm** → **Đấu Tranh Đoạt** → **cớ chiến** cho [WE-07](WE-07-chien-tranh-the-luc.md).

## 2. Các bậc leo thang
| Bậc | Diễn biến | Hệ quả mặc định |
|---|---|---|
| 1. Va chạm | Đệ tử hai bên xô xát ở điểm tài nguyên | Quan hệ −3; sản lượng điểm −20% tháng đó |
| 2. Khiếu nại | Một bên gửi thư đòi quyền | Nếu bên kia nhượng: quan hệ +2, chia sản lượng; nếu không: bậc 3 |
| 3. Đấu Tranh Đoạt | 3 trận đệ tử theo 3 bậc cảnh giới ([sect-development §7.2](../../player-progression/sect-development.md)) | Bên thắng giữ điểm 1 năm; quan hệ −5 |
| 4. Cớ chiến | Bên thua không trả điểm, hoặc va chạm có người chết | Mở cớ chiến cho WE-07 |

## 3. Diễn biến mặc định
AI chọn bậc theo mục tiêu: SEC-04 (trung lập) gần như luôn dừng ở bậc 2 và đề xuất chia sản lượng; SEC-02 (sinh tồn) leo thang tới bậc 3; SEC-07 dựa vào liên minh với SEC-09 để gây sức ép. Kết quả trận Tranh Đoạt mô phỏng theo Sức mạnh sự kiện.

## 4. Người chơi can thiệp
| Hành động | Kết quả |
|---|---|
| Làm trung gian | Đề xuất chia sản lượng; thành công nếu danh vọng cá nhân với cả hai ≥ 20 → quan hệ hai bên +5, người chơi +10 với cả hai |
| Đánh thay một bên ở Tranh Đoạt | Thắng → quan hệ +15 với bên được giúp, −10 với bên kia |
| Điều tra kẻ thứ ba | Nếu có tác nhân gây rối (đặc biệt FAC-02 trước Tân Ước), lộ ra → hai bên dừng tranh chấp, quan hệ +10, tác nhân bị truy |
| Chiếm luôn (tông người chơi) | Đòi điểm cho tông mình → trở thành bên thứ ba; cả hai tông −15 với tông người chơi |

## 5. Hệ quả lên thế giới
- Sở hữu điểm tài nguyên đổi → ảnh hưởng tiêu chí ⑤ ⑥ của cấp tông ([sect-development §1](../../player-progression/sect-development.md)).
- Quan hệ thay đổi theo bảng; có thể mở WE-07.
- Biên Niên ghi "Tranh đoạt [điểm] năm [HL]"; quan hệ gốc dịch chuyển −2 sau mỗi lần tranh đoạt (thù cũ chồng chất).

## 6. Ví dụ kịch bản
**Canon (CH-05):** tranh chấp Bách Thảo Nguyên giữa SEC-05 và SEC-07 ([EVT-029](../../world/timeline.md)) bị FAC-02 lợi dụng để gây thảm sát Thanh Khê ([EVT-114](../../world/timeline.md)). Việc điều tra lộ ra Phệ Hồn Trùng của [Ách](../../characters/elders/CHR-406-ach.md); đây là đòn bẩy "điều tra kẻ thứ ba".
**Động (sau Tân Ước):** HL 2004, Đao Môn mở rộng khai thác LOC-27 khi Lô Phủ cần Tinh Thiết để rèn Bảo khí cho làn sóng tông mới lập. Người chơi làm trung gian để đổi "Tinh Thiết lấy suất rèn Ngụy Thần cho đệ tử Đao Môn".

## 7. Ràng buộc
- Đấu Tranh Đoạt không sinh tử; không mất đệ tử.
- Tông Tân Lập Phái được bảo hộ khỏi bậc 4 trong 2 năm đầu hoặc tới khi lên Tiểu Tông ([sect-development §7.5](../../player-progression/sect-development.md)).
- **Khóa kịch bản:** LOC-28 trong HL 1999.02–04 do CH-05 điều khiển.

## 8. Chống khai thác
Theo [README §8.1](README.md). Mục tiêu: không dàn xếp tranh chấp để lấy thưởng trung gian.
- **Cooldown:** cùng một cặp thế lực trên cùng một điểm tài nguyên mở WE-03 tối đa 1 lần mỗi 12 tick. Trong năm bên thắng Tranh Đoạt giữ điểm, điểm đó không bị thách lại.
- **Trần lợi ích:** thưởng trung gian (+10 với cả hai bên) tối đa 2 lần mỗi năm thế giới cho mỗi nhân vật và 1 lần mỗi cặp thế lực mỗi năm; thưởng "đánh thay" (+15) tối đa 1 lần mỗi cặp thế lực mỗi năm.
- **Cờ `player_caused`:** tranh chấp do người chơi gây ra (đệ tử tông người chơi khiêu khích, hoặc người chơi đóng vai kẻ thứ ba gây rối) thì người chơi không nhận thưởng trung gian hay điều tra; bị lộ là kẻ thứ ba thì quan hệ −20 với cả hai bên. Tranh đoạt giữa tông người chơi và chư hầu, đồng minh hay tông cùng tài khoản không tính vào tiêu chí ⑤ ⑥.

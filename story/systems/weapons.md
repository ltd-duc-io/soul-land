---
type: system
# Dữ liệu mô phỏng đặc tính Bảo khí và đặc năng Thánh khí (nguồn duy nhất, cùng định dạng khối kit của file thần binh).
# tools/balance-sim.mjs đọc khối này; bảng §3.2 và §3.4 được sinh bằng `node story/tools/balance-sim.mjs --write`.
specials:
  - {id: WPN-S01-B, name: "Lưu Vân", cd: 5, fx: [{t: dmg, m: 0.5}], text: "cứ mỗi chuỗi 5 đòn (khoảng {cd} s), đòn thứ năm phóng kiếm khí thêm {0.m} đòn chuẩn", cost: 10}
  - {id: WPN-S02-B, name: "Liệt Sa", cd: 0, fx: [{t: lifesteal, lo: 0.05, hi: 0.05}], text: "hút {0.lo%} sát thương của đao thành sinh lực", cost: 7}
  - {id: WPN-S03-B, name: "Bôn Lôi", cd: 15, fx: [{t: mob, c: 1}, {t: pen, p: 0.2, share: 0.1}], text: "lao tối thiểu 5 trượng thì đòn đầu bỏ qua {1.p%} PT", cost: 10}
  - {id: WPN-S04-B, name: "Hỏa Luyện", cd: 60, fx: [{t: buff, stat: dmg, p: 0.08, dur: 30, team: true}], text: "cường hóa binh khí của một đồng đội +{0.p%} sát thương trong {0.dur} s", cost: 8}
  - {id: WPN-S05-B, name: "Linh Âm Hô Thú", cd: 90, fx: [{t: summon, c: 1, pw: 0.12, dur: 30}], text: "gọi {0.c} linh thú đã kết ước, ≈ {0.pw%} chiến lực người cầm, chiến đấu {0.dur} s", cost: 9}
  - {id: WPN-S06-B, name: "Phản Chấn", cd: 10, fx: [{t: reflect, p: 0.15, dur: 3}], text: "đỡ đúng thời điểm thì trong {0.dur} s phản {0.p%} sát thương nhận vào", cost: 7}
  - {id: WPN-S07-B, name: "Song Dụng", cd: 0, fx: [{t: dot, dps: 0.05}, {t: healRate, pps: 0.0005, n: 1}], text: "bộ châm chia hai chế độ cùng lúc: châm độc gây {0.dps} đòn chuẩn/giây, châm hồi phục hồi {1.pps%} sinh lực/giây cho một người", cost: 11}
  - {id: WPN-S08-B, name: "Võng", cd: 10, fx: [{t: cc, k: hard, s: 1}], text: "mục tiêu trúng 3 châm (khoảng {cd} s một lần) bị trói {0.s} s", cost: 12}
  - {id: WPN-S09-B, name: "Thanh Tâm", cd: 15, fx: [{t: cleanse, n: 1}], text: "xóa 1 hiệu ứng tinh thần trên một đồng đội mỗi {cd} s", cost: 16}
  - {id: WPN-S10-B, name: "Hiệu Lệnh", cd: 60, fx: [{t: buff, stat: def, p: 0.08, dur: 20, n: 5}], text: "tối đa {0.n} đồng đội +{0.p%} phòng thủ trong {0.dur} s", cost: 10}
  - {id: WPN-S11-B, name: "Nguyệt Thực", cd: 10, trigger: 0.5, fx: [{t: buff, stat: dmg, p: 0.25, dur: 3}], text: "đòn đánh từ phía sau +{0.p%} sát thương trong {0.dur} s (khoảng một nửa số lần đánh được từ phía sau)", cost: 7}
  - {id: WPN-S01-T, name: "Phong Lôi Song Hành", cd: 6, fx: [{t: dmg, m: 1}, {t: cc, k: hard, s: 0.5}], text: "đòn kết chuỗi (khoảng {cd} s một lần) giáng lôi thêm {0.m} đòn chuẩn, choáng {1.s} s", cost: 27}
  - {id: WPN-S02-T, name: "Nham Huyết Bộc Phát", cd: 45, trigger: 0.5, fx: [{t: dmg, m: 4}, {t: shield, p: 0.12, dur: 8}], text: "dưới 40% sinh lực, đòn kế tiếp nổ dung nham thêm {0.m} đòn chuẩn và tạo giáp {1.p%} sinh lực trong {1.dur} s (khoảng một nửa số lần đủ điều kiện)", cost: 21}
  - {id: WPN-S03-T, name: "Thiết Kỵ Hô Ứng", cd: 30, fx: [{t: mob, c: 1}, {t: buff, stat: dmg, p: 0.1, dur: 12, n: 5}], text: "xung phong cùng đội: tối đa {1.n} đồng đội trong 10 trượng +{1.p%} sát thương trong {1.dur} s", cost: 19}
  - {id: WPN-S04-T, name: "Cửu Luyện", cd: 60, fx: [{t: summon, c: 2, pw: 0.1, dur: 30}], text: "triệu {0.c} khôi lỗi lửa phòng thủ, mỗi con ≈ {0.pw%} chiến lực người cầm, tồn tại {0.dur} s", cost: 23}
  - {id: WPN-S05-T, name: "Bách Thú Phụ Thể", cd: 60, fx: [{t: buff, stat: dmg, p: 0.12, dur: 20}, {t: buff, stat: def, p: 0.12, dur: 20}, {t: sense, v: 5}], text: "nhận đặc tính của một linh thú ước trong {0.dur} s: +{0.p%} sát thương, +{1.p%} phòng thủ và giác quan của thú", cost: 20}
  - {id: WPN-S06-T, name: "Quy Tức", cd: 60, fx: [{t: buff, stat: def, p: 0.6, dur: 8}, {t: reflect, p: 0.1, dur: 8}], text: "{0.dur} s co mình, +{0.p%} phòng thủ và phản {1.p%}", cost: 17}
  - {id: WPN-S07-T, name: "Bách Thảo", cd: 0, fx: [{t: dot, dps: 0.1}, {t: healRate, pps: 0.001, n: 1}], text: "36 châm chia hai chế độ cùng lúc: độc cộng dồn tới {0.dps} đòn chuẩn/giây trên mục tiêu, hồi phục cộng dồn tới {1.pps%} sinh lực/giây cho một người", cost: 23}
  - {id: WPN-S08-T, name: "Bát Môn", cd: 45, fx: [{t: cc, k: hard, s: 3, n: 3}, {t: cc, k: slow, s: 10, n: 3}], text: "bố trí trận khốn bán kính 10 trượng: tối đa {0.n} địch bị giam {0.s} s rồi làm chậm {1.s} s", cost: 23}
  - {id: WPN-S09-T, name: "Nguyệt Khúc", cd: 30, fx: [{t: healRate, pps: 0.001, n: 3}, {t: misdirect, p: 0.15, dur: 8, n: 3}], text: "vùng an thần 8 trượng: tối đa {0.n} đồng minh hồi {0.pps%} sinh lực/giây; mỗi {cd} s đổi sang loạn tâm {1.dur} s: tối đa {1.n} địch {1.p%} đánh nhầm", cost: 25}
  - {id: WPN-S10-T, name: "Trấn Quốc", cd: 30, fx: [{t: debuff, p: 0.08, dur: 15, n: 5}], text: "vùng 10 trượng trong {0.dur} s: tối đa {0.n} địch −{0.p%} mọi chỉ số (rõ nhất ở tốc độ)", cost: 15}
  - {id: WPN-S11-T, name: "Phong Kỹ", cd: 30, fx: [{t: dmg, m: 1}, {t: seal, s: 8}], text: "đòn liêm {0.m} đòn chuẩn, phong 1 hồn kỹ của mục tiêu {1.s} s", cost: 18}
---

# BINH KHÍ (ĐÃ KHÓA)

> Binh khí quyết định **phong cách chiến đấu và khả năng tác chiến** (nguyên tắc §12.4). Mọi binh khí đi qua khung ngân sách của [power-balance.md](power-balance.md). Thần binh xem [divine-weapons.md](divine-weapons.md); pháp bảo xem [artifacts.md](artifacts.md).

## 1. Loại binh khí

| Loại | Tầm | Tốc độ ra đòn | Chiến pháp gắn | Dòng tông môn tiêu biểu |
|---|---|---|---|---|
| Kiếm | Gần | Nhanh | Kiếm pháp | S01, S10 |
| Đao | Gần | Trung bình | Đao pháp | S02 |
| Thương / Kích | Gần – trung (3 trượng) | Chậm – trung bình | Thương pháp | S03 |
| Chùy | Gần | Chậm | Chùy pháp | S04 |
| Đỉnh / Lò (khí cụ) | Trung (vùng) | Chậm | Khôi lỗi thuật | S04 |
| Roi / Tiêu (sáo) | Trung | Trung bình | Ngự linh thuật | S05 |
| Vòng ấn | Gần | Nhanh | Phụ thể thuật | S05 |
| Thuẫn | Gần | Chậm | Thuẫn thuật | S06 |
| Châm / Ám khí | Xa | Rất nhanh | Châm pháp, ám khí | S07, S08 |
| Trận bàn / Trận kỳ | Vùng | Rất chậm (bố trận) | Trận thuật | S08 |
| Cầm / Nhạc khí | Vùng | Liên tục | Âm công | S09 |
| Ấn | Vùng | Trung bình | Ấn thuật | S10 |
| Liêm | Gần – trung | Nhanh | Liêm pháp | S11 |
| Dao găm | Gần | Rất nhanh | Ảnh sát | S11 |
| Cung | Xa | Trung bình | Tiễn thuật | *(không tông nào chuyên – dành cho tán tu & tông người chơi)* |

## 2. Tư khí và Tông khí

| | **Tư khí** | **Tông khí** |
|---|---|---|
| Sở hữu | Cá nhân (mua, rèn, nhặt, được ban thưởng) | Tông môn cho mượn theo cống hiến |
| Khi rời tông | Giữ nguyên | **Phải hoàn trả**; xem [sect-switching.md](../player-progression/sect-switching.md) |
| Tông Ý ([cultivation-techniques §2](cultivation-techniques.md)) | Có, nếu là binh khí dòng tông | Có |
| Ghi chú | Binh khí dòng tông được **ban thưởng** thành Tư khí sau công trạng lớn. Nó mang "Tông Ấn": nếu chủ rời tông theo kiểu Thoát Ly/Phản Tông, binh khí bị phong 20% ngân sách | Thánh khí của tông thường là Tông khí |

## 3. Dòng binh khí tông môn

Mỗi dòng gồm 3 binh khí đại diện ở cấp **Linh / Bảo / Thánh** (mỗi cấp có 3 bậc cường hóa). Chỉ số = `(ngân sách − chi phí đặc năng) × profile`, chi phí đặc năng theo §3.4 (Linh khí không có đặc năng). **ST = chỉ số công kích, PT = chỉ số phòng ngự** theo yêu cầu đặc tả.

### 3.1. Danh mục

| ID | Tên | Cấp | Thuộc tính | Nguồn gốc · lịch sử | Đặc tính / đặc năng (thông số ở §3.4) | Điều kiện | Nâng cấp → |
|---|---|---|---|---|---|---|---|
| WPN-S01-L | Thanh Phong Kiếm | Linh | Phong | Kiếm luyện tập của ngoại môn Kiếm Các, rèn từ Phong Linh Thạch | – | R2, đệ tử SEC-01 hoặc mua | S01-B |
| WPN-S01-B | Lưu Vân Kiếm | Bảo | Phong | Kiếm nội môn, phỏng theo kiếm của tổ sư Lạc Phong thời trẻ | *Lưu Vân* (§3.4) | R4 | S01-T |
| WPN-S01-T | Phong Lôi Kiếm | Thánh | Phong/Lôi | Chỉ 7 thanh, dành cho trưởng lão và chân truyền | *Phong Lôi Song Hành* (§3.4) | R6 | Ngụy Thần |
| WPN-S02-L | Sa Thiết Đao | Linh | Thổ | Đao lưu vong, rèn bằng sắt cát Tây Lương | – | R2 | S02-B |
| WPN-S02-B | Liệt Sa Đao | Bảo | Hỏa/Thổ | Kiểu đao rèn sau khi Đao Môn tới Huyết Nham Hiệp, tôi trong Lò Huyết Nham | *Liệt Sa* (§3.4) | R4 | S02-T |
| WPN-S02-T | Xích Nham Ma Đao | Thánh | Hỏa | Tôi trong dung nham 49 ngày; "ma" vì đỏ rực khi uống máu | *Nham Huyết Bộc Phát* (§3.4) | R6 | Ngụy Thần |
| WPN-S03-L | Hàn Thiết Thương | Linh | Băng | Thương quân dụng Thiết Bích Quan | – | R2 | S03-B |
| WPN-S03-B | Bôn Lôi Thương | Bảo | Lôi | Thương của bách phu trưởng | *Bôn Lôi* (§3.4) | R4 | S03-T |
| WPN-S03-T | Trấn Bắc Kích | Thánh | Băng/Lôi | Kích của tướng thủ ải, mỗi thanh gắn tên một trận thú triều băng | *Thiết Kỵ Hô Ứng* (§3.4) | R6 | Ngụy Thần |
| WPN-S04-L | Đoán Thiết Chùy | Linh | Hỏa | Chùy học việc | – | R2 | S04-B |
| WPN-S04-B | Địa Hỏa Lô | Bảo | Hỏa | Lò rèn mang theo người, sáng chế của đời phủ chủ thứ 31 | *Hỏa Luyện* (§3.4) | R4 | S04-T |
| WPN-S04-T | Cửu Luyện Bảo Đỉnh | Thánh | Hỏa | Đỉnh luyện khí cấp Thánh, mô phỏng Thiên Công Đỉnh | *Cửu Luyện* (§3.4) | R6 | Ngụy Thần |
| WPN-S05-L | Linh Đằng Tiên | Linh | Mộc | Roi dây leo thuần thú | – | R2 | S05-B |
| WPN-S05-B | Nguyệt Linh Tiêu | Bảo | Quang/Mộc | Sáo ngọc gọi linh thú, truyền thống của Ước Sứ | *Linh Âm Hô Thú* (§3.4) | R4 | S05-T |
| WPN-S05-T | Bách Thú Ước Hoàn | Thánh | Vô | Vòng ấn khắc ước văn của 100 hồn thú | *Bách Thú Phụ Thể* (§3.4) | R6 | Ngụy Thần |
| WPN-S06-L | Thạch Bích Thuẫn | Linh | Thổ | Thuẫn đá huyền vũ | – | R2 | S06-B |
| WPN-S06-B | Trấn Nhạc Thuẫn | Bảo | Thổ | Thuẫn của đệ tử nội môn (Thủ Vệ) từ R4; dòng họ Thạch dùng đời đời | *Phản Chấn* (§3.4) | R4 | S06-T |
| WPN-S06-T | Huyền Vũ Trọng Giáp Thuẫn | Thánh | Thủy/Thổ | Bộ thuẫn – giáp liền khối | *Quy Tức* (§3.4) | R6 | Ngụy Thần |
| WPN-S07-L | Ngân Châm | Linh | Vô | Châm y thuật | – | R2 | S07-B |
| WPN-S07-B | Bích Ngọc Châm | Bảo | Mộc | Bộ 3 châm ngọc của nội môn Dược Cốc | *Song Dụng* (§3.4) | R4 | S07-T |
| WPN-S07-T | Bách Thảo Kim Châm Hạp | Thánh | Mộc/Ám | Hộp 36 châm tẩm trăm loại dược | *Bách Thảo* (§3.4) | R6 | Ngụy Thần |
| WPN-S08-L | Phi Hoàng Thạch | Linh | Thổ | Đá ném của mật thám | – | R2 | S08-B |
| WPN-S08-B | Ti Võng Châm | Bảo | Ám | Châm kéo tơ hồn lực | *Võng* (§3.4) | R4 | S08-T |
| WPN-S08-T | Bát Môn Trận Kỳ | Thánh | Quang/Thổ | 8 lá cờ trận | *Bát Môn* (§3.4) | R6 | Ngụy Thần |
| WPN-S09-L | Trúc Địch | Linh | Phong | Sáo trúc nhập môn | – | R2 | S09-B |
| WPN-S09-B | Thất Huyền Cầm | Bảo | Phong | Đàn 7 dây, dây bằng tơ Băng Tằm | *Thanh Tâm* (§3.4) | R4 | S09-T |
| WPN-S09-T | Vọng Nguyệt Cầm | Thánh | Phong/Ám | Đàn gỗ ngô đồng ngâm nước Vọng Nguyệt Hồ 100 năm | *Nguyệt Khúc* (§3.4) | R6 | Ngụy Thần |
| WPN-S10-L | Cấm Vệ Kiếm | Linh | Quang | Kiếm tiêu chuẩn Cấm Vệ Quân | – | R2 | S10-B |
| WPN-S10-B | Hổ Phù Ấn | Bảo | Quang | Ấn điều binh của tướng lĩnh | *Hiệu Lệnh* (§3.4) | R4 | S10-T |
| WPN-S10-T | Long Văn Trấn Quốc Ấn | Thánh | Quang | Ấn của hoàng đế, thân vương và người được triều đình ban (quốc sư, tể tướng, trọng thần, hầu tước) | *Trấn Quốc* (§3.4) | R6 | Ngụy Thần |
| WPN-S11-L | Ảnh Nhận | Linh | Ám | Dao găm tín đồ | – | R2 | S11-B |
| WPN-S11-B | Hắc Nguyệt Liêm | Bảo | Ám | Liêm của Hắc Y Vệ, mô phỏng Diệt Hồn Liêm | *Nguyệt Thực* (§3.4) | R4 | S11-T |
| WPN-S11-T | Vô Tướng Liêm Ảnh | Thánh | Ám | Chỉ Tế Tự được cầm | *Phong Kỹ* (§3.4) | R6 | Ngụy Thần |

### 3.2. Chỉ số theo cấp (bậc 2 đại diện)

Các bảng dưới **sinh tự động** (`node story/tools/balance-sim.mjs --write`) từ profile ở [power-balance §4](power-balance.md) và chi phí đặc năng ở §3.4. Đừng sửa tay giữa hai dấu `<!-- sinh:… -->`.

<!-- sinh:chi-so-linh · sinh bằng tools/balance-sim.mjs --write -->
**Linh-2** (ngân sách 120, 100% vào trục)

| Dòng | ST | PT | TĐ | KC | SS | HT | TH | Σ trục | Đặc năng (chi phí) |
|---|---|---|---|---|---|---|---|---|---|
| S01 | 40 | 7 | 31 | 7 | 10 | 6 | 19 | 120 | – |
| S02 | 36 | 16 | 16 | 8 | 29 | 0 | 16 | 121 | – |
| S03 | 35 | 14 | 13 | 20 | 12 | 13 | 12 | 119 | – |
| S04 | 18 | 26 | 6 | 13 | 16 | 35 | 6 | 120 | – |
| S05 | 24 | 16 | 17 | 20 | 14 | 18 | 11 | 120 | – |
| S06 | 10 | 42 | 6 | 16 | 28 | 13 | 6 | 121 | – |
| S07 | 26 | 11 | 17 | 20 | 12 | 31 | 2 | 119 | – |
| S08 | 20 | 17 | 11 | 36 | 11 | 16 | 10 | 121 | – |
| S09 | 22 | 13 | 7 | 36 | 7 | 31 | 4 | 120 | – |
| S10 | 20 | 20 | 8 | 23 | 13 | 30 | 5 | 119 | – |
| S11 | 38 | 6 | 25 | 23 | 7 | 0 | 20 | 119 | – |
<!-- /sinh:chi-so-linh -->

<!-- sinh:chi-so-bao · sinh bằng tools/balance-sim.mjs --write -->
**Bảo-2** (ngân sách 215 = trục + chi phí đặc năng theo §3.4)

| Dòng | ST | PT | TĐ | KC | SS | HT | TH | Σ trục | Đặc năng (chi phí) |
|---|---|---|---|---|---|---|---|---|---|
| S01 | 68 | 12 | 53 | 12 | 16 | 10 | 33 | 204 | *Lưu Vân* (10) |
| S02 | 62 | 27 | 27 | 15 | 50 | 0 | 27 | 208 | *Liệt Sa* (7) |
| S03 | 59 | 25 | 23 | 35 | 21 | 23 | 21 | 207 | *Bôn Lôi* (10) |
| S04 | 31 | 46 | 10 | 23 | 27 | 60 | 10 | 207 | *Hỏa Luyện* (8) |
| S05 | 41 | 27 | 29 | 35 | 25 | 31 | 19 | 207 | *Linh Âm Hô Thú* (9) |
| S06 | 17 | 73 | 10 | 27 | 48 | 23 | 10 | 208 | *Phản Chấn* (7) |
| S07 | 45 | 18 | 29 | 35 | 20 | 53 | 4 | 204 | *Song Dụng* (11) |
| S08 | 35 | 28 | 18 | 61 | 18 | 26 | 16 | 202 | *Võng* (12) |
| S09 | 36 | 22 | 12 | 60 | 12 | 52 | 6 | 200 | *Thanh Tâm* (16) |
| S10 | 35 | 35 | 14 | 39 | 23 | 51 | 8 | 205 | *Hiệu Lệnh* (10) |
| S11 | 67 | 10 | 44 | 40 | 12 | 0 | 35 | 208 | *Nguyệt Thực* (7) |
<!-- /sinh:chi-so-bao -->

<!-- sinh:chi-so-thanh · sinh bằng tools/balance-sim.mjs --write -->
**Thánh-2** (ngân sách 385 = trục + chi phí đặc năng theo §3.4)

| Dòng | ST | PT | TĐ | KC | SS | HT | TH | Σ trục | Đặc năng (chi phí) |
|---|---|---|---|---|---|---|---|---|---|
| S01 | 118 | 21 | 93 | 21 | 29 | 18 | 57 | 357 | *Phong Lôi Song Hành* (27) |
| S02 | 109 | 47 | 47 | 25 | 87 | 0 | 47 | 362 | *Nham Huyết Bộc Phát* (21) |
| S03 | 106 | 44 | 40 | 62 | 37 | 40 | 37 | 366 | *Thiết Kỵ Hô Ứng* (19) |
| S04 | 54 | 80 | 18 | 40 | 47 | 105 | 18 | 362 | *Cửu Luyện* (23) |
| S05 | 73 | 47 | 51 | 62 | 44 | 55 | 33 | 365 | *Bách Thú Phụ Thể* (20) |
| S06 | 29 | 129 | 18 | 48 | 85 | 40 | 18 | 367 | *Quy Tức* (17) |
| S07 | 80 | 33 | 51 | 62 | 36 | 94 | 7 | 363 | *Bách Thảo* (23) |
| S08 | 62 | 51 | 33 | 109 | 33 | 47 | 29 | 364 | *Bát Môn* (23) |
| S09 | 65 | 40 | 22 | 108 | 22 | 94 | 11 | 362 | *Nguyệt Khúc* (25) |
| S10 | 63 | 63 | 26 | 70 | 41 | 93 | 15 | 371 | *Trấn Quốc* (15) |
| S11 | 117 | 18 | 77 | 70 | 22 | 0 | 62 | 366 | *Phong Kỹ* (18) |
<!-- /sinh:chi-so-thanh -->

Mọi dòng cùng cấp có tổng (trục + chi phí đặc năng) bằng ngân sách, sai số làm tròn ±2. Khác biệt nằm ở **phân bố**, tức phong cách, và ở đặc năng.

### 3.3. Điểm mạnh – điểm yếu theo dòng

Bảng tóm tắt hạng mô phỏng ở §3.5 (11 dòng, bậc 2): **mạnh** là hạng 1–4, **yếu** là hạng 9–11, ở ít nhất hai trong ba cấp Linh, Bảo, Thánh. Ngoặc đơn ghi ngoại lệ theo cấp hoặc cơ chế. Hạng chính xác xem §3.5 (nguồn sinh tự động); khi `--write` làm đổi hạng ở §3.5 thì cập nhật bảng này.

| Dòng | Mạnh | Yếu |
|---|---|---|
| S01 | Thám hiểm, truy/thoát (đấu đơn mạnh ở Thánh) | Quần chiến, công/thủ thành, đánh boss, hỗ trợ đội |
| S02 | Đấu đơn (bền nhờ hút máu), thám hiểm, truy/thoát | Quần chiến, công/thủ thành, đánh boss, hỗ trợ đội (trục HT = 0) |
| S03 | Đấu đơn; truy/thoát ở Bảo, Thánh; toàn diện (không có hạng 9–11 nào) | Không đỉnh ở tình huống đội (quần chiến, công/thủ thành, đánh boss, hỗ trợ đội hạng 7–8) |
| S04 | Quần chiến, công/thủ thành, đánh boss, hỗ trợ đội | Truy/thoát (thám hiểm hạng 6–8) |
| S05 | Thám hiểm; đa dụng (tình huống đội hạng 5–8) | Đấu đơn ở Linh, Thánh; không đỉnh cao ở đâu |
| S06 | Đấu đơn ở Linh, Bảo (bền), công/thủ thành | Truy/thoát (quần chiến, thám hiểm, hỗ trợ đội hạng 7–8) |
| S07 | Quần chiến, đánh boss, hỗ trợ đội (hồi phục) | Đấu đơn, thám hiểm |
| S08 | Khống chế, phục kích có chuẩn bị (quần chiến, công/thủ thành, hỗ trợ đội hạng 5–6) | Bị phục kích; không đỉnh ở tình huống nào (đánh boss hạng 7–8) |
| S09 | Hỗ trợ đội, quần chiến, công/thủ thành, đánh boss | Đấu đơn ở Bảo, Thánh; thám hiểm, truy/thoát |
| S10 | Quần chiến, công/thủ thành, đánh boss, hỗ trợ đội (có thuộc hạ) | Một mình: thám hiểm (đấu đơn, truy/thoát hạng 6–8) |
| S11 | Thám hiểm, truy/thoát (ám sát, đào thoát) | Quần chiến, công/thủ thành, đánh boss, hỗ trợ đội (trục HT = 0) |

### 3.4. Đặc tính Bảo khí và đặc năng Thánh khí (thông số chuẩn)

Chi phí đặc năng bằng giá trị chấm theo bảng hiệu ứng [power-balance §5.1](power-balance.md) (quy tắc §3.7 áp cho mọi cấp có đặc năng), trong khung 3–15% ngân sách (khung tính ở bậc 2; đặc năng giữ nguyên chi phí ở bậc 1 và 3, nên ở bậc 3 tỉ lệ có thể dưới 3%, [power-balance §2](power-balance.md)). Nguồn số liệu duy nhất là khối `specials` ở frontmatter file này; cột "Đặc tính / đặc năng" của §3.1 chỉ ghi tên. Đổi một đặc năng thì sửa frontmatter rồi chạy `--write`; bảng §3.2 tự tính lại trục.

<!-- sinh:dac-nang · nguồn: frontmatter specials, sinh bằng tools/balance-sim.mjs --write -->
| ID | Đặc năng | Hiệu ứng | Giá trị theo §5.1 | Chi phí khai báo |
|---|---|---|---|---|
| WPN-S01-B | *Lưu Vân* (hồi 5 s) | cứ mỗi chuỗi 5 đòn (khoảng 5 s), đòn thứ năm phóng kiếm khí thêm 0,5 đòn chuẩn | 10 | 10 |
| WPN-S01-T | *Phong Lôi Song Hành* (hồi 6 s) | đòn kết chuỗi (khoảng 6 s một lần) giáng lôi thêm 1 đòn chuẩn, choáng 0,5 s | 27,1 | 27 |
| WPN-S02-B | *Liệt Sa* (bị động) | hút 5% sát thương của đao thành sinh lực | 6,8 | 7 |
| WPN-S02-T | *Nham Huyết Bộc Phát* (hồi 45 s) | dưới 40% sinh lực, đòn kế tiếp nổ dung nham thêm 4 đòn chuẩn và tạo giáp 12% sinh lực trong 8 s (khoảng một nửa số lần đủ điều kiện) | 21,1 | 21 |
| WPN-S03-B | *Bôn Lôi* (hồi 15 s) | lao tối thiểu 5 trượng thì đòn đầu bỏ qua 20% PT | 10,1 | 10 |
| WPN-S03-T | *Thiết Kỵ Hô Ứng* (hồi 30 s) | xung phong cùng đội: tối đa 5 đồng đội trong 10 trượng +10% sát thương trong 12 s | 19,2 | 19 |
| WPN-S04-B | *Hỏa Luyện* (hồi 60 s) | cường hóa binh khí của một đồng đội +8% sát thương trong 30 s | 7,6 | 8 |
| WPN-S04-T | *Cửu Luyện* (hồi 60 s) | triệu 2 khôi lỗi lửa phòng thủ, mỗi con ≈ 10% chiến lực người cầm, tồn tại 30 s | 23 | 23 |
| WPN-S05-B | *Linh Âm Hô Thú* (hồi 90 s) | gọi 1 linh thú đã kết ước, ≈ 12% chiến lực người cầm, chiến đấu 30 s | 9,2 | 9 |
| WPN-S05-T | *Bách Thú Phụ Thể* (hồi 60 s) | nhận đặc tính của một linh thú ước trong 20 s: +12% sát thương, +12% phòng thủ và giác quan của thú | 20,2 | 20 |
| WPN-S06-B | *Phản Chấn* (hồi 10 s) | đỡ đúng thời điểm thì trong 3 s phản 15% sát thương nhận vào | 6,7 | 7 |
| WPN-S06-T | *Quy Tức* (hồi 60 s) | 8 s co mình, +60% phòng thủ và phản 10% | 17,2 | 17 |
| WPN-S07-B | *Song Dụng* (bị động) | bộ châm chia hai chế độ cùng lúc: châm độc gây 0,05 đòn chuẩn/giây, châm hồi phục hồi 0,05% sinh lực/giây cho một người | 11,3 | 11 |
| WPN-S07-T | *Bách Thảo* (bị động) | 36 châm chia hai chế độ cùng lúc: độc cộng dồn tới 0,1 đòn chuẩn/giây trên mục tiêu, hồi phục cộng dồn tới 0,1% sinh lực/giây cho một người | 22,5 | 23 |
| WPN-S08-B | *Võng* (hồi 10 s) | mục tiêu trúng 3 châm (khoảng 10 s một lần) bị trói 1 s | 12,5 | 12 |
| WPN-S08-T | *Bát Môn* (hồi 45 s) | bố trí trận khốn bán kính 10 trượng: tối đa 3 địch bị giam 3 s rồi làm chậm 10 s | 22,9 | 23 |
| WPN-S09-B | *Thanh Tâm* (hồi 15 s) | xóa 1 hiệu ứng tinh thần trên một đồng đội mỗi 15 s | 16 | 16 |
| WPN-S09-T | *Nguyệt Khúc* (hồi 30 s) | vùng an thần 8 trượng: tối đa 3 đồng minh hồi 0,1% sinh lực/giây; mỗi 30 s đổi sang loạn tâm 8 s: tối đa 3 địch 15% đánh nhầm | 25,2 | 25 |
| WPN-S10-B | *Hiệu Lệnh* (hồi 60 s) | tối đa 5 đồng đội +8% phòng thủ trong 20 s | 10,1 | 10 |
| WPN-S10-T | *Trấn Quốc* (hồi 30 s) | vùng 10 trượng trong 15 s: tối đa 5 địch −8% mọi chỉ số (rõ nhất ở tốc độ) | 15,2 | 15 |
| WPN-S11-B | *Nguyệt Thực* (hồi 10 s) | đòn đánh từ phía sau +25% sát thương trong 3 s (khoảng một nửa số lần đánh được từ phía sau) | 7,1 | 7 |
| WPN-S11-T | *Phong Kỹ* (hồi 30 s) | đòn liêm 1 đòn chuẩn, phong 1 hồn kỹ của mục tiêu 8 s | 17,7 | 18 |
<!-- /sinh:dac-nang -->

### 3.5. Kiểm tra cân bằng bằng mô phỏng (Linh, Bảo, Thánh)

Cùng mô hình với cấp Thần ([power-balance §5](power-balance.md)), cho 11 dòng tông môn ở bậc 2. Tiêu chí cấp dưới Thần ở [power-balance §5.4](power-balance.md). Chạy: `node story/tools/balance-sim.mjs --tier linh|bao|thanh`. Profile tông người chơi kiểm bằng `--candidate` (ví dụ `story/tools/examples/profile-tien-tong.json`).

<!-- sinh:mo-phong-linh · sinh bằng tools/balance-sim.mjs --write -->
**Linh-2:** 11/11 dòng đạt.

| Dòng | TB đơn | Kém nhất | Đấu đơn | Quần chiến | Công/thủ thành | Đánh boss | Hỗ trợ đội | Thám hiểm | Truy/thoát | Tổng hợp | Đạt |
|---|---|---|---|---|---|---|---|---|---|---|---|
| S01 | 48,1% | 45% (S06) | 96 (10) | 92 (9) | 92 (11) | 96 (10) | 97 (9) | 111 (1) | 114 (1) | 99,4 | đạt |
| S02 | 53,5% | 50% (S06) | 107 (2) | 89 (11) | 93 (10) | 97 (9) | 95 (10) | 107 (3) | 105 (3) | 98,9 | đạt |
| S03 | 52,3% | 49% (S06) | 105 (3) | 98 (7) | 99 (8) | 99 (8) | 99 (7) | 101 (5) | 99 (6) | 99,9 | đạt |
| S04 | 49,6% | 46% (S02) | 99 (5) | 108 (2) | 104 (3) | 105 (1) | 105 (1) | 97 (8) | 93 (10) | 101,3 | đạt |
| S05 | 48,6% | 45% (S06) | 97 (9) | 100 (6) | 99 (7) | 100 (6) | 100 (5) | 102 (4) | 103 (4) | 100,1 | đạt |
| S06 | 53,9% | 50% (S02) | 108 (1) | 97 (8) | 104 (2) | 101 (5) | 99 (8) | 97 (7) | 94 (9) | 99,8 | đạt |
| S07 | 47,1% | 44% (S06) | 94 (11) | 107 (4) | 101 (6) | 103 (3) | 104 (2) | 92 (10) | 100 (5) | 100,1 | đạt |
| S08 | 49,9% | 46% (S06) | 100 (4) | 102 (5) | 103 (5) | 99 (7) | 100 (6) | 98 (6) | 97 (7) | 99,8 | đạt |
| S09 | 49% | 45% (S06) | 98 (7) | 110 (1) | 105 (1) | 103 (4) | 104 (3) | 92 (11) | 92 (11) | 100,3 | đạt |
| S10 | 49,3% | 46% (S06) | 99 (6) | 107 (3) | 104 (4) | 103 (2) | 104 (4) | 94 (9) | 94 (8) | 100,5 | đạt |
| S11 | 48,6% | 45% (S06) | 97 (8) | 91 (10) | 95 (9) | 95 (11) | 95 (11) | 109 (2) | 109 (2) | 98,4 | đạt |
<!-- /sinh:mo-phong-linh -->

<!-- sinh:mo-phong-bao · sinh bằng tools/balance-sim.mjs --write -->
**Bảo-2:** 11/11 dòng đạt.

| Dòng | TB đơn | Kém nhất | Đấu đơn | Quần chiến | Công/thủ thành | Đánh boss | Hỗ trợ đội | Thám hiểm | Truy/thoát | Tổng hợp | Đạt |
|---|---|---|---|---|---|---|---|---|---|---|---|
| S01 | 49,6% | 43% (S06) | 99 (7) | 87 (9) | 91 (9) | 93 (10) | 93 (9) | 116 (1) | 118 (2) | 99 | đạt |
| S02 | 55,3% | 48% (S03) | 111 (3) | 82 (11) | 89 (11) | 95 (9) | 90 (10) | 110 (3) | 105 (4) | 96,9 | đạt |
| S03 | 57,4% | 50% (S06) | 115 (2) | 97 (7) | 100 (7) | 98 (8) | 96 (7) | 107 (4) | 126 (1) | 104,9 | đạt |
| S04 | 45,9% | 39% (S03) | 92 (9) | 113 (2) | 107 (2) | 109 (1) | 107 (2) | 94 (8) | 86 (10) | 100,7 | đạt |
| S05 | 50,8% | 44% (S03) | 102 (4) | 100 (6) | 99 (8) | 101 (5) | 98 (6) | 104 (5) | 102 (5) | 100,8 | đạt |
| S06 | 57,6% | 50% (S03) | 115 (1) | 96 (8) | 106 (3) | 101 (6) | 96 (8) | 95 (7) | 87 (9) | 98,9 | đạt |
| S07 | 44,8% | 38% (S03) | 90 (10) | 111 (4) | 100 (6) | 106 (2) | 103 (4) | 89 (10) | 98 (6) | 99,3 | đạt |
| S08 | 49,9% | 42% (S06) | 100 (6) | 103 (5) | 104 (5) | 98 (7) | 99 (5) | 95 (6) | 94 (7) | 99 | đạt |
| S09 | 41,7% | 36% (S06) | 83 (11) | 114 (1) | 105 (4) | 103 (4) | 124 (1) | 86 (11) | 84 (11) | 98,9 | đạt |
| S10 | 46,6% | 40% (S03) | 93 (8) | 111 (3) | 108 (1) | 105 (3) | 104 (3) | 91 (9) | 88 (8) | 99,8 | đạt |
| S11 | 50,4% | 42% (S06) | 101 (5) | 86 (10) | 91 (10) | 91 (11) | 90 (11) | 113 (2) | 112 (3) | 96,9 | đạt |
<!-- /sinh:mo-phong-bao -->

<!-- sinh:mo-phong-thanh · sinh bằng tools/balance-sim.mjs --write -->
**Thánh-2:** 11/11 dòng đạt.

| Dòng | TB đơn | Kém nhất | Đấu đơn | Quần chiến | Công/thủ thành | Đánh boss | Hỗ trợ đội | Thám hiểm | Truy/thoát | Tổng hợp | Đạt |
|---|---|---|---|---|---|---|---|---|---|---|---|
| S01 | 57,2% | 50% (S03) | 114 (3) | 81 (9) | 93 (9) | 90 (10) | 93 (9) | 120 (1) | 134 (1) | 102,2 | đạt |
| S02 | 59,6% | 50% (S01) | 119 (1) | 73 (11) | 84 (11) | 93 (9) | 86 (10) | 114 (4) | 109 (3) | 95,5 | đạt |
| S03 | 57,6% | 49% (S02) | 115 (2) | 96 (7) | 97 (8) | 97 (7) | 98 (7) | 104 (5) | 109 (4) | 102 | đạt |
| S04 | 45,7% | 37% (S02) | 91 (8) | 116 (3) | 111 (1) | 108 (4) | 109 (3) | 94 (6) | 82 (9) | 101 | đạt |
| S05 | 45,5% | 37% (S02) | 91 (9) | 100 (6) | 101 (6) | 99 (6) | 100 (6) | 114 (3) | 104 (5) | 101 | đạt |
| S06 | 51,6% | 41% (S02) | 103 (5) | 92 (8) | 108 (2) | 101 (5) | 96 (8) | 94 (7) | 82 (10) | 96,3 | đạt |
| S07 | 41,2% | 34% (S02) | 82 (10) | 115 (4) | 101 (7) | 110 (2) | 107 (4) | 84 (10) | 101 (6) | 99,3 | đạt |
| S08 | 46,9% | 37% (S02) | 94 (6) | 106 (5) | 102 (5) | 96 (8) | 102 (5) | 93 (8) | 93 (7) | 97,8 | đạt |
| S09 | 41,2% | 33% (S02) | 82 (11) | 126 (1) | 107 (4) | 109 (3) | 112 (2) | 81 (11) | 81 (11) | 98,2 | đạt |
| S10 | 46,7% | 38% (S02) | 93 (7) | 119 (2) | 108 (3) | 112 (1) | 112 (1) | 87 (9) | 85 (8) | 101,7 | đạt |
| S11 | 56,7% | 49% (S02) | 113 (4) | 77 (10) | 88 (10) | 85 (11) | 86 (11) | 116 (2) | 119 (2) | 96,4 | đạt |
<!-- /sinh:mo-phong-thanh -->

Dưới cấp Thần, binh khí có nhiều nhất một đặc năng (Linh khí không có), không có bộ kỹ năng để bù vai trò, nên dòng hỗ trợ (S07 ở mọi cấp, S09 ở Bảo, Thánh) đấu đơn kém hơn dòng công kích. Khung đấu đơn vì thế rộng hơn cấp Thần (40–60%), nhưng vẫn giữ trần khắc chế 70/30, trần biên độ và trần điểm tổng hợp như cấp Thần.

## 4. Nâng cấp & tiến hóa
Theo [power-balance §6](power-balance.md). Vật liệu theo cấp:

| Đột phá | Vật liệu chính | Nơi có |
|---|---|---|
| Linh bậc 1 → 3 | Hàn Thiết, Phong Linh Thạch, sắt cát | Bắc Cương, Thiên Phong Sơn, Tây Lương |
| Linh-3 → Bảo-1 | Tinh Thiết + hồn hạch Kim Hoàn | LOC-27 |
| Bảo bậc 1 → 3 | Tinh Thiết | LOC-27 |
| Bảo-3 → Thánh-1 | Cốt Tinh + hồn hạch Ngọc Hoàn | LOC-19 (khai thác hạn chế), bí cảnh |
| Thánh bậc 1 → 3 | Cốt Tinh | LOC-19 (khai thác hạn chế) |
| Thánh-3 → Ngụy Thần | 5 Triều Tinh + cộng minh Nguyên Cốt | Sau Hồn Triều (Tân Ước Kỷ) |

**Hồn hạch** là lõi bản hồn của hồn thú. Khi hồn thú chết, nó còn lại trong xác và lấy ra làm vật liệu được, xếp phẩm theo niên hạn như hồn hoàn. Hồn hạch Ngọc Hoàn hợp pháp đến từ Cốt Ma ở Cốt Sơn hoặc hồn thú thuộc các ngoại lệ của Ước Mãng Hoang ([world-rules §4.2](../world/world-rules.md)).

**Tiến hóa** chỉ có ở cấp Thần ([power-balance §6](power-balance.md)). Ở dưới cấp Thần, binh khí "tiến hóa" bằng cách đi tiếp trong dòng (Linh → Bảo → Thánh). Binh khí giữ **tên riêng và lịch sử** nếu người chơi đặt tên, để tạo gắn bó.

# PHÁT TRIỂN TÔNG MÔN

> Đặc tả §10.2, §10.5, §10.6. Thang cấp bậc dưới đây dùng chung cho **tông NPC** (cột "Cấp bậc" ở [factions/README.md](../factions/README.md)) và **tông người chơi**. Lập tông: [sect-founding.md](sect-founding.md). Đệ tử, trưởng lão: [disciple-management.md](disciple-management.md).

## 1. Sáu cấp tông môn

### 1.1. Ngưỡng theo 9 tiêu chí

| Tiêu chí | 1 · Tân Lập Phái | 2 · Tiểu Tông | 3 · Trung Tông | 4 · Đại Tông | 5 · Thượng Tông | 6 · Thánh Tông |
|---|---|---|---|---|---|---|
| ① Sức mạnh tông chủ | R6 | R6-T5 | R7 | R8 | R9 | R9-T5 |
| ② Số đệ tử | ≥ 3 | ≥ 20 | ≥ 60 | ≥ 150 | ≥ 300 | ≥ 500 |
| ③ Chất lượng đệ tử | – | ≥ 3 người R4+ | ≥ 10 R4+, ≥ 2 R6+ | ≥ 30 R4+, ≥ 6 R6+ | ≥ 15 R6+, ≥ 3 R7+ | ≥ 30 R6+, ≥ 8 R7+ |
| ④ Sức mạnh trưởng lão | – | 2 trưởng lão R5+ | 3 trưởng lão R6+ | 5 trưởng lão R6+, trong đó 1 R7+ | 7 trưởng lão, trong đó 2 R8+ | 9 trưởng lão, trong đó 4 R8+ |
| ⑤ Tài nguyên (giá trị tông khố, hồn thạch quy đổi) | 50 000 | 200 000 | 800 000 | 3 000 000 | 10 000 000 | 30 000 000 |
| ⑥ Lãnh địa | 1 Linh Mạch | 1 mạch + 1 điểm tài nguyên | Trung Mạch hoặc 2 mạch; 2 điểm | Trung/Đại Mạch; 3 điểm | Đại Mạch; 5 điểm | Thánh Mạch; 8 điểm |
| ⑦ Công trình (cấp Đại Điện) – **bắt buộc** | 1 | 2 | 3 | 4 | 5 | 6 |
| ⑧ Danh vọng tông – **bắt buộc** | 500 | 2 000 | 6 000 | 15 000 | 35 000 | 80 000 |
| ⑨ Thành tựu tông | 0 | 3 | 8 | 15 | 25 | 40 + 1 "Hồn Danh Tông" (sự kiện lịch sử được thế giới ghi nhận, tương tự quan ải Hồn Danh của cá nhân) |

**Quy tắc xét cấp:** đạt **≥ 7/9 tiêu chí**, trong đó **⑦ và ⑧ bắt buộc**. Quy tắc này cho phép tông mạnh lệch (ví dụ [Thiên Công Lô Phủ](../factions/SEC-04-thien-cong-lo-phu.md) là Thượng Tông dù tông chủ R8-T9, bù bằng tài nguyên và công trình).
**Thành tựu tông (⑨):** mỗi mốc dưới đây tính 1, ghi trong Biên Niên và không mất khi tông xuống cấp: đạt mục tiêu trong một sự kiện WE mà tông là một bên (mỗi mẫu WE tối đa 3); lần đầu có người của tông lên R6, R7, R8, R9 (4 mốc); hoàn thành bí truyền bậc 1, 2, 3 (3 mốc); lần đầu rèn được binh khí dòng cấp Linh, Bảo, Thánh, Ngụy Thần (4 mốc); đệ tử lên Lâu Bảng (tối đa 6). Sự kiện mang cờ `player_caused` không tính.
**Giới hạn Linh Mạch:** dù đạt 7/9, cấp tông không vượt mức mà Linh Mạch chính cho phép ([sect-founding §2.1](sect-founding.md)). Vì vậy Thánh Tông luôn cần Thánh Mạch (§4).
**Hạ cấp:** dưới 6/9 tiêu chí liên tục 6 tháng → xuống một cấp.
**Xét lại** mỗi tick tháng ([world-events/README §2](../side-stories/world-events/README.md); nhịp tick theo [world-time](world-time.md)). Trên máy chủ chung, tông canon xét cấp theo Niên Lịch ([world-time §5.4](world-time.md)).

### 1.2. Quyền lợi mở khóa

| Cấp | Đệ tử tối đa | Ô trưởng lão | Công trình tối đa | Bí truyền nghiên cứu | Binh khí dòng tối đa | Chiến tranh & ngoại giao | Vị thế thế giới |
|---|---|---|---|---|---|---|---|
| Tân Lập Phái | 30 | 3 | cấp 1–2 | – | Linh | Không tuyên chiến được; **được bảo hộ** (§7.5) | Không có trên Lâu Bảng |
| Tiểu Tông | 80 | 4 | cấp 3 | Bậc 1 | Bảo | Tuyên chiến với tông ≤ cấp mình +1; 1 liên minh | Lên "Lâu Bảng – tông mới nổi" |
| Trung Tông | 200 | 5 | cấp 4 | Bậc 1 | Bảo | 2 liên minh; tranh đoạt lãnh địa không cần chiến tranh | Được mời dự Thiên Công Đại Hội; sau Tân Ước, dự các kỳ họp thường kỳ của Thập Nhị Hội với tư cách khách (đấu giá Triều Tinh mở cho mọi tông ghi danh, [divine-weapons §6](../systems/divine-weapons.md)) |
| Đại Tông | 400 | 7 | cấp 5 | Bậc 2 | Thánh + **Ngụy Thần** (Luyện Khí Phường 5 và điều kiện [divine-weapons §6](../systems/divine-weapons.md)) | 3 liên minh; có thể nhận chư hầu | Được Thiên Cơ Lâu theo dõi; đổi profile binh khí 1 lần |
| Thượng Tông | 800 | 9 | cấp 6 | Bậc 3 | Thánh + Ngụy Thần | 4 liên minh | Ghế **quan sát** ở Thập Nhị Hội (sau Tân Ước) |
| Thánh Tông | không giới hạn | 12 | cấp 6 + công trình đặc thù | Bậc 3 + tâm pháp thứ hai | Ngụy Thần | 5 liên minh; có thể đề xuất sửa Tân Ước | Xuất hiện trong lịch sử thế giới như một kỷ nguyên |

Hai cột "Đệ tử tối đa" và "Ô trưởng lão" chỉ giới hạn **tông người chơi** (số người có hồ sơ được mô phỏng riêng). Tông NPC canon có quy mô và số ghế theo file tông; các cột còn lại và ngưỡng ở §1.1 áp cho cả hai.

Đối chiếu tông NPC tại HL 1998: Thượng Tông (SEC-01, SEC-04, SEC-05, SEC-06), Đại Tông (SEC-02, SEC-03, SEC-07, SEC-08, SEC-09). Chưa có Thánh Tông nào kể từ Thái Hằng Tông (tông duy nhất từng giữ "Hồn Danh Tông", vì vai trò người dẫn nghi thức).

## 2. Công trình

Cấp tối đa của mọi công trình **≤ cấp Đại Điện**. Đại Điện cấp n đòi hỏi tông đạt cấp n−1.

| Công trình | Tác dụng mỗi cấp | Ghi chú cấp đặc biệt |
|---|---|---|
| **Đại Điện** | Mở cấp công trình khác (ô trưởng lão tính theo cấp tông ở §1.2, không theo cấp Đại Điện) | Cấp 6 chỉ cần tông đạt Thượng Tông (quy tắc n−1 ở trên), **không** cần Thánh Mạch. Thánh Mạch là điều kiện lên Thánh Tông (giới hạn Linh Mạch, §1.1) và **không** liên quan tới Ngụy Thần Binh |
| **Tu Luyện Tràng** | Tu luyện đệ tử +4%/cấp (cộng với Linh Mạch) | Cấp 4: Tụ Linh Trận – 10 ô bế quan ×1,5 tốc độ |
| **Tàng Kinh Các** | Lưu trữ công pháp; cấp 2 dạy Huyền, cấp 3 Địa, cấp 4 Thiên (nếu có bản gốc); điều kiện nghiên cứu bí truyền (§3) | Bị cướp phá trong chiến tranh: mất bản sao công pháp chưa sao lưu |
| **Tông Khố** | Sức chứa tài nguyên; cấp 2 bảo quản hồn hoàn vô thời hạn (Phong Hoàn trận) | Mục tiêu cướp đoạt trong chiến tranh (tối đa 20%) |
| **Luyện Đan Phòng** | Luyện Hộ Hồn Đan: cấp 2 (+10% giới hạn hấp thụ), cấp 4 (+18%), cấp 6 (+25%) – khớp [soul-rings §2](../systems/soul-rings.md) | **Tẩy Hoàn Đan:** từ Đại Tông, sau Tân Ước, Đan Phòng luyện được theo công thức đăng ký với Thập Nhị Hội (tỉ lệ thành công theo [soul-rings §6.3](../systems/soul-rings.md)). Trước Tân Ước hoặc dưới Đại Tông thì mua của SEC-07 theo danh vọng |
| **Luyện Khí Phường** | Rèn dòng binh khí của tông: cấp 2 Linh · cấp 3–4 Bảo · cấp 5 Thánh và mở thêm **Ngụy Thần** (khớp cột "Binh khí dòng tối đa" ở §1.2) | Cần thợ rèn có tâm pháp luyện khí. Ngụy Thần: tông cấp Đại Tông + Luyện Khí Phường 5 + các điều kiện ở [divine-weapons §6](../systems/divine-weapons.md) (nguồn duy nhất). Không cần Thánh Mạch |
| **Hộ Tông Đại Trận** | Phòng thủ: giảm sát thương công thành; cấp 5+ mang nhãn **Phá Áp** phòng thủ (kẻ địch cao từ hai đại cảnh giới cùng tầng trở lên vẫn bị trận gây sát thương) | Đúng ngoại lệ "trận pháp quy mô lớn" của [Định luật Hồn Áp](../systems/cultivation-realms.md) |
| **Hộ Pháp Đường** | Đột phá trong tông: giảm tỉ lệ thất bại theo cấp (số ở §6.2) | Kết hợp trưởng lão Hộ Pháp (§6) |
| **Linh Điền** | Dưỡng Hoàn cho võ hồn Thực vật/Mộc, tối đa Kim Hoàn ([soul-rings §3](../systems/soul-rings.md)); linh dược | Chu kỳ 2–10 năm tùy niên hạn |
| **Linh Thú Viên** | Nuôi linh thú đồng hành; cấp 4 có thể ký Ước Hữu với hồn thú ≥ 1 000 năm (chỉ Ước Hữu có niên hạn từ 10 000 năm mới Hiến Hoàn được) | Quan hệ với FAC-03 ≥ 20 mới mở cấp 4+ |
| **Diễn Võ Đài** | Đệ tử thi đấu: +tốc độ tiến bộ chiến pháp; nơi tổ chức Vấn Tông | |
| **Đệ Tử Xá** | Sức chứa đệ tử | |
| **Ngoại Vụ Điện** | Nhiệm vụ ngoại giao, tình báo, giao thương; +danh vọng tháng | Cấp 4: chi nhánh ở Vạn Tượng Thành |

Chi phí xây theo cấp: ×2,5 mỗi cấp (cấp 1 Đại Điện ≈ 10 000 hồn thạch; cấp 6 ≈ 10 000 × 2,5⁵ ≈ 1 triệu). Thời gian xây 5 ngày × cấp².

## 3. Nghiên cứu công pháp – bí truyền riêng

Mục tiêu: tông người chơi có **bí truyền ngang hàng** với tông NPC ([cultivation-techniques §2](../systems/cultivation-techniques.md)).

| Bậc | Điều kiện tông | Người chủ trì | Tài liệu tham khảo | Thời gian | Kết quả |
|---|---|---|---|---|---|
| **Bậc 1** | Tiểu Tông, Tàng Kinh Các 3 | Trưởng lão Truyền Công R5+ | 3 công pháp Địa phẩm bất kỳ | 6 tháng | Tâm pháp bí truyền bậc 1 (+25%, từ R4) + 1 chiến pháp gắn loại binh khí chủ đạo |
| **Bậc 2** | Đại Tông, Tàng Kinh Các 4 | Truyền Công R7+ | 1 công pháp Thiên phẩm + bậc 1 | 12 tháng | Bậc 2 (từ R6) + chiến pháp thứ 2 |
| **Bậc 3** | Thượng Tông, Tàng Kinh Các 5 | Truyền Công R8+ | Bậc 2 + 3 Triều Tinh (mua ở đấu giá Thiên Công, §4) **hoặc** 1 lần cộng minh Nguyên Cốt | 24 tháng | Bậc 3 (từ R8) |

Nội dung mỗi bậc (bị động, chiêu thức, Tông Ý) theo chuẩn chung ở [sect-switching §5.1](sect-switching.md); thời gian nghiên cứu đổi ra giờ chơi ở [world-time §6](world-time.md).

**Bị động tâm pháp:** chọn 1 trong danh mục "bị động chuẩn" có giá trị tương đương các bị động của 11 thế lực NPC (xem [cultivation-techniques §3](../systems/cultivation-techniques.md)). Ví dụ: "+3% mỗi đồng đội trong 10 trượng, tối đa +15%" (giống S03), "Né tránh +8%" (giống S08), "Kháng hiệu ứng tinh thần 50%" (giống S09)… Người thiết kế có thể thêm bị động mới nếu qua kiểm tra tương đương. Không có bị động cộng thẳng vào ΣB.

**Tông Ý:** khi đệ tử trang bị đủ tâm pháp + chiến pháp bí truyền của tông (từ bậc 2) + binh khí dòng của tông, đặc năng binh khí +5%, giống mọi tông NPC ([cultivation-techniques §2](../systems/cultivation-techniques.md)).

Rủi ro nghiên cứu: 15% "lệch pháp" (kéo dài thêm 50% thời gian). Trưởng lão chủ trì có đặc điểm "Uyên bác" giảm còn 5%.

## 4. Linh Mạch và lãnh địa

- **Nâng mạch:** Tiểu → Trung: 3 Linh Mạch Hạch + 1 năm. Trung → Đại: 2 Triều Tinh + 5 Linh Mạch Hạch + 2 năm. Đại → Thánh: 10 Triều Tinh + Hộ Tông Đại Trận cấp 6 + 5 năm "nuôi mạch". Chuỗi này chỉ phục vụ con đường Thánh Tông, tách khỏi Ngụy Thần Binh (§5).
- **Lộ trình Thánh Tông (không có vòng phụ thuộc):** Thượng Tông (cần Đại Mạch, Đại Điện 5) → xây Đại Điện 6 (chỉ cần đang là Thượng Tông) → xây Hộ Tông Đại Trận 6 (≤ Đại Điện 6) → nuôi Đại → Thánh Mạch 5 năm → đủ ⑥ và hết giới hạn Linh Mạch → xét Thánh Tông theo 7/9 (§1.1).
- **Nguồn Triều Tinh:** ngoài lượng lớn trong thoái triều, Cốt Mạch sinh Triều Tinh liên tục; Thập Nhị Hội chia hạn ngạch cho các thế lực ký Tân Ước và đấu giá phần còn lại mỗi quý ở Thiên Công Thành ([divine-weapons §6](../systems/divine-weapons.md), số liệu ở đó). Tông người chơi không có hạn ngạch nên lấy Triều Tinh chủ yếu qua **đấu giá**, ngoài ra từ bí cảnh trong thoái triều hoặc Mạch Triều ([WE-01](../side-stories/world-events/WE-01-bi-canh-xuat-hien.md), [WE-11 §2.1](../side-stories/world-events/WE-11-thu-trieu.md)). Gom 10 Triều Tinh cho Thánh Mạch vì thế mất nhiều năm cạnh tranh, nên con đường Thánh Tông vẫn chậm và hiếm.
- **Điểm tài nguyên:** mỏ, linh điền hoang, rừng gỗ linh, hồ cá linh, bãi săn ngoài Mãng Hoang. Mỗi điểm cho tài nguyên tháng và tính vào tiêu chí ⑥.
- **Bán kính kiểm soát:** 1 ngày đường quanh trụ sở ở Tân Lập Phái → 5 ngày đường ở Thánh Tông. Điểm tài nguyên ngoài bán kính kiểm soát phải dựng **phân đà**.

## 5. Phát triển dòng binh khí riêng

1. Chọn loại binh khí và profile khi lập tông ([sect-founding §5](sect-founding.md)).
2. Luyện Khí Phường cấp 2: thiết kế **binh khí Linh**: đặt tên, chọn thuộc tính, chỉ số = ngân sách × profile ([power-balance §4](../systems/power-balance.md)).
3. Mỗi cấp lớn (Bảo, Thánh) mở thêm **1 đặc tính / đặc năng** chọn từ danh mục tương đương (chi phí = giá trị theo bảng [power-balance §5.1](../systems/power-balance.md), khung 3–15% tính ở bậc 2, chi phí giữ nguyên ở bậc 1 và 3, quy tắc §3.7; trục = (ngân sách − chi phí) × profile). Đặc năng không được trùng chức năng với đặc năng của dòng tông khác cùng cấp; nếu trùng, hệ thống gợi ý biến thể.
4. **Ngụy Thần:** điều kiện lò rèn, vật liệu và cộng minh lấy nguyên từ [divine-weapons §6](../systems/divine-weapons.md) (tông cấp Đại Tông + Luyện Khí Phường 5, không cần Thánh Mạch). Phần riêng của tông người chơi: ngân sách 560; bộ kỹ năng, chi phí và hoàn trả lấy theo Nguyên Cốt đã cộng minh; tông tự phân bổ trục nhưng bản thiết kế phải đạt kiểm `--candidate` ([power-balance §3.8](../systems/power-balance.md)) và checklist [power-balance §7](../systems/power-balance.md). Triều Tinh lấy qua đấu giá Thiên Công (§4).

## 6. Hộ pháp đột phá và hệ số tỉ lệ thất bại

Mục này là **nguồn duy nhất** cho mọi hệ số điều chỉnh khi đột phá đại cảnh giới, dùng chung cho tông, nhân vật người chơi và NPC ([WE-08](../side-stories/world-events/WE-08-nhan-vat-dot-pha.md) trỏ về đây). Tỉ lệ thất bại cơ bản và hậu quả lấy từ [cultivation-realms §7](../systems/cultivation-realms.md).

### 6.1. Giới hạn hấp thụ hồn hoàn
Theo [soul-rings §2](../systems/soul-rings.md), tổng trợ lực **tối đa +50%**.

| Nguồn | Hiệu quả |
|---|---|
| Hộ pháp R7+ có mặt (trưởng lão Hộ Pháp hoặc người khác), hoặc trận pháp hộ pháp | +10% (soul-rings §2: "trận pháp hộ pháp và trưởng lão R7+ hộ pháp: +10%") |
| Hộ Hồn Đan từ Luyện Đan Phòng | +10 / +18 / +25% |

### 6.2. Tỉ lệ thất bại
Điều chỉnh tính bằng điểm phần trăm, cộng dồn, sàn 5%, trần 100%.

| Yếu tố | Điều chỉnh |
|---|---|
| Hồn Căn (hệ số riêng của bảng này; định nghĩa các bậc Hồn Căn ở [martial-souls §3](../systems/martial-souls.md)) | Phàm +5 · Lương 0 · Ưu −3 · Tuyệt −5 · Thiên −8 |
| Võ hồn loại Biến dị ([martial-souls §1](../systems/martial-souls.md)) | +5 |
| Hồn hoàn có tương thích 60 – 74% ([soul-rings §4](../systems/soul-rings.md)) | +10 |
| Tâm pháp Thanh Tâm Quyết ([cultivation-techniques §4](../systems/cultivation-techniques.md)) | −5 |
| Quan ải (Kiến Tướng / Ngộ Ý / Hồn Danh) | Chưa phá thì **không thể thử**. Phá qua sự kiện Ngộ Đạo: −5 |
| Người hộ pháp cao hơn người đột phá ≥ 1 đại cảnh giới | −5; chặn phá ngang |
| Trận pháp hộ pháp | Hộ Pháp Đường −2 mỗi cấp (tối đa −10); ngoài tông dùng trận pháp lưu động −5. Chỉ tính một nguồn trận pháp; chặn phá ngang |
| Đan dược đột phá (SEC-07) | −3 đến −8 tùy phẩm |
| Hồn hoàn dùng trợ lực để vượt mức an toàn | +5 mỗi 10% vượt (trong trần +50%) |
| Hồn Triều dâng / chí cực | −5, nhưng nếu thất bại thì hậu quả tăng 1 bậc |
| Bị phá ngang giữa chừng | +20 |

### 6.3. Tẩu hỏa
Người hộ pháp R8+ cho đột phá R7 → R8 giảm xác suất tẩu hỏa từ 10% còn 6%. Đây là hệ quả thiết kế, không đổi tỉ lệ gốc.

## 7. Liên minh, tranh đoạt và chiến tranh

### 7.1. Liên minh
Quan hệ ≥ 60 ([faction-relationships §1](../relationships/faction-relationships.md)) + hiệp ước. Điều khoản chọn: tương trợ khi bị tấn công, chia tình báo, đổi đệ tử giao lưu (mở bí truyền bậc 1 cho đệ tử tông kia), chia điểm tài nguyên. Phá hiệp ước: −40 quan hệ ("phản bội").

### 7.2. Tranh đoạt lãnh địa (không chiến tranh)
Từ Trung Tông. Khi hai tông cùng đòi một điểm tài nguyên: **Đấu Tranh Đoạt** gồm 3 trận đệ tử theo 3 bậc cảnh giới do bên bị thách chọn. Thắng 2/3 giành điểm trong 1 năm. Không mất đệ tử (trận phân thắng bại, không sinh tử).

### 7.3. Chiến tranh
| Bước | Quy tắc |
|---|---|
| **Cớ chiến (casus belli)** | Một trong: quan hệ ≤ −60; điểm tài nguyên tranh chấp đã thua Tranh Đoạt mà không trả; đối phương có người Phản Tông đang được che chở; đối phương vi phạm hiệp ước; sự kiện thế giới cấp cớ (WE-03, WE-07 §4, WE-08, WE-09, WE-10, WE-12) |
| **Tuyên chiến** | Tiểu Tông trở lên; đối tượng ≤ cấp mình +1; 7 ngày chuẩn bị (đồng minh được báo) |
| **Thế lực giữ Nguyên Cốt** (sau Tân Ước, khóa vĩnh viễn ở [divine-weapons §5.1](../systems/divine-weapons.md)) | Không bao giờ là mục tiêu "tiêu diệt". Tuyên chiến với họ phải qua Thập Nhị Hội: Hội bỏ phiếu trong 7 ngày chuẩn bị, **≥ 7/12 ghế chống thì phủ quyết** và lời tuyên chiến vô hiệu (bên tuyên chiến −20 quan hệ với các ghế chống). Giết người giữ cốt không cho kẻ giết quyền nhận chủ; kẻ giết bị mọi bên ký Tân Ước truy nã |
| **Mục tiêu chiến tranh** (chọn 1 khi tuyên) | Chiếm điểm tài nguyên · đòi bồi thường · buộc làm chư hầu (từ Đại Tông) · trả thù (danh vọng) · **tiêu diệt** (chỉ khi quan hệ ≤ −80, đối phương ≤ cấp mình, và đối phương **không** đứng tên sở hữu Nguyên Cốt) |
| **Chiến dịch** | Trận chiến tại các điểm: trụ sở, điểm tài nguyên, phân đà. Trận được mô phỏng; người chơi tham gia trực tiếp các trận then chốt. Kết quả cộng **điểm chiến** |
| **Kiệt sức** | Mỗi tháng chiến tranh −5 danh vọng nội bộ, −Trung thành đệ tử có đặc điểm "Ôn hòa" |
| **Hòa ước** | Khi điểm chiến ≥ 60 (bên thắng áp điều khoản theo mục tiêu), hoặc sau 90 ngày (hòa ước theo tỉ lệ điểm), hoặc đầu hàng |
| **Chiến lợi phẩm** | Tối đa 20% tông khố; điểm tài nguyên theo mục tiêu; Tông khí của tông bại **không** bị cướp quá 1 món mỗi cấp. **Nguyên Cốt không bao giờ là chiến lợi phẩm** (Hội Thề, Tân Ước) |
| **Tiêu diệt** | Không áp dụng cho thế lực giữ Nguyên Cốt. Nếu thế lực đó tự sụp đổ (WE-05), cốt về Thập Nhị Hội giữ hộ. Với tông khác: tông bại giải tán; đệ tử chuyển thành tán tu (giữ Lớp 1 theo [sect-switching](sect-switching.md)), một số gia nhập tông thắng hoặc lập thế lực báo thù ([WE-05](../side-stories/world-events/WE-05-the-luc-bi-tieu-diet.md)) |

### 7.4. Hệ số trận chiến tông môn
Sức mạnh trận = Σ CL các thành viên tham chiến × hệ số trận pháp (Hộ Tông Đại Trận khi thủ) × hệ số địa lợi. Áp dụng **Định luật Hồn Áp** cho từng cặp giao chiến, nên số lượng đông không thắng được chất lượng vượt hai đại cảnh giới, trừ khi có Phá Áp.

### 7.5. Bảo hộ tông mới (chống bị nghiền nát)
- Tân Lập Phái được **miễn bị tuyên chiến** trong 2 năm đầu hoặc tới khi lên Tiểu Tông, tùy điều kiện nào đến trước. Mất bảo hộ sớm nếu che chở kẻ Phản Tông. Dã Tông ([sect-founding §4](sect-founding.md)) không được bảo hộ này.
- Một tông **không được tuyên chiến** với tông thấp hơn mình **≥ 2 cấp**, trừ khi bị tấn công trước. Đây là phiên bản xã hội của Định luật Hồn Áp; sau Tân Ước, Thập Nhị Hội cưỡng chế điều này.
- Tông thắng không được chiếm trụ sở (Linh Mạch chính) của tông bại trừ mục tiêu "tiêu diệt".

## 8. Tông người chơi tồn tại trong thế giới (§10.6)

| Yêu cầu đặc tả | Cơ chế |
|---|---|
| Được các tông khác biết đến | **Danh vọng tông** chia 5 bậc: Vô Danh (< 2 000), Có Tiếng (2 000+), Nổi Danh (6 000+), Lừng Lẫy (15 000+), Truyền Kỳ (35 000+). AI tông NPC chỉ "nhìn thấy" và đưa vào tính toán tông từ Có Tiếng |
| Kết giao đồng minh | §7.1; NPC chủ động đề nghị khi quan hệ ≥ 50 và tôn chỉ tương thích |
| Bị khiêu chiến | Vấn Tông (thách đấu danh dự), Tranh Đoạt (§7.2), chiến tranh (§7.3) do AI tông NPC phát động theo mục tiêu riêng ([world-events/README §3](../side-stories/world-events/README.md)) |
| Tranh đoạt tài nguyên | [WE-03](../side-stories/world-events/WE-03-tranh-doat-tai-nguyen.md) tính cả tông người chơi |
| Tham gia chiến tranh | [WE-07](../side-stories/world-events/WE-07-chien-tranh-the-luc.md); được mời theo liên minh |
| Phát triển danh tiếng | Danh vọng tháng từ nhiệm vụ, chiến thắng, đệ tử nổi danh (Lâu Bảng), sự kiện |
| Xuất hiện trong cốt truyện thế giới | Mọi sự kiện có tông người chơi tham gia được ghi vào **Biên Niên Thế Giới** với ID sự kiện sinh động (`EVT-P<năm>-<số>`), có thể được NPC nhắc lại |
| Trở thành thế lực lớn | Thượng Tông: ghế quan sát Thập Nhị Hội; Thánh Tông: đề xuất sửa Tân Ước, hồn danh tông |

## 9. Nhiệm vụ tông môn định kỳ
- **Tháng:** thu tài nguyên điểm, phát lương đệ tử, xét cấp, sự kiện nội bộ (disciple-management §4).
- **Năm:** đại hội tông (thăng chức đệ tử, xét trưởng lão), Vấn Tông giữa các tông cùng vùng.
- **Theo Hồn Triều:** mùa bí cảnh – tông cử đội khai phá ([WE-01](../side-stories/world-events/WE-01-bi-canh-xuat-hien.md)); Đại Tông trở lên có thể **trấn giữ một tiểu bí cảnh** lộ ra trong thoái triều hoặc Mạch Triều để làm nơi tu luyện riêng (tốc độ ×1,5). Thời hạn 3 năm tính từ lúc trấn giữ, kéo dài qua cả khi pha đã kết thúc ([WE-01](../side-stories/world-events/WE-01-bi-canh-xuat-hien.md)).

## 10. Vấn đề mở
- Ngưỡng số trong §1.1 cần kiểm tra mô phỏng: 9 tông NPC phải giữ được cấp hiện tại trong trạng thái ổn định, không tự rớt cấp trong 10 năm mô phỏng. Người viết file tông môn nên khai số đệ tử và trưởng lão phù hợp bảng.
- Tông NPC SEC-04 (Thượng Tông, tông chủ R8-T9) dựa vào quy tắc 7/9. Nếu sau này muốn tiêu chí ① là bắt buộc, cần đổi cấp SEC-04 thành Đại Tông.

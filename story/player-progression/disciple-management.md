# ĐỆ TỬ & TRƯỞNG LÃO

> Đặc tả §10.3, §10.4 và nguyên tắc §12.10–11: đệ tử và trưởng lão có **quá trình phát triển riêng** và **mục tiêu riêng**. Hệ thống dùng chung cho tông NPC (mô phỏng nền) và tông người chơi.

## 1. Hồ sơ đệ tử

| Trường (§10.3) | Nội dung | Cách sinh (đệ tử ngẫu nhiên) |
|---|---|---|
| **Tên** | Họ + tên theo vùng (Trung Nguyên, Tây Lương, Vân Trạch, Bắc Cương) | Bảng tên theo vùng |
| **Xuất thân** | Nông dân, thợ thủ công, thương nhân, quý tộc, cô nhi, du mục, con cháu hồn sư, cựu đệ tử tông khác | Theo địa điểm thu nhận |
| **Võ hồn** | Loại · thuộc tính · phẩm · cơ chế lõi | Chọn từ bảng võ hồn phổ thông **MS-G01 … MS-G16** ([martial-souls §7](../systems/martial-souls.md)); phẩm quay theo tỉ lệ [martial-souls §2](../systems/martial-souls.md) (Hạ 55 / Trung 30 / Thượng 12 / Cực 2,7 / Dị 0,3, trong đó Dị chỉ khi võ hồn là Biến dị) |
| **Thiên phú** | **Hồn Căn** (Phàm 60 / Lương 25 / Ưu 10 / Tuyệt 4 / Thiên 1 %) + **Ngộ tính** (1–5, ảnh hưởng thời gian phá quan ải) | [martial-souls §3](../systems/martial-souls.md) |
| **Cảnh giới** | R-T hiện tại | Theo tuổi và lịch sử |
| **Tính cách** | 2–3 đặc điểm từ bảng §2 | Ngẫu nhiên có trọng số theo xuất thân |
| **Mục tiêu** | 1 mục tiêu chính + 1 mục tiêu phụ (§3) | Theo đặc điểm và xuất thân |
| **Tiềm năng** | Ước lượng cảnh giới trần = hàm của Hồn Căn, phẩm võ hồn, ngộ tính | Hiển thị cho tông chủ ở dạng mờ ("có thể tới R6–R7"); Trưởng lão Truyền Công giỏi cho ước lượng chính xác hơn |
| **Mối quan hệ** | Sư phụ, bạn đồng môn, đối thủ, người yêu, gia đình | Hình thành trong mô phỏng |
| **Quá trình tu luyện** | Nhật ký: tầng, hồn hoàn (nguồn, niên hạn), đột phá thành/bại, sự kiện | Ghi tự động mỗi tick |
| **Chỉ số ẩn** | **Trung thành** · **Tham vọng** · **Gắn bó** (0–100) | §4 |

**Tông chủ nhìn thấy gì:** mọi trường trừ chỉ số ẩn. Chỉ số ẩn hiện dưới dạng gợi ý ("có vẻ bất mãn") nếu tông có Trưởng lão Chấp Pháp hoặc Ngoại Vụ giỏi.

## 2. Bảng đặc điểm tính cách

| Đặc điểm | Tác động cơ chế |
|---|---|
| Chăm chỉ | Tu luyện ×1,15 |
| Lười biếng | Tu luyện ×0,85; ít bất mãn với nhiệm vụ nhẹ |
| Ngộ đạo | Phá quan ải (Kiến Tướng, Ngộ Ý, Hồn Danh) nhanh gấp đôi |
| Chính trực | Trung thành +; Phản bội gần như không thể; bất mãn mạnh nếu tông vi phạm tôn chỉ |
| Tham lam | Tham vọng +20; dễ bị chiêu dụ bằng tài nguyên |
| Trung hậu | Gắn bó tăng nhanh |
| Kiêu ngạo | Tham vọng +15; bất mãn khi bị vượt mặt |
| Ôn hòa | Bất mãn khi tông chiến tranh kéo dài |
| Hiếu chiến | Trung thành + khi tông chiến tranh |
| Công bằng | Bất mãn khi phân phối tài nguyên chênh lệch |
| Uyên bác | Hợp làm Tàng Kinh, Truyền Công; giảm rủi ro nghiên cứu |
| Đa nghi | Khó kết thân; khó bị gián điệp chiêu dụ |
| Tình cảm | Gắn bó cao với một vài người; mất người đó → biến cố lớn |
| Cô độc | Gắn bó tăng chậm; ít chịu ảnh hưởng phe phái |
| Hào sảng | Tăng Gắn bó của người xung quanh |
| Tâm cơ | Giỏi Ngoại Vụ; nếu Trung thành thấp dễ thành gián điệp |

## 3. Mục tiêu

| Mục tiêu | Thỏa mãn khi | Không thỏa mãn kéo dài |
|---|---|---|
| Mạnh lên | Được cấp tài nguyên tu luyện, đột phá đúng hạn | Trung thành −2/tháng |
| Danh vọng | Được cử đi Vấn Tông, lên Lâu Bảng | Tham vọng +, Trung thành − |
| Bảo vệ gia đình / làng | Tông có lãnh địa an toàn gần quê | Rời tông nếu quê gặp nạn mà tông không cứu |
| Báo thù | Tông đối đầu kẻ thù của họ | Có thể tự ý hành động |
| Kế vị | Được chọn làm Thiếu tông chủ | Nhánh "Phản bội" hoặc "Lập thế lực riêng" nếu bị loại (mô hình [Lạc Kinh Hồng](../characters/antagonists/CHR-203-lac-kinh-hong.md)) |
| Tri thức | Tàng Kinh Các có công pháp mới | Rời tông đi tìm |
| Bình yên | Không bị cử ra chiến trường | Rời tông khi chiến tranh |
| Thoát nghèo | Lương bổng đều | Bị chiêu dụ bằng tài nguyên |

## 4. Phát triển theo thời gian (mỗi tick tháng)

Tick tháng chạy theo đồng hồ thế giới ở [world-time](world-time.md). Thời gian đào tạo đệ tử đổi ra giờ chơi ở [world-time §6](world-time.md).

### 4.1. Tu luyện
```
Hồn lực tháng = Gốc × (1 + Hồn Căn) × Công pháp × (1 + Linh Mạch + Tu Luyện Tràng) × Đặc điểm × ngẫu nhiên(0,8 – 1,2)
```
Thời gian **trung bình mỗi tầng** với thiên phú trung bình (Hồn Căn Phàm, công pháp Huyền ×1,15, tông có Tiểu Mạch +10% và Tu Luyện Tràng cấp 1 +4%):

| Cảnh giới | Tháng / tầng | Ước tính tuổi vào cảnh giới (thức tỉnh lúc 6) | Khớp [cultivation-realms §2](../systems/cultivation-realms.md) |
|---|---|---|---|
| R1 | 6 | – | – |
| R2 | 6 | ~10,5 | 10–14 ✔ |
| R3 | 8 | ~15 | 14–18 ✔ |
| R4 | 13 | ~21 | 18–25 ✔ |
| R5 | 22 | ~31 | 25–35 ✔ |
| R6 | 40 | ~48 | 35–55 ✔ |
| R7 | 70 | ~78 | 55–90 ✔ |
| R8 | 100 | ~130 | 90–150 ✔ |
| R9 | 150 | ~205 | 150+ ✔ |

**Đột phá đại cảnh giới** cần hồn hoàn hợp lệ ([soul-rings §2](../systems/soul-rings.md)): từ tông khố, đệ tử tự săn (nhiệm vụ đội), hoặc Hiến Hoàn (tông có Linh Thú Viên 4+ và Ước Hữu với một hồn thú có niên hạn từ 10 000 năm). Tỉ lệ thất bại theo [cultivation-realms §7](../systems/cultivation-realms.md), giảm bằng hộ pháp ([sect-development §6](sect-development.md)). Thất bại ghi vào nhật ký và có thể đổi tính cách (ví dụ thêm "Đa nghi" sau tẩu hỏa).

### 4.2. Biến động chỉ số ẩn (mỗi tháng)

| Sự kiện | Trung thành | Tham vọng | Gắn bó |
|---|---|---|---|
| Được cấp tài nguyên đúng nhu cầu | +2 | – | – |
| Phân phối bất công (người khác cùng cấp nhận gấp đôi) | −3 (−6 nếu "Công bằng") | +2 | – |
| Đột phá thành công trong tông | +3 | +1 | +1 |
| Được thăng chức | +8 | +3 | – |
| Bị vượt mặt trong thăng chức / kế vị | −10 | +8 | – |
| Sư phụ hoặc bạn thân chết | – | – | −15 (đặc điểm "Tình cảm": biến cố) |
| Tông thắng chiến tranh | +3 (+6 "Hiếu chiến") | +2 | +2 |
| Chiến tranh kéo dài | −1/tháng ("Ôn hòa" −3) | – | – |
| Bị trừng phạt đúng quy tắc | −2 | – | – |
| Bị trừng phạt sai / quá nặng | −8 | – | −5 |
| Thế lực khác chiêu dụ | – | +5 (+10 "Tham lam") | – |
| Mỗi năm ở tông với bạn đồng môn thân | – | – | +4 |
| Tông vi phạm tôn chỉ hiến chương | −5 ("Chính trực" −12) | – | – |

## 5. Các nhánh phát triển

| Nhánh | Điều kiện kích hoạt | Kết quả |
|---|---|---|
| **Trưởng lão** | Đủ điều kiện **chức trưởng lão** ở §6.1; Trung thành ≥ 60; có chuyên môn phù hợp vai trò | Đề xuất bổ nhiệm (§7) |
| **Nhân vật chủ chốt** | Tiềm năng ≥ R7 hoặc thắng Vấn Tông; Trung thành ≥ 50 | Được tông chủ trực tiếp dạy; mở sự kiện cá nhân; lên **Chân truyền** khi đủ điều kiện §6.1 |
| **Kế nhiệm** | R6+ (ngoại lệ cho người giữ Nguyên Cốt ở §6.1) khi tông chủ cần kế vị; Trung thành ≥ 80; Tham vọng 40–80 | Tông chủ có thể chỉ định ([sect-founding §7](sect-founding.md)) |
| **Phản bội** | Trung thành < 20 **và** Tham vọng ≥ 70 **và** một sự kiện châm ngòi (bị loại kế vị, bị chiêu dụ hoặc mua chuộc, mục tiêu Báo thù nhắm vào chính tông, bị Hoàn Nguyên Giáo dụ dỗ – chỉ trước Tân Ước, tông bị sỉ nhục). Đây là nguồn duy nhất cho điều kiện phản bội của đệ tử; [WE-09](../side-stories/world-events/WE-09-phan-boi.md) trỏ về đây | Kích hoạt [WE-09](../side-stories/world-events/WE-09-phan-boi.md): đánh cắp, tiết lộ bí truyền, mở cửa cho kẻ địch. Ví dụ mẫu: [Trình Dĩ](../characters/disciples/CHR-504-trinh-di.md) |
| **Rời tông** | Trung thành < 35 **và** Gắn bó < 30, hoặc mục tiêu chính bị chặn > 12 tháng | NPC rời theo đúng 3 hình thức của [sect-switching §2](sect-switching.md) (Xuất Sư nếu đủ cống hiến) |
| **Lập thế lực riêng** | R6+, Tham vọng ≥ 80, có ≥ 3 đệ tử khác Gắn bó ≥ 60 với người đó | Rời tông cùng người theo → [WE-06](../side-stories/world-events/WE-06-tong-mon-moi-thanh-lap.md). Quan hệ với tông cũ theo cách rời |
| **Thành đối thủ** | Đã Phản bội hoặc Thoát Ly với cờ "oán hận" (bị trừng phạt sai, bị loại kế vị) | NPC đó (và thế lực của họ, nếu có) có mục tiêu AI "đánh bại tông cũ / người chơi" |

**Ví dụ mẫu:**
- [Lâm Tiểu Mãn](../characters/disciples/CHR-501-lam-tieu-man.md): võ hồn Hạ phẩm, Hồn Căn Lương, đặc điểm Chăm chỉ + Chính trực. Tiến hóa võ hồn lên Trung phẩm. Ví dụ nhánh **nhân vật chủ chốt** từ xuất phát thấp.
- [Sa Lâm](../characters/disciples/CHR-502-sa-lam.md): đối thủ cùng môn với Hạ Hầu Liệt, Gắn bó cao. Ví dụ đệ tử được giao giám sát rồi trở thành đồng minh.
- [Trình Dĩ](../characters/disciples/CHR-504-trinh-di.md): Tham vọng cao, Trung thành thấp, bị chiêu dụ. Ví dụ nhánh **phản bội**.

## 6. Chức vụ và quy tắc tông

### 6.1. Thang chức vụ chuẩn (nguồn duy nhất)
Bảng này là **nguồn duy nhất** cho ngưỡng chức vụ, dùng cho tông người chơi và làm mặc định cho mọi tông NPC. Cần **đủ cả** cảnh giới, cống hiến tích lũy và điều kiện khác. Cống hiến tính trên thang chung ([sect-switching §3.1](sect-switching.md)). File tông NPC có thể đặt tên gọi, ngưỡng cống hiến hoặc điều kiện phụ riêng; khi tính cho người chuyển tông thì quy đổi qua [sect-switching §3.2](sect-switching.md), chỗ nào file tông không ghi số thì dùng số ở bảng này.

| Chức vụ | Cảnh giới | Cống hiến tích lũy | Điều kiện khác | Quyền lợi |
|---|---|---|---|---|
| Tạp dịch | – | – | – | Ăn ở, học Thổ Nạp Cơ Bản |
| Ngoại môn | R1 | – | Qua khảo hạch nhập môn | Nhiệm vụ cấp thấp; công pháp Huyền và mượn Tông khí Linh (cả hai vận dụng được từ R2) |
| Nội môn | R3 | 500 | – | Công pháp Địa (được truyền từ R3, vận dụng từ R4); **bí truyền bậc 1 khi R4**; mượn Tông khí Bảo khi R4 |
| Chân truyền | R5 | 3 000 | Được tông chủ hoặc trưởng lão nhận làm đệ tử | **Bí truyền bậc 2 khi R6**; mượn Tông khí Thánh khi R6 |
| Chấp sự | R5 | – | Được bổ nhiệm | Quản lý một hạng mục (kho, nhiệm vụ, xây dựng). Là chức quản sự, không phải bậc |
| Trưởng lão (bậc) | R7 | 10 000 | Được bổ nhiệm hoặc bầu | **Bí truyền bậc 3 khi R8**; phiếu trong hội đồng |
| Thiếu tông chủ | R6. Ngoại lệ: người giữ Nguyên Cốt của tông được chỉ định từ R4 nếu có tông chủ đương nhiệm hoặc nhiếp chính R7+ cầm quyền | – | Được chỉ định | Kế vị; chỉ nhậm chức tông chủ khi đạt R6+ ([sect-founding §7](sect-founding.md)) |
| Tông chủ | – | – | – | Toàn quyền theo hiến chương |

**Chức trưởng lão và bậc Trưởng lão là hai thứ khác nhau.** *Chức* trưởng lão là một ô trưởng lão giữ một vai trò ở §7.2 (số ô theo [sect-development §1.2](sect-development.md)). Người giữ chức cần **R5+ ở Tân Lập Phái và Tiểu Tông, R6+ từ Trung Tông trở lên** (khớp tiêu chí ④ ở [sect-development §1.1](sect-development.md)). Ngoại lệ: trưởng lão khai tông ([sect-founding §3](sect-founding.md)) giữ chức từ lúc lập tông dù chưa đủ cảnh giới; họ chỉ được tính vào tiêu chí ④ khi đạt mức cảnh giới của tiêu chí đó. Người giữ chức nhưng chưa đạt *bậc* Trưởng lão (R7 + 10 000) vẫn làm đủ vai trò, nhưng chưa mở bí truyền bậc 3. Vì vậy tông NPC có trưởng lão R6 (ví dụ Tàng Kiếm trưởng lão Bạch Tịch của SEC-01) là hợp lệ.

### 6.2. Danh mục quy tắc tông (chọn 3 khi lập, đổi được sau này)
| Quy tắc | Hiệu ứng |
|---|---|
| Cấm tư đấu | Ít xung đột nội bộ; "Hiếu chiến" −Trung thành nhẹ |
| Nộp 10% chiến lợi phẩm | +tông khố; "Tham lam" − |
| Tự do xuất môn | +Gắn bó; −hiệu quả nhiệm vụ tông |
| Đại bỉ hằng năm | +tốc độ tu luyện 5% (cạnh tranh); bị vượt mặt thường xuyên hơn |
| Truyền thừa huyết thống | Kế vị chỉ từ dòng họ tông chủ; đệ tử ngoài dòng họ có Tham vọng "Kế vị" sẽ bất mãn (mô hình SEC-01, SEC-06) |
| Chỉ nhận Hồn Căn Lương trở lên | Chất lượng đệ tử cao; số lượng thấp |
| Hiến Hoàn ưu tiên | Không săn hồn thú ≥ 1 000 năm; +quan hệ SEC-05, FAC-03; hồn hoàn khan hiếm hơn |
| Quân luật | Trung thành ổn định; "Lười biếng" và "Kiêu ngạo" bất mãn (mô hình SEC-02, SEC-03) |
| Bế môn | Không nhận đệ tử từ tông khác; khó bị gián điệp |
| Hữu giáo vô loại | Nhận mọi xuất thân; +danh vọng thường dân; −quý tộc |

## 7. Hệ thống trưởng lão

### 7.1. Hồ sơ trưởng lão (§10.4)
**Cảnh giới · Năng lực** (điểm chuyên môn 1–100 theo vai trò) **· Chuyên môn · Quyền hạn · Tính cách · Mục tiêu · Quan hệ với tông chủ** (−100 … +100) **· Ảnh hưởng** (0–100: mức tác động lên đệ tử và quyết sách).

### 7.2. Bảy vai trò
| Vai trò | Tác dụng chính | Quyền hạn | Ví dụ có thật |
|---|---|---|---|
| **Truyền Công** | Tu luyện đệ tử +(năng lực/10)%; ước lượng tiềm năng; chủ trì nghiên cứu bí truyền | Đề xuất chân truyền | [Ninh Thu Thủy](../characters/elders/CHR-401-ninh-thu-thuy.md) (SEC-01) |
| **Chấp Pháp** | Duy trì quy tắc; giảm phản bội; phát hiện gián điệp | Trừng phạt đệ tử, xét xử | [Cốt Đà](../characters/elders/CHR-402-cot-da.md) (SEC-02) |
| **Ngoại Vụ** | Ngoại giao, quan hệ tháng +; tình báo; thu nhận đệ tử | Đàm phán hiệp ước sơ bộ | [Ô Cốt Bà](../characters/elders/CHR-405-o-cot-ba.md) (Ước Lão SEC-05 – biến thể Ngoại Vụ với Thú Đình) |
| **Luyện Đan** | Đan dược; Hộ Hồn Đan | Quản Luyện Đan Phòng | – (tông người chơi tự bổ nhiệm) |
| **Luyện Khí** | Rèn binh khí dòng tông; điều kiện Ngụy Thần | Quản Luyện Khí Phường | [Âu Dã Bình](../characters/elders/CHR-403-au-da-binh.md) (SEC-04) |
| **Tàng Kinh** | Bảo quản, sao lưu công pháp (chống mất khi chiến tranh); giảm rủi ro nghiên cứu | Quyền cho mượn công pháp | – |
| **Hộ Pháp** | Hộ pháp đột phá (+10% giới hạn hấp thụ nếu R7+); phòng thủ tông | Chỉ huy phòng thủ khi tông chủ vắng mặt | [Vân Hạc](../characters/elders/CHR-404-van-hac.md) (vai trò tương đương ở FAC-01) |

Một trưởng lão giữ 1 vai trò chính (100% hiệu quả) và tối đa 1 vai trò phụ (50%).

### 7.3. Mục tiêu và ảnh hưởng của trưởng lão
- Trưởng lão có mục tiêu như đệ tử (§3) cộng thêm mục tiêu "quyền lực": thăng hội đồng, đưa đệ tử ruột lên chân truyền, thay đổi tôn chỉ.
- **Phe phái:** trưởng lão Ảnh hưởng ≥ 60 thu hút đệ tử có Gắn bó cao với mình thành phe. Hai phe đối lập làm Trung thành toàn tông −1/tháng cho tới khi tông chủ hòa giải hoặc chọn bên.
- **Quan hệ với tông chủ** < −30 và Tham vọng ≥ 70, cộng một sự kiện châm ngòi như ở §5 → nguy cơ phản bội ở cấp trưởng lão ([WE-09](../side-stories/world-events/WE-09-phan-boi.md) dạng "Trưởng lão bán tin") (nguy hiểm hơn đệ tử: có thể mở cửa Hộ Tông Đại Trận). Ví dụ cảnh báo: [Lạc Kinh Hồng](../characters/antagonists/CHR-203-lac-kinh-hong.md) và [Ách](../characters/elders/CHR-406-ach.md) (bên Giáo).

### 7.4. Bổ nhiệm, phân chức, bãi miễn
- **Bổ nhiệm:** tông chủ chọn từ danh sách đủ điều kiện §5. Ô trưởng lão theo cấp tông ([sect-development §1.2](sect-development.md)).
- **Thuê ngoài:** tán tu đủ cảnh giới của chức trưởng lão theo cấp tông (§6.1) có thể được mời làm "khách khanh trưởng lão" (hiệu quả 80%, Trung thành bắt đầu 40, đòi lương cao).
- **Bãi miễn:** Trung thành của trưởng lão đó −30; phe của trưởng lão bất mãn. Từ Trung Tông, bãi miễn trưởng lão khai tông cần hội đồng.
- **Trưởng lão chết hoặc rời đi:** vai trò trống làm giảm hiệu ứng công trình liên quan 50% cho tới khi bổ nhiệm người mới.

## 8. Thu nhận đệ tử

| Nguồn | Chất lượng | Điều kiện |
|---|---|---|
| **Khai Hồn Lễ** ở làng trong lãnh địa | Thấp – trung bình (tỉ lệ dân số) | Tông có lãnh địa gần làng; sau Tân Ước được dựng bản sao Diêu Quang Bia (Thập Nhị Hội cấp phép) |
| **Đại tuyển sinh** hằng năm | Trung bình; số lượng lớn | Danh vọng tông ≥ Có Tiếng thu hút ứng viên tốt hơn |
| **Cứu người** trong sự kiện (làng bị thú triều, cô nhi chiến tranh) | Ngẫu nhiên; Gắn bó và Trung thành khởi điểm cao | Sự kiện [WE-11](../side-stories/world-events/WE-11-thu-trieu.md), [WE-05](../side-stories/world-events/WE-05-the-luc-bi-tieu-diet.md) |
| **Thiên tài xuất thế** | Cao (Thượng/Cực phẩm, Hồn Căn Ưu+) | Tranh giành với tông khác ([WE-04](../side-stories/world-events/WE-04-thien-tai-xuat-the.md)) |
| **Đệ tử Xuất Sư / tán tu** | Đã có cảnh giới | [sect-switching](sect-switching.md) |
| **Đệ tử tông bị diệt** | Có cảnh giới; có thể mang oán hận | WE-05 |

## 9. Vấn đề mở
- Bảng thời gian tu luyện §4.1 được hiệu chỉnh khớp tuổi điển hình của cultivation-realms. Thiên tài trong file nhân vật (nhanh hơn 30–40%) tương ứng Hồn Căn Ưu/Tuyệt + công pháp Địa/Bí truyền + Linh Mạch Đại, và phù hợp với công thức.
- Ví dụ "Hộ Pháp – Vân Hạc" chỉ là đối chiếu vai trò. FAC-01 là chính thể, không dùng hệ chức vụ tông môn.

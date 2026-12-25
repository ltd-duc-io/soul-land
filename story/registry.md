# REGISTRY – Sổ ID gốc

Mọi ID dùng trong bộ tài liệu phải có ở đây. Bảng này chỉ là **chỉ mục + dữ kiện cứng** để chống trùng lặp. Nội dung chi tiết nằm trong file gốc. Script `tools/build-map.mjs` đối chiếu các cột *Tuổi / Sống / Võ hồn / Cảnh giới / Tông môn (Thế lực, Gắn với) / Kết* với frontmatter từng file và báo lệch.

Tuổi = tuổi tại HL 1998. Cảnh giới: đầu (HL 1998) → cuối (HL 2001 hoặc lúc mất).

## 1. Tông môn & thế lực

| ID | Tên | Loại | Trụ sở | Thần binh | Tông chủ / thủ lĩnh | File |
|---|---|---|---|---|---|---|
| SEC-01 | Thiên Phong Kiếm Các | Kiếm | LOC-06 | WPN-D01 | CHR-301 | [factions/SEC-01-thien-phong-kiem-cac.md](factions/SEC-01-thien-phong-kiem-cac.md) |
| SEC-02 | Huyết Nham Đao Môn | Đao | LOC-10 | WPN-D02 | CHR-302 | [factions/SEC-02-huyet-nham-dao-mon.md](factions/SEC-02-huyet-nham-dao-mon.md) |
| SEC-03 | Phá Quân Thương Tông | Thương/Kích | LOC-03 | WPN-D03 | CHR-303 | [factions/SEC-03-pha-quan-thuong-tong.md](factions/SEC-03-pha-quan-thuong-tong.md) |
| SEC-04 | Thiên Công Lô Phủ | Luyện khí | LOC-08 | WPN-D04 | CHR-304 | [factions/SEC-04-thien-cong-lo-phu.md](factions/SEC-04-thien-cong-lo-phu.md) |
| SEC-05 | Vạn Linh Ngự Thú Cốc | Ngự thú | LOC-17 | WPN-D05 | CHR-305 | [factions/SEC-05-van-linh-ngu-thu-coc.md](factions/SEC-05-van-linh-ngu-thu-coc.md) |
| SEC-06 | Huyền Thuẫn Tông | Phòng ngự | LOC-07 | WPN-D06 (+ trông giữ WPN-D12 đến HL 1003) | CHR-306 | [factions/SEC-06-huyen-thuan-tong.md](factions/SEC-06-huyen-thuan-tong.md) |
| SEC-07 | Thanh Hà Dược Cốc | Y – Độc | LOC-13 | WPN-D07 | CHR-307 | [factions/SEC-07-thanh-ha-duoc-coc.md](factions/SEC-07-thanh-ha-duoc-coc.md) |
| SEC-08 | Thiên Cơ Lâu | Trận pháp – Ám khí – Tình báo | LOC-09 | WPN-D08 | CHR-308 | [factions/SEC-08-thien-co-lau.md](factions/SEC-08-thien-co-lau.md) |
| SEC-09 | Huyền Âm Các | Âm luật – Tinh thần | LOC-15 | WPN-D09 | CHR-309 | [factions/SEC-09-huyen-am-cac.md](factions/SEC-09-huyen-am-cac.md) |
| FAC-01 | Đại Chiêu Hoàng Triều | Hoàng triều | LOC-05 | WPN-D10 | CHR-310 (→ CHR-004 từ HL 2001) | [factions/FAC-01-dai-chieu-hoang-trieu.md](factions/FAC-01-dai-chieu-hoang-trieu.md) |
| FAC-02 | Hoàn Nguyên Giáo | Giáo phái phản diện | LOC-26 | WPN-D11 | CHR-201 | [factions/FAC-02-hoan-nguyen-giao.md](factions/FAC-02-hoan-nguyen-giao.md) |
| FAC-03 | Mãng Hoang Thú Đình | Hội đồng hồn thú | LOC-18 | – (từ chối nhận Cốt tại Hội Thề; năm 2001 Bạch Uyên giữ D05 với tư cách cá nhân, quyền sở hữu vẫn thuộc SEC-05) | CHR-311 | [factions/FAC-03-mang-hoang-thu-dinh.md](factions/FAC-03-mang-hoang-thu-dinh.md) |

Tông môn đã diệt vong (không có file riêng, mô tả trong lịch sử): **Thái Hằng Tông** (HL 0 – HL 1003), người giữ nghi thức Thập Nhị Cộng Minh, chủ cũ của WPN-D11.

## 2. Thần binh (Thập Nhị Nguyên Cốt) – đều ở cấp Thần-1, ngân sách 560

| ID | Tên | Hình thái | Thuộc tính | Chủ quyền HL 1998 | File |
|---|---|---|---|---|---|
| WPN-D01 | Thiên Phong Kiếm | Kiếm | Phong | SEC-01 | [weapons/divine/WPN-D01-thien-phong-kiem.md](weapons/divine/WPN-D01-thien-phong-kiem.md) |
| WPN-D02 | Huyết Nguyệt Đao | Đao | Hỏa / Ám | SEC-02 | [weapons/divine/WPN-D02-huyet-nguyet-dao.md](weapons/divine/WPN-D02-huyet-nguyet-dao.md) |
| WPN-D03 | Phá Quân Kích | Kích | Lôi | SEC-03 | [weapons/divine/WPN-D03-pha-quan-kich.md](weapons/divine/WPN-D03-pha-quan-kich.md) |
| WPN-D04 | Thiên Công Đỉnh | Đỉnh | Hỏa | SEC-04 | [weapons/divine/WPN-D04-thien-cong-dinh.md](weapons/divine/WPN-D04-thien-cong-dinh.md) |
| WPN-D05 | Vạn Linh Ấn | Vòng ấn | Mộc / Vô | SEC-05 | [weapons/divine/WPN-D05-van-linh-an.md](weapons/divine/WPN-D05-van-linh-an.md) |
| WPN-D06 | Huyền Quy Thuẫn | Thuẫn | Thủy / Thổ | SEC-06 (→ FAC-02 HL 1999.09 → SEC-06 HL 2001.03) | [weapons/divine/WPN-D06-huyen-quy-thuan.md](weapons/divine/WPN-D06-huyen-quy-thuan.md) |
| WPN-D07 | Thanh Mộc Châm | Bộ 9 châm | Mộc / Ám | SEC-07 | [weapons/divine/WPN-D07-thanh-moc-cham.md](weapons/divine/WPN-D07-thanh-moc-cham.md) |
| WPN-D08 | Thiên Cơ Bàn | Trận bàn | Quang / Thổ | SEC-08 | [weapons/divine/WPN-D08-thien-co-ban.md](weapons/divine/WPN-D08-thien-co-ban.md) |
| WPN-D09 | Tịch Âm Cầm | Cầm | Phong / Ám | SEC-09 | [weapons/divine/WPN-D09-tich-am-cam.md](weapons/divine/WPN-D09-tich-am-cam.md) |
| WPN-D10 | Chiêu Thiên Ấn | Ngọc ấn | Quang | FAC-01 (→ CHR-202 chiếm HL 1998.12 → FAC-02 HL 2000.02 → FAC-01 HL 2001.03) | [weapons/divine/WPN-D10-chieu-thien-an.md](weapons/divine/WPN-D10-chieu-thien-an.md) |
| WPN-D11 | Diệt Hồn Liêm | Liêm | Ám | FAC-02 (chủ cũ: Thái Hằng Tông) (→ Thập Nhị Hội giữ hộ HL 2001) | [weapons/divine/WPN-D11-diet-hon-liem.md](weapons/divine/WPN-D11-diet-hon-liem.md) |
| WPN-D12 | Vô Danh Cốt | Cốt trượng | Vô | Thất lạc dưới LOC-20 từ HL 1003; nứt 1983 – tia Nguyên Tâm thoát ra tạo vết khuyết ở CHR-001 (→ Thập Nhị Hội giữ hộ HL 2001) | [weapons/divine/WPN-D12-vo-danh-cot.md](weapons/divine/WPN-D12-vo-danh-cot.md) |

## 3. Nhân vật

### 3.1. Nhân vật chính (`characters/protagonists/`)

| ID | Tên | Giới | Tuổi | Võ hồn | Cảnh giới | Tông môn (cuối) | Kết | File |
|---|---|---|---|---|---|---|---|---|
| CHR-001 | Tần Mặc | nam | 15 | MS-01 | R1-T9 → R4-T8 | SEC-03 | alive | [CHR-001-tan-mac.md](characters/protagonists/CHR-001-tan-mac.md) |
| CHR-002 | Lạc Thanh Y | nữ | 17 | MS-02 | R3-T6 → R4-T8 | SEC-01 | alive | [CHR-002-lac-thanh-y.md](characters/protagonists/CHR-002-lac-thanh-y.md) |
| CHR-003 | Hạ Hầu Liệt | nam | 18 | MS-03 | R3-T8 → R5-T5 | SEC-02 | alive | [CHR-003-ha-hau-liet.md](characters/protagonists/CHR-003-ha-hau-liet.md) |
| CHR-004 | Tiêu Chiêu Nguyệt | nữ | 16 | MS-04 | R3-T2 → R4-T6 | FAC-01 | alive | [CHR-004-tieu-chieu-nguyet.md](characters/protagonists/CHR-004-tieu-chieu-nguyet.md) |

### 3.2. Đồng hành (`characters/supporting/`)

| ID | Tên | Giới | Tuổi | Võ hồn | Cảnh giới | Tông môn | Kết | File |
|---|---|---|---|---|---|---|---|---|
| CHR-101 | Tô Vấn | nam | 24 | MS-05 | R5-T3 → R6-T1 | SEC-08 | alive | [CHR-101-to-van.md](characters/supporting/CHR-101-to-van.md) |
| CHR-102 | Thạch Kiên | nam | 20 | MS-06 | R4-T5 → R5-T1 | SEC-06 | alive | [CHR-102-thach-kien.md](characters/supporting/CHR-102-thach-kien.md) |
| CHR-103 | Ôn Dư | nữ | 22 | MS-07 | R4-T7 → R5-T3 | SEC-07 | alive | [CHR-103-on-du.md](characters/supporting/CHR-103-on-du.md) |
| CHR-104 | Cầm Vân Khanh | nữ | 19 | MS-08 | R4-T2 → R5-T1 | SEC-09 | alive | [CHR-104-cam-van-khanh.md](characters/supporting/CHR-104-cam-van-khanh.md) |
| CHR-105 | Phó Viêm | nam | 17 | MS-09 | R2-T9 → R4-T2 | SEC-04 | alive | [CHR-105-pho-viem.md](characters/supporting/CHR-105-pho-viem.md) |
| CHR-106 | Bạch Uyên | nữ (hồn thú) | 32 000 năm tu (sinh ≈ −6000) | – (bản hồn: Tuyết Linh Miêu) | ≈R7-T4 → ≈R7-T1 | FAC-03 | alive | [CHR-106-bach-uyen.md](characters/supporting/CHR-106-bach-uyen.md) |
| CHR-107 | Mạnh Kình | nam | 21 | MS-10 | R4-T8 → R5-T3 | SEC-03 | alive | [CHR-107-manh-kinh.md](characters/supporting/CHR-107-manh-kinh.md) |
| CHR-108 | Khâu Bá (Khâu Trường Minh) | nam | 71 | MS-11 | R6-T4 → R6-T4 | none (cựu FAC-02) | dead (HL 1998) | [CHR-108-khau-ba.md](characters/supporting/CHR-108-khau-ba.md) |

### 3.3. Phản diện (`characters/antagonists/`)

| ID | Tên | Giới | Tuổi | Võ hồn | Cảnh giới | Thế lực | Kết | File |
|---|---|---|---|---|---|---|---|---|
| CHR-201 | Mặc Thanh Hằng "Vô Tướng" | nữ | 214 | MS-12 | R9-T5 → R9-T6 | FAC-02 | dead (HL 2001) | [CHR-201-mac-thanh-hang.md](characters/antagonists/CHR-201-mac-thanh-hang.md) |
| CHR-202 | Lệ Thừa Chu | nam | 66 | MS-13 | R7-T1 → R7-T2 | FAC-01 (phản) | alive – lưu đày | [CHR-202-le-thua-chu.md](characters/antagonists/CHR-202-le-thua-chu.md) |
| CHR-203 | Lạc Kinh Hồng | nam | 119 | MS-14 | R8-T3 → R8-T5 | SEC-01 → FAC-02 | dead (HL 2001) | [CHR-203-lac-kinh-hong.md](characters/antagonists/CHR-203-lac-kinh-hong.md) |
| CHR-204 | Hạ Hầu Tranh | nam | 35 | MS-15 | R6-T6 → R7-T1 | SEC-02 → FAC-02 | dead (HL 2000) | [CHR-204-ha-hau-tranh.md](characters/antagonists/CHR-204-ha-hau-tranh.md) |
| CHR-205 | Xích Vẫn | nam (hồn thú) | 120 000 năm tu (sinh ≈ −27000) | – (bản hồn: Xích Lân Giao) | ≈R9-T1 | FAC-03 → FAC-02 | dead (HL 2001) | [CHR-205-xich-van.md](characters/antagonists/CHR-205-xich-van.md) |

### 3.4. Tông chủ & thủ lĩnh (`characters/leaders/`)

| ID | Tên | Giới | Tuổi | Võ hồn | Cảnh giới | Thế lực | Kết | File |
|---|---|---|---|---|---|---|---|---|
| CHR-301 | Lạc Thiên Hành | nam | 128 | MS-16 | R9-T2 → R9-T2 (trọng thương) | SEC-01 | alive | [CHR-301-lac-thien-hanh.md](characters/leaders/CHR-301-lac-thien-hanh.md) |
| CHR-302 | Hạ Hầu Trấn | nam | 142 | MS-17 | R9-T1 → R9-T2 | SEC-02 | alive | [CHR-302-ha-hau-tran.md](characters/leaders/CHR-302-ha-hau-tran.md) |
| CHR-303 | Mạnh Hàn Sương | nữ | 108 | MS-18 | R8-T7 → R8-T8 | SEC-03 | alive | [CHR-303-manh-han-suong.md](characters/leaders/CHR-303-manh-han-suong.md) |
| CHR-304 | Công Dã Phồn | nam | 138 | MS-19 | R8-T9 → R8-T9 | SEC-04 | alive | [CHR-304-cong-da-phon.md](characters/leaders/CHR-304-cong-da-phon.md) |
| CHR-305 | Linh Hựu | nữ | 176 | MS-20 | R9-T3 → R9-T3 | SEC-05 | alive | [CHR-305-linh-huu.md](characters/leaders/CHR-305-linh-huu.md) |
| CHR-306 | Thạch Trấn Nhạc | nam | 231 | MS-21 | R9-T4 → R9-T4 | SEC-06 | dead (HL 1999) | [CHR-306-thach-tran-nhac.md](characters/leaders/CHR-306-thach-tran-nhac.md) |
| CHR-307 | Ôn Tố Tâm | nữ | 104 | MS-22 | R8-T2 → R8-T3 | SEC-07 | alive | [CHR-307-on-to-tam.md](characters/leaders/CHR-307-on-to-tam.md) |
| CHR-308 | Cơ Huyền | nữ | 168 | MS-23 | R9-T1 → R9-T1 | SEC-08 | alive | [CHR-308-co-huyen.md](characters/leaders/CHR-308-co-huyen.md) |
| CHR-309 | Tịch Dao | nữ | 118 | MS-24 | R8-T8 → R8-T9 | SEC-09 | alive | [CHR-309-tich-dao.md](characters/leaders/CHR-309-tich-dao.md) |
| CHR-310 | Tiêu Hoằng | nam | 62 | MS-42 | R7-T3 → R7-T3 | FAC-01 | dead (HL 1998) | [CHR-310-tieu-hoang.md](characters/leaders/CHR-310-tieu-hoang.md) |
| CHR-311 | Thương Ngô | nam (hồn thú) | 310 000 năm tu (sinh ≈ −29500) | – (bản hồn: Bạch Giác Cổ Lộc) | ≈R9-T9 | FAC-03 | alive | [CHR-311-thuong-ngo.md](characters/leaders/CHR-311-thuong-ngo.md) |

### 3.5. Trưởng lão (`characters/elders/`)

| ID | Tên | Giới | Tuổi | Võ hồn | Cảnh giới | Thế lực | Kết | File |
|---|---|---|---|---|---|---|---|---|
| CHR-401 | Ninh Thu Thủy | nữ | 64 | MS-25 | R7-T5 → R7-T7 | SEC-01 | alive | [CHR-401-ninh-thu-thuy.md](characters/elders/CHR-401-ninh-thu-thuy.md) |
| CHR-402 | Cốt Đà | nam | 110 | MS-26 | R8-T1 → R8-T1 | SEC-02 | alive | [CHR-402-cot-da.md](characters/elders/CHR-402-cot-da.md) |
| CHR-403 | Âu Dã Bình | nam | 97 | MS-27 | R7-T8 → R7-T9 | SEC-04 | alive | [CHR-403-au-da-binh.md](characters/elders/CHR-403-au-da-binh.md) |
| CHR-404 | Vân Hạc | nam | 141 | MS-28 | R8-T6 → R8-T7 | FAC-01 | alive | [CHR-404-van-hac.md](characters/elders/CHR-404-van-hac.md) |
| CHR-405 | Ô Cốt Bà | nữ | 103 | MS-29 | R7-T2 → R7-T2 | SEC-05 | alive | [CHR-405-o-cot-ba.md](characters/elders/CHR-405-o-cot-ba.md) |
| CHR-406 | Ách | nam | 150 | MS-30 | R8-T4 → R8-T5 | FAC-02 | dead (HL 2001) | [CHR-406-ach.md](characters/elders/CHR-406-ach.md) |

### 3.6. Đệ tử (`characters/disciples/`)

| ID | Tên | Giới | Tuổi | Võ hồn | Cảnh giới | Tông môn | Kết | File |
|---|---|---|---|---|---|---|---|---|
| CHR-501 | Lâm Tiểu Mãn | nam | 16 | MS-31 | R2-T4 → R3-T5 | SEC-01 | alive | [CHR-501-lam-tieu-man.md](characters/disciples/CHR-501-lam-tieu-man.md) |
| CHR-502 | Sa Lâm | nữ | 19 | MS-32 | R3-T9 → R4-T8 | SEC-02 | alive | [CHR-502-sa-lam.md](characters/disciples/CHR-502-sa-lam.md) |
| CHR-503 | Vệ Tuyết | nữ | 18 | MS-33 | R3-T5 → R4-T4 | SEC-03 | alive | [CHR-503-ve-tuyet.md](characters/disciples/CHR-503-ve-tuyet.md) |
| CHR-504 | Trình Dĩ | nam | 25 | MS-34 | R5-T1 → R5-T7 | SEC-07 → FAC-02 | alive – giam giữ | [CHR-504-trinh-di.md](characters/disciples/CHR-504-trinh-di.md) |
| CHR-505 | Nhạc Linh | nữ | 15 | MS-35 | R2-T6 → R3-T4 | SEC-09 | alive | [CHR-505-nhac-linh.md](characters/disciples/CHR-505-nhac-linh.md) |
| CHR-506 | Tiểu Hồ | nam | 13 | MS-36 | R2-T2 → R2-T9 | SEC-08 | alive | [CHR-506-tieu-ho.md](characters/disciples/CHR-506-tieu-ho.md) |

### 3.7. NPC (`characters/npcs/`)

| ID | Tên | Giới | Tuổi | Võ hồn | Cảnh giới | Gắn với | Kết | File |
|---|---|---|---|---|---|---|---|---|
| CHR-601 | Phùng chưởng quầy | nam | 58 | MS-37 | R3-T7 | SEC-08 (tai mắt) · LOC-05 | alive | [CHR-601-phung-chuong-quay.md](characters/npcs/CHR-601-phung-chuong-quay.md) |
| CHR-602 | Mã Lục | nam | 45 | MS-38 | R4-T3 | none · LOC-09 | alive | [CHR-602-ma-luc.md](characters/npcs/CHR-602-ma-luc.md) |
| CHR-603 | Hà Bà | nữ | 80 | MS-39 | R3-T9 | none · LOC-02 | alive | [CHR-603-ha-ba.md](characters/npcs/CHR-603-ha-ba.md) |
| CHR-604 | Châu Cẩm | nữ | 38 | MS-40 | R4-T6 | none (Cẩm Tú Hội) · LOC-14 | alive | [CHR-604-chau-cam.md](characters/npcs/CHR-604-chau-cam.md) |

### 3.8. Nhân vật lịch sử (`characters/historical/`)

| ID | Tên | Giới | Sống | Võ hồn | Cảnh giới đỉnh | Gắn với | File |
|---|---|---|---|---|---|---|---|
| CHR-701 | Diêu Quang | nữ | ≈ -8020 → "hóa phong ấn" ≈ -7900 → tan biến khi Tân Ước thay phong ấn (HL 2001) | MS-41 | R10 (Thần Cảnh) | – | [CHR-701-dieu-quang.md](characters/historical/CHR-701-dieu-quang.md) |
| CHR-702 | Công Dã Tử | nam | -62 → 141 | MS-43 | R9-T7 | SEC-04 (tổ sư) | [CHR-702-cong-da-tu.md](characters/historical/CHR-702-cong-da-tu.md) |
| CHR-703 | Mặc Vô Cực | nam | 781 → 1003 | MS-44 | R9-T9 | Thái Hằng Tông (tông chủ cuối) | [CHR-703-mac-vo-cuc.md](characters/historical/CHR-703-mac-vo-cuc.md) |
| CHR-704 | Tiêu Liệt (Chiêu Liệt Đế) | nam | 975 → 1088 | MS-45 | R8-T8 | FAC-01 (khai quốc) | [CHR-704-tieu-liet.md](characters/historical/CHR-704-tieu-liet.md) |
| CHR-705 | Hạ Hầu Viêm | nam | 1390 → 1450 | MS-46 | R8-T2 | SEC-02 | [CHR-705-ha-hau-viem.md](characters/historical/CHR-705-ha-hau-viem.md) |

### 3.9. Thần cấp (`characters/divine/`)

| ID | Tên | Bản chất | File |
|---|---|---|---|
| CHR-801 | Nguyên Linh | Thực thể nguyên thủy, nguồn gốc mọi hồn | [CHR-801-nguyen-linh.md](characters/divine/CHR-801-nguyen-linh.md) |

> CHR-701 Diêu Quang cũng mang thẻ `divine` (người duy nhất đạt Thần Cảnh trong lịch sử ghi nhận).

## 4. Chương truyện chính

| ID | Tên | Thời gian | File |
|---|---|---|---|
| CH-01 | Phế Hồn | HL 1998.03–04 | [main-story/chapter-01.md](main-story/chapter-01.md) |
| CH-02 | Tiền Triệu | HL 1998.05–07 | [main-story/chapter-02.md](main-story/chapter-02.md) |
| CH-03 | Cổ Thành Huyết Sa | HL 1998.08–09 | [main-story/chapter-03.md](main-story/chapter-03.md) |
| CH-04 | Chiêu Kinh Phong Vân | HL 1998.10–12 | [main-story/chapter-04.md](main-story/chapter-04.md) |
| CH-05 | Vạn Linh Chi Ước | HL 1999.02–04 | [main-story/chapter-05.md](main-story/chapter-05.md) |
| CH-06 | Kiếm Đao Cựu Hận | HL 1999.05–07 | [main-story/chapter-06.md](main-story/chapter-06.md) |
| CH-07 | Thiên Cơ Đoạn Tuyến | HL 1999.08–10 | [main-story/chapter-07.md](main-story/chapter-07.md) |
| CH-08 | Thập Nhị Tề Tụ | HL 2000.01–04 | [main-story/chapter-08.md](main-story/chapter-08.md) |
| CH-09 | Diêu Quang Chi Mộng | HL 2000.08–11 | [main-story/chapter-09.md](main-story/chapter-09.md) |
| CH-10 | Tân Ước | HL 2001.02–06 | [main-story/chapter-10.md](main-story/chapter-10.md) |

## 5. Sự kiện, địa danh, võ hồn

- Sự kiện `EVT-###`: xem frontmatter [world/timeline.md](world/timeline.md).
- Địa danh `LOC-##`: xem frontmatter [world/world-map.md](world/world-map.md).
- Võ hồn `MS-##`: xem [systems/martial-souls.md](systems/martial-souls.md).
- Sự kiện thế giới động `WE-##`: xem [side-stories/world-events/](side-stories/world-events/).
- Dòng binh khí tông môn `WPN-S##-L/B/T`: xem [systems/weapons.md](systems/weapons.md).

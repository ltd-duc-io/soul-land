---
id: WORLD-MAP
type: map
locations:
  - {id: LOC-01, name: "Bắc Cương", region: "Bắc Cương", kind: region, controller: FAC-01, danger: 3}
  - {id: LOC-02, name: "Sương Khẩu", region: "Bắc Cương", kind: village, controller: FAC-01, danger: 2}
  - {id: LOC-03, name: "Thiết Bích Quan", region: "Bắc Cương", kind: fortress, controller: SEC-03, danger: 3}
  - {id: LOC-04, name: "Băng Tuyền Bí Cảnh", region: "Bắc Cương", kind: secret_realm, controller: none, danger: 4}
  - {id: LOC-05, name: "Chiêu Kinh", region: "Trung Nguyên", kind: capital, controller: FAC-01, danger: 1}
  - {id: LOC-06, name: "Thiên Phong Sơn", region: "Trung Nguyên", kind: sect_seat, controller: SEC-01, danger: 2}
  - {id: LOC-07, name: "Trấn Nhạc Sơn", region: "Cốt Sơn", kind: sect_seat, controller: SEC-06, danger: 2}
  - {id: LOC-08, name: "Thiên Công Thành", region: "Tây Lương – Trung Nguyên", kind: sect_city, controller: SEC-04, danger: 1}
  - {id: LOC-09, name: "Vạn Tượng Thành", region: "Trung Nguyên", kind: free_city, controller: SEC-08, danger: 2}
  - {id: LOC-10, name: "Huyết Nham Hiệp", region: "Tây Lương", kind: sect_seat, controller: SEC-02, danger: 3}
  - {id: LOC-11, name: "Lạc Nhật Cổ Thành", region: "Tây Lương", kind: secret_realm, controller: none, danger: 4}
  - {id: LOC-12, name: "Xích Sa Mạc", region: "Tây Lương", kind: wasteland, controller: none, danger: 4}
  - {id: LOC-13, name: "Thanh Hà Cốc", region: "Vân Trạch", kind: sect_seat, controller: SEC-07, danger: 1}
  - {id: LOC-14, name: "Vân Trạch Thành", region: "Vân Trạch", kind: capital, controller: none, danger: 1}
  - {id: LOC-15, name: "Vọng Nguyệt Hồ", region: "Vân Trạch", kind: sect_seat, controller: SEC-09, danger: 1}
  - {id: LOC-16, name: "Mãng Hoang Lâm", region: "Mãng Hoang", kind: beast_domain, controller: FAC-03, danger: 5}
  - {id: LOC-17, name: "Vạn Linh Cốc", region: "Mãng Hoang", kind: sect_seat, controller: SEC-05, danger: 2}
  - {id: LOC-18, name: "Cổ Mộc Đình", region: "Mãng Hoang", kind: beast_court, controller: FAC-03, danger: 5}
  - {id: LOC-19, name: "Cốt Sơn Cấm Địa", region: "Cốt Sơn", kind: forbidden_zone, controller: none, danger: 5}
  - {id: LOC-20, name: "Vực Khởi Nguyên", region: "Cốt Sơn", kind: uncharted, controller: none, danger: 5}
  - {id: LOC-21, name: "Thái Hằng Di Chỉ", region: "Cốt Sơn", kind: ruins, controller: none, danger: 4}
  - {id: LOC-22, name: "Diêu Quang Mộng Cảnh", region: "Cốt Sơn", kind: secret_realm, controller: none, danger: 5}
  - {id: LOC-23, name: "Bắc Minh Châu", region: "Ngoại Vực", kind: continent, controller: none, danger: 5}
  - {id: LOC-24, name: "Nam Viêm Chư Đảo", region: "Ngoại Vực", kind: continent, controller: none, danger: 3}
  - {id: LOC-25, name: "Hồn Hải", region: "Ngoại Vực", kind: uncharted, controller: none, danger: 5}
  - {id: LOC-26, name: "Mê Vụ Trạch", region: "Vân Trạch", kind: hidden_base, controller: FAC-02, danger: 4}
  - {id: LOC-27, name: "Tinh Thiết Khoáng Mạch", region: "Tây Lương", kind: resource, controller: contested, danger: 3}
  - {id: LOC-28, name: "Bách Thảo Nguyên", region: "Vân Trạch – Mãng Hoang", kind: resource, controller: contested, danger: 2}
  - {id: LOC-29, name: "Thanh Khê Trấn", region: "Vân Trạch – Mãng Hoang", kind: town, controller: none, danger: 2}
  - {id: LOC-30, name: "Lương Châu", region: "Tây Lương", kind: capital, controller: none, danger: 1}
  - {id: LOC-31, name: "Khai Hồn Đàn", region: "Trung Nguyên", kind: landmark, controller: FAC-01, danger: 1}
  - {id: LOC-32, name: "Ngọa Long Lĩnh", region: "Trung Nguyên – Vân Trạch", kind: frontier, controller: none, danger: 2}
---

# BẢN ĐỒ THẾ GIỚI – NGUYÊN GIỚI

Danh sách địa danh và ID nằm ở frontmatter phía trên (nguồn gốc duy nhất). Phần dưới mô tả lịch sử, địa lý, tài nguyên, sinh vật và sự kiện của từng khu vực. Mức nguy hiểm `danger`: 1 (an toàn) → 5 (chỉ R7+ nên vào).

## 0. Bố cục tổng thể

```text
                      ░░ Bắc Minh Châu (LOC-23) ░░
                 ~~~~~~~~ eo băng Hàn Khẩu ~~~~~~~~
          ┌───────────── BẮC CƯƠNG (LOC-01) ─────────────┐
          │  Sương Khẩu(02)  Thiết Bích Quan(03)  Băng Tuyền(04)
          ├──────────── TRUNG NGUYÊN – ĐẠI CHIÊU ─────────┤
   TÂY    │ Thiên Phong Sơn(06)   Chiêu Kinh(05)+Khai Hồn Đàn(31)
   LƯƠNG  │        Vạn Tượng Thành(09)                     │  MÃNG HOANG
 Lương    │ Thiên Công Thành(08)  ╔══ CỐT SƠN (19) ══╗      │  Mãng Hoang Lâm(16)
 Châu(30) │                       ║ Trấn Nhạc Sơn(07) ║      │  Cổ Mộc Đình(18)
 Huyết Nham(10) Tinh Thiết(27)    ║ Thái Hằng Di Chỉ(21)║    │  Vạn Linh Cốc(17)
 Lạc Nhật(11)                     ║ Vực Khởi Nguyên(20)║     │        ~~ Hồn Hải (25) ~~
 Xích Sa Mạc(12)                  ╚════════════════════╝     │
          ├──────────── VÂN TRẠCH LIÊN MINH ──────────────┤
          │ Ngọa Long Lĩnh(32) Vân Trạch Thành(14) Thanh Hà Cốc(13)
          │ Vọng Nguyệt Hồ(15)  Mê Vụ Trạch(26)  Thanh Khê(29) Bách Thảo Nguyên(28)
          └────────────────────────────────────────────────┘
                 ~~~~~~~~~~ Nam Hải ~~~~~~~~~~
                    ░░ Nam Viêm Chư Đảo (LOC-24) ░░
```

**Huyền Châu** là đại lục chính, được thiết kế chi tiết. Nó có hình thoi; **Cốt Sơn** nằm ở trung tâm như xương sống. Bốn vùng lớn bao quanh trung tâm: Bắc Cương và Trung Nguyên (Đại Chiêu), Tây Lương, Vân Trạch, Mãng Hoang.

## 1. Quốc gia và vùng lớn

| Vùng | Chính thể | Đặc điểm | Thế lực chính |
|---|---|---|---|
| Trung Nguyên + Bắc Cương | **Đại Chiêu Hoàng Triều** ([FAC-01](../factions/FAC-01-dai-chieu-hoang-trieu.md)) | Đồng bằng phì nhiêu, dân số đông nhất (~60%), hệ thống Sắc Phong quản tông môn | SEC-01, SEC-03, SEC-06, SEC-08 |
| Tây Lương | **Tây Lương Quốc** – vương quốc võ nhân, vua họ Thác Bạt, quyền lực thật chia với Đao Môn | Sa mạc, hẻm núi đỏ, mỏ khoáng | SEC-02, SEC-04 (biên giới) |
| Vân Trạch | **Vân Trạch Liên Minh** – liên minh 7 thành buôn, nghị hội bầu Minh trưởng 5 năm/lần | Sông hồ, đầm lầy, giao thương đường thủy | SEC-07, SEC-09 |
| Mãng Hoang | **Mãng Hoang Thú Đình** ([FAC-03](../factions/FAC-03-mang-hoang-thu-dinh.md)) | Rừng nguyên sinh, lãnh địa hồn thú theo Ước Mãng Hoang | SEC-05 (vùng đệm) |
| Cốt Sơn | Không ai sở hữu – **Cấm Địa** theo Hội Thề Thập Nhị | Núi xương trắng, năng lượng hồn hỗn loạn | SEC-06 (canh giữ) |

Tây Lương Quốc và Vân Trạch Liên Minh là chính thể nhưng không phải phe chơi được trong phiên bản đầu. Chúng là bối cảnh chính trị, được mô tả ở đây và trong file các tông môn sở tại.

---

## 2. Bắc Cương

### LOC-01 · Bắc Cương
- **Địa lý:** cao nguyên lạnh, rừng thông đen, sông băng; phía bắc là eo băng **Hàn Khẩu** dẫn sang Bắc Minh Châu, chỉ đóng băng hoàn toàn trong Hồn Triều.
- **Lịch sử:** tỉnh biên giới của Đại Chiêu từ HL 1040. Năm HL 1720, **Bắc Cương Băng Kiếp** ([EVT-020](timeline.md)) xảy ra: một rò rỉ nhỏ của phong ấn làm hồn thú băng từ Bắc Minh tràn qua eo băng. Phá Quân Thương Tông ra đời từ đó.
- **Tài nguyên:** Hàn Thiết (vật liệu binh khí Băng), lông Tuyết Lang, Băng Tâm Thảo.
- **Sinh vật:** Tuyết Lang (100–2 000 năm), Băng Giáp Tê (1 000–8 000), Sương Ưng; ở sâu có Tuyết Linh Miêu (10 000+).
- **Sự kiện:** Bắc Cương Địa Chấn HL 1983 ([EVT-024](timeline.md)): phong ấn rò rỉ lần thứ hai, Vô Danh Cốt nứt ở thành Vực Khởi Nguyên (LOC-20), và một tia Nguyên Tâm thoát qua vết nứt, đi theo **Bắc Mạch** (xem mục Cốt Mạch bên dưới) lên Sương Khẩu. Chấn động lan dọc mạch nên tâm chấn trên mặt đất nằm ở Bắc Cương chứ không ở Cốt Sơn.

### LOC-02 · Sương Khẩu
Làng săn và đốn gỗ khoảng 300 người, cách Thiết Bích Quan ba ngày đường. Ngôi làng có một bản sao Diêu Quang Bia cũ đã nứt, do [Hà Bà](../characters/npcs/CHR-603-ha-ba.md) trông coi. Đây là quê của [Tần Mặc](../characters/protagonists/CHR-001-tan-mac.md). Làng bị tàn sát trong [EVT-101](timeline.md) (CH-01). Sau đó người sống sót tái thiết thành tiền đồn của Thương Tông, và trạng thái này thay đổi tùy lựa chọn của người chơi.

### LOC-03 · Thiết Bích Quan
Pháo đài đá đen dài 12 dặm chắn cửa Hàn Khẩu, trụ sở của [SEC-03](../factions/SEC-03-pha-quan-thuong-tong.md). Pháo đài chứa 8 000 quân thường trực, trong đó có 600 hồn sư. Bên trong có **Lôi Đài Phá Quân**, nơi đệ tử thi đấu trận pháp tập thể. Tài nguyên: lò rèn quân dụng, kho Hàn Thiết.

### LOC-04 · Băng Tuyền Bí Cảnh
Bí cảnh dưới sông băng, lộ ra theo chu kỳ Hồn Triều. Bên trong là hang băng của một đàn Tuyết Linh Miêu cổ và **Băng Tuyền Linh Nhũ** giúp hấp thụ hồn hoàn hệ Băng an toàn hơn (+30% giới hạn niên hạn). Mở ở [EVT-106](timeline.md). Đây là nơi [Bạch Uyên](../characters/supporting/CHR-106-bach-uyen.md) điều tra dấu hiệu Hồn Triều.

---

## 3. Trung Nguyên

### LOC-05 · Chiêu Kinh
Kinh đô Đại Chiêu, khoảng 1,2 triệu dân, xây trên đồng bằng sông Chiêu. Thành có 9 lớp tường; trong cùng là **Thái Cực Cung**. Thành được dựng HL 1010 trên nền doanh trại của liên quân sau Kiếp Hoàn Nguyên. Tài nguyên: tàng thư hoàng gia, kho hồn hoàn quốc khố. Sự kiện: chính biến [EVT-113](timeline.md) (CH-04), Chiêu Kinh chi chiến [EVT-123](timeline.md) (CH-08).

### LOC-31 · Khai Hồn Đàn
Đàn tế giữa Chiêu Kinh, nơi đặt **Diêu Quang Bia gốc**, tấm duy nhất còn đủ các tầng văn tự. Mọi bản sao trên đại lục đều được tạc theo nó. Bia gốc đặt sau cửa đá, chỉ mở trong đêm Khai Hồn Đại Tế, mười năm một lần; ngày thường trẻ em Khai Hồn trước bản sao dưới chân đàn. Phần văn tự ẩn ở tầng thứ chín chỉ hiện ra khi có cộng minh với Nguyên Tâm ([EVT-112](timeline.md)).

### LOC-06 · Thiên Phong Sơn
Ngọn núi đá xám cao nhất phía bắc Trung Nguyên, gió quanh năm. Đây là trụ sở [SEC-01](../factions/SEC-01-thien-phong-kiem-cac.md), có 81 bậc **Kiếm Thê** và **Vấn Kiếm Đài** trên đỉnh. Tài nguyên: Phong Linh Thạch (dùng rèn kiếm hệ Phong), suối Thanh Tâm (hỗ trợ tu tâm pháp). Sinh vật: Phong Điêu, Ngân Vũ Hạc.

### LOC-09 · Vạn Tượng Thành
Thành tự do ở ngã tư bốn vùng, không thuộc Sắc Phong mà nộp thuế khoán cho Đại Chiêu. Đây là chợ hồn hoàn lớn nhất đại lục, có cả chợ đen. [SEC-08 Thiên Cơ Lâu](../factions/SEC-08-thien-co-lau.md) chi phối ngầm qua mạng lưới thương hội. Trường `controller: SEC-08` ở danh sách đầu file chỉ nghĩa là thành đặt tổng lâu và chịu ảnh hưởng chi phối của Lâu; không ai cai quản trực tiếp, thành vẫn là thành tự do (`kind: free_city`). Thành nổi tiếng với "Lâu Bảng" (bảng xếp hạng thiên tài và bảng truy nã) do Thiên Cơ Lâu công bố. Tháng bảy hằng năm thành mở **hội đấu giá Cổ Hoàn**, dịp hiếm hoi mọi thế lực ngồi chung một sảnh. NPC: [Mã Lục](../characters/npcs/CHR-602-ma-luc.md).

### LOC-32 · Ngọa Long Lĩnh
Dãy đồi rộng giữa Trung Nguyên và Vân Trạch, có nhiều **Linh Mạch** nhỏ nhưng không thế lực nào chiếm vì nằm trên ranh giới hai chính thể và từng là chiến địa trong Kiếp Hoàn Nguyên. Thổ phỉ và hồn thú cấp thấp hoạt động ở đây. **Đây là vùng ứng viên chính cho người chơi lập tông** (xem [sect-founding.md](../player-progression/sect-founding.md)).

---

## 4. Cốt Sơn (trung tâm)

### LOC-19 · Cốt Sơn Cấm Địa
Dãy núi xương trắng hóa thạch dài 400 dặm, là đại cốt của Nguyên Linh. Năng lượng hồn hỗn loạn khiến hồn kỹ dễ mất kiểm soát (−20% độ ổn định với hồn sư dưới R6). Theo Hội Thề Thập Nhị, không thế lực nào được xây dựng ở đây, ngoại trừ Thái Hằng Tông giữ nghi thức (Cộng Minh Đài, tới năm 1003, LOC-21) và Huyền Thuẫn Tông giữ cửa. Tài nguyên: **Cốt Tinh** (vật liệu luyện khí cao cấp, khai thác hạn chế), Triều Tinh sau mỗi Hồn Triều. Sinh vật: Cốt Ma (hồn thú dị biến do năng lượng hỗn loạn, mất Hồn Ngữ nên không giao tiếp được dù niên hạn cao, xem [world-rules §2.4](world-rules.md)).

### LOC-07 · Trấn Nhạc Sơn
Ngọn núi đá huyền vũ ở cửa bắc Cốt Sơn, trụ sở [SEC-06](../factions/SEC-06-huyen-thuan-tong.md). Trong lòng núi là **Thủ Cốt Điện**, nơi từng cất giữ Vô Danh Cốt (đến HL 1003). Bị tấn công trong [EVT-120](timeline.md) (CH-07).

### LOC-21 · Thái Hằng Di Chỉ
Tàn tích tông môn Thái Hằng trên sườn nam Cốt Sơn, bị liên quân diệt năm HL 1003 và thiêu năm HL 1004 (Phần Thư Lệnh, [EVT-014](timeline.md)). Nơi đây còn **Cộng Minh Đài** của tông môn, bệ đá mười một góc quanh một tâm đài (12 nút), nơi Thái Hằng đo nhịp và diễn tập nghi thức; lối vào Diêu Quang Mộng Cảnh nằm dưới đài. Nghi thức thật phải làm ở rìa Vực ([world-rules §1.4](world-rules.md)), nên năm 1003 Thái Hằng dựng một Cộng Minh Đài cùng khuôn ở rìa Vực (LOC-20); đài ấy vỡ trong Kiếp Hoàn Nguyên ([EVT-013](timeline.md)).

### LOC-20 · Vực Khởi Nguyên  *(vùng chưa khám phá)*
Vực sâu dưới lòng Cốt Sơn, nơi Nguyên Tâm nằm. Chưa ai xuống tới đáy mà trở về. Vào pha chí cực Hồn Triều, miệng vực mở ra như một giếng ánh sáng. Năm 1003, Cộng Minh Đài của nghi thức được dựng ở rìa vực này và vỡ trong Kiếp Hoàn Nguyên ([EVT-013](timeline.md)). Vô Danh Cốt kẹt ở thành vực từ HL 1003, đóng vai "nút chặn" tạm thời. Đây là địa điểm cao trào của [CH-10](../main-story/chapter-10.md).

### LOC-22 · Diêu Quang Mộng Cảnh
Bí cảnh là tàn ảnh ký ức của Diêu Quang. Nó chỉ mở khi có người mang cộng minh Nguyên Tâm (CH-09). Bên trong, thời gian và không gian tuân theo ký ức của bà chứ không theo vật lý.

---

### Cốt Mạch (mạng mạch ngầm từ Cốt Sơn)
Luật nền ở [world-rules §1.1](world-rules.md). Bốn mạch chính, đi từ Vực Khởi Nguyên (LOC-20) ra:

| Mạch | Hướng | Đi qua | Biểu hiện trên mặt đất |
|---|---|---|---|
| **Bắc Mạch** (mạch lớn nhất) | Bắc | Thiết Bích Quan (LOC-03) → Sương Khẩu (LOC-02) → eo Hàn Khẩu | Băng không tan, hồn thú băng tụ về. Năm 1720 mạch rò rỉ khiến eo đóng băng ngoài chu kỳ; năm 1983 tia Nguyên Tâm đi theo mạch này lên Sương Khẩu |
| **Tây Mạch** | Tây | Huyết Nham Hiệp (LOC-10) → Xích Sa Mạc (LOC-12) | Mỏ Tinh Thiết, đá nóng; nguồn vật liệu luyện khí của SEC-04 |
| **Nam Mạch** | Đông | Mãng Hoang (LOC-16/18) | Rừng già có niên hạn hồn thú cao bất thường: hồn thú sống trên mạch tăng niên hạn nhanh hơn nhiều so với tuổi thật |
| **Đông Mạch** | Nam, rồi vòng sang đông | Vân Trạch → Hồn Hải | Sương mù hồn lực, bí cảnh nổi |

Tên Nam Mạch, Đông Mạch là cách gọi cổ, giữ nguyên dù không khớp hướng trên bản đồ hiện nay (§0): Nam Mạch chạy sang phía đông tới Mãng Hoang, Đông Mạch xuống phía nam qua Vân Trạch rồi ra Hồn Hải ở phía đông.

Chỗ mạch lộ gần mặt đất gọi là **điểm triều**: trong Hồn Triều, tu luyện ở đó nhanh hơn +50% (theo [world-rules §1.2](world-rules.md)); ngoài Hồn Triều thì không có thưởng. Mỗi mạch thỉnh thoảng dâng cục bộ (**Mạch Triều**, 40–60 năm một lần mỗi mạch, xem [WE-11 §2.1](../side-stories/world-events/WE-11-thu-trieu.md)). Triều Tinh tích tụ ở chỗ các mạch giao nhau dưới Cốt Sơn. Đây là nguồn sinh Triều Tinh liên tục ngoài Hồn Triều ([divine-weapons §6](../systems/divine-weapons.md)).

## 5. Tây Lương

### LOC-30 · Lương Châu
Vương đô Tây Lương, thành ốc đảo bằng đá đỏ. Vương triều Thác Bạt phụ thuộc vào Đao Môn về quân sự, quan hệ "vua – tướng" vừa nương tựa vừa nghi kỵ.

### LOC-10 · Huyết Nham Hiệp
Hẻm núi đá đỏ sâu 600 trượng. Đây là trụ sở [SEC-02](../factions/SEC-02-huyet-nham-dao-mon.md) từ HL 1451, sau khi Đao Môn bị trục xuất khỏi Trung Nguyên ([EVT-019](timeline.md)). Bên trong có **Lò Huyết Nham** (dòng dung nham ngầm dùng tôi luyện thân thể) và **Bia Lưu Đày** khắc tên 312 đệ tử chết trên đường lưu vong.

### LOC-11 · Lạc Nhật Cổ Thành
Thành cổ vùi dưới cát, vốn là **phân đàn phía tây của Thái Hằng Tông**, bị chính đệ tử giữ thành nhấn xuống cát năm HL 1004 để khỏi bị đốt ([EVT-014](timeline.md)). Nó chỉ lộ ra khi gió Hồn Triều thổi bay lớp cát ([EVT-106](timeline.md)). Bên trong có cơ quan, tàn quyển Thái Hằng ([EVT-110](timeline.md)) và Cổ Hoàn. Đây là chiến trường của [CH-03](../main-story/chapter-03.md).

### LOC-12 · Xích Sa Mạc
Sa mạc đỏ rộng nhất đại lục, có bão cát mang hồn lực. Sinh vật: Sa Hạt (1 000–50 000 năm), Cuồng Lang Sa Mạc, Sa Long (truyền thuyết). Các bộ tộc du mục sống ở đây; [Hạ Hầu Liệt](../characters/protagonists/CHR-003-ha-hau-liet.md) xuất thân từ một bộ tộc như vậy.

### LOC-27 · Tinh Thiết Khoáng Mạch
Mạch quặng Tinh Thiết (vật liệu Bảo và Thánh khí) nằm giữa Huyết Nham Hiệp và Thiên Công Thành. Nơi này bị tranh chấp kéo dài giữa SEC-02 (cần nó cho kinh tế lưu vong) và SEC-04 (cần nó cho lò rèn). Đây là điểm nóng mặc định của sự kiện [WE-03](../side-stories/world-events/WE-03-tranh-doat-tai-nguyen.md).

### LOC-08 · Thiên Công Thành
Thành xây quanh miệng núi lửa đã ngủ ở biên giới Tây Lương – Trung Nguyên, trụ sở [SEC-04](../factions/SEC-04-thien-cong-lo-phu.md). Đây là thành trung lập: Hội Thề Thập Nhị cấm động binh trong thành. Tài nguyên: **Địa Hỏa** vĩnh cửu, các xưởng rèn, đấu giá binh khí. Nơi diễn ra [EVT-122](timeline.md) Hội Nghị Thiên Công (CH-08).

---

## 6. Vân Trạch

### LOC-14 · Vân Trạch Thành
Thủ phủ của liên minh 7 thành, xây trên 40 đảo nối bằng cầu. Đây là trụ sở của **Cẩm Tú Hội** ([Châu Cẩm](../characters/npcs/CHR-604-chau-cam.md)), thương hội lớn nhất buôn hồn hoàn và dược liệu.

### LOC-13 · Thanh Hà Cốc
Thung lũng sông xanh nhiều sương, trụ sở [SEC-07](../factions/SEC-07-thanh-ha-duoc-coc.md). Thung lũng có **Bách Thảo Viên** với hơn 3 000 loài linh dược và **Độc Đầm** cách ly. Tài nguyên: linh dược, độc vật, bùn Thanh Hà (luyện đan).

### LOC-15 · Vọng Nguyệt Hồ
Hồ lớn, giữa hồ có đảo **Huyền Âm**, trụ sở [SEC-09](../factions/SEC-09-huyen-am-cac.md). Mặt hồ khuếch đại âm thanh mang hồn lực vào đêm trăng tròn. Tài nguyên: Nguyệt Ngọc, tơ Băng Tằm (dây đàn).

### LOC-26 · Mê Vụ Trạch
Đầm lầy sương độc phía tây nam, sương mù làm loạn cảm giác hồn lực. **Vô Tướng Điện**, tổng đàn bí mật của [FAC-02](../factions/FAC-02-hoan-nguyen-giao.md), ẩn ở đây. Vị trí bị lộ ở CH-08.

### LOC-28 · Bách Thảo Nguyên
Thảo nguyên linh dược giáp Mãng Hoang Lâm. SEC-07 muốn mở rộng vườn thuốc; SEC-05 và Thú Đình coi đây là vùng đệm của hồn thú ăn cỏ. Hai bên **cạnh tranh tài nguyên**.

### LOC-29 · Thanh Khê Trấn
Trấn chợ trong vùng đệm Mãng Hoang, cách Vạn Linh Cốc nửa ngày đường, nơi linh thú thồ hàng đi chung lối với người. Khách phía người của Hội nghị Vạn Linh trọ ở đây. Nơi xảy ra thảm sát hồn thú bị vu cho loài người ([EVT-114](timeline.md), CH-05).

---

## 7. Mãng Hoang

### LOC-16 · Mãng Hoang Lâm
Rừng nguyên sinh chiếm 1/4 diện tích đại lục, thuộc lãnh địa [FAC-03](../factions/FAC-03-mang-hoang-thu-dinh.md). Rừng chia ba vòng: **ngoại vi** (vùng săn được phép, hồn thú ≤1 000 năm), **trung vực** (cấm săn, 1 000–9 999 năm), **thâm vực** (hồn thú cổ, Thú Đình; nằm trên Nam Mạch nên hồn thú ở đây có niên hạn cao hơn tuổi thật rất nhiều). Tài nguyên: gần như mọi loại hồn hoàn hệ Thú/Mộc, Cổ Mộc Linh Quả.

### LOC-17 · Vạn Linh Cốc
Thung lũng ở rìa rừng, trụ sở [SEC-05](../factions/SEC-05-van-linh-ngu-thu-coc.md), đồng thời là "sứ quán" giữa người và Thú Đình. Có **Ước Thạch**, tảng đá khắc Ước Mãng Hoang.

### LOC-18 · Cổ Mộc Đình
Một cây cổ thụ rộng như thành ở thâm vực. Đây là nơi họp của các hồn thú từ 50 000 năm tu trở lên. Loài người chỉ đến được nếu được mời.

---

## 8. Ngoại Vực *(phác thảo – dành cho mở rộng)*

### LOC-23 · Bắc Minh Châu
Đại lục băng phía bắc. Người Huyền Châu chỉ biết nó qua các đợt hồn thú băng tràn sang. Có truyền thuyết về "Băng Tộc", một nhóm người sống cùng hồn thú băng mà không săn hoàn. **Móc nối mở rộng:** có thể có Diêu Quang Bia thứ hai.

### LOC-24 · Nam Viêm Chư Đảo
Quần đảo núi lửa phía nam, giao thương hạn chế với Vân Trạch. Dân đảo có võ hồn hệ Hỏa và Thủy chiếm đa số, tổ chức theo thị tộc biển. **Móc nối mở rộng:** nguồn gốc của một số Cổ Hoàn hệ Hỏa trôi dạt về Vân Trạch.

### LOC-25 · Hồn Hải  *(chưa khám phá)*
Đại dương phía đông, nơi được cho là tàn dư của Hồn Hải nguyên thủy. Tàu bè đi quá 3 ngày đường đều mất phương hướng hồn lực. **Móc nối mở rộng:** nguồn gốc thật của Hồn Triều có thể không chỉ ở Nguyên Tâm.

---

## 9. Bảng tổng hợp vùng kiểm soát theo tông môn

| Thế lực | Trụ sở | Lãnh địa / ảnh hưởng | Tranh chấp |
|---|---|---|---|
| SEC-01 | LOC-06 | Bắc Trung Nguyên | – |
| SEC-02 | LOC-10 | Tây Lương (thực quyền quân sự) | LOC-27 với SEC-04 |
| SEC-03 | LOC-03 | Bắc Cương | – |
| SEC-04 | LOC-08 | Thành trung lập | LOC-27 với SEC-02 |
| SEC-05 | LOC-17 | Vùng đệm Mãng Hoang | LOC-28 với SEC-07 |
| SEC-06 | LOC-07 | Cửa Cốt Sơn | – |
| SEC-07 | LOC-13 | Vân Trạch đông | LOC-28 với SEC-05 |
| SEC-08 | LOC-09 | Mạng lưới ngầm khắp đại lục | – |
| SEC-09 | LOC-15 | Vân Trạch tây | – |
| FAC-01 | LOC-05 | Trung Nguyên + Bắc Cương | Thần quyền với mọi tông (Sắc Phong) |
| FAC-02 | LOC-26 | Ẩn | – |
| FAC-03 | LOC-18 | LOC-16 | Ranh giới săn với loài người |

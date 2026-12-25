# THỜI GIAN THẾ GIỚI

> Nguồn duy nhất cho mô hình thời gian, tỉ lệ thời gian thế giới ↔ giờ chơi và quy tắc instance khi có nhiều người chơi ([README §7 – A2](../README.md)). Các file khác chỉ ghi thời hạn bằng **thời gian thế giới** (ngày, tháng, năm HL) và link về đây. Muốn đổi nhịp game thì sửa hệ số ở file này, không sửa thời hạn ở file khác.

## 1. Mô hình mặc định: single-player, thời gian trôi theo hành động

Đồng hồ thế giới (lịch HL) **chỉ chạy khi người chơi làm một hoạt động tốn thời gian**. Chiến đấu, hội thoại, giao dịch, quản lý tông môn trên menu không làm qua ngày. Khi người chơi đứng yên, thế giới đứng yên.

| Hoạt động | Ngày thế giới | Ghi chú |
|---|---|---|
| Di chuyển | 1 ngày / 1 ngày đường | Ngựa tốt, thuyền xuôi dòng ×0,5. Bán kính kiểm soát của tông tính bằng ngày đường ([sect-development §4](sect-development.md)) |
| Săn hồn hoàn (tìm dấu vết + giao chiến) | trăm năm 2 · nghìn năm 4 · vạn năm 8–12 · ≥ 10 vạn năm 20–40 | Hồn hoàn tan sau 6 giờ nếu không cất hạp ([character-switching §5](character-switching.md)), nên săn và hấp thụ thường liền nhau |
| Hấp thụ hồn hoàn | 1 (trăm năm) … 7 (vạn năm trở lên) | Mức thường gặp theo niên hạn. Mức tối thiểu của mọi vòng là 1 ngày ([soul-rings §5](../systems/soul-rings.md)), như các cảnh hấp thụ ở CH-02 và CH-03 |
| Nhiệm vụ tông, nhiệm vụ phụ | 2–10 | Ghi trong từng nhiệm vụ |
| Một lượt vào bí cảnh | 3–15 | Bí cảnh có thời hạn mở riêng tính bằng tick ([WE-01](../side-stories/world-events/WE-01-bi-canh-xuat-hien.md)) |
| Bế quan | người chơi chọn: 7 ngày … 10 năm | Tua nhanh (§2). Nhân vật bế quan nhận đủ tốc độ tu luyện của nhân vật được điều khiển, không bị giảm như chế độ Tự quản ([character-switching §2](character-switching.md)) |
| Nghỉ, chờ | người chơi chọn số ngày | Tua nhanh như bế quan nhưng không có thưởng tu luyện của trận pháp bế quan |
| Xây công trình, nghiên cứu công pháp, nuôi mạch, nuôi Linh Điền | chạy nền theo đồng hồ | Không tự tiêu thời gian của người chơi. Người chơi làm việc khác hoặc bế quan để chờ |

## 2. Quy đổi tham chiếu

| Chế độ | Tỉ lệ | Ví dụ |
|---|---|---|
| **Chơi chủ động** | trung bình **1 giờ chơi ≈ 1 tháng thế giới** | Một giờ điển hình: đi 6 ngày đường, một chuyến săn hoàn nghìn năm (4 + 3 ngày hấp thụ), hai nhiệm vụ tông (khoảng 12 ngày), cộng chiến đấu và hội thoại không tốn ngày |
| **Tua nhanh** (bế quan, chờ) | khoảng **2 phút chơi / 1 năm thế giới** | Gồm màn hình báo cáo tick gộp. Mỗi tick vẫn chạy đầy đủ mô phỏng (§3) |

**Dừng tua.** Bế quan hoặc chờ bị ngắt khi:
- tông người chơi bị tuyên chiến, bị tấn công hoặc có đệ tử chân truyền/trưởng lão phản bội ([WE-07](../side-stories/world-events/WE-07-chien-tranh-the-luc.md), [WE-09](../side-stories/world-events/WE-09-phan-boi.md));
- một sự kiện động có người chơi là bên liên quan trực tiếp được sinh ra;
- Hồn Triều đổi pha;
- đồng hồ chạm mốc chương (§4).

Người chơi chọn xử lý, hoặc tiếp tục tua và để sự kiện giải quyết theo mô phỏng mặc định ([world-events/README §4](../side-stories/world-events/README.md)).

Đây là số để cân chỉnh. Nhóm gameplay có thể đổi hai tỉ lệ trên mà không phải sửa các file khác.

## 3. Tick tháng

- Mỗi lần đồng hồ đi qua ranh giới một tháng, mô phỏng thế giới chạy **một tick** ([world-events/README §2](../side-stories/world-events/README.md)). Bế quan 5 năm là 60 tick liên tiếp.
- Các nhân vật khác của cùng tài khoản hành động trong tick theo chế độ Kịch bản hoặc Tự quản ([character-switching §2](character-switching.md)).
- Thời hạn sự kiện (thường 1–3 tick) tính theo đồng hồ này. Người chơi bế quan dài có thể lỡ sự kiện không liên quan tới mình; sự kiện liên quan trực tiếp thì dừng tua (§2).

## 4. Đồng hồ trong giai đoạn cốt truyện chính (HL 1998.03 – 2001.06)

Mỗi chương có `period` trong frontmatter ([chương 1](../main-story/chapter-01.md) … [chương 10](../main-story/chapter-10.md)). Đồng hồ thế giới bị kẹp theo các mốc đó:

1. **Trong một chương**, hoạt động tự do tiêu ngày như §1 nhưng không vượt `period.to` của chương. Chạm mốc thì các hoạt động dài (bế quan quá 7 ngày, chuyến đi xa) bị khóa cho tới khi chương kết thúc.
2. **Giữa hai chương** (ví dụ HL 1999.11–12, giữa CH-07 và CH-08) là khoảng tự do, chơi như thế giới mở. Đồng hồ không vượt `period.from` của chương kế tiếp. Khi chạm mốc, chỉ các hoạt động không tốn ngày còn mở cho tới khi người chơi vào chương.
3. **Để thế giới tự diễn:** người chơi có thể cho đồng hồ đi qua một chương chưa chơi. Chương đó chạy theo canon và lựa chọn mặc định (chế độ Kịch bản, [story-overview §8.3](../main-story/story-overview.md)). Về sau vẫn chơi lại được ở dạng **Hồi Ức**, nhưng không đổi trạng thái thế giới.
4. **Chương song song giữa hai điểm đồng bộ** (CH-05, CH-06, CH-07; [character-switching §3](character-switching.md)) chơi theo thứ tự tùy ý. Khi chơi chương nào, đồng hồ hiển thị theo `period` của chương đó. Phần thế giới mở (tick, sự kiện động, tông người chơi) dừng ở `period.from` của chương sớm nhất chưa hoàn tất và chỉ chạy tiếp khi các chương trước đó đã xong. Mọi sự kiện động đều có khóa kịch bản cho HL 1998–2001, nên phần thế giới chạy sau vẫn khớp kết quả chương.
5. Nhân vật tự tạo dùng chung đồng hồ này. Trước Tân Ước chỉ có khoảng 39 tháng thế giới. Vì vậy lập tông trước HL 2001 gần như không khả thi ([sect-founding §9](sect-founding.md)).

Sau CH-10 (Tân Ước Kỷ), đồng hồ chạy hoàn toàn theo §1–3.

## 5. Máy chủ nhiều người (tùy chọn)

### 5.1. Cốt truyện chính chạy trong instance riêng
- CH-01 → CH-10 (HL 1998–2001) chạy trong **instance riêng** của từng người chơi, với đồng hồ theo hành động như §1–4. Người vào máy chủ muộn vẫn chơi đủ mười chương.
- Lựa chọn trong instance (các biến thể cho phép ở [story-overview §8.3](../main-story/story-overview.md)) chỉ có hiệu lực trong instance đó.

### 5.2. Thế giới mở dùng chung bắt đầu từ Tân Ước Kỷ
- Thế giới chung bắt đầu từ HL 2001.07 khi mở máy chủ. Trạng thái khởi đầu là kết cục canon của CH-10 với lựa chọn mặc định.
- Đồng hồ máy chủ chạy **cố định**, không tua được: mặc định **1 tick tháng = 4 giờ thực** (1 năm tick ≈ 2 ngày thực). Tick chỉ đo tiến độ cá nhân và tông người chơi; trạng thái thế giới và tuổi NPC có tên chạy theo một lịch chậm hơn, xem §5.4.
- **Bế quan ngoại tuyến:** nhân vật đăng xuất trong trạng thái bế quan tu luyện theo tick máy chủ với tốc độ của nhân vật được điều khiển, nhưng không làm việc gì khác.
- Thời hạn cá nhân đổi ra giờ thực theo tỉ lệ máy chủ. Ví dụ 30 ngày chờ gia nhập tông ≈ 4 giờ thực.

### 5.3. Đồng bộ khi xong cốt truyện
1. Nhân vật tự tạo kết thúc instance (xong CH-10, hoặc đồng hồ instance chạm HL 2001.06) thì chuyển sang thế giới chung **ở ngày hiện tại của máy chủ**.
   - Giữ nguyên Lớp 1 sức mạnh ([sect-switching §1](sect-switching.md)), Tư khí (tối đa Thánh-3) và danh mục kiến thức tài khoản.
   - Danh vọng với từng thế lực được kẹp trong khoảng −60 … +60, để không mang lợi thế cực đoan từ instance sang.
   - Tuổi giữ nguyên; năm sinh được dời theo ngày máy chủ.
2. Tông lập trong instance không sang thế giới chung, vì Linh Mạch đó không tồn tại ở đây. Người sáng lập nhận lại tài nguyên lập tông dưới dạng vật phẩm để lập lại ([sect-founding](sect-founding.md)).
3. Bốn nhân vật chính và mọi NPC có tên thuộc về máy chủ, ở trạng thái canon. Người chơi không mang nhân vật chính sang thế giới chung. Muốn chơi tiếp nhân vật chính sau CH-10 thì dùng **thế giới riêng**, tức bản lưu single-player chạy tiếp ([character-switching §7](character-switching.md)).
4. Lựa chọn trong instance không ghi vào Biên Niên chung. Chúng nằm trong hồ sơ cá nhân và có thể được NPC nhắc tới dưới dạng "nghe đồn".
5. Quy tắc chống khai thác sự kiện động trên máy chủ chung nằm ở [world-events/README §8](../side-stories/world-events/README.md).

### 5.4. Hai lịch trên máy chủ chung: tick và Niên Lịch
Nếu mọi thứ chạy theo tick 4 giờ thực, thoái triều sau 2001 chỉ kéo dài khoảng 5 ngày thực và NPC có tên chết già sau vài tháng vận hành, trong khi người chơi cần nhiều năm tick để lên R6 lập tông. Vì vậy máy chủ chung tách hai lịch:

| Lịch | Nhịp | Những gì chạy theo lịch này |
|---|---|---|
| **Tick** | 1 tháng = 4 giờ thực (§5.2) | Tu luyện và đột phá của nhân vật người chơi và đệ tử NPC do người chơi quản lý, bế quan ngoại tuyến, thời hạn cá nhân và tông người chơi (chờ gia nhập, xây công trình, nghiên cứu, nuôi mạch, chiến tranh, bảo hộ Tân Lập Phái), sự kiện động cấp vùng ([world-events/README §2](../side-stories/world-events/README.md)), tuổi nhân vật người chơi và đệ tử NPC do người chơi quản lý |
| **Niên Lịch** | 1 năm HL = 30 ngày thực (chậm hơn tick 15 lần) | Năm HL hiển thị trên máy chủ, pha Hồn Triều (thoái triều 2001–2003 kéo dài khoảng 1,5–2 tháng thực), Mạch Triều, đại hội Thập Nhị Hội, đấu giá Triều Tinh theo quý ([divine-weapons §6](../systems/divine-weapons.md)), tuổi, tuổi thọ, tu luyện và đột phá ([WE-08](../side-stories/world-events/WE-08-nhan-vat-dot-pha.md)) của NPC có tên; xét cấp ([sect-development §1.1](sect-development.md)), đệ tử nền và người đứng đầu của chín tông canon và ba thế lực |

- NPC có tên tu luyện và già đi cùng một lịch, nên không tiến nhanh gấp 15 lần so với tuổi. Mốc năm HL trong ví dụ WE (ví dụ Mạnh Kình lên R5-T9 khoảng HL 2006–2007 ở WE-08) là năm Niên Lịch, tức khoảng 5 tháng thực sau khi mở máy chủ.
- Một NPC có tên R5 60 tuổi còn khoảng 60 năm thọ, tức khoảng 5 năm vận hành. Người vào máy chủ năm đầu và năm thứ ba vẫn gặp cùng một thế hệ trưởng lão.
- Tuổi nhân vật người chơi tăng theo tick vì gắn với tu luyện: lên R6 sau 14 năm tick thì cũng già thêm 14 tuổi, và chết già theo tuổi thọ cảnh giới như mọi người. Bảng tuổi tối thiểu ở [cultivation-realms §4.4](../systems/cultivation-realms.md) chỉ dùng để kiểm hồ sơ nhân vật canon và NPC, không chặn nhân vật người chơi: họ tu luyện chủ động, có Truyền Thừa và Mạch Triều nên được phép lên sớm hơn.
- Hồn Triều kế tiếp (chí cực ≈ HL 2999) không tới trong vòng đời thường của một máy chủ. Nội dung theo chu kỳ dùng Mạch Triều ([WE-11 §2.1](../side-stories/world-events/WE-11-thu-trieu.md)).
- Hai lịch chỉ áp dụng cho máy chủ chung. Single-player và instance cốt truyện dùng một đồng hồ duy nhất (§1–4).

## 6. Bảng quy đổi các thời hạn hiện có

Ước tính cho single-player. "Chủ động" là nếu người chơi lấp thời gian đó bằng hoạt động; "Tua" là nếu bế quan hoặc chờ. Cột máy chủ chung dùng tỉ lệ §5.2.

| Thời hạn | Nguồn | Thời gian thế giới | Chủ động | Tua | Máy chủ chung | Đánh giá |
|---|---|---|---|---|---|---|
| Chờ gia nhập tông mới | [sect-switching §5](sect-switching.md) | 30 ngày | ~1 giờ | ~10 giây | ~4 giờ thực | Ổn |
| Hồi phục chiến lực sau Xuất Sư (ví dụ mẫu) | [sect-switching §6](sect-switching.md) | ~3 tháng | ~3 giờ | không tua được: cần kiếm cống hiến | ~12 giờ thực | Ổn |
| Đổi tông tối đa 1 lần / năm (kể cả quay lại tông cũ) | [sect-switching §9](sect-switching.md) | 12 tháng | ~12 giờ | ~2 phút | ~2 ngày thực | Ổn |
| Đổi Chuyển Hóa Ấn lấy Tư khí ở SEC-04 tối đa 1 lần / 5 năm | [sect-switching §4](sect-switching.md) | 5 năm | ~60 giờ | ~10 phút | ~10 ngày thực | Ổn: chỉ là trần chống lặp, không chặn tiến trình |
| Gom tài nguyên lập tông | [sect-founding §10](sect-founding.md) | 4–8 tháng | 4–8 giờ, song song với tu luyện | – | 16–32 giờ thực | Ổn |
| Lập Tông Thử Thách / thử lại | [sect-founding §6](sect-founding.md) | 30 ngày / 90 ngày | ~1–1,5 giờ (ba thử thách là nội dung chủ động) / ~3 giờ | thử lại: ~30 giây | 4 / 12 giờ thực | Ổn |
| Xây công trình (5 ngày × cấp²) | [sect-development §2](sect-development.md) | cấp 1: 5 ngày · cấp 4: 80 ngày · cấp 6: 180 ngày | chạy nền | ~1 phút cho cấp 6 | tối đa ~1 ngày thực | Ổn |
| Nghiên cứu bí truyền bậc 1 / 2 / 3 | [sect-development §3](sect-development.md) | 6 / 12 / 24 tháng | chạy nền | 1–4 phút | 1–4 ngày thực | Ổn |
| Nâng mạch, nuôi mạch | [sect-development §4](sect-development.md) | 1 / 2 / 5 năm | chạy nền | 2–10 phút | 2–10 ngày thực | Ổn |
| Thượng Tông → Thánh Tông (Đại Điện 6, rồi Hộ Tông Đại Trận 6, rồi nuôi Thánh Mạch) | [sect-development §4](sect-development.md) | 180 + 180 ngày + 5 năm ≈ 6 năm, chưa tính thời gian gom 10 Triều Tinh | chạy nền | ~12 phút | ~12 ngày thực | Khả thi; nút cổ chai là Triều Tinh qua đấu giá, có chủ đích |
| Bảo hộ Tân Lập Phái | [sect-development §7.5](sect-development.md) | 2 năm | ~24 giờ | ~4 phút | ~4 ngày thực | Ổn |
| Chiến tranh tối đa | [sect-development §7.3](sect-development.md) | 90 ngày | ~3 giờ | – (dừng tua) | ~12 giờ thực | Ổn |
| Hạ cấp tông (dưới 6/9 tiêu chí liên tục) | [sect-development §1.1](sect-development.md) | 6 tháng | – | – | ~1 ngày thực | Ổn |
| Đệ tử NPC thức tỉnh → R4 / → R6 | [disciple-management §4.1](disciple-management.md) | ~15 năm / ~42 năm | chạy nền | 30 phút / 85 phút nếu chỉ ngồi chờ | 30 / 84 ngày thực | Chậm nếu tự đào tạo từ đầu. Tông mới lấy người R4+/R6+ qua chiêu mộ (Xuất Sư, tán tu, [WE-04](../side-stories/world-events/WE-04-thien-tai-xuat-the.md)). Chấp nhận được |
| Nhân vật chính từ R4-T6…R5-T5 (cuối CH-10) → R6 để lập tông | ước tính, theo `realm_end` | Liệt (R5-T5) ~3–4 năm; Tần Mặc, Thanh Y, Chiêu Nguyệt (R4-T6…T8) ~6–8 năm | ~9–12 giờ / ~18–24 giờ nếu chủ động 25% thời gian | phần còn lại ~5 / ~10 phút | ~1 / ~2 tuần thực | **Khả thi**: lập tông khoảng 15–20 giờ chơi sau CH-10 với Liệt, 25–30 giờ với ba người còn lại |
| Nhân vật tự tạo R1 → R6 | ước tính | ~12–18 năm | ~36–54 giờ nếu chủ động 25% thời gian | phần còn lại ~20–30 phút | ~3,5–5 tuần thực | **Khả thi**: lập tông khoảng 45–60 giờ chơi. Nhân vật tự tạo thứ hai có Truyền Thừa ×2 ([character-switching §6](character-switching.md)), nhanh hơn khoảng 30% (nhân vật cao nhất ở R6) tới một nửa (từ R7) |
| Tông chủ R6-T5 → R8 (đủ tiêu chí ① của Đại Tông và dùng được Ngụy Thần Binh) | ước tính | ~20–25 năm | ~60–75 giờ nếu chủ động 25% thời gian | ~40 phút | ~6–7 tuần thực | Mục tiêu cuối game, hợp lý |
| Hôn ước tới hôn lễ / con cái | [WE-12](../side-stories/world-events/WE-12-lien-hon-hon-uoc.md) | 1–5 năm / ≥ 2 năm | chạy nền | – | – | Ổn |
| Cốt truyện chính | CH-01 → CH-10 | 39 tháng | ~35–45 giờ (chương + khoảng tự do) | khoảng tự do tua được | instance | Ổn |
| Hồn Triều kế tiếp | [world-rules §1.2](../world/world-rules.md) | ≈ 998 năm (chí cực ≈ HL 2999) | – | – | theo Niên Lịch (§5.4): ngoài vòng đời máy chủ | Không phải mục tiêu của một nhân vật. Nội dung theo trục thời gian gần dùng Mạch Triều ([WE-11 §2.1](../side-stories/world-events/WE-11-thu-trieu.md)) |

**Cơ sở ước tính tu luyện của người chơi.**
- Nhân vật được điều khiển tu luyện gấp đôi chế độ Tự quản ([character-switching §2](character-switching.md)). Tự quản dùng tốc độ cơ bản như NPC trong bảng [disciple-management §4.1](disciple-management.md).
- Cộng thêm các hệ số: Hồn Căn tối thiểu Lương ([character-switching §1](character-switching.md)), công pháp Địa/Thiên/bí truyền, Linh Mạch và Tu Luyện Tràng của tông, cơ duyên trong Hồn Triều. Tổng lại khoảng ×3 so với NPC trung bình.
- Đây là ước tính cần kiểm bằng mô phỏng (§7).

**Kết luận về tính khả thi.** Không thời hạn nào hiện có làm game không khả thi. Những thời hạn dài (tu luyện R6+, nuôi mạch, đào tạo đệ tử) đều chạy nền và tua được. Thời gian chơi thật tập trung vào nội dung chủ động: săn hoàn, quan ải, nhiệm vụ, sự kiện.

## 7. Vấn đề mở
- Hệ số ×3 cho tốc độ tu luyện của người chơi và tỉ lệ 1 giờ ≈ 1 tháng cần kiểm bằng mô phỏng. Nếu chơi thử cho thấy người chơi R6 quá sớm, giảm thưởng điều khiển hoặc tăng phần thời gian bắt buộc chủ động (săn hồn hoàn, quan ải). Không giảm các thời hạn ở file khác.
- Máy chủ chung: tỉ lệ Niên Lịch 1 năm = 30 ngày thực (§5.4) là số cân chỉnh. Nếu nhà vận hành muốn thế hệ NPC đổi nhanh hơn, tăng nhịp Niên Lịch; không đổi nhịp tick, vì tick quyết định thời gian lên R6 lập tông.

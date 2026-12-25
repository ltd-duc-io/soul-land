---
id: WE-05
type: world-event
name: "Thế lực bị tiêu diệt"
category: conflict
trigger: "Kết thúc WE-07 với mục tiêu 'tiêu diệt' thành công, HOẶC sụp đổ nội bộ (tông chủ chết không kế vị VÀ Trung thành trung bình < 30; hoặc mất Linh Mạch chính hay còn < 3 đệ tử quá 6 tick), HOẶC thảm họa (WE-11) phá trụ sở và không tái thiết trong 6 tick"
frequency: "Hiếm: phụ thuộc kết quả sự kiện khác; ước tính 0–2 lần mỗi năm thế giới trên toàn đại lục, chủ yếu với Dã Tông và tông nhỏ"
factions: [FAC-02, SEC-01, SEC-06, FAC-01]
locations: [LOC-21, LOC-32, LOC-02]
related_events: [EVT-013, EVT-101]
chapters: [CH-01]
---

# WE-05 · Thế lực bị tiêu diệt

## 1. Mô tả
Một thế lực chấm dứt tồn tại. Đây là sự kiện `major` trong Biên Niên. Thế giới không xóa thế lực đó; nó để lại **di sản**: đệ tử tán lạc, tàn tích, công pháp thất truyền, mối thù. Mẫu lịch sử: Thái Hằng Tông ([EVT-013](../../world/timeline.md)), di sản là Hoàn Nguyên Giáo và Thiên Cơ Lâu.

## 2. Điều kiện chi tiết
| Đường dẫn | Điều kiện |
|---|---|
| Bị tiêu diệt trong chiến tranh | Mục tiêu WE-07 = tiêu diệt; quan hệ ≤ −80; nạn nhân ≤ cấp kẻ tấn công; nạn nhân **không** đứng tên sở hữu Nguyên Cốt ([sect-development §7.3](../../player-progression/sect-development.md)) |
| Sụp đổ nội bộ | Tông chủ chết không kế vị + Trung thành trung bình < 30, hoặc mất Linh Mạch chính hay còn < 3 đệ tử quá 6 tick → đệ tử tan rã trong 3 tick |
| Thảm họa | Thú triều hoặc sụp Linh Mạch phá trụ sở và tông không tái thiết trong 6 tick |

**Thế lực giữ Nguyên Cốt** (sau Tân Ước, [divine-weapons §5.1](../../systems/divine-weapons.md)) không thể là nạn nhân của đường dẫn "chiến tranh". Nó chỉ có thể sụp đổ qua đường nội bộ hoặc thảm họa, và khi đó áp bước 0 ở §3.

## 3. Diễn biến mặc định
0. **Nếu thế lực đứng tên một Nguyên Cốt:** cốt về Thập Nhị Hội giữ hộ (nghi lễ của Hội, [divine-weapons §1.1](../../systems/divine-weapons.md)). Người giữ cốt còn sống vẫn giữ liên kết nhưng thuộc quyền Hội cho tới khi Hội bỏ phiếu chọn thế lực đứng tên mới; không bên nào nhận cốt làm chiến lợi phẩm. Thủ tục:
   - **Thời hạn:** Hội phải chọn xong trong 10 năm, và luôn trước khi tiền triệu kỳ Hồn Triều kế tiếp xuất hiện, để người giữ mới kịp đồng nhịp. Quá hạn mà chưa chọn được thì cốt ở lại với Hội như D11, D12 (giữ hộ, chỉ trao cho người được bầu trong kỳ nghi thức).
   - **Ứng viên:** thế lực được Thập Nhị Hội ghi danh ([sect-founding](../../player-progression/sect-founding.md)), cấp Đại Tông trở lên, chưa đứng tên Nguyên Cốt nào, và không dính líu tới sự sụp đổ của thế lực cũ. Thế lực kế thừa trực tiếp (do đệ tử của tông cũ lập ra) được ưu tiên.
   - **Phiếu:** ≥ 8/12 ghế, như với người giữ D11 ([divine-weapons §5.2](../../systems/divine-weapons.md)). Thế lực ứng viên không được bỏ phiếu cho chính mình.
   - Vì vậy tông người chơi chỉ có cốt theo đường này khi đã là Đại Tông được Hội ghi danh và được đa số Hội tín nhiệm; gây ra sự sụp đổ để đoạt cốt thì mất tư cách vĩnh viễn.
1. Trụ sở bị chiếm hoặc bỏ hoang → thành **tàn tích** (có thể sinh [WE-01](WE-01-bi-canh-xuat-hien.md) nhiều năm sau).
2. Đệ tử: 40% thành tán tu, 30% gia nhập tông thắng (nếu bị diệt bởi chiến tranh) và các tông lân cận, mỗi tông tối đa 20% (trần lợi ích ở §8), 20% gia nhập tông đồng minh cũ, 10% lập **thế lực báo thù** (Tham vọng cao, cờ "oán hận").
3. Tàng Kinh Các: nếu không có trưởng lão Tàng Kinh sao lưu, bí truyền **thất truyền** → nguồn cho [WE-10](WE-10-bi-mat-lich-su-he-lo.md) về sau.
4. Tông khố: 20% cho bên thắng, phần còn lại tản mát (phần thưởng cho người nhặt).
5. Quan hệ: mọi đồng minh của tông bị diệt −30 với kẻ tiêu diệt; gốc thù dịch về −40 vĩnh viễn (thù nhiều thế hệ).

## 4. Người chơi can thiệp
| Hành động | Kết quả |
|---|---|
| Cứu viện (trước khi diệt) | Tham gia phòng thủ; có thể lật kết quả WE-07 |
| Cứu người khi diệt | Thu nhận đệ tử tán lạc (Gắn bó cao) cho tông mình |
| Cứu Tàng Kinh Các | Giữ bản sao bí truyền. Trả cho người sống sót (họ có thể tái lập tông → [WE-06](WE-06-tong-mon-moi-thanh-lap.md)) hoặc giữ làm tài liệu nghiên cứu (bị coi là "trộm di sản", −20 với người sống sót) |
| Đứng về kẻ tiêu diệt | Chia chiến lợi phẩm; quan hệ với đồng minh nạn nhân −30 |
| Tái thiết (tông người chơi) | Chiếm Linh Mạch bỏ hoang, có thể kế thừa danh nghĩa nếu người sống sót đồng ý |

## 5. Hệ quả lên thế giới
- Bản đồ: lãnh địa trống → mở cho WE-03, WE-06.
- Biên Niên `major`; NPC nhắc tới trong nhiều năm.
- Mối thù nhiều thế hệ được ghi vào [faction-relationships §4](../../relationships/faction-relationships.md) (bản động).

## 6. Ví dụ kịch bản
**Canon:** Thảm sát Sương Khẩu ([EVT-101](../../world/timeline.md)) là phiên bản cấp làng: hai phần ba dân chết, một phần người sống sót về Thiết Bích Quan, số còn lại cùng Hà Bà dựng lại làng thành tiền đồn.
**Động (HL 2005):** "Hắc Phong Trại", một Dã Tông trên Ngọa Long Lĩnh chuyên cướp đoàn buôn, bị liên quân Vân Trạch tiêu diệt. Trại vốn là đám thổ phỉ hụt mộ kiếm năm 2002 ([WE-01 §7](WE-01-bi-canh-xuat-hien.md)). Chúng lớn nhanh vì có kẻ lạ cho tiền và dạy công pháp, đổi lại trại phải cất giúp mấy rương sổ sách. Người chơi có thể cứu đám đệ tử trẻ bị ép theo trại (Gắn bó cao), hoặc lần ra kẻ lạ ấy là tàn dư Hoàn Nguyên Giáo, và các rương là sổ sách của một phân đàn cũ (mở WE-10).

## 7. Ràng buộc
- **Khóa vĩnh viễn (sau Tân Ước):** thế lực giữ Nguyên Cốt không thể bị tiêu diệt bằng chiến tranh; nếu tự sụp đổ thì cốt về Thập Nhị Hội ([divine-weapons §5.1](../../systems/divine-weapons.md)).
- **Khóa kịch bản:** trong HL 1998–2001 không tông/thế lực có file nào bị tiêu diệt. FAC-02 chỉ suy tàn sau CH-10 (đã mất giáo chủ và Diệt Hồn Liêm). Tàn dư Giáo về sau chỉ là thế lực nhỏ, nhóm thù địch cấp thấp.
- Tông người chơi Tân Lập Phái không thể là nạn nhân của đường dẫn "chiến tranh" trong 2 năm đầu hoặc tới khi lên Tiểu Tông, tùy điều kiện nào đến trước ([sect-development §7.5](../../player-progression/sect-development.md)).
- Người chơi không mất Lớp 1 sức mạnh khi tông của mình bị diệt ([sect-switching §1](../../player-progression/sect-switching.md)).

## 8. Chống khai thác
Theo [README §8.1](README.md). Mục tiêu: không diệt tông để vơ đệ tử, tông khố và lãnh địa.
- **Cooldown:** một thế lực là kẻ tiêu diệt trong tối đa 1 WE-05 (đường dẫn chiến tranh) mỗi 10 năm thế giới. Tàn tích sinh [WE-01](WE-01-bi-canh-xuat-hien.md) sớm nhất 20 năm sau khi tông bị diệt.
- **Trần lợi ích:** mỗi tông thu nhận tối đa 20% số đệ tử tán lạc; mỗi nhân vật nhặt tối đa 5% tông khố gốc trong phần tản mát; bên thắng vẫn giữ trần 20% ở §3 bước 4.
- **Cờ `player_caused`:** tông bị diệt hay sụp đổ vì hành động của người chơi (khiêu khích chiến tranh, phá Linh Mạch, ám sát tông chủ để gây sụp đổ nội bộ) thì tông người chơi không được hưởng thưởng "cứu người", "cứu Tàng Kinh Các", không được kế thừa danh nghĩa, và đệ tử tán lạc mang cờ "oán hận" với tông người chơi. Tông do nhân vật cùng tài khoản lập rồi để bị diệt không sinh chiến lợi phẩm.

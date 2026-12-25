---
name: story-stage-review
description: >
  Review cốt truyện ở story/ (Vạn Hồn Vấn Đạo) theo từng giai đoạn thời gian và sửa theo kết quả review: trình tự
  thời gian, nhân quả, sự xuất hiện của nhân vật, tông môn, thần khí, bí cảnh, bí mật có chặt chẽ không; giai đoạn
  sau có nối tiếp đúng giai đoạn trước không. Không bắt lỗi câu chữ. Giai đoạn đã đạt thì khóa, không review lại.
  Dùng khi người dùng muốn review cốt truyện, kiểm mạch truyện, trình tự thời gian, bối cảnh hay sự kế thừa giữa các
  giai đoạn, sửa các lỗi cốt truyện đã nêu (F1, SX-1…), hoặc hỏi giai đoạn nào đã đạt và vì sao.
  Trigger: /story-stage-review
metadata:
  based-on: bwv-code-review 0.3.0
  version: "0.4.0"
---

# Story Stage Review

Review **một giai đoạn** của cốt truyện theo 26 quy tắc. Chỉ xét diễn biến: ai, ở đâu, lúc nào, làm gì, vì sao, dẫn
tới gì. Cốt truyện các giai đoạn trước là chuẩn; giai đoạn đang xét phải theo.

Tham số: `[giai đoạn] [--doc <text|đường dẫn>]... [--fix [ID...]] [--again]`
Giai đoạn: `P1`…`P7` · `CH-xx` (chỉ xét chương đó) · `EVT-xxx` (cả giai đoạn chứa nó) · `all` · `status` · bỏ trống =
giai đoạn "Làm tiếp" của `--status`.

| P1 | P2 | P3 | P4 | P5 | P6 | P7 |
|---|---|---|---|---|---|---|
| Cổ sử → 999 | Loạn kỷ 1000–1859 | Tiền truyện 1860–1998.02 | 1998, CH-01–04 | 1999, CH-05–07 | 2000–2001.06, CH-08–10 | Tân Ước Kỷ |

Dưới đây `stage.mjs` viết tắt cho `node .claude/skills/story-stage-review/scripts/stage.mjs`, chạy từ thư mục gốc dự án.

## 0. Bắt đầu từ trạng thái
Chạy `stage.mjs --status` trước mọi việc. Mỗi giai đoạn chỉ được review trọn **một lần**; sau đó làm theo trạng thái.
Trạng thái gồm nhiều phần thì làm từ trên xuống:

| Trạng thái | Việc làm |
|---|---|
| chưa review | Review trọn theo §1–§6 |
| báo cáo chưa --save | Chạy `stage.mjs --save P<k>`, sửa báo cáo theo chỗ script chỉ. Không review lại |
| đổi n mục | **Chỉ kiểm phần đổi**: `stage.mjs --changed P<k>`, đọc các mục đó cùng mục liền trước, liền sau |
| sổ bàn giao giai đoạn trước đã đổi | Chỉ xét lại C2a–C2d với những dòng bàn giao đã đổi |
| chờ sửa n mục | In lại các mục còn mở và lệnh ở §6 |
| **ĐÃ KHÓA** | Không đọc lại, không tìm lỗi mới. Báo ngày khóa, vì sao đạt (§9–§10 của báo cáo), mục nên sửa còn lại, lệnh "Làm tiếp" |

- Kiểm phần đổi: chỉ ghi phát hiện **do chỗ đổi gây ra**; mục không đổi giữ nguyên kết luận. Chỉ đổi câu chữ → không có
  phát hiện. Viết lại dòng §5, §9 bị ảnh hưởng, sửa sổ bàn giao nếu trạng thái cuối đổi, rồi `--save`.
- `--again` (người dùng chủ động soi lại từ đầu): đọc báo cáo cũ trước. Ở mục không đổi, kết luận cũ là chuẩn; chỉ lật khi có
  bằng chứng `file:dòng` mà kết luận cũ bỏ sót **và** lỗi ở mức NGHIÊM TRỌNG. Điều khác ghi vào "Ghi nhận thêm".
- `CH-xx`: dựng bối cảnh cả giai đoạn nhưng chỉ ghi phát hiện chạm chương đó, trả lời trong chat, không ghi báo cáo. Giai
  đoạn đã khóa → như trên, chỉ xem lại chương khi có `--again`.
- `--doc` với giai đoạn đã khóa: chỉ đối chiếu các Rn với truyện, thêm §8 và phát hiện (nếu có) vào báo cáo.
- `all`: lần lượt P1 → P7, bỏ qua giai đoạn đã khóa; lưu xong giai đoạn này mới sang giai đoạn sau. Không chia giai đoạn cho
  các agent chạy song song, vì giai đoạn sau cần sổ bàn giao của giai đoạn trước. Xong P7 thì thêm phần **mạch xuyên suốt**:
  mỗi tuyến nhân vật chính, tông môn, thần khí, bí mật có đứt ở giai đoạn nào không, dẫn `P<k>·Fn`.

## 1. Đầu vào
Thiếu `story/world/world-rules.md`, `story/world/timeline.md`, hoặc `stage.mjs` báo lỗi → dừng và báo lỗi; không lấy
file khác thay thế.
1. **Bối cảnh**: `stage.mjs P<k>`, đọc hết. Gồm nguồn, trình tự sự kiện, món nợ, nhân vật / tông môn / thần khí / địa điểm ra
   vào sân khấu, bí mật, dấu hiệu cần soi, danh sách phải kết luận.
2. **Sổ bàn giao của giai đoạn trước**: §6 của `story/reviews/stages/P<k-1>.md`. Chưa có → chạy `stage.mjs P<k-1>`, đọc trọn
   các nguồn ở mục 1 của nó, tự dựng trạng thái cuối và ghi ở Độ phủ "sổ đầu vào: tự dựng". Giai đoạn trước còn mục bắt
   buộc chưa sửa → nói ở đầu báo cáo rằng kết luận về kế thừa phụ thuộc vào chúng.
3. **Nguồn diễn biến**: đọc trọn mọi file ở mục 1 của bối cảnh, theo thứ tự thời gian.
4. **Hồ sơ của thực thể có hành động trong giai đoạn**: chỉ phần truyện. Nhân vật: "Lịch sử cá nhân", "Bí mật", "Theo dõi
   theo chương". Tông môn, thế lực: "Bí mật", "Vai trò trong cốt truyện chính", "Tuyến truyện". Thần khí: `owners`. Địa điểm:
   mục LOC ở `world/world-map.md`. Mục khác chỉ mở khi một câu hỏi cần tới.
5. **Quyết định đã có**: §7 trong báo cáo của mọi giai đoạn đã review. Không nêu lại điều đã chấp nhận, không đề xuất ngược
   với một quyết định đã sửa.
6. **--doc**: ý đồ của tác giả. Đường dẫn không mở được → hỏi; URL → xin nội dung; thư mục trên 10 file → liệt kê và hỏi dùng
   file nào. Lập danh sách `Rn` [tài liệu, dòng]. Tài liệu thắng truyện: lệch là phát hiện. Hai tài liệu trái nhau → hỏi.

## 2. Đi qua giai đoạn
Trước khi chấm, đi từng sự kiện, từng phân cảnh **theo thứ tự thời gian**, mang theo sổ trạng thái. Tại mỗi bước tự trả
lời, dựa trên những gì đã xảy ra **tới lúc đó**:
- Vì sao việc này xảy ra **lúc này**?
- Mỗi người, thế lực, thần khí, bí cảnh có mặt: tới từ đâu, đã được giới thiệu chưa?
- Ai đáng lẽ phải có mặt hoặc phải phản ứng mà không thấy?
- Sau bước này trạng thái nào đổi? Bước sau có dùng đúng không?

Giao **một** subagent chỉ đọc, model `sonnet`, chạy song song, kiểm C8. Bảy chiều còn lại tự làm trọn, vì chia nhỏ sẽ mất
mạch. Đưa cho nó: bối cảnh, danh sách nguồn, `world/world-rules.md`, `systems/divine-weapons.md` §1,
`systems/cultivation-realms.md`. Nó trả về vi phạm (`file:dòng · diễn biến · điều luật [file:dòng] · vì sao trái`, hoặc
`KHÔNG CÓ`) và bằng chứng tuân thủ cho từng mã C8. Mở từng dòng trích, bỏ báo động giả. Không có subagent → tự kiểm, ghi ở
Độ phủ.

Trước khi viết báo cáo, **quét sót** một lượt: đi lại danh sách phải kết luận, mỗi mục hỏi đủ các mã quy tắc. Đây là lần
review trọn duy nhất, điều bỏ sót hôm nay sẽ không được tìm lại.

## 3. Quy tắc
Dùng cho cả phát hiện (vi phạm mã nào) lẫn kết luận đạt (thỏa mã nào). `(KAD)` = được ghi "không áp dụng" khi giai đoạn không
có thứ đó; ở P1, cả C2 cũng vậy.

**C1 Trình tự thời gian**
- **C1a** Nguyên nhân xảy ra trước hệ quả; thứ tự phân cảnh khớp `world/timeline.md`.
- **C1b** Khoảng cách và đường đi đủ thời gian; không ai ở hai nơi cùng lúc.
- **C1c** (KAD) Sự kiện đúng pha Hồn Triều.
- **C1d** Không dồn cục; không có khoảng trống mà không phe nào hành động.

**C2 Kế thừa**
- **C2a** Trạng thái đầu giai đoạn nối đúng sổ bàn giao.
- **C2b** Mỗi "món nợ" được trả bằng diễn biến thật, không chỉ bằng một dòng `causes`.
- **C2c** Nhân vật dùng điều mình đã biết, đã chứng kiến; hệ quả lớn không bị quên.
- **C2d** Không gì đảo ngược cốt truyện trước mà thiếu biến cố giải thích.

**C3 Nhân quả**
- **C3a** Nguyên nhân đủ sức sinh ra sự kiện, và giải thích được vì sao là lúc này.
- **C3b** Không dựa vào trùng hợp, vào việc một bên bỗng ngây thơ hoặc bỗng biết điều chưa thể biết.
- **C3c** Bỏ sự kiện này đi thì phần sau phải đổi.

**C4 Nhân vật**
- **C4a** Có lý do để có mặt ở đó, lúc đó.
- **C4b** Động cơ khớp những gì họ đã trải qua; thay đổi có quá trình.
- **C4c** Không biến mất khi đáng lẽ phải hành động; không hiện ra chỉ để giải quyết tình huống.

**C5 Tông môn và thế lực**
- **C5a** Ra đời đúng bối cảnh; được giới thiệu trước khi giữ vai quyết định.
- **C5b** Phản ứng tương xứng với biến cố chạm lợi ích của họ.
- **C5c** Quan hệ đổi vì sự kiện; mạnh yếu nhất quán với giai đoạn trước.

**C6 Thần khí**
- **C6a** (KAD) Chuỗi người giữ liền mạch.
- **C6b** (KAD) Mỗi lần xuất hiện có tác dụng cho truyện; mỗi lần đổi tay có cảnh và cái giá.
- **C6c** (KAD) Không ai quên dùng thứ đang giữ ở lúc cần nhất mà thiếu lý do.

**C7 Bí cảnh, địa điểm, bí mật**
- **C7a** (KAD) Bí cảnh: rõ vì sao mở lúc này, ai biết, vào nhờ gì, sau đó ra sao.
- **C7b** (KAD) Nơi quan trọng được nhắc trước khi dùng.
- **C7c** (KAD) Bí mật có gieo rồi mới lộ, lộ đúng người; người biết hành động theo điều đã biết.

**C8 Luật thế giới**
- **C8a** (KAD) Nhận chủ thần khí đúng con đường (`systems/divine-weapons.md` §1).
- **C8b** (KAD) Thắng thua, đột phá đúng luật cảnh giới (`systems/cultivation-realms.md`).
- **C8c** Không diễn biến nào trái điều khác trong `world/world-rules.md`.

### Cái gì là phát hiện
Một phát hiện phải trả lời được: **"Người chơi theo truyện tới đây sẽ vấp ở đâu?"** Nếu chỉ sửa cách diễn đạt mà không đổi
ai / khi nào / ở đâu / làm gì / vì sao thì hết lỗi, đó là lỗi câu chữ → **bỏ**, chỉ đếm ở Độ phủ. Cùng loại: thuật ngữ, định
dạng, liên kết, danh sách frontmatter thiếu tên, số phụ lệch, hai file diễn đạt khác nhau về cùng một diễn biến.
- Hai file kể **khác diễn biến** (khác người ra tay, thứ tự, nguyên nhân) → là phát hiện.
- Trước khi ghi, tìm lời giải ở nơi khác (`grep` tên thực thể trong `story/`, trừ `reviews/`, `visualization/`). Lời giải giải
  được trọn chỗ vấp nhưng nằm ngoài chương → hạ một mức và nói rõ.
- "Dấu hiệu cần soi" là đầu mối của máy: mỗi dòng thành phát hiện, hoặc có lời giải kèm chỗ dẫn.
- Cùng một gốc nhìn từ nhiều quy tắc → một phát hiện, ghi đủ các mã. Không có phát hiện nào vẫn là kết quả hợp lệ.
- `SX`: truyện không sai nhưng sắp xếp lại sẽ chặt hơn. Nêu hệ quả cụ thể, dùng chất liệu có sẵn, tối đa 5; chỉ là sở thích →
  bỏ. `nên-làm-ngay` chỉ khi không chạm giai đoạn khác.

## 4. Mức độ và điều kiện đạt
Hỏi lần lượt, dừng ở câu đầu tiên đúng, và ghi câu trả lời vào báo cáo:
1. Sự kiện **không thể** xảy ra như đã kể? → **NGHIÊM TRỌNG**. *Ví dụ: người đã chết ra tay; thần khí ở nơi khác.*
2. Để nguyên thì một sự kiện về sau **mất nguyên nhân**, hoặc chỉ đứng được vì một bên quên điều họ chắc chắn biết? →
   **CAO**. *Ví dụ: kế bẫy chỉ thành vì cả hai phe quên một người đã lộ mặt năm trước.*
3. Còn lại → **TRUNG BÌNH**. *Ví dụ: một tông đáng lẽ lên tiếng mà im, nhưng có lên tiếng thì diễn biến sau vẫn vậy.*

Phân vân giữa hai mức → chọn mức thấp hơn, trừ khi chỉ ra được đúng sự kiện về sau bị mất nguyên nhân.

- Nhãn `KẾ THỪA`: chỗ vấp nằm ở việc giai đoạn này trái với, hoặc bỏ quên, điều **giai đoạn trước** đã cho xảy ra. Quên
  chuyện của chính giai đoạn này thì vẫn là C2c nhưng không gắn nhãn.
- Nhãn `LUẬT <điều>`: trái một điều luật đã khóa khiến diễn biến không thể xảy ra như đã kể; thấp nhất là CAO. Lệch luật ở chi
  tiết phụ, không đổi mạch → chỉ ghi ở Độ phủ.

**Bắt buộc sửa:** NGHIÊM TRỌNG, CAO và mọi phát hiện có nhãn. TRUNG BÌNH không nhãn: nên sửa.
Hướng sửa luôn nằm ở giai đoạn đang xét. Chỉ khi các giai đoạn trước trái nhau hoặc trái luật, không có cách sửa nào ở đây,
mới đề xuất sửa giai đoạn trước và nói rõ lý do.

### Đạt phải có lý do, lý do phải theo quy tắc
"Không tìm thấy lỗi" không phải là đạt. Giai đoạn đạt và khóa khi đủ cả năm:
1. Mọi mục trong danh sách phải kết luận có dòng ở §5.
2. Mọi mã quy tắc có dòng ở §9, không mã nào `chưa đạt`.
3. Mọi dấu hiệu cần soi đã được giải quyết.
4. Không còn phát hiện bắt buộc sửa đang mở.
5. Sổ bàn giao viết đủ.

Lý do hợp lệ = **mã quy tắc** + **diễn biến cụ thể làm quy tắc đó thỏa** + **chỗ dẫn** mở ra là thấy đúng. C8 dẫn thêm điều luật.
- Hợp lệ: "C2c · Liệt về báo tin Tranh theo Tể tướng (CH-04·PC7) nên Đao Môn đã biết trước khi lên núi (CH-06·PC1)."
- Không hợp lệ: "hợp lý", "không thấy lỗi", "mạch truyện ổn", chép lại câu quy tắc, một câu dùng chung cho nhiều mã.
- Kết quả mỗi mã ở §9: `đạt` · `lỏng → Fn` (chỉ còn mục nên sửa) · `chưa đạt → Fn` (còn mục bắt buộc sửa) · `không áp dụng`.
- Không tìm được bằng chứng cho một mã → đó là phát hiện, chấm mức như trên. Không viết lý do cho đủ dòng.

## 5. Báo cáo
Ghi `story/reviews/stages/P<k>.md` theo [references/report-template.md](references/report-template.md), không sửa file nào
khác. Rồi chạy `stage.mjs --save P<k>`: script đối chiếu báo cáo với danh sách, bộ quy tắc, phát hiện và chỗ dẫn, và từ
chối nếu thiếu hoặc mâu thuẫn. Bị từ chối → xét lại mục đó thật, không điền cho qua. Script chỉ kiểm được hình thức; lý do
có đúng với truyện không là trách nhiệm của người review.

Trong chat chỉ tóm tắt: đạt hay chưa **và vì sao** (mỗi chiều C1–C8 một câu lý do kèm chỗ dẫn), các mục bắt buộc sửa (mỗi
cái một hai câu), tên các mục nên sửa, các `SX nên-làm-ngay`, rồi §6.

## 6. Hỏi người dùng và đưa sẵn lệnh
Kết thúc bằng câu hỏi có cần sửa không, kèm lệnh chép chạy được ngay (văn bản thường, không dùng hộp thoại). Điền giai đoạn
và ID **thật**, bỏ lệnh không có mục nào:

````markdown
**Bạn có muốn sửa không?** Chép một lệnh dưới đây, hoặc trả lời bằng lời.

Sửa các mục bắt buộc (F1, F3):
```
/story-stage-review P5 --fix
```
Sửa tất cả:
```
/story-stage-review P5 --fix F1 F2 F3 SX-1
```
Chỉ sửa vài mục (đổi ID theo ý bạn):
```
/story-stage-review P5 --fix F1
```
Không sửa, làm tiếp:
```
/story-stage-review P6
```
````

- Lệnh "làm tiếp" lấy từ dòng "Làm tiếp" của `--status`; không còn giai đoạn nào → `/story-stage-review status`.
- Còn mục bắt buộc → nói nên sửa trước khi đi tiếp, vì giai đoạn sau dựa vào sổ bàn giao này.
- Không có gì để sửa → không hỏi, chỉ đưa lệnh làm tiếp.
- `CH-xx` → hỏi muốn sửa ID nào rồi sửa ngay trong phiên; đưa thêm lệnh review trọn giai đoạn.
- `all` → hỏi một lần sau P7, mỗi giai đoạn còn mục bắt buộc một lệnh, giai đoạn sớm trước.
- Trả lời bằng lời ("sửa hết", "trừ F8") → làm như `--fix` với các ID đó. Mục người dùng nói là chủ ý → đóng là
  `ĐÃ CHẤP NHẬN`, ghi §7, viết lại các dòng §5, §9 trỏ tới nó, rồi `--save`.
- Không sửa truyện trước khi người dùng trả lời, trừ khi họ đã đưa `--fix`.

## --fix
Không kèm ID → các mục bắt buộc sửa. Kèm ID → đúng các ID đó, kể cả mục nên sửa và `SX` của một giai đoạn đã khóa. Sửa theo
báo cáo đã có, **không review lại**; chưa có báo cáo → review trước. Mục nào truyện đã đổi thì mở lại chỗ dẫn, không còn
đúng thì bỏ qua và nói rõ.

Trước khi sửa, `git status --short story`: có file đã đổi mà không nằm trong "Nhật ký sửa" của báo cáo nào → hỏi trước.

1. Phương án đổi số phận nhân vật, kết cục sự kiện, hoặc chạm giai đoạn khác → trình hai phương án, hỏi trước.
2. Trái với một dòng trong "Nhật ký sửa", hoặc chỗ này đã sửa một lần → dừng ở mục đó, trình hai phía cho người dùng chọn, ghi
   quyết định. Không tự sửa đi sửa lại.
3. Sửa theo **diễn biến**, không theo câu: chốt chuyện gì đã xảy ra, rồi cập nhật chương → `world/timeline.md` →
   `main-story/story-timeline.md` → hồ sơ liên quan, `grep` theo ý để không sót bản kể cũ.
   - Không động tới giai đoạn **khác** đã khóa. Hồ sơ dùng chung: chỉ đổi dòng thuộc thời gian của giai đoạn này.
   - Địa danh, vật, người, bí mật **mới đưa vào** câu sửa: `grep` trên mọi giai đoạn sau, để không làm lộ sớm hoặc trái
     điều sẽ xảy ra.
   - Không sửa tay file do build-map sinh ra: `visualization/`, và `character-relationships.md`, `event-connections.md`,
     `weapon-ownership.md` trong `relationships/`.
4. Kiểm **một lượt**: các mục ở `stage.mjs --changed P<k>` cùng mục liền trước, liền sau. Mục đã hết chưa, chỗ sửa có gây
   vấp mới không; có thì sửa nốt ngay. Không tìm thêm lỗi ở phần không sửa.
5. `node story/tools/build-map.mjs` rồi `node story/tools/build-map.mjs --check --all`; báo kết quả thật.
6. Thêm một dòng vào `story/CHANGELOG.md`. Cập nhật báo cáo: đóng mục `ĐÃ SỬA <ngày>`, `blocking`, `verdict`, "Nhật ký sửa",
   sổ bàn giao, và viết lại các dòng §5, §9 liên quan bằng lý do **mới** dẫn chỗ vừa sửa. `--save P<k>`; script in chỗ dẫn
   nào bị lệch dòng thì sửa số dòng rồi `--save` lại.
7. `--status`: giai đoạn đang khóa trước đó phải **vẫn khóa**. Giai đoạn trước mở ra → lần sửa này đã chạm vào nó: hoàn lại phần
   chạm, tìm cách sửa ở giai đoạn này; không có cách nào → hỏi. Giai đoạn sau báo "sổ bàn giao đã đổi" là đúng: nói cho người dùng.

Chỉ sửa một lượt rồi dừng. Kết thúc bằng: mục đã sửa, mục còn lại, đã khóa chưa, và các lệnh chép sẵn: lưu lại bằng git
(`git add story` rồi `git commit -m "story: sửa P<k> F1, F3"`; không tự commit khi người dùng chưa yêu cầu),
`/story-stage-review P<k> --fix <ID còn lại>` nếu còn, và lệnh "Làm tiếp". Không đề nghị review lại giai đoạn vừa khóa.

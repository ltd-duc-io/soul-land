---
name: story-stage-review
description: >
  Tự động review và sửa toàn bộ story/ (Vạn Hồn Vấn Đạo) cho tới khi thành bản chuẩn: không trái luật, không trái nhau, đủ chi
  tiết để làm game. Chạy lần lượt 16 giai đoạn: luật nền, cân bằng, cốt truyện P1–P7, thế lực, thần binh, nhân vật, cơ chế người
  chơi, tổng kết; mỗi giai đoạn đọc trọn, review, sửa hết, kiểm lại bằng subagent độc lập, khóa, commit rồi sang giai đoạn sau,
  không dừng để hỏi. Bị ngắt thì gọi lại là chạy tiếp. Dùng khi người dùng muốn review, sửa, chuẩn hóa cốt truyện hay tài liệu
  thiết kế trong story/, kiểm mạch truyện, luật, cân bằng, nhân vật, tông môn, hoặc hỏi giai đoạn nào đã khóa.
  Trigger: /story-stage-review
metadata:
  based-on: bwv-code-review 0.3.0
  version: "1.0.0"
---

# Story Stage Review

Đưa `story/` thành bản chuẩn qua một **vòng** gồm 16 giai đoạn, chạy theo thứ tự:

| L1 | L2 | P1–P7 | T1 | T2 | N1–N3 | G1 | X1 |
|---|---|---|---|---|---|---|---|
| Luật nền | Cân bằng, chiến đấu | Cốt truyện theo thời gian | Thế lực | Thần binh | Nhân vật | Cơ chế người chơi | Tổng kết |

P1–P7 dùng bộ quy tắc **C**, các giai đoạn còn lại dùng bộ **D**; cả hai ở [references/rules.md](references/rules.md). Nguồn của
từng giai đoạn ở [references/stages.json](references/stages.json). Mẫu báo cáo ở
[references/report-template.md](references/report-template.md). Đọc hai file `.md` này trước khi làm.

`stage.mjs` dưới đây là `node .claude/skills/story-stage-review/scripts/stage.mjs`, chạy từ thư mục gốc dự án. Nó giữ trạng
thái trên đĩa (`story/reviews/run.json`, `queue.md`, `stages/`) và từ chối khóa hay commit khi thiếu điều kiện. Bị từ chối thì
làm nốt việc còn thiếu, không tìm cách lách.

## Lệnh

| Người dùng gõ | Việc làm |
|---|---|
| (trống) | `--status`. Chưa có vòng → `--start`. Rồi chạy vòng lặp tới khi `--next` báo XONG |
| `<giai đoạn>` | Như trên nhưng dùng `--next <GĐ>`: chỉ làm tới khi giai đoạn đó khóa và commit xong |
| `status` | Chỉ chạy `--status` rồi tóm tắt. Không làm gì khác |
| `lại từ đầu` | `--restart`: mở vòng mới, mở khóa tất cả, rồi chạy vòng lặp |
| `--review-only` | Có thể kèm giai đoạn. Dùng `--next [GĐ] --review-only`: chỉ review và ghi báo cáo (§1), không sửa, không khóa, không commit |

- `--start`, `--restart`, `--next` báo `story/` có thay đổi chưa commit không thuộc vòng → **báo người dùng và dừng**. Không tự
  commit, stash hay hoàn lại. Riêng file chính bạn vừa sửa mà quên khai: xem `git diff`, rồi khai lại với `--claim`.
- Vòng đã xong mà người dùng gõ lệnh trống: `--next` chỉ đưa ra giai đoạn đã bị đổi từ lần khóa trước. Không có gì đổi thì nói
  vậy và nhắc lệnh `lại từ đầu`.

## Vòng lặp

```
lặp:  stage.mjs --next   →  làm đúng bước nó nêu, xong bước này sang bước kế tiếp của cùng giai đoạn
      review → fix → verify ⟲ fix → save → commit   →  --next
tới khi: XONG, hoặc gặp một trong hai lý do dừng ở "Khi nào dừng"
```

- **Không kết thúc lượt khi `--next` còn việc.** Không hỏi "có làm tiếp không", không tóm tắt rồi chờ. Hết một giai đoạn chỉ báo
  một hai câu (sửa mấy lỗi, điều gì nay là chuẩn) rồi làm tiếp ngay.
- Phiên có thể bị rút gọn hoặc ngắt giữa chừng. Đừng tin trí nhớ về giai đoạn trước: lấy lại từ `--next`, báo cáo, `git diff`.
- Làm tuần tự, không chạy nhiều giai đoạn song song: giai đoạn sau dựa vào kết quả của giai đoạn trước.

### 1. review – đọc trọn, review, ghi báo cáo
1. `stage.mjs <GĐ>`: bối cảnh, nguồn, dấu hiệu cần soi, hàng đợi, danh sách phải kết luận.
2. **Đọc trọn mọi nguồn**, từ dòng đầu tới dòng cuối; file dài thì đọc nhiều lần. Không review từ kết quả `grep`.
   - P: thêm §6 (sổ bàn giao) của báo cáo giai đoạn P trước, và phần truyện trong hồ sơ của ai có hành động ở giai đoạn này.
   - Tài liệu: thêm các luật liên quan và phần đặc tả cùng chủ đề trong `van-hon-van-dao-worldbuilder.md`.
3. Đọc §7 của các báo cáo đã có: điều đã quyết trong vòng này là chuẩn.
4. Đi qua từng mục:
   - P: theo thứ tự thời gian, mang theo sổ trạng thái. Mỗi bước hỏi: vì sao xảy ra **lúc này**; mỗi người, vật, nơi tới từ
     đâu; ai đáng lẽ phải phản ứng mà không thấy; bước sau có dùng đúng trạng thái vừa đổi không.
   - Tài liệu: tính lại mọi con số tính lại được; thử đóng vai người chơi muốn lách; thử đóng vai lập trình viên chỉ có tài liệu
     này; mỗi dữ kiện `grep` nơi khác để đối chiếu.
5. Trước khi ghi, đi lại danh sách phải kết luận một lượt, mỗi mục hỏi đủ các mã quy tắc. Mỗi dấu hiệu cần soi thành phát hiện
   hoặc có lời giải kèm chỗ dẫn.
6. Ghi báo cáo theo mẫu, chạy `--check <GĐ>`.

Lỗi mà chỗ sửa đúng nằm ở giai đoạn khác → `--queue <GĐ> <mức> "<việc>" "<file:dòng>" <GĐ hiện tại>`, không tự sửa ở đây.
Chỗ đúng để sửa là file **nguồn gốc** của dữ kiện (`story/README.md` §1).

### 2. fix – sửa hết
Sửa **mọi** phát hiện đang mở, kể cả TRUNG BÌNH, và các SX đáng làm (tối đa 5, chỉ dùng chất liệu có sẵn).
1. Với mỗi phát hiện, nghĩ ít nhất hai cách sửa, chọn cách theo thứ tự ưu tiên: không chạm việc cấm → đúng luật và đặc tả → ít
   nơi phải đổi theo → làm rõ bản sắc hơn. Cách tốt nhất là sửa một luật đã khóa thì cứ sửa luật.
2. `--edit <GĐ> <file>…` **trước khi** đụng vào file. Script từ chối công cụ, file sinh tự động và file ngoài `story/`.
3. Sửa theo **nội dung**, không theo câu: chốt điều gì nay là đúng, sửa ở nguồn gốc, rồi `grep` theo ý để đổi mọi nơi nhắc tới.
   - P: chương → `world/timeline.md` → `main-story/story-timeline.md` → hồ sơ liên quan.
   - Luật, số liệu: file nguồn → `node story/tools/balance-sim.mjs --write` nếu đụng số binh khí → mọi ví dụ và bảng dùng số đó.
   - Nơi phải đổi theo chỉ là đồng bộ thì sửa luôn, kể cả ở giai đoạn đã khóa: script tự mở lại phần đó. Cần phán đoán riêng thì
     đưa vào hàng đợi.
   - Người, nơi, vật, bí mật mới đưa vào: `grep` mọi giai đoạn sau để không lộ sớm hay trái điều sắp xảy ra.
   - "Vấn đề mở" và số "sẽ cân sau": chốt một giá trị dùng ngay, kèm khoảng cho phép và dấu hiệu để chỉnh.
4. Ghi vào §7 cho từng phát hiện: `Chọn:`, `Bỏ:`, `Vì sao:`. Đóng `ĐÃ SỬA <ngày>`, viết lại các dòng §5, §6, §9 liên quan. Thêm
   một dòng vào `story/CHANGELOG.md`; đổi luật đã khóa thì nói rõ luật cũ và luật mới. Việc từ hàng đợi thì ghi `xong` ở `queue.md`.
5. `node story/tools/build-map.mjs`, rồi `--check --all`: phải 0 lỗi, 0 cảnh báo.
6. Đọc lại đúng những chỗ vừa sửa cùng đoạn liền trước, liền sau.

### 3. verify – kiểm lại bằng subagent
1. `--verify <GĐ>` in lời giao. Đưa **nguyên văn phần dưới vạch** cho một subagent **mới**, loại không có công cụ sửa file
   (`Plan` hoặc `Explore`), `run_in_background: false`. Không thêm nhận xét, không nói đã tìm thấy hay đã sửa gì, không nói đây là lượt mấy;
   không dùng `fork` hay gọi tiếp subagent cũ, vì chúng đã biết.
2. Trong lúc nó đọc, không sửa `story/`; sửa thì lượt đó bị hủy.
3. Mở từng chỗ nó dẫn. Báo động giả chỉ được bỏ khi chỉ ra được chỗ dẫn cho thấy nó sai. Nộp kết quả nguyên văn:
   `--verdict <GĐ> <file|-> [--bo <số>,…] [--chuyen <số>:<GĐ>,…]`, rồi thêm dòng vào §11 với lý do bỏ hay chuyển từng cái.
   `--chuyen` đưa lỗi có chỗ sửa đúng ở giai đoạn khác vào hàng đợi.
4. Còn lỗi được nhận → thêm vào §3, quay lại **fix**, rồi `--verify` với subagent mới. Lặp tới khi sạch.
5. **Từ lượt 4** của một giai đoạn trong vòng, chỉ lỗi NGHIÊM TRỌNG và CAO mới được nhận; lỗi TRUNG BÌNH ghi vào "Ghi nhận
   thêm". Các lượt kiểm phần đổi về sau cũng tính tiếp số này. Không hạ mức một lỗi để được sạch.

Không gọi được subagent → đó là lỗi công cụ: dừng và báo. Không tự kiểm thay.

### 4. save và commit
`--save <GĐ>` chỉ khóa khi báo cáo đủ, mọi phát hiện đã đóng, hàng đợi của giai đoạn trống, lượt kiểm lại cuối sạch **trên đúng
nội dung hiện tại**, và các công cụ của `story/` đều đạt. X1 còn đòi mọi giai đoạn khác đã khóa và commit, không file nào bị sót.
Sau đó `--commit <GĐ>` tạo một commit chỉ gồm file trong `story/` của giai đoạn đó, trên nhánh hiện tại. Không bao giờ push.
Không tự chạy `git add`, `git commit` thay script.

### delta, queue – giai đoạn đã khóa bị đổi
`--next` tự đưa giai đoạn đó trở lại. **Chỉ kiểm phần đổi**: `--changed <GĐ>`, đọc các mục đó, mục liền trước, liền sau và việc
trong hàng đợi. Sổ bàn giao giai đoạn trước đổi thì chỉ xét lại C2. Mục không đổi giữ nguyên kết luận. Viết lại dòng §5, §9 bị ảnh
hưởng; sau đó vẫn qua verify (script tự thu hẹp phạm vi), save, commit.

## Quyền hạn
**Tự quyết:** chọn phương án, sửa luật đã khóa, thêm chi tiết, đổi số liệu, sắp xếp lại diễn biến. Luôn ghi đã chọn gì, bỏ gì, vì sao.

**Không được làm**, dù để sửa lỗi nào:
- Đổi điều người dùng đã chốt: `van-hon-van-dao-worldbuilder.md`; mục ghi "Người dùng đã xác nhận" ở `story/README.md` §7; "Đã
  chấp nhận" ở §7 các báo cáo; lời họ nói trong phiên. (Đặc tả §15–§16 bảo chờ duyệt trước khi sửa: người dùng đã cho phép sửa
  thẳng trong skill này.)
- Đổi kết cục, sống chết hay phe của nhân vật. Hai file nói khác nhau về các điều này → theo chương và `main-story/story-overview.md` §8.
- Xóa file. Bỏ hẳn nhân vật, tông môn, thần binh, cơ chế.
- Hạ chuẩn để qua kiểm: nới tiêu chí hay dung sai, sửa `story/tools/` hoặc skill này, hạ mức lỗi, gắn cờ miễn kiểm (`anomaly`,
  `custody`, `open`, `realm_drop_reason`…) khi truyện không có chuyện đó.
- Push.

Script chặn được một phần (xóa file, đổi `status_end`, `sect`, `died`, làm mất ID, sửa công cụ); phần còn lại tự giữ.

**Tránh sửa qua sửa lại:** quyết định đã ghi trong vòng này là chuẩn cho các giai đoạn sau; lỗi mới trái với nó thì sửa bên kia.
Chỉ lật khi giữ nó gây lỗi NGHIÊM TRỌNG hoặc CAO, và ghi rõ đã lật quyết định nào. Mỗi quyết định chỉ được lật một lần: lần sau chọn
theo thứ tự luật nền → chương → timeline → hồ sơ, rồi giữ nguyên.

## Khi nào dừng
Chỉ hai trường hợp, ngoài việc `story/` có thay đổi lạ:
1. **Không có cách sửa nào ngoài các việc cấm.** Gắn `CHỜ NGƯỜI DÙNG` vào phát hiện, rồi hỏi: chỗ vấp, từng cách sửa đã xét và việc
   cấm nó chạm phải, cách bạn đề xuất. Trước khi dừng, sửa xong các phát hiện khác của giai đoạn. Người dùng cho phép một việc mà
   script chặn → `--allow <mục> "<lời họ>"`. Họ nói đó là chủ ý → `ĐÃ CHẤP NHẬN`, ghi §7.
2. **Công cụ lỗi**: script, `story/tools/`, git hoặc subagent không chạy được, sau khi đã thử lại một lần. Báo nguyên văn lỗi.

Khó chọn, nhiều việc, đổi luật lớn, đã chạy lâu: đều **không** phải lý do dừng.

## Báo cáo cuối
Khi `--next` báo XONG: chạy `--status` lần cuối, rồi tóm tắt: mỗi giai đoạn sửa bao nhiêu lỗi và mấy lượt kiểm lại; các quyết định
lớn (nhất là luật đã đổi) kèm phương án đã bỏ; điều trong "Ghi nhận thêm" đáng để ý; các commit đã tạo; nhắc là chưa push.

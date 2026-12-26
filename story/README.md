# VẠN HỒN VẤN ĐẠO – Bộ tài liệu thiết kế thế giới

> **Tên dự án:** *Vạn Hồn Vấn Đạo*.
> Đây là một **thế giới gốc** thuộc thể loại tu luyện võ hồn – hồn hoàn – hồn kỹ. Cơ chế thể loại được giữ lại; toàn bộ đại lục, quốc gia, tông môn, nhân vật, lịch sử, tên cảnh giới và thần binh đều là sáng tác mới, **không** tái hiện thế giới hay nhân vật của bất kỳ tác phẩm có sẵn nào.

Giai đoạn hiện tại: **thiết kế nền tảng** – không lập trình gameplay, không dựng 3D. Script trong dự án chỉ là công cụ kiểm tra tài liệu, mô phỏng cân bằng và sinh sơ đồ (`tools/`, xem §5).

---

## 1. Cấu trúc thư mục

```text
story/
├── README.md                  ← file này: quy ước, schema, cách build sơ đồ
├── registry.md                ← sổ ID gốc (mọi ID phải đăng ký ở đây)
├── CHANGELOG.md               ← ghi lại mọi thay đổi quy tắc đã khóa
├── world/                     ← tổng quan, quy luật, bản đồ, lịch sử, dòng thời gian
├── systems/                   ← cảnh giới, võ hồn, hồn hoàn, hồn kỹ, công pháp, binh khí, thần binh, pháp bảo, cân bằng
├── factions/                  ← 1 file / tông môn hoặc thế lực
├── weapons/divine/            ← 1 file / thần binh (12 Nguyên Cốt)
├── characters/                ← 1 file / nhân vật, chia theo phân loại
│   ├── protagonists/  supporting/  antagonists/  leaders/
│   ├── elders/  disciples/  npcs/  historical/  divine/
├── main-story/                ← tổng quan, dòng thời gian truyện, 10 chương
├── side-stories/              ← chỉ mục tuyến truyện riêng + sự kiện thế giới động
│   └── world-events/
├── player-progression/        ← chuyển nhân vật, chuyển tông, lập tông, đệ tử, phát triển tông
├── relationships/             ← quan hệ nhân vật, tông môn, sở hữu thần binh, liên kết sự kiện (character-relationships, event-connections, weapon-ownership SINH TỰ ĐỘNG)
├── tools/                     ← build-map.mjs, balance-sim.mjs, lib/frontmatter.mjs, examples/ (mô tả ở §5)
├── visualization/             ← story-map.html, graph.json (SINH TỰ ĐỘNG – không sửa tay)
└── reviews/                   ← skill story-stage-review, tự review và sửa toàn bộ story/: stages/ (báo cáo 16 giai đoạn L1 → X1), queue.md (hàng đợi), run.json (trạng thái vòng)
```

**Nguyên tắc nguồn gốc dữ liệu (single source of truth):**

| Dữ kiện | Nguồn gốc duy nhất |
|---|---|
| Quy luật thế giới, vũ trụ quan | [world/world-rules.md](world/world-rules.md) |
| Địa danh (LOC) | frontmatter của [world/world-map.md](world/world-map.md) |
| Sự kiện lịch sử & cốt truyện (EVT) | frontmatter của [world/timeline.md](world/timeline.md) |
| Cảnh giới, công thức chênh lệch | [systems/cultivation-realms.md](systems/cultivation-realms.md) |
| Danh mục võ hồn (MS) | [systems/martial-souls.md](systems/martial-souls.md) |
| Ngân sách sức mạnh binh khí | [systems/power-balance.md](systems/power-balance.md) |
| Chỉ số 12 thần binh | frontmatter (`axes`, `special_cost`, `drawback_refund`, `kit`) của file riêng trong `weapons/divine/` – bảng [systems/divine-weapons.md](systems/divine-weapons.md) §2–§4 sinh từ đó |
| Cảnh giới / tuổi / tông môn của nhân vật | frontmatter file nhân vật |
| Quan hệ tông môn | frontmatter file tông môn (ma trận tổng ở [relationships/faction-relationships.md](relationships/faction-relationships.md) là bản tổng hợp) |
| Nội dung từng chương | file chương trong `main-story/` |

File khác chỉ **tham chiếu bằng ID + link**, không chép lại.

---

## 2. Hệ thống ID

| Tiền tố | Đối tượng | Ví dụ |
|---|---|---|
| `CHR-###` | Nhân vật. 001–099 nhân vật chính · 1xx đồng hành · 2xx phản diện · 3xx tông chủ/thủ lĩnh · 4xx trưởng lão · 5xx đệ tử · 6xx NPC · 7xx lịch sử · 8xx thần cấp | `CHR-001` |
| `SEC-##` | Tông môn | `SEC-01` |
| `FAC-##` | Thế lực không phải tông môn (hoàng triều, giáo phái, thú đình) | `FAC-02` |
| `WPN-D##` | Thần binh (Nguyên Cốt) | `WPN-D01` |
| `WPN-S##-x` | Binh khí dòng tông môn (cấp Linh/Bảo/Thánh), định nghĩa trong [systems/weapons.md](systems/weapons.md) | `WPN-S01-B` |
| `EVT-###` | Sự kiện. 001–099 lịch sử · 1xx cốt truyện chính | `EVT-013` |
| `WE-##` | Mẫu sự kiện thế giới động | `WE-01` |
| `LOC-##` | Địa danh | `LOC-05` |
| `CH-##` | Chương truyện chính | `CH-04` |
| `MS-##` | Võ hồn trong danh mục (`MS-G##`: võ hồn phổ thông) | `MS-01` |
| `RLM-#` | Đại cảnh giới | `RLM-6` |

Ký hiệu cảnh giới: `R<đại cảnh giới>-T<tầng>`, ví dụ `R5-T3` = Hóa Linh Cảnh tầng 3. Xem [systems/cultivation-realms.md](systems/cultivation-realms.md).

Lịch: **Hồn Lịch (HL)**. HL 0 = Hội Thề Thập Nhị. Năm âm viết `-2400` (= năm thứ 2 400 trước HL 0). **Thời điểm bắt đầu game: HL 1998.** Tuổi nhân vật trong frontmatter là tuổi tại HL 1998.

---

## 3. Schema frontmatter

Mọi file thực thể mở đầu bằng khối `---` YAML. Script chỉ hiểu **tập con YAML** sau, phải tuân thủ chặt:

- `khóa: giá trị` – chuỗi (có thể để trong `"..."`), số, `true/false`, `null`.
- `khóa: [A, B, C]` – danh sách một dòng.
- `khóa: {a: 1, b: "x"}` – map một dòng (có thể lồng `[...]` bên trong).
- Danh sách nhiều dòng:
  ```yaml
  relations:
    - {to: CHR-002, kind: rival, note: "..."}
    - {to: SEC-01, kind: enemy}
  ```
- Không dùng block scalar (`|`, `>`), không dùng anchor, không thụt lề lồng nhiều cấp.
- Chuỗi chứa `:` `,` `[` `]` `{` `}` `#` phải đặt trong `"..."`.

### 3.1. Nhân vật (`type: character`)

```yaml
---
id: CHR-001
type: character
name: Tần Mặc
title: "Không Hồn Thiếu Niên"
category: protagonist        # protagonist|supporting|antagonist|leader|elder|disciple|npc|historical|divine
gender: nam                  # nam|nữ|khác|không áp dụng
age: 15                      # tuổi tại HL 1998 (null nếu đã mất trước đó); hồn thú (species: beast): niên hạn, không phải tuổi thật (world-rules §2 mục 4)
born: 1983                   # năm HL (năm sinh thật, kể cả hồn thú; không trước EVT-001 trừ category divine)
died: null                   # năm HL hoặc null
species: human               # human|beast|entity
soul: MS-01
realm_start: R1-T9           # tại HL 1998 (hoặc lúc mất nếu đã mất trước)
realm_end: R4-T8             # cuối cốt truyện chính (HL 2001) hoặc lúc mất
realm_drop_reason: "..."     # chỉ khi realm_end thấp hơn realm_start (trọng thương, phế công…)
home: LOC-02
sect: SEC-03                 # tông môn/thế lực mà vai của nhân vật gắn với ở cuối truyện (dùng để xếp vòng trên sơ đồ); none nếu tán tu. Người bị giam hoặc trục xuất giữ thế lực gần nhất, sect_history ghi none
sect_history:
  - {sect: none, from: 1983, to: 1998, role: "tán tu"}
  - {sect: SEC-03, from: 1998, to: null, role: "ký danh đệ tử"}
weapons:
  - {id: WPN-S03-L, from: 1998, to: 1999, note: "..."}   # from/to: năm HL (số nguyên)
relations:
  - {to: CHR-108, kind: family, note: "ông nuôi"}
events: [EVT-024, EVT-101]
chapters: [CH-01, CH-02]
status_end: alive            # alive|dead|sealed|unknown
summary: "Một dòng mô tả."
---
```


**Chiều của `kind`:** với quan hệ thân tộc và cấp bậc (`parent`, `child`, `teacher`, `student`, `superior`, `subordinate`, `adoptive`), `kind` là **vai của người được trỏ tới** đối với nhân vật (Chiêu Nguyệt → Tiêu Hoằng: `parent`). Với quan hệ hành động (`betrayer`, `betrayed_by`, `protector`, `protected_by`, `killer`, `killed_by`), `kind` mô tả hành động **tính từ phía nhân vật** (Lệ Thừa Chu → Tiêu Hoằng: `betrayer`). Quan hệ ngược luôn dùng cặp đảo (`parent`↔`child`, `betrayer`↔`betrayed_by`…); các loại đối xứng (`ally`, `friend`, `rival`, `enemy`, `lover`, `betrothed`, `family`, `sibling`, `pact`) thường giữ nguyên, nhưng hai bên được ghi khác nhau khi họ nhìn quan hệ khác nhau (ví dụ CHR-202 → CHR-604 `ally`, chiều ngược `enemy`); build-map chỉ kiểm cặp đảo. Ghi chú "đối ứng của …" đánh dấu chiều ngược được thêm khi đồng bộ.
**Từ vựng `kind` cho quan hệ nhân vật:** `family`, `parent`, `child`, `sibling`, `adoptive`, `teacher`, `student`, `ally`, `friend`, `rival`, `enemy`, `lover`, `betrothed`, `superior`, `subordinate`, `betrayer`, `betrayed_by`, `pact`, `protector`, `protected_by`, `killer`, `killed_by`, `member` (chỉ dùng khi trỏ tới SEC/FAC; trỏ tới thế lực cũng dùng được các loại khác như `ally`, `enemy`, `betrayer`).

### 3.2. Tông môn / thế lực (`type: sect` | `type: faction`)

```yaml
---
id: SEC-01
type: sect
name: Thiên Phong Kiếm Các
emblem: "..."
founded: 12
founder: "Lạc Phong"          # tên; nếu có file thì dùng ID
leader: CHR-301
elders: [CHR-401, CHR-203]
key_members: [CHR-002]
disciples: [CHR-501]
divine_weapons: [WPN-D01]
weapon_line: S01
territory: [LOC-06]
rank: "Thượng Tông"
relations:
  - {to: SEC-02, kind: blood_feud, score: -80, note: "Huyết Sa Chi Biến"}
events: [EVT-009, EVT-019]
prehistory_events: [EVT-007]  # tùy chọn: sự kiện trước năm founded (tổ tiên, tiền thân)
chapters: [CH-01, CH-06]
summary: "..."
---
```

**Từ vựng `kind` cho quan hệ tông môn:** `alliance` (liên minh chính thức), `ally` (đồng minh không văn bản), `neutral`, `rival_resource` (cạnh tranh tài nguyên), `territorial` (tranh lãnh địa), `war`, `enemy`, `blood_feud` (thù nhiều thế hệ), `betrayal` (từng phản bội), `marriage_pact` (hôn ước), `vassal` (phụ thuộc), `trade`. `score` từ −100 đến 100 – xem [relationships/faction-relationships.md](relationships/faction-relationships.md).

### 3.3. Thần binh (`type: weapon`)

```yaml
---
id: WPN-D01
type: weapon
name: Thiên Phong Kiếm
tier: Thần-1
budget: 560
axes: {ST: 175, PT: 30, TD: 140, KC: 43, SS: 17, HT: 0, TH: 88}
special_cost: 83
drawback_refund: 16
style: "..."                     # phong cách mô phỏng (tools/balance-sim.mjs)
kit:                             # đặc năng, 3 kỹ năng, nhược điểm: thông số mô phỏng + câu mô tả
  - {slot: special, name: "...", cd: 0, fx: [{t: ..., ...}], text: "... {0.key} ..."}
element: Phong
form: kiếm
forged: 0
origin_event: EVT-008
owners:
  - {owner: CHR-..., from: 0, to: 61, note: "..."}
  - {owner: CHR-..., from: 2001, to: null, attune: "2001-02", note: "..."}
  - {owner: SEC-01, from: 12, to: null, note: "quyền sở hữu tông môn"}
events: [EVT-008, EVT-115]
chapters: [CH-05, CH-10]          # phải chứa chương của mọi sự kiện trong events (EVT-115 → CH-05; WPN_CH)
summary: "..."
---
```

Ràng buộc kiểm tra: `Σaxes + special_cost − drawback_refund = budget`; mỗi trục ≤ 35% budget; trong `owners`, các chủ **cá nhân** (CHR) không được chồng thời gian. Mục `owners` có thể mang `custody: true` (chiếm giữ vật lý, chưa nhận chủ) – không tính là chủ cá nhân. Chủ là tổ chức không có ID (ví dụ "Thái Hằng Tông", "Thập Nhị Hội") ghi bằng tên trong ngoặc kép. `attune: "YYYY-MM"` là thời điểm bắt đầu đồng nhịp ở chế độ Cộng Minh, bắt buộc với người nhận cốt trong năm nghi thức Tân Ước ([world-rules §1.4](world/world-rules.md)). Khối `kit` là nguồn số liệu duy nhất của đặc năng, kỹ năng, nhược điểm: các bảng ở divine-weapons §2–§4 và mục §5, §6, §9 của file thần binh sinh từ đây bằng `node story/tools/balance-sim.mjs --write` ([power-balance §5](systems/power-balance.md)).

### 3.4. Chương (`type: chapter`)

```yaml
---
id: CH-01
type: chapter
number: 1
title: "Phế Hồn"
period: {from: "1998-03", to: "1998-04"}
locations: [LOC-02, LOC-06]
characters: [CHR-001, CHR-108]
factions: [SEC-03, FAC-02]
events: [EVT-101, EVT-102]
reveals: ["..."]
prev: null
next: CH-02
---
```

### 3.5. Sự kiện (trong `world/timeline.md`)

```yaml
events:
  - {id: EVT-013, name: "Kiếp Hoàn Nguyên", year: 1003, month: 3, era: loan-ky, location: LOC-20, participants: [CHR-703, SEC-06], causes: [EVT-012], effects: [EVT-014, EVT-015], chapter: null}
```

`month` (1–12) là tùy chọn. `era`: `khai-thien` (Khai Thiên Kỷ) | `hinh-thanh` (Hồn Kỷ – hình thành thế lực) | `tong-mon` (Tông Môn Kỷ) | `loan-ky` (Loạn Kỷ – chiến tranh & biến cố) | `hien-tai` (Bình Triều Kỷ – thời kỳ hiện tại) | `tan-uoc` (sau cốt truyện chính). Sự kiện gốc không có nguyên nhân phải ghi `root: true`; sự kiện kết thúc mở phải ghi `open: true`. `tide: precursor | peak` đánh dấu tiền triệu hoặc chí cực của Hồn Triều.

### 3.6. Địa danh (trong `world/world-map.md`)

```yaml
locations:
  - {id: LOC-05, name: "Chiêu Kinh", region: "Trung Nguyên", kind: city, controller: FAC-01, danger: 1}
```

### 3.7. Sự kiện thế giới động (`type: world-event`)

```yaml
---
id: WE-01
type: world-event
name: "Bí cảnh xuất hiện"
category: exploration        # exploration|conflict|growth|politics|disaster|revelation
trigger: "điều kiện kích hoạt"
frequency: "tần suất / xác suất mỗi tick"
factions: [SEC-01]           # thế lực thường liên quan
locations: [LOC-04]
related_events: [EVT-106]    # sự kiện cốt truyện là phiên bản "kịch bản" hoặc tiền đề của mẫu này
chapters: [CH-02]
---
```

---

## 4. Mẫu nội dung bắt buộc

- **Nhân vật:** 20 mục theo yêu cầu (Thông tin cơ bản → Kết cục) + mục **Tuyến truyện riêng** (Quá khứ, Động cơ, Mục tiêu, Mâu thuẫn, Lựa chọn quan trọng, Thay đổi tính cách, Các mối quan hệ, Kết quả hành động) + **Theo dõi theo chương**.
- **Tông môn:** 18 mục theo yêu cầu + **Tuyến truyện tông môn** + **Dữ liệu gameplay** (bí truyền, tông khí, điều kiện gia nhập/rời đi).
- **Thần binh:** Tên, nguồn gốc, lịch sử, tông môn sở hữu, cấp bậc, thuộc tính, chỉ số công/thủ, kỹ năng đặc biệt, điều kiện sử dụng, nâng cấp, tiến hóa, điểm mạnh/yếu.
- **Chương:** Thời gian, địa điểm, nhân vật, sự kiện chính, mục tiêu, xung đột, kết quả, ảnh hưởng thế giới, bí mật hé lộ, liên kết chương sau.

Ngoài mục 1 (Thông tin cơ bản) – vốn được sinh từ frontmatter – nội dung văn bản **không lặp lại** số liệu đã có trong frontmatter mà diễn giải ý nghĩa của chúng.

---

## 5. Build sơ đồ & kiểm tra

```bash
node story/tools/build-map.mjs          # kiểm tra + sinh visualization/story-map.html, graph.json và 3 bảng tổng hợp trong relationships/
node story/tools/build-map.mjs --check  # chỉ kiểm tra, in báo cáo lỗi/cảnh báo; mã thoát 1 khi có lỗi (cảnh báo không đổi mã thoát), 2 khi tham số sai
node story/tools/build-map.mjs --check --all  # in đủ mọi mục thay vì 12 mục đầu mỗi loại
node story/tools/balance-sim.mjs        # mô phỏng cân bằng 12 Nguyên Cốt, tiêu chí (a)–(g), (budget) và (luật); mã thoát 1 nếu trượt hoặc dữ liệu sai, 2 khi tham số sai
node story/tools/balance-sim.mjs --tier bao     # 11 dòng binh khí tông môn ở cấp đó (linh, bao hoặc thanh)
node story/tools/balance-sim.mjs --candidate <file.json> # kiểm thiết kế mới (mẫu ở tools/examples/)
node story/tools/balance-sim.mjs --write       # sinh lại các khối <!-- sinh:… --> từ frontmatter, rồi mô phỏng mọi cấp; mã thoát 1 nếu còn binh khí trượt tiêu chí hoặc khối thiếu, lạ, trùng tên
node story/tools/balance-sim.mjs --check-docs  # chỉ báo khối sinh lệch nguồn, thiếu, lạ hoặc trùng tên; mã thoát 1 nếu có
```

Thư mục `tools/`: `build-map.mjs` (parser, kiểm tra, sinh sơ đồ), `balance-sim.mjs` (mô phỏng cân bằng và sinh bảng số), `lib/frontmatter.mjs` (bộ đọc frontmatter dùng chung), `examples/` (file mẫu cho `--candidate`), `story-map.template.html` (khuôn sơ đồ).

Sơ đồ **luôn được sinh từ frontmatter** – không chỉnh tay file HTML. Báo cáo kiểm tra được in ra terminal và nhúng vào tab "Kiểm tra" của sơ đồ. Báo cáo có ba mức: **lỗi**, **cảnh báo** và **thông tin** (chỗ script không đủ dữ liệu để kiểm, không phải mâu thuẫn). Bộ tài liệu đạt khi **0 lỗi và 0 cảnh báo**. Khi file sinh tự động đã cũ so với nguồn, `--check` cảnh báo `BUILD_STALE`: chạy lại `build-map.mjs` không cờ.

**Phạm vi của `build-map --check`** (chỉ kiểm tính nhất quán cơ học):
- ID, tham chiếu, link Markdown; file thực thể có frontmatter đọc được, đúng `type`, có `id` (`FM_MISSING`); mỗi nhân vật, thế lực, thần binh, chương vừa có file vừa có dòng trong registry (`MISSING_FILE`, `REG_MISSING`), với nhân vật, các cột Tuổi, Sống, Võ hồn, Cảnh giới, Tông môn/Thế lực/Gắn với và Kết khớp frontmatter (`REG_*`); tên, giới và các cột của bảng khác không được kiểm;
- schema §3: sáu trường bắt buộc của nhân vật (`FIELD`: `name`, `category`, `gender`, `realm_start`, `realm_end`, `status_end`), giá trị thuộc từ vựng (`VOCAB`), đúng kiểu số, dạng cảnh giới và dạng `period` của chương, `status_end: dead` đi cùng năm `died` (`TYPE`), `born` = 1998 − `age` (`BORN_AGE`);
- liên kết hai chiều: nhân vật ↔ sự kiện, nhân vật ↔ chương, thế lực ↔ sự kiện (`FAC_EVT`), thế lực ↔ chương, quan hệ nhân vật kèm **cặp đảo của `kind`**, quan hệ thế lực (điểm hai chiều lệch không quá 10: `FREL_SCORE`); thành viên và tông chủ đang hoặc từng thuộc tông (`MEMBER_SECT`, `LEADER_SECT`); sở hữu thần binh: `weapons` của nhân vật ↔ `owners` của thần binh (`OWN_ASYM`, `OWN_YEARS`), `divine_weapons` của thế lực ↔ `owners` (`SEC_WPN`; mục `anomaly`/`custody` không tính là sở hữu); thần binh trong `participants` của timeline phải có sự kiện đó trong `events` của thần binh (`WPN_EVT`); chương của mọi sự kiện trong `events` của thần binh phải có trong `chapters` của nó (`WPN_CH`); mỗi thần binh có chủ và nguồn gốc (`WEAPON_OWNER`, `WEAPON_ORIGIN`); bảng danh mục ở [world-events/README §7](side-stories/world-events/README.md) khớp `related_events` và `category` của từng WE (`WE_TABLE`); sự kiện `causes` ↔ `effects` (`CAUSE_ASYM`); chủ cá nhân của thần binh không chồng thời gian và nằm trong đời sống (`OWN_OVERLAP`, `OWN_TIME`);
- thời gian: nhân quả, sinh/mất, tham gia trước khi thế lực được lập, `events` của thế lực trước năm lập (dùng `prehistory_events`), năm sinh không trước EVT-001, `sect_history` nằm trong đời sống nhân vật, mục cuối để mở khi và chỉ khi nhân vật còn sống (`SECT_TIME`), **chu kỳ Hồn Triều** (sự kiện gắn `tide: precursor | peak`);
- chương: sự kiện đúng chương và nằm trong `period` (`CH_EVT`, `CH_TIME`), không có nhân vật đã mất (`CH_DEAD`), chuỗi `next` liền mạch (`CH_CHAIN`);
- cảnh giới: tụt `realm_start` → `realm_end` (`REALM_DROP`), cảnh giới cuối theo tuổi (`REALM_AGE`: tuổi lúc mất hoặc ở HL 2001 không thấp hơn bảng tuổi tối thiểu ở [cultivation-realms §4.4](systems/cultivation-realms.md); và ở HL 1998 với `realm_start`), cấp binh khí theo cả hai mốc (`WEAPON_REALM`), chế độ Nguyên Cốt dưới R8 phải ghi rõ Cộng Minh hoặc Rèn; **bảng cảnh giới theo chương** ("| Cuối CH-05 | R4-T1 |"): không tụt giữa hai mốc, nằm trong khoảng `realm_start`–`realm_end`, mốc ở chương cuối của nhân vật bằng `realm_end` (`REALM_TABLE`; bỏ qua khi có `realm_drop_reason`);
- cân bằng: ngân sách (Thần khí **đúng bằng** ngân sách của cấp: `BUDGET`), trần trục, trần hoàn trả; **độc quyền Nguyên Cốt**: tại mỗi mốc năm xuất hiện trong `owners`, một SEC/FAC không giữ quá một cốt (bất thường được cốt truyện giải quyết ghi `anomaly: "…"`); bảng sinh bởi balance-sim lệch nguồn, thiếu, lạ hoặc trùng tên (`DOCS_STALE`);
- hồn hoàn theo năm (`RING_YEAR`): vòng k nhận không muộn hơn năm vào R(k+1). Năm vào cảnh giới đọc từ tiểu sử ("**1998:** … lên R5 (2001.04)"), bảng cảnh giới theo chương và chú thích "(1890, lên R7)", mục Cảnh giới và Tuổi ("R5-T1 (1999.10)", "Đạt R8 năm 1975"); năm nhận vòng đọc từ năm HL ở cột/đoạn nguồn của bảng hồn kỹ, không có năm thì lấy đầu chương CH-xx được nhắc. Năm chỉ có trong chính ô nguồn của vòng k không dùng làm năm vào R(k+1) của vòng đó. Vòng không đọc được năm nhận (`RING_NOYEAR`) hoặc có năm nhận mà thiếu năm vào R(k+1) (`RING_NOREALM`) được liệt kê ở mức thông tin, nghĩa là chưa kiểm được chứ không phải đã đúng;
- chiều `parent`/`child`/`teacher`/`student` theo năm sinh (`REL_DIR`); Tân Ước (`TANUOC_ATTUNE`): mỗi Nguyên Cốt có người giữ (CHR, không phải `custody`) tại EVT-129 và người đó đồng nhịp ≥ 30 ngày trước nghi thức;
- `territory` ↔ `controller`; node cô lập; nhân vật hoặc thế lực không gắn với chương hay sự kiện nào (`ISOLATED_CHAR`, `ISOLATED_SECT`); nhân vật không thuộc thế lực và không có `sect_history` (`NO_FACTION`); tuyến truyện bỏ dở.

**Sơ đồ** có bốn góc nhìn (Trọng tâm, Cốt truyện, Thế lực, Quan hệ) và tab Dòng thời gian. Bộ lọc **Thời kỳ** (kỷ hoặc chương) dùng chung cho mọi góc nhìn và tab Dòng thời gian. Các nút Loại và nhóm nằm trong nút **Bộ lọc** cạnh ô Thời kỳ; nút này ghi số mục đang ẩn. Lựa chọn **Loại** cũng được giữ khi đổi góc nhìn, nhưng mỗi góc nhìn chỉ lọc các loại có nút ở đó: Trọng tâm mọi loại, Cốt truyện nhân vật, Thế lực nhân vật và thần binh, Dòng thời gian các bên tham gia; Quan hệ không lọc theo loại. Màn hình cảm ứng: kéo một ngón để di chuyển, chụm hai ngón để phóng. Sự kiện ảnh hưởng nhiều tuyến truyện (≥ 3 thế lực hoặc ≥ 6 nhân vật tham gia, cờ `multi` trong graph.json) được đánh dấu ★. Cạnh sở hữu thần binh mang cờ `custody`/`anomaly` nên sơ đồ phân biệt nhận chủ, sở hữu, chiếm giữ và nơi thất lạc; ở góc nhìn Thế lực, thần binh nằm ở phe đang sở hữu hợp lệ cuối truyện, chủ không có ID (Thập Nhị Hội) có vòng riêng.

Script **không** kiểm logic cốt truyện, động cơ nhân vật, cân bằng của đặc năng hay nội dung văn bản. Cân bằng thần binh và binh khí dòng tông được kiểm riêng bằng `node story/tools/balance-sim.mjs` (mô phỏng phi tuyến; `--tier`, `--candidate` cho thiết kế mới; [power-balance §5](systems/power-balance.md)). "0 lỗi" là điều kiện cần, không phải bằng chứng không có mâu thuẫn; mọi thay đổi lớn vẫn cần review đọc chéo.

---

## 6. Trạng thái khóa quy tắc

Các file trong `world/world-rules.md` và `systems/` đã được **khóa** sau Giai đoạn 1. Mọi thay đổi phải ghi vào [CHANGELOG.md](CHANGELOG.md), nêu file bị ảnh hưởng, rồi chạy lại `balance-sim.mjs --write` (nếu đụng số liệu binh khí) và `build-map.mjs` không cờ để kiểm và sinh lại sơ đồ.

## 7. Giả định thiết kế đã tự quyết

| # | Giả định | Lý do |
|---|---|---|
| A1 | Thế giới gốc theo thể loại, không chuyển thể IP có sẵn. **Người dùng đã xác nhận ngày 2026-12-23.** Tên dự án là "Vạn Hồn Vấn Đạo"; Đấu La Đại Lục nhắc ở nguyên tắc 16.11 của đặc tả chỉ là mốc phạm vi, không phải nguồn chuyển thể | Phạm vi chuyển thể theo nguyên tắc 16.11 đã được chốt: không dùng nhân vật, địa danh hay cốt truyện của IP có sẵn. Tránh rủi ro bản quyền |
| A2 | Game mặc định là **single-player, thế giới bền vững**; đồng hồ thế giới chạy theo hành động của người chơi (tham chiếu 1 giờ chơi ≈ 1 tháng thế giới, bế quan tua nhanh) và mô phỏng chạy theo tick tháng. Nếu có máy chủ nhiều người: cốt truyện chính HL 1998–2001 chạy trong instance riêng, thế giới chung bắt đầu từ Tân Ước Kỷ. Nguồn duy nhất: [player-progression/world-time.md](player-progression/world-time.md) | Cần cho cơ chế NPC/tông môn tự phát triển; thiết kế không khóa vào MMO; tránh việc người vào sau lỡ CH-01…CH-10 |
| A3 | Chỉ số binh khí dùng **ngân sách điểm trừu tượng**, không phải công thức sát thương | Tách nội dung truyện khỏi tham số gameplay (nguyên tắc 16.10) |
| A4 | Có 4 nhân vật chính có cốt truyện + nhân vật tự tạo; đây là nền của cơ chế "chuyển nhân vật" | Yêu cầu mục 9 và 7 |
| A5 | 1 đại lục chi tiết (Huyền Châu), 2 vùng phác thảo (Bắc Minh Châu, Nam Viêm Chư Đảo) | Mở rộng nội dung về sau |

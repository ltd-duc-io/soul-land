#!/usr/bin/env node
// Đọc frontmatter của toàn bộ tài liệu story/, kiểm tra tính nhất quán,
// sinh visualization/graph.json, visualization/story-map.html và các file tổng hợp trong relationships/.
// Không phụ thuộc thư viện ngoài. Chạy: node story/tools/build-map.mjs [--check] [--all] [--help]
// Mã thoát: 0 = không có lỗi, 1 = có lỗi, 2 = tham số sai (không ghi file nào).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from './lib/frontmatter.mjs';

// Đường dẫn tương đối luôn dùng "/" (Windows trả về "\"), để so khớp tên file và sinh link Markdown giống nhau trên mọi máy.
const nativeRelative = path.relative;
path.relative = (from, to) => nativeRelative(from, to).split(path.sep).join('/');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Cờ lạ không được bỏ qua lặng lẽ: gõ sai "--check" sẽ ghi đè các file sinh.
const USAGE = `Cách dùng: node story/tools/build-map.mjs [--check] [--all] [--help]
  (không cờ)  kiểm tra, rồi sinh visualization/ và ba bảng trong relationships/
  --check     chỉ kiểm tra, không ghi file
  --all       in đủ mọi mục thay vì 12 mục đầu mỗi loại
  --help      in hướng dẫn này
Mã thoát: 0 không có lỗi · 1 có lỗi · 2 tham số sai`;
const ARGS = process.argv.slice(2);
const badArgs = ARGS.filter((a) => !['--check', '--all', '--help'].includes(a));
if (badArgs.length) { console.error(`Tham số không hợp lệ: ${badArgs.join(' ')}\n${USAGE}`); process.exit(2); }
if (ARGS.includes('--help')) { console.log(USAGE); process.exit(0); }
const CHECK_ONLY = ARGS.includes('--check');
const SHOW_ALL = ARGS.includes('--all');
// Hai mốc năm của cốt truyện chính: tuổi trong frontmatter tính tại START_YEAR, cảnh giới cuối tính tại END_YEAR.
const START_YEAR = 1998, END_YEAR = 2001;
// Ngân sách đúng bằng của Thần khí theo cấp (power-balance §2).
const THAN_BUDGET = { 'Thần-1': 560, 'Thần-2': 680, 'Thần-3': 820 };
const SKIP_DIRS = new Set(['visualization', 'tools', 'reviews', 'node_modules']);
const GENERATED = new Set([
  'relationships/character-relationships.md',
  'relationships/event-connections.md',
  'relationships/weapon-ownership.md',
]);

// ---------------------------------------------------------------- helpers
const arr = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const isId = (s) => typeof s === 'string' && /^(CHR-\d{3}|SEC-\d{2}|FAC-\d{2}|WPN-D\d{2}|WPN-S\d{2}-[LBT]|EVT-\d{3}|WE-\d{2}|LOC-\d{2}|CH-\d{2}|MS-\d{2}|MS-G\d{2})$/.test(s);
const realm = (s) => { const m = typeof s === 'string' && s.match(/^R(\d+)-T(\d+)$/); return m ? { r: +m[1], t: +m[2], lv: (+m[1] - 1) * 9 + +m[2] } : null; };
const ym = (s) => { if (typeof s === 'number') return s; const m = typeof s === 'string' && s.match(/^(-?\d+)-(\d{2})$/); return m ? +m[1] + (+m[2] - 1) / 12 : null; };
const evTime = (e) => e.year + ((e.month || 1) - 1) / 12;

// Đọc văn bản đã bỏ BOM và đổi CRLF → LF.
const readText = (f) => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');

function walk(dir, out = []) {
  // Sắp theo tên để thứ tự node giống nhau trên mọi hệ điều hành (BUILD_STALE so nguyên nội dung).
  for (const ent of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))) {
    if (ent.name.startsWith('.')) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) { if (!SKIP_DIRS.has(ent.name)) walk(p, out); }
    else if (ent.name.endsWith('.md')) out.push(p);
  }
  return out;
}

// ---------------------------------------------------------------- report
const report = [];
const add = (level, code, msg, file) => report.push({ level, code, msg, file: file ? path.relative(ROOT, file) : '' });
const err = (c, m, f) => add('error', c, m, f);
const warn = (c, m, f) => add('warning', c, m, f);
const info = (c, m, f) => add('info', c, m, f);

// ---------------------------------------------------------------- load
const files = walk(ROOT);
const docs = [];
const entities = new Map(); // id -> {id,type,data,file}
const define = (id, type, data, file) => {
  if (entities.has(id)) err('DUP_ID', `ID ${id} bị định nghĩa hai lần (${path.relative(ROOT, entities.get(id).file)} và ${path.relative(ROOT, file)})`, file);
  else entities.set(id, { id, type, data, file });
};

// File nằm ở đúng chỗ của một thực thể thì bắt buộc khai đúng loại; hỏng frontmatter không được làm nó biến mất lặng lẽ.
const ENTITY_FILES = [
  [/^characters\/[^/]+\/CHR-/, 'character'],
  [/^factions\/SEC-/, 'sect'],
  [/^factions\/FAC-/, 'faction'],
  [/^weapons\/divine\/WPN-D/, 'weapon'],
  [/^side-stories\/world-events\/WE-/, 'world-event'],
  [/^main-story\/chapter-/, 'chapter'],
  [/^world\/timeline\.md$/, 'timeline'],
  [/^world\/world-map\.md$/, 'map'],
];
const LISTS = { timeline: ['events', 'event'], map: ['locations', 'location'] };

for (const f of files) {
  const rel = path.relative(ROOT, f);
  const text = readText(f);
  const fm = parseFrontmatter(text);
  docs.push({ file: f, rel, text, fm });
  const want = ENTITY_FILES.find(([re]) => re.test(rel))?.[1];
  if (!fm) { if (want) err('FM_MISSING', `${rel}: không đọc được khối frontmatter "---" (cần type: ${want}); file bị bỏ khỏi mọi phép kiểm`, f); continue; }
  fm.errors.forEach((e) => err('YAML', e, f));
  const d = fm.data;
  if (want && d.type !== want) err('FM_MISSING', `${rel}: type là "${d.type ?? ''}" nhưng file ở vị trí này phải là type: ${want}`, f);
  if (LISTS[d.type]) {
    const [key, type] = LISTS[d.type];
    if (!arr(d[key]).length) err('FM_MISSING', `${rel}: thiếu danh sách ${key}`, f);
    arr(d[key]).forEach((x, i) => {
      if (x && isId(x.id)) define(x.id, type, x, f);
      else err('FM_MISSING', `${rel}: mục ${key} thứ ${i + 1} không có id`, f);
    });
  } else if (['character', 'sect', 'faction', 'weapon', 'chapter', 'world-event'].includes(d.type)) {
    if (isId(d.id)) define(d.id, d.type, d, f);
    else err('FM_MISSING', `${rel}: thiếu id hoặc id sai dạng ("${d.id ?? ''}")`, f);
  }
}
const byType = (t) => [...entities.values()].filter((e) => e.type === t);
const get = (id) => entities.get(id);
const name = (id) => { const e = get(id); return e ? e.data.name || e.data.title || id : id; };

// IDs định nghĩa ngoài frontmatter (danh mục trong file hệ thống)
const catalogIds = new Set();
for (const d of docs) {
  if (d.rel === 'systems/martial-souls.md') for (const m of d.text.matchAll(/\b(MS-G?\d{2})\b/g)) catalogIds.add(m[1]);
  if (d.rel === 'systems/weapons.md') for (const m of d.text.matchAll(/\b(WPN-S\d{2}-[LBT])\b/g)) catalogIds.add(m[1]);
}
const exists = (id) => entities.has(id) || catalogIds.has(id);

// ---------------------------------------------------------------- registry cross-check
const registry = new Map();
{
  const reg = docs.find((d) => d.rel === 'registry.md');
  if (!reg) err('REGISTRY', 'Thiếu registry.md');
  else {
    let header = null;
    for (const line of reg.text.split('\n')) {
      if (!line.startsWith('|')) { header = null; continue; }
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (cells[0] === 'ID') { header = cells; continue; }
      if (!header || /^-+$/.test(cells[0])) continue;
      const id = cells[0];
      if (!isId(id)) continue;
      const row = {}; header.forEach((h, i) => (row[h] = cells[i]));
      const linkM = line.match(/\]\(([^)]+\.md)\)/);
      row.__file = linkM ? linkM[1] : null;
      registry.set(id, row);
    }
  }
}
for (const [id, row] of registry) {
  const e = get(id);
  if (!e) {
    if (/^(CHR-|SEC-|FAC-|WPN-D|CH-)/.test(id)) err('MISSING_FILE', `${id} (${row['Tên'] || ''}) có trong registry nhưng chưa có file/frontmatter`, null);
    continue;
  }
  if (row.__file) {
    const expect = path.normalize(row.__file.startsWith('characters/') || row.__file.includes('/') ? row.__file : '');
    const actualRel = path.relative(ROOT, e.file);
    const regPath = row.__file.includes('/') ? row.__file : null;
    if (regPath && !actualRel.endsWith(path.basename(regPath))) warn('REG_PATH', `${id}: registry trỏ tới ${regPath} nhưng định nghĩa ở ${actualRel}`, e.file);
    void expect;
  }
  if (e.type !== 'character') continue;
  const d = e.data;
  const age = row['Tuổi'];
  if (age && /^\d+$/.test(age) && d.age !== Number(age)) err('REG_AGE', `${id} ${d.name}: tuổi ${d.age} ≠ registry ${age}`, e.file);
  const soul = row['Võ hồn'];
  if (soul && /^MS-\d{2}$/.test(soul) && d.soul !== soul) err('REG_SOUL', `${id} ${d.name}: võ hồn ${d.soul} ≠ registry ${soul}`, e.file);
  // "≈" bỏ qua; ô chỉ có một giá trị (NPC, nhân vật lịch sử "Cảnh giới đỉnh") so với cả realm_start lẫn realm_end.
  const realmCell = (row['Cảnh giới'] || row['Cảnh giới đỉnh'] || '').replace(/≈/g, '');
  const rm = realmCell.match(/(R\d+-T\d+)\s*→\s*(R\d+-T\d+)/) || realmCell.match(/^\s*(R\d+-T\d+)\s*$/);
  if (rm) {
    const end = rm[2] || rm[1];
    if (d.realm_start !== rm[1]) err('REG_REALM', `${id} ${d.name}: realm_start ${d.realm_start} ≠ registry ${rm[1]}`, e.file);
    if (d.realm_end !== end) err('REG_REALM', `${id} ${d.name}: realm_end ${d.realm_end} ≠ registry ${end}`, e.file);
  }
  // Bảng nhân vật lịch sử ghi "Sống: a → b"; ô có chú thích dài (CHR-701) không đọc được thì bỏ qua.
  const life = (row['Sống'] || '').replace(/−/g, '-').match(/^\s*(-?\d+)\s*→\s*(-?\d+)\s*$/);
  if (life) {
    if (d.born !== +life[1]) err('REG_AGE', `${id} ${d.name}: born ${d.born} ≠ registry ${life[1]}`, e.file);
    if (d.died !== +life[2]) err('REG_AGE', `${id} ${d.name}: died ${d.died} ≠ registry ${life[2]}`, e.file);
  }
  // Cột "Gắn với": ID thế lực hoặc "none" đầu tiên; "–" và tên không có ID coi là none.
  if (row['Gắn với'] !== undefined) {
    const want = row['Gắn với'].match(/SEC-\d{2}|FAC-\d{2}|none/)?.[0] || 'none';
    if ((d.sect || 'none') !== want) err('REG_SECT', `${id} ${d.name}: sect ${d.sect} ≠ registry ${want}`, e.file);
  }
  const sectCell = row['Tông môn (cuối)'] || row['Tông môn'] || row['Thế lực'];
  if (sectCell) {
    const toks = sectCell.match(/(SEC-\d{2}|FAC-\d{2}|none)/g);
    if (toks && d.sect !== toks[toks.length - 1] && !(toks[0] === 'none' && d.sect === 'none')) {
      if (!(toks.length > 1 && toks.includes(d.sect))) err('REG_SECT', `${id} ${d.name}: sect ${d.sect} ≠ registry ${toks[toks.length - 1]}`, e.file);
    }
  }
  const st = (row['Kết'] || '').match(/^(alive|dead|sealed|unknown)/);
  if (st && d.status_end !== st[1]) err('REG_STATUS', `${id} ${d.name}: status_end ${d.status_end} ≠ registry ${st[1]}`, e.file);
}
// Chiều ngược: file thực thể nào cũng phải đăng ký (EVT, LOC, WE, MS được registry §5 trỏ sang file khác).
if (docs.some((x) => x.rel === 'registry.md')) for (const e of entities.values()) {
  if (['character', 'sect', 'faction', 'weapon', 'chapter'].includes(e.type) && !registry.has(e.id)) err('REG_MISSING', `${e.id} có file nhưng không có dòng trong registry.md`, e.file);
}

// ---------------------------------------------------------------- từ vựng và kiểu dữ liệu (README §3)
{
  const VOCAB = {
    category: ['protagonist', 'supporting', 'antagonist', 'leader', 'elder', 'disciple', 'npc', 'historical', 'divine'],
    gender: ['nam', 'nữ', 'khác', 'không áp dụng'],
    species: ['human', 'beast', 'entity'],
    status_end: ['alive', 'dead', 'sealed', 'unknown'],
    era: ['khai-thien', 'hinh-thanh', 'tong-mon', 'loan-ky', 'hien-tai', 'tan-uoc'],
    charKind: ['family', 'parent', 'child', 'sibling', 'adoptive', 'teacher', 'student', 'ally', 'friend', 'rival', 'enemy', 'lover', 'betrothed', 'superior', 'subordinate', 'betrayer', 'betrayed_by', 'pact', 'protector', 'protected_by', 'killer', 'killed_by', 'member'],
    sectKind: ['alliance', 'ally', 'neutral', 'rival_resource', 'territorial', 'war', 'enemy', 'blood_feud', 'betrayal', 'marriage_pact', 'vassal', 'trade'],
    weCategory: ['exploration', 'conflict', 'growth', 'politics', 'disaster', 'revelation'],
  };
  const vocab = (who, field, v, list, f) => { if (!list.includes(v)) err('VOCAB', `${who}: ${field} "${v ?? '(trống)'}" không có trong từ vựng README §3 (${list.join('|')})`, f); };
  const num = (who, field, v, f) => { if (v != null && typeof v !== 'number') err('TYPE', `${who}: ${field} phải là số hoặc null (đang là "${v}")`, f); };
  for (const e of entities.values()) {
    const d = e.data; const f = e.file; const id = e.id;
    if (e.type === 'character') {
      for (const k of ['category', 'gender', 'species', 'status_end']) vocab(id, k, d[k], VOCAB[k], f);
      for (const k of ['age', 'born', 'died']) num(id, k, d[k], f);
      // Thần cấp (divine) không có cảnh giới.
      if (d.category !== 'divine') for (const k of ['realm_start', 'realm_end']) if (d[k] !== undefined && !/^R\d+-T\d$/.test(d[k])) err('TYPE', `${id}: ${k} "${d[k]}" không đúng dạng R<cảnh giới>-T<tầng>`, f);
      if (d.status_end != null && (d.status_end === 'dead') !== (typeof d.died === 'number')) err('TYPE', `${id}: status_end "${d.status_end}" không khớp died "${d.died ?? 'null'}" (dead khi và chỉ khi died là năm)`, f);
      for (const r of arr(d.relations)) if (r) vocab(id, `quan hệ → ${r.to}: kind`, r.kind, VOCAB.charKind, f);
    }
    if (e.type === 'sect' || e.type === 'faction') for (const r of arr(d.relations)) {
      if (!r) continue;
      vocab(id, `quan hệ → ${r.to}: kind`, r.kind, VOCAB.sectKind, f);
      num(id, `quan hệ → ${r.to}: score`, r.score, f);
      if (typeof r.score === 'number' && Math.abs(r.score) > 100) err('TYPE', `${id}: quan hệ → ${r.to}: score ${r.score} ngoài −100…100`, f);
    }
    if (e.type === 'world-event') vocab(id, 'category', d.category, VOCAB.weCategory, f);
    if (e.type === 'event') {
      vocab(id, 'era', d.era, VOCAB.era, f);
      num(id, 'year', d.year, f); num(id, 'month', d.month, f);
      if (d.year == null) err('TYPE', `${id}: thiếu year`, f);
      if (typeof d.month === 'number' && !(Number.isInteger(d.month) && d.month >= 1 && d.month <= 12)) err('TYPE', `${id}: month ${d.month} ngoài 1–12`, f);
    }
    for (const k of ['weapons', 'owners', 'sect_history']) for (const x of arr(d[k])) if (x && typeof x === 'object') {
      num(id, `${k}.from`, x.from, f); num(id, `${k}.to`, x.to, f);
    }
  }
}

// ---------------------------------------------------------------- reference collection
function collectRefs(v, out = []) {
  if (Array.isArray(v)) v.forEach((x) => collectRefs(x, out));
  else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => k !== 'note' && collectRefs(x, out));
  else if (isId(v)) out.push(v);
  return out;
}
for (const e of entities.values()) {
  const { id, ...rest } = e.data;
  for (const ref of new Set(collectRefs(rest))) if (!exists(ref)) err('BROKEN_REF', `${e.id} tham chiếu ID không tồn tại: ${ref}`, e.file);
}

// ---------------------------------------------------------------- graph build
const nodes = new Map();
const edges = [];
const node = (id, type, extra = {}) => { if (!nodes.has(id)) nodes.set(id, { id, type, ...extra }); return nodes.get(id); };
// Một cặp (s, t, type, label) chỉ sinh một cạnh: nhiều nguồn khai cùng một liên kết (nhân vật và timeline, thế lực và timeline) không làm phồng số liên kết.
const edgeKeys = new Set();
const edge = (s, t, type, label = '', extra = {}) => {
  if (!(s && t && s !== t && entities.has(s) && entities.has(t))) return;
  const key = `${s}|${t}|${type}|${label}`;
  if (edgeKeys.has(key)) return;
  edgeKeys.add(key); edges.push({ s, t, type, label, ...extra });
};
// Sự kiện ảnh hưởng nhiều tuyến truyện (đặc tả §14.1): ≥ 3 thế lực hoặc ≥ 6 nhân vật tham gia.
const MULTI_RULE = '≥ 3 thế lực hoặc ≥ 6 nhân vật tham gia';
const isMulti = (e) => { const p = arr(e.participants); return p.filter((x) => /^(SEC|FAC)-/.test(x)).length >= 3 || p.filter((x) => /^CHR-/.test(x)).length >= 6; };

const events = byType('event').map((e) => e.data).sort((a, b) => evTime(a) - evTime(b));
const chapters = byType('chapter').map((e) => e.data).sort((a, b) => a.number - b.number);
const eventById = new Map(events.map((e) => [e.id, e]));

for (const e of entities.values()) {
  const d = e.data; const rel = path.relative(ROOT, e.file);
  if (e.type === 'character') node(e.id, 'character', { name: d.name, title: d.title, category: d.category, file: rel, summary: d.summary, born: d.born, died: d.died, realm: `${d.realm_start || '?'} → ${d.realm_end || '?'}`, sect: d.sect, status: d.status_end, species: d.species });
  if (e.type === 'sect' || e.type === 'faction') node(e.id, e.type, { name: d.name, file: rel, summary: d.summary, founded: d.founded, rank: d.rank, emblem: d.emblem });
  if (e.type === 'weapon') node(e.id, 'weapon', { name: d.name, file: rel, summary: d.summary, tier: d.tier, element: d.element, form: d.form,
    owners: arr(d.owners).filter((o) => o && o.owner).map((o) => ({ owner: o.owner, name: isId(o.owner) ? name(o.owner) : o.owner, from: o.from ?? null, to: o.to ?? null, custody: !!o.custody, anomaly: o.anomaly || null, attune: o.attune || null })) });
  if (e.type === 'chapter') node(e.id, 'chapter', { name: `${d.id} ${d.title}`, file: rel, number: d.number, period: d.period, reveals: d.reveals });
  if (e.type === 'world-event') node(e.id, 'world-event', { name: d.name, file: rel, category: d.category, trigger: d.trigger });
  if (e.type === 'event') node(e.id, 'event', { name: d.name, file: rel, year: d.year, month: d.month, era: d.era, chapter: d.chapter, root: d.root, open: d.open, multi: isMulti(d) });
  if (e.type === 'location') node(e.id, 'location', { name: d.name, file: rel, region: d.region, kind: d.kind, danger: d.danger, controller: d.controller });
}

// ---------------------------------------------------------------- checks + edges
const chars = byType('character');
const WORLD_START = (() => { const e = events.find((x) => x.root); return e && typeof e.year === 'number' ? e.year : -30000; })();
const INV_KIND = { parent: 'child', child: 'parent', teacher: 'student', student: 'teacher', superior: 'subordinate', subordinate: 'superior', betrayer: 'betrayed_by', betrayed_by: 'betrayer', protector: 'protected_by', protected_by: 'protector', killer: 'killed_by', killed_by: 'killer' };
const SYM_KIND = new Set(['ally', 'friend', 'rival', 'enemy', 'lover', 'betrothed', 'family', 'sibling', 'pact', 'adoptive']);
// Tuổi tối thiểu (thiên tài) theo cảnh giới: nguồn là bảng ở systems/cultivation-realms.md §4.4
// (R2–R9 = 60% cận dưới tuổi điển hình ở §2, làm tròn lên; R1 không kiểm; R10 truyền thuyết). Sửa bảng đó thì sửa ở đây.
const MIN_AGE = { 1: 0, 2: 6, 3: 9, 4: 11, 5: 15, 6: 21, 7: 33, 8: 54, 9: 90 }; // R10 không có khóa nên không bị kiểm
const ownership = []; // {weapon, owner, from, to, note}

for (const c of chars) {
  const d = c.data; const f = c.file;
  for (const k of ['name', 'category', 'gender', 'realm_start', 'realm_end', 'status_end']) if (d[k] === undefined) err('FIELD', `${c.id}: thiếu trường ${k}`, f);
  const rs = realm(d.realm_start), re = realm(d.realm_end);
  if (rs && re && re.lv < rs.lv && !d.realm_drop_reason) err('REALM_DROP', `${c.id} ${d.name}: cảnh giới giảm ${d.realm_start} → ${d.realm_end} mà không có realm_drop_reason`, f);
  if (d.species !== 'beast' && d.species !== 'entity' && re && typeof d.born === 'number') {
    const endYear = typeof d.died === 'number' ? d.died : END_YEAR;
    const ageEnd = endYear - d.born;
    if (ageEnd < MIN_AGE[re.r]) err('REALM_AGE', `${c.id} ${d.name}: đạt ${d.realm_end} khi mới ${ageEnd} tuổi (tối thiểu thiên tài ≈ ${MIN_AGE[re.r]})`, f);
  }
  if (d.species !== 'beast' && d.species !== 'entity' && rs && typeof d.born === 'number') {
    const year = typeof d.died === 'number' ? Math.min(START_YEAR, d.died) : START_YEAR;
    const age = year - d.born;
    if (age < MIN_AGE[rs.r]) err('REALM_AGE', `${c.id} ${d.name}: ở ${d.realm_start} (HL ${year}) khi mới ${age} tuổi (tối thiểu thiên tài ≈ ${MIN_AGE[rs.r]})`, f);
  }
  if (d.category !== 'divine' && typeof d.born === 'number' && d.born < WORLD_START) err('BORN_BEFORE_WORLD', `${c.id} ${d.name}: sinh năm ${d.born}, trước khi Nguyên Linh tan rã (${WORLD_START}); hồn thú ghi năm sinh thật, niên hạn để ở age`, f);
  if (typeof d.age === 'number' && typeof d.born === 'number' && d.species !== 'beast' && d.born !== START_YEAR - d.age) err('BORN_AGE', `${c.id}: born ${d.born} ≠ ${START_YEAR} − age (${START_YEAR - d.age})`, f);
  if (!arr(d.events).length && !arr(d.chapters).length) err('ISOLATED_CHAR', `${c.id} ${d.name}: không liên kết sự kiện hay chương nào (không nối với cốt truyện chính)`, f);
  if (d.category !== 'divine' && (!d.sect || d.sect === 'none') && !arr(d.sect_history).length) warn('NO_FACTION', `${c.id} ${d.name}: không thuộc thế lực nào và không có sect_history giải thích`, f);
  if (d.sect && d.sect !== 'none') edge(c.id, d.sect, 'member', 'thuộc');
  for (const sh of arr(d.sect_history)) {
    if (!sh) continue;
    if (sh.sect && sh.sect !== 'none' && sh.sect !== d.sect) edge(c.id, sh.sect, 'member_past', `từng thuộc (${sh.from}–${sh.to ?? ''})`);
    if (typeof sh.from === 'number' && typeof d.born === 'number' && sh.from < d.born) err('SECT_TIME', `${c.id} ${d.name}: sect_history ${sh.sect} bắt đầu năm ${sh.from}, trước năm sinh ${d.born}`, f);
    if (typeof sh.to === 'number' && typeof d.died === 'number' && sh.to > d.died) err('SECT_TIME', `${c.id} ${d.name}: sect_history ${sh.sect} kéo đến năm ${sh.to}, sau năm mất ${d.died}`, f);
    if (typeof sh.from === 'number' && typeof sh.to === 'number' && sh.to < sh.from) err('SECT_TIME', `${c.id} ${d.name}: sect_history ${sh.sect} có to ${sh.to} < from ${sh.from}`, f);
    if (typeof d.died === 'number' && sh.to == null) err('SECT_TIME', `${c.id} ${d.name}: đã mất năm ${d.died} nhưng sect_history ${sh.sect} còn để to: null`, f);
  }
  const lastSh = arr(d.sect_history).filter(Boolean).at(-1);
  if (lastSh && typeof d.died !== 'number' && typeof lastSh.to === 'number') err('SECT_TIME', `${c.id} ${d.name}: còn sống nhưng mục cuối của sect_history (${lastSh.sect}) đã đóng ở ${lastSh.to}`, f);
  for (const r of arr(d.relations)) if (r && r.to) edge(c.id, r.to, 'relation', r.kind || '', { note: r.note });
  for (const ev of arr(d.events)) {
    edge(c.id, ev, 'participates', 'tham gia');
    const e = eventById.get(ev);
    if (e && !arr(e.participants).includes(c.id)) warn('EVT_ASYM', `${c.id} liệt kê ${ev} nhưng timeline không có ${c.id} trong participants`, f);
  }
  for (const w of arr(d.weapons)) {
    if (!w || !w.id) continue;
    // Cạnh cầm thần binh sinh từ `owners` của file thần binh (nguồn chuẩn); khai báo chỉ có ở file nhân vật được nối ở mục "character claims".
    const wr = String(w.id).match(/^WPN-S\d{2}-([LBT])$/);
    const need = wr ? { L: 2, B: 4, T: 6 }[wr[1]] : /^WPN-D/.test(w.id) ? 4 : 0;
    if (need && re && re.r < need && d.species !== 'beast') warn('WEAPON_REALM', `${c.id} ${d.name}: dùng ${w.id} cần R${need}, cảnh giới cuối chỉ ${d.realm_end}`, f);
    // Binh khí nhận trước START_YEAR và còn giữ năm đó phải hợp cả realm_start ("<" vì nhận đúng năm ấy có thể là lúc lên cảnh giới).
    if (need && rs && rs.r < need && d.species !== 'beast' && typeof w.from === 'number' && w.from < START_YEAR && (w.to == null || w.to >= START_YEAR)) warn('WEAPON_REALM', `${c.id} ${d.name}: giữ ${w.id} từ ${w.from}, cần R${need} nhưng realm_start (HL ${START_YEAR}) chỉ ${d.realm_start}`, f);
    if (/^WPN-D/.test(w.id) && re && re.r < 8 && !/Cộng Minh|Rèn|giữ hộ|chiếm giữ/i.test(w.note || '')) warn('WEAPON_MODE', `${c.id} ${d.name}: giữ ${w.id} ở ${d.realm_end} (< R8) – ghi chú phải nói rõ chế độ Cộng Minh/Rèn vì chế độ Chiến Đấu cần R8`, f);
  }
}

// timeline participants -> character events symmetry
for (const e of events) {
  for (const p of arr(e.participants)) {
    const pe = get(p);
    if (pe && pe.type === 'character' && !arr(pe.data.events).includes(e.id)) warn('EVT_ASYM', `${e.id} có ${p} (${pe.data.name}) trong participants nhưng file nhân vật không liệt kê ${e.id}`, pe.file);
  }
}

// relation symmetry
for (const c of chars) {
  for (const r of arr(c.data.relations)) {
    const t = r && get(r.to);
    if (t && t.type === 'character' && !arr(t.data.relations).some((x) => x && x.to === c.id)) warn('REL_ASYM', `${c.id} → ${r.to} (${r.kind}) nhưng ${r.to} không có quan hệ ngược lại`, t.file);
    else if (t && t.type === 'character' && r.kind && c.id < r.to) {
      const backs = arr(t.data.relations).filter((x) => x && x.to === c.id).map((x) => x.kind);
      const want = INV_KIND[r.kind] || (SYM_KIND.has(r.kind) ? null : undefined);
      if (want && !backs.includes(want)) warn('REL_KIND', `${c.id} → ${r.to} là ${r.kind} nên ${r.to} → ${c.id} phải là ${want} (đang là ${backs.join('/')})`, t.file);
      if (!want && SYM_KIND.has(r.kind)) for (const b of backs) if (INV_KIND[b]) { const fw = arr(c.data.relations).filter((x) => x && x.to === r.to).map((x) => x.kind); if (!fw.includes(INV_KIND[b])) warn('REL_KIND', `${r.to} → ${c.id} là ${b} nên ${c.id} → ${r.to} phải có ${INV_KIND[b]} (đang là ${fw.join('/')})`, c.file); }
    }
  }
}

// events
for (const e of events) {
  const f = get(e.id).file; const t = evTime(e);
  if (!arr(e.causes).length && !e.root) err('EVT_NO_CAUSE', `${e.id} "${e.name}" không có nguyên nhân (và không đánh dấu root)`, f);
  if (!arr(e.effects).length && !e.open) err('EVT_NO_EFFECT', `${e.id} "${e.name}" không có kết quả (và không đánh dấu open)`, f);
  for (const cz of arr(e.causes)) {
    const c = eventById.get(cz);
    if (c && evTime(c) > t + 1e-9) err('TIME_CAUSE', `${e.id} (${e.year}) có nguyên nhân ${cz} xảy ra sau (${c.year})`, f);
    if (c && !arr(c.effects).includes(e.id)) warn('CAUSE_ASYM', `${cz} không liệt kê ${e.id} trong effects`, f);
    edge(cz, e.id, 'cause', 'dẫn tới');
  }
  for (const ef of arr(e.effects)) {
    const x = eventById.get(ef);
    if (x && evTime(x) + 1e-9 < t) err('TIME_EFFECT', `${e.id} (${e.year}) có kết quả ${ef} xảy ra trước (${x.year})`, f);
    if (x && !arr(x.causes).includes(e.id)) warn('CAUSE_ASYM', `${ef} không liệt kê ${e.id} trong causes`, f);
  }
  if (e.location) edge(e.id, e.location, 'at', 'tại');
  for (const p of arr(e.participants)) {
    const pe = get(p);
    if (!pe) continue;
    if (pe.type === 'sect' || pe.type === 'faction' || pe.type === 'weapon') edge(p, e.id, 'participates', 'tham gia');
    if (pe.type === 'sect' || pe.type === 'faction') {
      if (typeof pe.data.founded === 'number' && e.year < pe.data.founded && e.year > -100000) err('TIME_FACTION', `${e.id} (${e.year}) có ${p} tham gia trước khi lập (${pe.data.founded})`, f);
    }
    if (pe.type === 'character') {
      const d = pe.data;
      if (typeof d.born === 'number' && e.year < d.born) err('TIME_BORN', `${e.id} (${e.year}) có ${p} ${d.name} tham gia trước khi sinh (${d.born})`, f);
      if (typeof d.died === 'number' && e.year > d.died) err('TIME_DIED', `${e.id} (${e.year}) có ${p} ${d.name} tham gia sau khi mất (${d.died})`, f);
    }
  }
  if (e.chapter) edge(e.chapter, e.id, 'contains', 'gồm');
}

// chapters
for (const ch of chapters) {
  const f = get(ch.id).file;
  const evIn = events.filter((e) => e.chapter === ch.id).map((e) => e.id);
  const listed = arr(ch.events);
  for (const x of evIn) if (!listed.includes(x)) err('CH_EVT', `${ch.id} thiếu sự kiện ${x} (timeline gán chương này)`, f);
  for (const x of listed) if (eventById.get(x) && eventById.get(x).chapter !== ch.id) warn('CH_EVT', `${ch.id} liệt kê ${x} nhưng timeline gán ${eventById.get(x).chapter}`, f);
  const from = ym(ch.period && ch.period.from), to = ym(ch.period && ch.period.to);
  if (from == null || to == null) err('TYPE', `${ch.id}: period.from và period.to phải ở dạng "YYYY-MM"`, f);
  for (const x of evIn) { const e = eventById.get(x); const t = evTime(e); if (from != null && to != null && (t < from - 1e-9 || t > to + 1e-9)) err('CH_TIME', `${x} (${e.year}-${e.month}) nằm ngoài thời gian ${ch.id} (${ch.period.from} → ${ch.period.to})`, f); }
  if (ch.next) edge(ch.id, ch.next, 'next', 'tiếp');
  for (const cid of arr(ch.characters)) {
    const c = get(cid); if (!c) continue;
    edge(cid, ch.id, 'appears', 'xuất hiện');
    if (c.type === 'character') {
      if (!arr(c.data.chapters).includes(ch.id)) warn('CH_ASYM', `${ch.id} có ${cid} (${c.data.name}) nhưng file nhân vật không liệt kê ${ch.id}`, c.file);
      const fy = Math.floor(from ?? 0);
      if (typeof c.data.died === 'number' && c.data.died < fy && c.data.category !== 'historical' && c.data.category !== 'divine') err('CH_DEAD', `${cid} ${c.data.name} xuất hiện ở ${ch.id} (${fy}) nhưng đã mất năm ${c.data.died}`, f);
    }
  }
  for (const fid of arr(ch.factions)) edge(fid, ch.id, 'appears', 'xuất hiện');
}
for (const c of chars) for (const chId of arr(c.data.chapters)) {
  const ch = get(chId);
  if (ch && ch.type === 'chapter' && !arr(ch.data.characters).includes(c.id)) warn('CH_ASYM', `${c.id} (${c.data.name}) liệt kê ${chId} nhưng file chương không có nhân vật này`, ch.file);
}
if (chapters.length) {
  chapters.forEach((ch, i) => {
    const want = chapters[i + 1] ? chapters[i + 1].id : null;
    if ((ch.next || null) !== want) warn('CH_CHAIN', `${ch.id}.next = ${ch.next} (mong đợi ${want})`, get(ch.id).file);
  });
}

// sects / factions
for (const s of [...byType('sect'), ...byType('faction')]) {
  const d = s.data; const f = s.file;
  if (!arr(d.chapters).length && !arr(d.events).length) err('ISOLATED_SECT', `${s.id} ${d.name}: không có vai trò (không chương, không sự kiện)`, f);
  if (d.leader && get(d.leader) && get(d.leader).data.sect !== s.id && !arr(get(d.leader).data.sect_history).some((x) => x && x.sect === s.id)) warn('LEADER_SECT', `${s.id}: tông chủ ${d.leader} không thuộc tông này`, f);
  for (const k of ['elders', 'key_members', 'disciples']) for (const m of arr(d[k])) {
    const me = get(m);
    if (me && me.type === 'character' && me.data.sect !== s.id && !arr(me.data.sect_history).some((x) => x && x.sect === s.id)) warn('MEMBER_SECT', `${s.id}.${k} có ${m} (${me.data.name}) nhưng nhân vật không thuộc/không từng thuộc ${s.id}`, f);
  }
  for (const r of arr(d.relations)) {
    if (!r || !r.to) continue;
    edge(s.id, r.to, 'faction_relation', r.kind || '', { score: r.score, note: r.note });
    const t = get(r.to);
    if (t && (t.type === 'sect' || t.type === 'faction')) {
      const back = arr(t.data.relations).find((x) => x && x.to === s.id);
      if (!back) warn('FREL_ASYM', `${s.id} → ${r.to} nhưng ${r.to} không có quan hệ ngược lại`, t.file);
      else if (typeof r.score === 'number' && typeof back.score === 'number' && Math.abs(r.score - back.score) > 10) warn('FREL_SCORE', `${s.id} ↔ ${r.to}: điểm lệch ${r.score} / ${back.score}`, f);
    }
  }
  for (const l of arr(d.territory)) {
    edge(s.id, l, 'territory', 'lãnh địa');
    const le = get(l);
    if (le && le.type === 'location' && le.data.controller !== s.id) warn('TERRITORY', `${s.id} liệt kê ${l} (${le.data.name}) trong territory nhưng world-map ghi controller = ${le.data.controller}`, f);
  }
  for (const ev of arr(d.events)) {
    const e = eventById.get(ev);
    if (!e) continue;
    edge(s.id, ev, 'participates', 'tham gia');
    if (!arr(e.participants).includes(s.id)) warn('FAC_EVT', `${s.id} liệt kê ${ev} trong events nhưng timeline không có ${s.id} trong participants`, f);
    if (typeof d.founded === 'number' && typeof e.year === 'number' && e.year < d.founded) warn('FACTION_EVT_EARLY', `${s.id} liệt kê ${ev} (${e.year}) trong events nhưng lập năm ${d.founded}; chuyển sang prehistory_events`, f);
  }
  for (const ev of arr(d.prehistory_events)) if (eventById.get(ev)) edge(s.id, ev, 'related', 'tiền sử');
  for (const ch of arr(d.chapters)) { const ce = get(ch); if (ce && ce.type === 'chapter' && !arr(ce.data.factions).includes(s.id)) warn('CH_FACTION', `${s.id} liệt kê ${ch} nhưng file chương không có ${s.id} trong factions`, ce.file); }
}

// timeline ghi thế lực trong participants thì file thế lực phải liệt kê sự kiện đó (events hoặc prehistory_events)
for (const e of events) for (const p of arr(e.participants)) {
  const pe = get(p);
  if (pe && (pe.type === 'sect' || pe.type === 'faction') && !arr(pe.data.events).includes(e.id) && !arr(pe.data.prehistory_events).includes(e.id)) warn('FAC_EVT', `${e.id} có ${p} (${pe.data.name}) trong participants nhưng file thế lực không liệt kê ${e.id} trong events/prehistory_events`, pe.file);
}

// weapons
for (const w of byType('weapon')) {
  const d = w.data; const f = w.file;
  const ax = d.axes || {};
  const sum = Object.values(ax).reduce((a, b) => a + (Number(b) || 0), 0);
  // Thần khí: ngân sách đúng bằng con số của cấp, không nới sai số (power-balance §2).
  if (THAN_BUDGET[d.tier] === undefined) err('BUDGET', `${w.id}: tier "${d.tier}" không phải cấp Thần khí (${Object.keys(THAN_BUDGET).join(', ')})`, f);
  else if (d.budget !== THAN_BUDGET[d.tier]) err('BUDGET', `${w.id}: budget ${d.budget} ≠ ngân sách ${THAN_BUDGET[d.tier]} của cấp ${d.tier}`, f);
  if (d.budget) {
    const total = sum + (d.special_cost || 0) - (d.drawback_refund || 0);
    if (Math.abs(total - d.budget) > 1e-9) err('BUDGET', `${w.id}: Σtrục ${sum} + đặc năng ${d.special_cost} − hoàn ${d.drawback_refund} = ${total} ≠ ngân sách ${d.budget}`, f);
    for (const [k, v] of Object.entries(ax)) if (v > d.budget * 0.35 + 1e-9) err('AXIS_CAP', `${w.id}: trục ${k} = ${v} vượt 35% ngân sách`, f);
    if ((d.drawback_refund || 0) > d.budget * 0.08 + 1e-9) err('REFUND_CAP', `${w.id}: hoàn trả nhược điểm vượt 8%`, f);
  }
  if (!arr(d.owners).length) err('WEAPON_OWNER', `${w.id} ${d.name}: không có chủ sở hữu / nguồn gốc`, f);
  if (!d.origin_event) err('WEAPON_ORIGIN', `${w.id}: thiếu origin_event`, f);
  else edge(d.origin_event, w.id, 'origin', 'tạo ra');
  const personal = [];
  for (const o of arr(d.owners)) {
    if (!o) continue;
    ownership.push({ weapon: w.id, owner: o.owner, from: o.from, to: o.to, note: o.note, anomaly: o.anomaly });
    const orgName = typeof o.owner === 'string' && /(Tông|Hội|Môn|Các|Cốc|Lâu|Triều|Đình|Phủ)$/.test(o.owner);
    const isPersonal = !o.custody && !orgName && typeof o.owner === 'string' && (/^CHR-/.test(o.owner) || (!isId(o.owner) && o.owner !== 'none'));
    // Cờ custody / anomaly đi theo cạnh để sơ đồ phân biệt nhận chủ, sở hữu, chiếm giữ và nơi thất lạc.
    if (isId(o.owner) && get(o.owner)) edge(o.owner, w.id, /^CHR-/.test(o.owner) ? 'holds' : 'owns', `${/^CHR-/.test(o.owner) ? 'cầm ' : ''}${o.from ?? ''}–${o.to ?? ''}`,
      { from: o.from ?? null, to: o.to ?? null, ...(o.custody ? { custody: true } : {}), ...(o.anomaly ? { anomaly: o.anomaly } : {}) });
    if (isPersonal) personal.push(o);
    if (/^CHR-/.test(o.owner || '') && get(o.owner)) {
      const cd = get(o.owner).data;
      if (typeof cd.born === 'number' && typeof o.from === 'number' && o.from < cd.born) err('OWN_TIME', `${w.id}: ${o.owner} ${cd.name} nhận chủ năm ${o.from} trước khi sinh (${cd.born})`, f);
      if (typeof cd.died === 'number' && typeof o.to === 'number' && o.to > cd.died + 0.99) err('OWN_TIME', `${w.id}: ${o.owner} ${cd.name} giữ đến ${o.to} sau khi mất (${cd.died})`, f);
      const hasW = arr(cd.weapons).some((x) => x && x.id === w.id);
      if (!hasW) warn('OWN_ASYM', `${w.id} ghi chủ ${o.owner} (${cd.name}) nhưng file nhân vật không có ${w.id} trong weapons`, get(o.owner).file);
    }
  }
  personal.sort((a, b) => (a.from ?? -1e9) - (b.from ?? -1e9));
  for (let i = 1; i < personal.length; i++) {
    const a = personal[i - 1], b = personal[i];
    const aTo = a.to == null ? 1e9 : a.to;
    if (typeof b.from === 'number' && b.from < aTo) err('OWN_OVERLAP', `${w.id}: chủ cá nhân chồng thời gian – ${a.owner} (${a.from}–${a.to ?? 'nay'}) và ${b.owner} (${b.from}–${b.to ?? 'nay'})`, f);
  }
  // Lịch sử thần binh: `events` và `chapters` của file thần binh vào sơ đồ.
  for (const ev of arr(d.events)) {
    const e = eventById.get(ev); if (!e) continue;
    edge(w.id, ev, 'participates', 'tham gia');
    if (e.chapter && !arr(d.chapters).includes(e.chapter)) warn('WPN_CH', `${w.id} liệt kê ${ev} (thuộc ${e.chapter}) nhưng chapters của thần binh không có ${e.chapter}`, f);
  }
  for (const ch of arr(d.chapters)) edge(w.id, ch, 'appears', 'xuất hiện');
}
// timeline ghi thần binh trong participants thì file thần binh phải liệt kê sự kiện đó
for (const e of events) for (const p of arr(e.participants)) {
  const pe = get(p);
  if (pe && pe.type === 'weapon' && !arr(pe.data.events).includes(e.id)) warn('WPN_EVT', `${e.id} có ${p} (${pe.data.name}) trong participants nhưng file thần binh không liệt kê ${e.id} trong events`, pe.file);
}
// character claims vs weapon owners
for (const c of chars) for (const wv of arr(c.data.weapons)) {
  if (!wv || !/^WPN-D/.test(wv.id || '')) continue;
  const w = get(wv.id); if (!w) continue;
  const o = arr(w.data.owners).find((x) => x && x.owner === c.id);
  if (!o) { warn('OWN_ASYM', `${c.id} (${c.data.name}) ghi cầm ${wv.id} nhưng file thần binh không có chủ này`, c.file); edge(c.id, wv.id, 'holds', `cầm ${wv.from ?? ''}–${wv.to ?? ''}`, { from: wv.from ?? null, to: wv.to ?? null }); }
  else if (o.from !== wv.from || (o.to ?? null) !== (wv.to ?? null)) warn('OWN_YEARS', `${c.id} ${wv.id}: năm ở file nhân vật (${wv.from}–${wv.to}) ≠ file thần binh (${o.from}–${o.to})`, c.file);
}
// `divine_weapons` của thế lực ↔ `owners` của thần binh (nguồn chuẩn là owners).
for (const s of [...byType('sect'), ...byType('faction')]) {
  const listed = arr(s.data.divine_weapons);
  for (const wid of listed) {
    const w = get(wid); if (!w || w.type !== 'weapon') continue;
    const mine = arr(w.data.owners).filter((o) => o && o.owner === s.id);
    if (!mine.length) warn('SEC_WPN', `${s.id} liệt kê ${wid} trong divine_weapons nhưng owners của ${wid} không có ${s.id}`, s.file);
    else if (mine.every((o) => o.anomaly || o.custody)) warn('SEC_WPN', `${s.id} liệt kê ${wid} trong divine_weapons nhưng owners chỉ ghi ${s.id} chiếm giữ bất thường (anomaly/custody)`, s.file);
  }
  for (const w of byType('weapon')) {
    if (listed.includes(w.id)) continue;
    if (arr(w.data.owners).some((o) => o && o.owner === s.id && !o.anomaly && !o.custody)) warn('SEC_WPN', `${w.id} ghi ${s.id} là thế lực sở hữu nhưng divine_weapons của ${s.id} không liệt kê ${w.id}`, s.file);
  }
}

// ---- Hồn hoàn theo năm: vòng k phải có trước (hoặc cùng năm) khi vào R(k+1).
// Năm vào cảnh giới: dòng tiểu sử "**YYYY(.MM)…:** … lên/đột phá/đạt R#" và chú thích "(YYYY, lên R#)" trong bảng hồn kỹ.
// Năm nhận vòng: năm lớn nhất trong cột "Nguồn" (bảng) hoặc đoạn nguồn (dạng gạch đầu dòng "Vòng k · …", in đậm hay không).
// Năm nằm ngay trong ô nguồn của vòng k không dùng làm năm vào R(k+1) cho chính vòng đó (hai vế cùng đọc một số thì không kiểm được gì).
// Với người, mọi vòng 1…R(realm_end)−1 không xác định được năm đều được liệt kê (RING_NOYEAR); có năm nhận mà không có năm vào R(k+1) thì RING_NOREALM.
{
  const YR = /\b(1\d{3}|20\d{2})(?:\.(\d{2}))?\b/g;
  const yv = (m) => +m[1] + (m[2] ? (+m[2] - 1) / 12 : 0);
  const docOf = new Map(docs.map((d) => [d.file, d]));
  for (const c of chars) {
    const text = docOf.get(c.file)?.text || '';
    const body = text.replace(/^---[\s\S]*?\n---/, '');
    const reach = {}; // r -> mọi nguồn cho năm vào R r: {y, line, text}
    const note = (r, y, line, text) => (reach[r] ||= []).push({ y, line, text });
    let head2 = '';
    const table = []; // bảng cảnh giới theo chương, theo thứ tự dòng
    for (const line of body.split('\n')) {
      const head = line.match(/^\s*[-*]\s+\*\*(?:≈\s*)?(1\d{3}|20\d{2})(?:\.(\d{2}))?/);
      // "đạt R8 năm 1447", "lên R5 (2001.04)" thắng năm ở đầu dòng ("**1430 – 1448:**").
      if (head) for (const m of line.matchAll(/(?:lên|đột phá|đạt|bước vào)\s+R(\d+)(?:-T\d+)?(?:(?:\s+(?:năm|vào năm|HL)\s+|\s*\((?:HL\s+)?)(1\d{3}|20\d{2})(?:\.(\d{2}))?)?/gi)) note(+m[1], m[2] ? yv([null, m[2], m[3]]) : yv(head), line, m[0]);
      // Mục "Cảnh giới" và "Tuổi": "R4-T9 (1999.08) → R5-T1 (1999.10, …)", "Đạt R8 năm 1975", "R8 từ năm 1962".
      if (/^## /.test(line)) head2 = line;
      if (/^## \d+\. (Cảnh giới|Tuổi)/.test(head2)) for (const m of line.matchAll(/\bR(\d+)(?:-T\d+)?\*{0,2}\s*(?:\((?:HL\s+)?|(?:từ\s+)?năm\s+)(1\d{3}|20\d{2})(?:\.(\d{2}))?/g)) note(+m[1], yv([null, m[2], m[3]]), line, m[0]);
      // Bảng cảnh giới theo chương: "| Cuối CH-05 | R4-T1 | …" (đầu chương lấy period.from, còn lại period.to).
      const cm = line.match(/^\|([^|]*\b(CH-\d{2})\b[^|]*)\|\s*(R(\d+)-T\d+)/);
      const ch = cm && get(cm[2]);
      if (ch && ch.data.period) { const y = ym(/^\s*Đầu/.test(cm[1]) ? ch.data.period.from : ch.data.period.to); if (y != null) note(+cm[4], y, line, cm[0]); }
      if (ch && ch.type === 'chapter') table.push({ label: cm[1].trim(), ch: cm[2], realm: cm[3], lv: realm(cm[3]).lv, start: /^\s*Đầu/.test(cm[1]) });
      // "(1890, lên R7)", "năm 1938 (lên R8)", "năm 1900, lên R8".
      for (const m of line.matchAll(/\b(1\d{3}|20\d{2})(?:\.(\d{2}))?\)?,?\s*\(?lên\s+R(\d+)/g)) note(+m[3], yv(m), line, m[0]);
    }
    // Bảng cảnh giới theo chương ↔ frontmatter: không thấp hơn realm_start, không vượt realm_end,
    // không tụt giữa hai mốc (trừ khi có realm_drop_reason), và mốc ở chương cuối cùng của nhân vật phải bằng realm_end.
    if (table.length) {
      const d = c.data; const rs = realm(d.realm_start), re = realm(d.realm_end); const drop = !!d.realm_drop_reason;
      const lastCh = arr(d.chapters).filter((x) => /^CH-\d{2}$/.test(x)).sort().pop();
      for (let i = 0; i < table.length; i++) {
        const row = table[i];
        if (i && row.lv < table[i - 1].lv && !drop) err('REALM_TABLE', `${c.id} ${d.name}: bảng cảnh giới theo chương tụt từ ${table[i - 1].realm} (${table[i - 1].label}) xuống ${row.realm} (${row.label}) mà không có realm_drop_reason`, c.file);
        if (!drop && rs && row.lv < rs.lv) err('REALM_TABLE', `${c.id} ${d.name}: bảng cảnh giới ghi ${row.realm} ở ${row.label}, thấp hơn realm_start ${d.realm_start}`, c.file);
        if (!drop && re && row.lv > re.lv) err('REALM_TABLE', `${c.id} ${d.name}: bảng cảnh giới ghi ${row.realm} ở ${row.label}, vượt realm_end ${d.realm_end}`, c.file);
        if (rs && row.start && row.ch === 'CH-01' && row.lv !== rs.lv) err('REALM_TABLE', `${c.id} ${d.name}: bảng cảnh giới ghi ${row.realm} ở ${row.label} nhưng realm_start (HL 1998) là ${d.realm_start}`, c.file);
      }
      const last = table[table.length - 1];
      if (re && lastCh && last.ch === lastCh && !last.start && last.lv !== re.lv && (drop || last.lv < re.lv)) err('REALM_TABLE', `${c.id} ${d.name}: bảng cảnh giới ghi ${last.realm} ở ${last.label} (chương cuối của nhân vật) nhưng realm_end là ${d.realm_end}`, c.file);
    }
    const sec = body.match(/\n## \d+\. Hồn kỹ[^\n]*\n([\s\S]*?)(?=\n## |$)/);
    const rings = []; const unknown = []; const re0 = realm(c.data.realm_end);
    const lines = sec ? sec[1].split('\n') : [];
    const hdr = lines.find((l) => /^\|\s*Vòng\s*\|/.test(l));
    const srcCol = hdr ? hdr.split('|').map((x) => x.trim()).findIndex((x) => /^Nguồn/.test(x)) : -1;
    for (const l of lines) {
      let k = null, src = null;
      const t = l.match(/^\|\s*(\d+)\s*\|/);
      if (t && srcCol > 0) { k = +t[1]; src = l.split('|')[srcCol] || ''; }
      const b = l.match(/^\s*-\s+(?:\*\*)?Vòng\s+(\d+)\s*·[^·]*·([^→]*)/);
      if (b) { k = +b[1]; src = b[2]; }
      if (k == null || !src) continue;
      const ys = [...src.matchAll(YR)].map(yv).filter((y) => typeof c.data.born !== 'number' || y >= c.data.born);
      // Không có năm thì lấy chương ghi ở nguồn (đầu chương muộn nhất được nhắc: ước lượng sớm nhất có thể, tránh báo động giả).
      if (!ys.length) for (const m of src.matchAll(/\bCH-\d{2}\b/g)) { const ce = get(m[0]); const y = ce && ce.data.period ? ym(ce.data.period.from) : null; if (y != null) ys.push(y); }
      if (ys.length) rings.push({ k, y: Math.max(...ys), line: l, src });
      else if (re0 && re0.r >= k + 1) unknown.push(k);
    }
    if (re0 && c.data.species !== 'beast' && c.data.species !== 'entity') for (let k = 1; k < re0.r; k++) {
      if (!unknown.includes(k) && !rings.some((x) => x.k === k)) unknown.push(k);
    }
    if (unknown.length) info('RING_NOYEAR', `${c.id} ${c.data.name}: vòng ${unknown.sort((a, b) => a - b).join(', ')} không có năm HL hay chương đọc được ở cột/đoạn nguồn nên RING_YEAR không kiểm được`, c.file);
    const noRealm = [];
    for (const { k, y, line, src } of rings) {
      const years = (reach[k + 1] || []).filter((e) => !(e.line === line && src.includes(e.text))).map((e) => e.y);
      if (!years.length) { if (re0 && re0.r >= k + 1) noRealm.push(k); continue; }
      const by = Math.min(...years);
      if (Math.floor(y) > Math.floor(by) || (y % 1 && by % 1 && y > by + 1e-9))
        err('RING_YEAR', `${c.id} ${c.data.name}: vòng ${k} nhận năm ${y.toFixed(y % 1 ? 2 : 0)} nhưng đã vào R${k + 1} năm ${by.toFixed(by % 1 ? 2 : 0)} (hồn hoàn thứ k là điều kiện để lên R${k + 1})`, c.file);
    }
    if (noRealm.length) info('RING_NOREALM', `${c.id} ${c.data.name}: vòng ${noRealm.join(', ')} có năm nhận nhưng script không đọc được năm vào R(k+1) ngoài chính ô nguồn của vòng, nên RING_YEAR không so được`, c.file);
  }
}

// ---- Chiều quan hệ thân tộc / sư đồ (README §3.1: kind là vai của người được trỏ tới).
// parent/teacher phải sinh trước nhân vật; child/student phải sinh sau. Tàn niệm, hồn thú, thần linh bỏ qua.
{
  const OLDER = { parent: true, teacher: true, child: false, student: false };
  for (const c of chars) for (const r of arr(c.data.relations)) {
    if (!r || !(r.kind in OLDER)) continue;
    const t = get(r.to); if (!t || t.type !== 'character') continue;
    const a = c.data, b = t.data;
    if (typeof a.born !== 'number' || typeof b.born !== 'number' || [a, b].some((x) => x.species === 'beast' || x.species === 'entity' || x.category === 'divine')) continue;
    const ok = OLDER[r.kind] ? b.born < a.born : b.born > a.born;
    if (!ok) err('REL_DIR', `${c.id} → ${r.to} là ${r.kind} nhưng ${r.to} ${b.name} sinh ${b.born}, ${OLDER[r.kind] ? 'không trước' : 'không sau'} ${c.id} ${a.name} (${a.born}); kind là vai của người được trỏ tới`, c.file);
  }
}

// ---- Điều kiện Tân Ước (world-rules §1.4): người giữ mỗi Nguyên Cốt khi làm EVT-129 phải đồng nhịp ≥ 30 ngày.
// Thời điểm đồng nhịp = trường `attune: "YYYY-MM"` của mục owners, mặc định là `from` khi `from` trước năm nghi thức.
{
  const rite = eventById.get('EVT-129');
  if (rite) {
    const T = evTime(rite), Y = rite.year;
    for (const w of byType('weapon')) {
      if (!/^WPN-D/.test(w.id)) continue;
      const cand = arr(w.data.owners).filter((o) => o && /^CHR-/.test(o.owner || '') && !o.custody && (o.from ?? -1e9) <= Y && (o.to == null || o.to >= Y));
      if (!cand.length) { err('TANUOC_ATTUNE', `${w.id}: không có người giữ (CHR, không phải custody) tại ${rite.id} năm ${Y}; Tân Ước cần đủ 12 người nhận chủ, thiếu một cốt thì người dẫn hóa thành phong ấn (world-rules §1.4)`, w.file); continue; }
      const h = cand.sort((a, b) => (b.from ?? -1e9) - (a.from ?? -1e9))[0];
      const at = h.attune != null ? ym(h.attune) : (typeof h.from === 'number' && h.from < Y ? h.from : null);
      if (at == null) err('TANUOC_ATTUNE', `${w.id}: người giữ ${h.owner} nhận cốt năm ${h.from} nhưng thiếu \`attune: "YYYY-MM"\` để kiểm điều kiện đồng nhịp ≥ 30 ngày trước ${rite.id}`, w.file);
      else if (at > T - 1 / 12 + 1e-9) err('TANUOC_ATTUNE', `${w.id}: ${h.owner} đồng nhịp từ ${h.attune ?? h.from}, chưa đủ 30 ngày trước ${rite.id} (${Y}-${String(rite.month || 1).padStart(2, '0')})`, w.file);
    }
  }
}

// ---- Khối bảng sinh bởi balance-sim (divine-weapons, power-balance, weapons, file WPN-D) phải khớp nguồn.
try {
  const { syncDocs } = await import('./balance-sim.mjs');
  for (const x of syncDocs(ROOT, false)) err('DOCS_STALE', `${x.file} [sinh:${x.tag}] ${x.problem}; ${x.problem === 'lệch nguồn' ? 'chạy \`node story/tools/balance-sim.mjs --write\`' : 'sửa tay dấu mốc <!-- sinh:… -->'}`, path.join(ROOT, x.file));
} catch (e) { err('DOCS_STALE', `không chạy được balance-sim để kiểm khối sinh: ${e.message}`, null); }

// world events
for (const we of byType('world-event')) {
  for (const x of arr(we.data.related_events)) edge(we.id, x, 'related', 'mẫu của');
  for (const x of arr(we.data.factions)) edge(we.id, x, 'related', 'liên quan');
  for (const x of arr(we.data.locations)) edge(we.id, x, 'at', 'tại');
}

// Bảng danh mục mẫu sự kiện (world-events/README §7) phải khớp `related_events` và `category` của từng file WE.
{
  const rel = 'side-stories/world-events/README.md';
  const doc = docs.find((d) => d.rel === rel);
  const sec = doc?.text.match(/\n## 7\.[^\n]*\n([\s\S]*?)(?=\n## |$)/);
  const rows = new Map();
  for (const line of sec ? sec[1].split('\n') : []) {
    const id = line.match(/^\|\s*\[?(WE-\d{2})\b/)?.[1];
    if (!id) continue;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    rows.set(id, { category: cells[2] || '', events: (cells[3] || '').match(/EVT-\d{3}/g) || [] });
  }
  const wes = byType('world-event');
  if (wes.length && !sec) err('WE_TABLE', `${rel}: không đọc được bảng danh mục ở mục "## 7."`, doc?.file);
  else {
    const list = (a) => [...new Set(a)].sort().join(', ') || '(trống)';
    for (const we of wes) {
      const row = rows.get(we.id);
      if (!row) { err('WE_TABLE', `${we.id} có file nhưng không có dòng trong bảng §7 của ${rel}`, doc.file); continue; }
      const have = list(arr(we.data.related_events));
      if (list(row.events) !== have) err('WE_TABLE', `${we.id}: bảng §7 ghi sự kiện ${list(row.events)} ≠ related_events ${have}`, doc.file);
      if (row.category !== (we.data.category || '')) err('WE_TABLE', `${we.id}: bảng §7 ghi nhóm "${row.category}" ≠ category "${we.data.category}"`, doc.file);
    }
    for (const id of rows.keys()) if (!get(id)) err('WE_TABLE', `bảng §7 có dòng ${id} nhưng không có file WE tương ứng`, doc.file);
  }
}

// locations controller edges
for (const l of byType('location')) if (isId(l.data.controller)) {
  edge(l.data.controller, l.id, 'territory', 'kiểm soát');
  const s = get(l.data.controller);
  if (s && (s.type === 'sect' || s.type === 'faction') && !arr(s.data.territory).includes(l.id)) warn('TERRITORY', `${l.id} (${l.data.name}) do ${s.id} kiểm soát nhưng ${s.id}.territory không liệt kê`, s.file);
}
// chapters factions -> sect chapters
for (const ch of chapters) for (const sid of arr(ch.factions)) { const s = get(sid); if (s && (s.type === 'sect' || s.type === 'faction') && !arr(s.data.chapters).includes(ch.id)) warn('CH_FACTION', `${ch.id} có ${sid} trong factions nhưng file thế lực không liệt kê ${ch.id}`, s.file); }
// Hồn Triều cycle: events tagged tide: precursor | peak
{
  const peaks = events.filter((e) => e.tide === 'peak').sort((a, b) => evTime(a) - evTime(b));
  const pre = events.filter((e) => e.tide === 'precursor');
  for (let i = 1; i < peaks.length; i++) { const gap = evTime(peaks[i]) - evTime(peaks[i - 1]); if (gap < 994.5 || gap > 1005.5) err('TIDE_CYCLE', `Chu kỳ Hồn Triều ${peaks[i - 1].id} → ${peaks[i].id} dài ${gap.toFixed(1)} năm, ngoài 1 000 ± 5`, get(peaks[i].id).file); }
  for (const p of pre) { const nx = peaks.find((k) => evTime(k) >= evTime(p)); if (!nx) continue; const d = evTime(nx) - evTime(p); if (d < 2 || d > 5) err('TIDE_PHASE', `Tiền triệu ${p.id} → chí cực ${nx.id} cách ${d.toFixed(1)} năm (luật: ≈ 3, Hồn Triều 3–5 năm)`, get(p.id).file); }
  if (peaks.length < 2) warn('TIDE_TAGS', `Chỉ có ${peaks.length} sự kiện gắn tide: peak – không kiểm được chu kỳ Hồn Triều`, null);
}

// markdown links
const seenLinks = new Set();
for (const d of docs) {
  if (GENERATED.has(d.rel)) continue;
  for (const m of d.text.matchAll(/\]\(([^)\s]+)\)/g)) {
    let href = m[1];
    if (/^(https?:|mailto:|#)/.test(href)) continue;
    href = href.split('#')[0];
    if (!href) continue;
    let decoded;
    try { decoded = decodeURI(href); } catch { err('BROKEN_LINK', `link sai mã hóa "%": ${m[1]}`, d.file); continue; }
    const target = path.resolve(path.dirname(d.file), decoded);
    const relT = path.relative(ROOT, target);
    if (GENERATED.has(relT) || relT.startsWith('visualization') || relT.startsWith('reviews')) continue;
    if (!fs.existsSync(target) && !seenLinks.has(d.rel + '|' + href)) { seenLinks.add(d.rel + '|' + href); err('BROKEN_LINK', `link hỏng: ${m[1]}`, d.file); }
  }
}

// isolated nodes (no edges at all)
const degree = new Map();
for (const e of edges) { degree.set(e.s, (degree.get(e.s) || 0) + 1); degree.set(e.t, (degree.get(e.t) || 0) + 1); }
for (const n of nodes.values()) {
  n.degree = degree.get(n.id) || 0;
  if (!n.degree) warn('ISOLATED_NODE', `${n.id} ${n.name || ''} (${n.type}) không có liên kết nào trong sơ đồ`, n.file ? path.join(ROOT, n.file) : null);
}
// dangling storylines: characters alive at end whose last chapter < CH-10 and not dead
for (const c of chars) {
  const d = c.data; const chs = arr(d.chapters).filter((x) => /^CH-\d{2}$/.test(x)).sort();
  if (['protagonist', 'supporting', 'antagonist'].includes(d.category) && d.status_end === 'alive' && chs.length && chs[chs.length - 1] < 'CH-08') warn('DANGLING', `${c.id} ${d.name}: tuyến truyện có thể bị bỏ dở – xuất hiện lần cuối ở ${chs[chs.length - 1]}`, c.file);
}
// divine weapon monopoly at every boundary year (ownership + custody); acknowledged anomalies carry `anomaly: "..."`
{
  const fo = ownership.filter((o) => /^(SEC|FAC)-/.test(o.owner || '') && /^WPN-D/.test(o.weapon));
  const years = [...new Set(fo.flatMap((o) => [o.from, o.to]).filter((y) => typeof y === 'number'))].sort((a, b) => a - b);
  const seen = new Set();
  for (const y of years) {
    const hold = {};
    for (const o of fo) if ((o.from ?? -1e9) <= y && (o.to == null || o.to > y)) (hold[o.owner] ||= []).push(o);
    for (const [k, v] of Object.entries(hold)) if (v.length > 1) {
      const ok = v.filter((o) => !o.anomaly).length <= 1;
      const key = k + v.map((o) => o.weapon).join();
      if (seen.has(key)) continue; seen.add(key);
      if (!ok) warn('MONOPOLY', `${k} giữ ${v.length} Nguyên Cốt tại HL ${y}: ${v.map((o) => o.weapon).join(', ')} (đánh dấu anomaly nếu là bất thường được cốt truyện giải quyết)`, null);
    }
  }
}

// ---------------------------------------------------------------- generated markdown
const linkTo = (fromRel, id) => { const e = get(id); if (!e) return id; return `[${id} ${name(id)}](${path.relative(path.dirname(path.join(ROOT, fromRel)), e.file)})`; };
const HEADER = '> **File sinh tự động** bởi `tools/build-map.mjs` từ frontmatter. Không chỉnh tay; sửa nguồn rồi chạy lại script.\n\n';
function genCharRel() {
  const rel = 'relationships/character-relationships.md';
  let s = `# QUAN HỆ NHÂN VẬT\n\n${HEADER}`;
  const cats = ['protagonist', 'supporting', 'antagonist', 'leader', 'elder', 'disciple', 'npc', 'historical', 'divine'];
  for (const cat of cats) {
    const list = chars.filter((c) => c.data.category === cat).sort((a, b) => a.id.localeCompare(b.id));
    if (!list.length) continue;
    s += `## ${cat}\n\n| Nhân vật | Quan hệ | Với | Ghi chú |\n|---|---|---|---|\n`;
    for (const c of list) for (const r of arr(c.data.relations)) if (r) s += `| ${linkTo(rel, c.id)} | ${r.kind || ''} | ${linkTo(rel, r.to)} | ${String(r.note ?? '').replace(/\|/g, '/')} |\n`;
    s += '\n';
  }
  return [rel, s];
}
function genEventConn() {
  const rel = 'relationships/event-connections.md';
  let s = `# LIÊN KẾT SỰ KIỆN\n\n${HEADER}Sự kiện ảnh hưởng nhiều tuyến truyện được đánh dấu ★ (${MULTI_RULE}).\n\n| Năm | Sự kiện | Nguyên nhân | Kết quả | Tham gia | Chương |\n|---|---|---|---|---|---|\n`;
  for (const e of events) {
    const parts = arr(e.participants);
    const multi = isMulti(e);
    s += `| ${e.year}${e.month ? '.' + String(e.month).padStart(2, '0') : ''} | ${multi ? '★ ' : ''}${e.id} ${e.name} | ${arr(e.causes).join(', ') || (e.root ? '(gốc)' : '')} | ${arr(e.effects).join(', ') || (e.open ? '(mở)' : '')} | ${parts.join(', ')} | ${e.chapter || ''} |\n`;
  }
  return [rel, s];
}
// Cột trạng thái: cờ custody / anomaly / attune ở frontmatter và vai giữ hộ, để bảng không làm rơi thông tin.
function ownStatus(o) {
  const st = [];
  if (o.custody) st.push('Chiếm giữ, chưa nhận chủ');
  if (o.anomaly) st.push(`Bất thường: ${o.anomaly}`);
  if (/giữ hộ/i.test(o.note || '') && !/^CHR-/.test(o.owner || '')) st.push('Giữ hộ');
  if (!st.length) st.push(/^CHR-/.test(o.owner || '') || (!isId(o.owner) && !/(Tông|Hội|Môn|Các|Cốc|Lâu|Triều|Đình|Phủ)$/.test(o.owner || '')) ? 'Nhận chủ' : 'Sở hữu');
  if (o.attune) st.push(`đồng nhịp từ ${o.attune}`);
  return st.join('; ').replace(/\|/g, '/');
}
function genWeaponOwn() {
  const rel = 'relationships/weapon-ownership.md';
  let s = `# LỊCH SỬ SỞ HỮU THẦN BINH\n\n${HEADER}Ràng buộc gốc: [weapon-holders-canon.md](weapon-holders-canon.md). Chỉ số: [divine-weapons.md](../systems/divine-weapons.md).\n\nCột **Trạng thái** lấy từ cờ ở frontmatter: \`custody\` (chiếm giữ vật lý, chưa nhận chủ), \`anomaly\` (bất thường được cốt truyện giải quyết), \`attune\` (thời điểm bắt đầu đồng nhịp, dùng cho điều kiện Tân Ước); tổ chức có ghi chú "giữ hộ" hiện là Giữ hộ.\n\n`;
  for (const w of byType('weapon').sort((a, b) => a.id.localeCompare(b.id))) {
    s += `## ${linkTo(rel, w.id)}\n\n| Chủ / quyền sở hữu | Từ | Đến | Trạng thái | Ghi chú |\n|---|---|---|---|---|\n`;
    for (const o of arr(w.data.owners)) if (o) s += `| ${isId(o.owner) ? linkTo(rel, o.owner) : o.owner} | ${o.from ?? ''} | ${o.to ?? 'nay'} | ${ownStatus(o)} | ${String(o.note ?? '').replace(/\|/g, '/')} |\n`;
    s += '\n';
  }
  return [rel, s];
}

// ---------------------------------------------------------------- output
const counts = report.reduce((a, r) => ((a[r.level] = (a[r.level] || 0) + 1), a), {});
const stats = {
  generated: new Date().toISOString(),
  nodes: nodes.size, edges: edges.length,
  byType: [...nodes.values()].reduce((a, n) => ((a[n.type] = (a[n.type] || 0) + 1), a), {}),
  errors: counts.error || 0, warnings: counts.warning || 0, infos: counts.info || 0,
};
const graph = { stats, nodes: [...nodes.values()], edges, report, rules: { multi: MULTI_RULE }, eras: [
  { id: 'khai-thien', name: 'Khai Thiên Kỷ' }, { id: 'hinh-thanh', name: 'Hồn Kỷ' }, { id: 'tong-mon', name: 'Tông Môn Kỷ' },
  { id: 'loan-ky', name: 'Loạn Kỷ' }, { id: 'hien-tai', name: 'Bình Triều Kỷ (hiện tại)' }, { id: 'tan-uoc', name: 'Tân Ước Kỷ' }] };

const readTemplate = () => readText(path.join(ROOT, 'tools/story-map.template.html'));
// Truyền hàm vào replace để ký tự "$" trong dữ liệu không bị diễn giải thành mẫu thay thế.
const renderHtml = (data) => { const json = JSON.stringify(data).replace(/</g, '\\u003c'); return readTemplate().replace('/*__GRAPH_DATA__*/null', () => json); };

// --check: file sinh trên đĩa có còn khớp nguồn không. Chỉ in ra, không nhúng vào graph.
if (CHECK_ONLY) {
  const readIf = (rel) => (fs.existsSync(path.join(ROOT, rel)) ? readText(path.join(ROOT, rel)) : null);
  const stale = (rel, why) => warn('BUILD_STALE', `${rel} ${why}; chạy \`node story/tools/build-map.mjs\` không cờ để sinh lại`, path.join(ROOT, rel));
  // Bỏ thời điểm sinh và báo cáo trước khi so.
  const comparable = (g) => { const { report: _, stats: s, ...rest } = g; const { generated, ...counted } = s || {}; return JSON.stringify({ stats: counted, ...rest }); };
  for (const [rel, content] of [genCharRel(), genEventConn(), genWeaponOwn()]) {
    const disk = readIf(rel);
    if (disk === null) stale(rel, 'chưa có');
    else if (disk !== content.replace(/\r\n/g, '\n')) stale(rel, 'đã cũ so với frontmatter');
  }
  const jsonRel = 'visualization/graph.json', htmlRel = 'visualization/story-map.html';
  const jsonText = readIf(jsonRel), htmlText = readIf(htmlRel);
  let diskGraph = null;
  try { diskGraph = jsonText === null ? null : JSON.parse(jsonText); } catch { /* hỏng thì coi là cũ */ }
  if (jsonText === null) stale(jsonRel, 'chưa có');
  else if (!diskGraph || comparable(diskGraph) !== comparable(JSON.parse(JSON.stringify(graph)))) stale(jsonRel, 'đã cũ so với frontmatter');
  // HTML so với khuôn hiện tại + graph.json trên đĩa, để bắt cả khuôn vừa sửa mà chưa build lại.
  if (htmlText === null) stale(htmlRel, 'chưa có');
  else if (diskGraph && htmlText !== renderHtml(diskGraph)) stale(htmlRel, 'đã cũ so với tools/story-map.template.html hoặc graph.json');
  stats.warnings = report.filter((r) => r.level === 'warning').length;
}

const byCode = {};
for (const r of report) (byCode[`${r.level}:${r.code}`] ||= []).push(r);
console.log(`\nVạn Hồn Vấn Đạo – build-map: ${stats.nodes} node, ${stats.edges} edge · ${stats.errors} lỗi · ${stats.warnings} cảnh báo${stats.infos ? ` · ${stats.infos} thông tin` : ''}`);
for (const [k, list] of Object.entries(byCode).sort()) {
  console.log(`\n[${k}] ×${list.length}`);
  for (const r of list.slice(0, SHOW_ALL ? 1e9 : 12)) console.log(`  - ${r.msg}${r.file ? `  (${r.file})` : ''}`);
  if (list.length > 12 && !SHOW_ALL) console.log(`  … và ${list.length - 12} mục nữa (dùng --all)`);
}

if (!CHECK_ONLY) {
  for (const [rel, content] of [genCharRel(), genEventConn(), genWeaponOwn()]) fs.writeFileSync(path.join(ROOT, rel), content);
  fs.mkdirSync(path.join(ROOT, 'visualization'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'visualization/graph.json'), JSON.stringify(graph, null, 1));
  fs.writeFileSync(path.join(ROOT, 'visualization/story-map.html'), renderHtml(graph));
  console.log('\nĐã ghi: visualization/story-map.html, visualization/graph.json, relationships/{character-relationships,event-connections,weapon-ownership}.md');
}
process.exitCode = stats.errors ? 1 : 0;

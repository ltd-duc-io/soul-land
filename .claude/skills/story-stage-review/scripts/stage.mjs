#!/usr/bin/env node
// Dựng bối cảnh một giai đoạn từ dữ liệu có cấu trúc (frontmatter) của story/: trạng thái đầu vào, trình tự
// sự kiện, ai/thế lực/thần khí/địa điểm nào ra vào sân khấu, bí mật, và các dấu hiệu đáng soi.
// Kết quả chỉ chỉ chỗ cần xem; phán đoán cốt truyện là việc của người review.
//
// Chạy từ thư mục gốc dự án:
//   node stage.mjs <P4 | CH-05 | EVT-120>   # bối cảnh giai đoạn chứa mục đó
//   node stage.mjs --status                 # giai đoạn nào đã khóa, giai đoạn nào còn phải làm
//   node stage.mjs --save P4                # kiểm báo cáo P4 rồi chụp lại nội dung; từ chối nếu báo cáo thiếu lý do, bằng chứng
//   node stage.mjs --changed P4             # mục nào đã đổi kể từ lần --save gần nhất
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const STORY = path.resolve('story');
const REPORTS = path.join(STORY, 'reviews/stages');
const die = (m) => { throw Object.assign(new Error(m), { known: true }); };
process.on('uncaughtException', (e) => { console.error(e.known ? e.message : e.stack); process.exit(1); });
if (!fs.existsSync(path.join(STORY, 'world/timeline.md'))) die('Không thấy story/world/timeline.md: hãy chạy từ thư mục gốc dự án.');
const { parseFrontmatter } = await import(pathToFileURL(path.join(STORY, 'tools/lib/frontmatter.mjs')).href);
const { stages } = JSON.parse(fs.readFileSync(path.join(HERE, '../references/stages.json'), 'utf8'));

// ---------- thời gian: số tháng tính từ HL 0
const at = (y, m) => y * 12 + ((m || 1) - 1);
const bound = (v, end) => {
  if (typeof v === 'number') return at(v, end ? 12 : 1);
  const [y, m] = v.split('.').map(Number);
  return at(y, m);
};
stages.forEach((s, i) => {
  s.i = i; s.lo = bound(s.from); s.hi = bound(s.to, true);
  // `weapons`/`sect_history` chỉ ghi năm: mốc giữa năm được quy về năm trọn vẹn gần nhất của giai đoạn.
  const [ly, lm] = String(s.from).split('.').map(Number), [hy, hm] = String(s.to).split('.').map(Number);
  s.y0 = lm > 3 ? ly + 1 : ly; s.y1 = hm && hm <= 2 ? hy - 1 : hy;
});
const stageOf = (t) => stages.find((s) => t >= s.lo && t <= s.hi);

// ---------- nạp dữ liệu
const read = (f) => fs.readFileSync(path.join(STORY, f), 'utf8').replace(/\r\n/g, '\n');
const walk = (d) => fs.readdirSync(path.join(STORY, d), { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : e.name.endsWith('.md') ? [`${d}/${e.name}`] : []));
const ent = {};
for (const f of ['characters', 'factions', 'weapons/divine', 'main-story'].flatMap(walk)) {
  const d = parseFrontmatter(read(f))?.data;
  if (d?.id) ent[d.id] = { ...d, file: f };
}
for (const l of parseFrontmatter(read('world/world-map.md')).data.locations) ent[l.id] = { ...l, file: 'world/world-map.md' };
const events = parseFrontmatter(read('world/timeline.md')).data.events
  .map((e, n) => ({ ...e, t: at(e.year, e.month), n }))
  .sort((a, b) => a.t - b.t || a.n - b.n);
const byId = Object.fromEntries(events.map((e) => [e.id, e]));
const chapters = Object.values(ent).filter((e) => e.type === 'chapter').sort((a, b) => a.number - b.number);
for (const c of chapters) {
  const [f, t] = [c.period.from, c.period.to].map((x) => at(...x.split('-').map(Number)));
  c.t = f; c.tEnd = t;
}
const name = (id) => (ent[id] ? `${ent[id].title && ent[id].type === 'chapter' ? ent[id].title : ent[id].name} (${id})` : byId[id] ? `${byId[id].name} (${id})` : id);
const when = (e) => `${e.year}${e.month ? '.' + String(e.month).padStart(2, '0') : ''}`;
const SECRET_PLACE = new Set(['secret_realm', 'forbidden_zone', 'uncharted', 'ruins', 'hidden_base']);

// ---------- nguồn phải đọc: đổi "file#đầu đề" thành khoảng dòng
function sources(s) {
  return s.read.flatMap((r) => {
    const [f, head] = r.split('#');
    if (f.endsWith('/')) return walk(f.slice(0, -1)).map((x) => ({ ref: x, text: read(x) }));
    const lines = read(f).split('\n');
    if (!head) return [{ ref: f, text: lines.join('\n') }];
    const a = lines.findIndex((l) => /^#+ /.test(l) && l.replace(/^#+ /, '').startsWith(head));
    if (a < 0) die(`stages.json: không thấy đầu đề "${head}" trong ${f}`);
    const depth = lines[a].match(/^#+/)[0].length;
    let b = lines.findIndex((l, k) => k > a && /^#+ /.test(l) && l.match(/^#+/)[0].length <= depth);
    if (b < 0) b = lines.length;
    return [{ ref: `${f}:${a + 1}-${b}`, text: lines.slice(a, b).join('\n') }];
  });
}
// ---------- ảnh chụp: mỗi mục của nguồn và mỗi sự kiện một dấu vết, để biết chính xác mục nào đã đổi.
// Chỉ băm thứ làm nên diễn biến; tên gọi, danh sách người tham gia, số thứ tự phân cảnh không mở khóa giai đoạn.
const hash = (x) => crypto.createHash('sha1').update(x.replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 10);
// `effects` trỏ sang giai đoạn sau bị bỏ qua: đó là ghi đối ứng cho một nguyên nhân thêm ở giai đoạn sau.
const evHash = (e) => hash(JSON.stringify([e.year, e.month, e.location, e.tide, e.causes,
  (e.effects || []).filter((x) => byId[x] && stageOf(byId[x].t) === stageOf(e.t))]));
const META = /^(characters|factions|locations|events|prev|next|summary|title|name|id|type|number):.*$/gm;
const clean = (h) => h.replace(/^#+ /, '').replace(/\(\[.*$/, '').trim();
function sections(s) {
  const out = [];
  for (const { ref, text } of sources(s)) {
    const file = ref.replace(/:\d+-\d+$/, '');
    let head = '(đầu file)', raw = '', buf = [];
    const flush = () => {
      const body = buf.join('\n').replace(META, '');
      // Mốc thời gian nằm ở đầu đề ("tháng 5") cũng là diễn biến; số thứ tự phân cảnh thì không.
      const digits = raw.replace(/Phân cảnh \d+/, '').replace(/EVT-\d+/g, '').match(/\d+/g) || [];
      if (body.trim()) out.push({ file, head, raw, hash: hash(digits.join(' ') + '|' + body) });
      buf = [];
    };
    for (const l of text.split('\n')) if (/^#{1,4} /.test(l)) { flush(); raw = l; head = clean(l); } else buf.push(l);
    flush();
  }
  return out;
}
// Những gì báo cáo phải kết luận từng mục: phân cảnh, sự kiện thế giới động, sự kiện – kèm dấu vết nội dung.
function checklist(s) {
  const items = [], secs = sections(s), join = (xs) => hash(xs.map((x) => x.hash).join());
  for (const x of secs) {
    const ch = x.file.match(/chapter-(\d+)\.md/)?.[1], m = x.head.match(/^(?:Phân cảnh (\d+)|Mở đầu ([A-Z])) – (.*)$/);
    if (ch && m) items.push({ id: `CH-${ch}·${m[1] ? 'PC' + m[1] : m[2]}`, name: m[3], hash: x.hash });
  }
  for (const f of new Set(secs.map((x) => x.file))) {
    const we = f.match(/(WE-\d+)/)?.[1];
    if (we) items.push({ id: we, name: parseFrontmatter(read(f))?.data?.name ?? '', hash: join(secs.filter((x) => x.file === f)) });
  }
  for (const e of events) if (stageOf(e.t) === s)
    items.push({ id: e.id, name: e.name, hash: hash(evHash(e) + join(secs.filter((x) => !x.file.includes('chapter-') && x.raw.includes(e.id)))) });
  return items;
}

// ---------- báo cáo
// Bộ mã quy tắc lấy thẳng từ SKILL.md để không có hai nguồn; dấu "(KAD)" = được phép ghi "không áp dụng".
const RULES = [...fs.readFileSync(path.join(HERE, '../SKILL.md'), 'utf8').matchAll(/^- \*\*(C\d[a-z])\*\*( \(KAD\))?/gm)].map((m) => ({ id: m[1], na: !!m[2] }));
const REQUIRED = { 1: 'Độ phủ', 2: 'Mạch giai đoạn', 3: 'Phát hiện', 5: 'Bối cảnh theo thời gian', 6: 'Sổ bàn giao', 7: 'Quyết định', 9: 'Đối chiếu quy tắc', 10: 'Kết luận' };
const part = (text, n) => text.replace(/\r\n/g, '\n').match(new RegExp(`^## ${n}\\. [^\\n]*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm'))?.[1] ?? '';
const reportFile = (s) => path.join(REPORTS, `${s.id}.md`);
const snapFile = (s) => path.join(REPORTS, `${s.id}.json`);
function report(s) {
  if (!fs.existsSync(reportFile(s))) return null;
  const text = fs.readFileSync(reportFile(s), 'utf8');
  // "### F1 · CAO · C5b, C2c · KẾ THỪA · ĐÃ SỬA 2026-01-02 · Tên ngắn"
  const findings = [...part(text, 3).matchAll(/^### (F\d+) · (.*)$/gm)].map((m) => {
    const segs = m[2].replace(/[*`[\]]/g, '').split(' · '), head = segs.slice(0, -1).join(' · ');
    const level = segs[0].trim(), tagged = /KẾ THỪA|LUẬT/.test(head);
    return { id: m[1], level, codes: head.match(/C\d[a-z]/g) || [], law: /LUẬT/.test(head),
      open: !/ĐÃ (SỬA|CHẤP NHẬN)/.test(head), must: tagged || /^(NGHIÊM TRỌNG|CAO)$/.test(level) };
  });
  return { ...(parseFrontmatter(text)?.data ?? {}), text, findings };
}
const rowsOf = (text) => Object.fromEntries(text.split('\n').filter((l) => l.startsWith('|'))
  .map((l) => l.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').split(/(?<!\\)\|/).slice(1, -1).map((x) => x.replace(/[*`]/g, '').trim()))
  .filter((c) => c[0]).reverse().map((c) => [c[0], c]));

const storyFiles = walk('.').map((f) => f.replace(/^\.\//, '')).filter((f) => !f.startsWith('reviews/'));
function resolveFile(ref) {
  const f = ref.replace(/^(\.{0,2}\/)*(story\/)?/, '');
  if (storyFiles.includes(f)) return path.join(STORY, f);
  if (fs.existsSync(path.resolve(ref))) return path.resolve(ref);
  if (fs.existsSync(path.join(REPORTS, path.basename(ref)))) return path.join(REPORTS, path.basename(ref));
  const hit = storyFiles.filter((x) => x.endsWith('/' + f));
  return hit.length === 1 ? path.join(STORY, hit[0]) : null;
}
const citations = (text) => [...new Map([...text.matchAll(/([\w./-]+\.md)(?::(\d+)(?:-(\d+))?)?/g)].map((m) => [m[0], { ref: m[0], file: m[1], a: +m[2] || 0, b: +m[3] || +m[2] || 0 }])).values()];
const linesOf = (f) => fs.readFileSync(f, 'utf8').split(/\r?\n/);

// Lý do phải nói về thứ cụ thể: có tên riêng, mã thần khí, mốc năm; không có thì phải kể đủ dài sau khi bỏ lời chung chung.
const NAMES = new Set(Object.values(ent).filter((e) => e.type !== 'chapter').flatMap((e) => String(e.name).split(/[\s–-]+/)).filter((w) => /^\p{Lu}\p{L}+$/u.test(w)));
const plain = (x) => x.replace(/C\d[a-z]|\S*\.md(:[\d-]+)?|(CH|EVT|WE)-\d+(·\w+)?|[()[\],;:·]/g, ' ').replace(/\s+/g, ' ').trim();
const FILLER = /mọi thứ|đoạn này|phân cảnh này|mạch truyện|(rất |đều |khá )?(hợp lý|hợp lệ|ổn thỏa|ổn|chặt chẽ|logic)|đã kiểm( tra)?|đúng quy tắc|không (thấy|có|phát hiện)( ra)? (lỗi|vấn đề|bất thường)( nào| gì)?/gi;
const vague = (x) => {
  const p = plain(x).replace(FILLER, ' ').replace(/\s+/g, ' ').trim();
  const concrete = /\bD\d{2}\b|\b\d{3,4}\b/.test(p) || p.split(/[^\p{L}]+/u).some((w) => NAMES.has(w));
  return p.length < (concrete ? 12 : 60);
};

// Báo cáo chỉ được lưu khi mọi kết luận có lý do theo quy tắc và khớp với nhau. Trả về danh sách chỗ sai.
function audit(s, r, old) {
  const errs = [], F = Object.fromEntries(r.findings.map((f) => [f.id, f])), items = checklist(s);
  for (const [n, t] of Object.entries(REQUIRED)) if (!part(r.text, n).trim()) errs.push(`thiếu hoặc trống mục "## ${n}. ${t}"`);
  for (const f of r.findings) {
    if (!/^(NGHIÊM TRỌNG|CAO|TRUNG BÌNH)$/.test(f.level)) errs.push(`${f.id}: mức "${f.level}" không hợp lệ`);
    if (!f.codes.length) errs.push(`${f.id}: chưa ghi mã quy tắc bị vi phạm`);
    if (f.law && f.level === 'TRUNG BÌNH') errs.push(`${f.id}: nhãn LUẬT phải từ mức CAO`);
  }
  const must = r.findings.filter((f) => f.open && f.must).map((f) => f.id);
  if (must.length !== r.blocking) errs.push(`blocking: ${r.blocking} nhưng §3 còn ${must.length} mục bắt buộc sửa đang mở${must.length ? ` (${must.join(', ')})` : ''}`);
  const pointed = (where, text) => {
    const ids = text.match(/\bF\d+/g) || [];
    for (const id of ids) if (!F[id]) errs.push(`${where}: trỏ tới ${id} không có ở §3`); else if (!F[id].open) errs.push(`${where}: ${id} đã đóng, viết lại kết luận kèm lý do mới`);
    return ids.filter((id) => F[id]);
  };
  const rows = rowsOf(part(r.text, 5)), rules = rowsOf(part(r.text, 9)), used = {};
  const reuse = (where, why, max) => ((used[max + plain(why)] ||= { max, at: [] }).at.push(where));
  for (const { id, name: n, hash: hv } of items) {
    const last = rows[id]?.at(-1);
    if (last === undefined) { errs.push(`${id} ${n}: chưa có dòng kết luận ở §5`); continue; }
    if (old?.items?.[id] && old.items[id] !== hv && old.rows?.[id] === hash(rows[id].join('|'))) errs.push(`${id} ${n}: nội dung đã đổi mà dòng §5 còn nguyên – xét lại, viết lại hoặc thêm "(xét lại <ngày>)"`);
    if (/^lỏng/i.test(last)) { if (!pointed(id, last).length) errs.push(`${id}: "lỏng" phải trỏ tới Fn`); continue; }
    if (!/^chặt/i.test(last)) { errs.push(`${id}: kết luận phải bắt đầu bằng "chặt" hoặc "lỏng → Fn"`); continue; }
    if (!RULES.some((x) => last.includes(x.id))) errs.push(`${id}: kết luận không dẫn mã quy tắc`);
    const why = last.replace(/^chặt/i, '');
    if (vague(why)) errs.push(`${id}: lý do chung chung, chưa nói diễn biến cụ thể`); else reuse(id, why, 3);
  }
  for (const { id, na } of RULES) {
    const row = rules[id];
    if (!row || row.length < 4) { errs.push(`${id}: chưa có dòng ở §9 (Mã · Kết quả · Lý do · Chỗ dẫn)`); continue; }
    const [, result, why, cite] = row, hit = r.findings.filter((f) => f.open && f.codes.includes(id));
    if (vague(why)) errs.push(`${id}: lý do chung chung, chưa nói diễn biến cụ thể`); else reuse(id, why, 2);
    if (/^không áp dụng/i.test(result)) { if (!na && !(s.i === 0 && id.startsWith('C2'))) errs.push(`${id}: quy tắc này luôn áp dụng`); }
    else if (/^(lỏng|chưa đạt)/i.test(result)) {
      const fs_ = pointed(id, result), hard = fs_.some((x) => F[x].must);
      if (!fs_.length) errs.push(`${id}: "${result}" phải trỏ tới Fn`);
      else if (hard !== /^chưa/i.test(result)) errs.push(`${id}: ${hard ? 'còn mục bắt buộc sửa, phải ghi "chưa đạt"' : 'chỉ còn mục TRUNG BÌNH, phải ghi "lỏng"'}`);
    } else if (/^đạt/i.test(result)) {
      if (!/(CH|EVT|WE)-\d+|\.md\b/.test(cite)) errs.push(`${id}: thiếu chỗ dẫn`);
      if (id.startsWith('C8') && !/(world-rules|systems\/|divine-weapons|cultivation-realms|soul-rings|martial-souls)/.test(cite)) errs.push(`${id}: chưa dẫn điều luật`);
      if (hit.length) errs.push(`${id}: ghi "đạt" nhưng ${hit.map((f) => f.id).join(', ')} đang vi phạm mã này`);
    } else errs.push(`${id}: kết quả "${result}" không hợp lệ`);
  }
  for (const { max, at } of Object.values(used)) if (at.length >= max) errs.push(`cùng một lý do dùng cho ${at.join(', ')}`);
  for (const c of citations(r.text)) {
    const f = resolveFile(c.file);
    if (!f) errs.push(`chỗ dẫn ${c.ref}: không tìm thấy file`);
    else if (c.b > linesOf(f).length || c.b < c.a) errs.push(`chỗ dẫn ${c.ref}: file chỉ có ${linesOf(f).length} dòng`);
  }
  for (const id of new Set(r.text.match(/\b(EVT-\d{3}|CH-\d{2})\b/g))) if (!byId[id] && !ent[id]) errs.push(`chỗ dẫn ${id}: không tồn tại`);
  return errs;
}

// ---------- trạng thái
// Giai đoạn sau phụ thuộc giai đoạn trước qua đúng một thứ: sổ bàn giao (§6) của báo cáo trước.
const handover = (s) => { const r = s.i ? report(stages[s.i - 1]) : null; return r ? hash(part(r.text, 6).replace(/(\.md):[\d-]+/g, '$1')) : null; };
function snapshot(s, r) {
  const items = checklist(s), rows = rowsOf(part(r.text, 5));
  const cites = citations(r.text).filter((c) => c.a).map((c) => [c.ref, hash(linesOf(resolveFile(c.file))[c.a - 1] ?? '')]);
  return {
    report: hash(r.text), handover: handover(s),
    own: { ...Object.fromEntries(events.filter((e) => stageOf(e.t) === s).map((e) => [e.id, evHash(e)])),
      ...sections(s).reduce((o, x) => { const k = `${x.file} § ${x.head}`; o[k] = o[k] ? hash(o[k] + x.hash) : x.hash; return o; }, {}) },
    items: Object.fromEntries(items.map((x) => [x.id, x.hash])),
    rows: Object.fromEntries(items.filter((x) => rows[x.id]).map((x) => [x.id, hash(rows[x.id].join('|'))])),
    cites: Object.fromEntries(cites),
  };
}
function diff(old, now) {
  const gone = Object.keys(old).filter((k) => !(k in now)), added = Object.keys(now).filter((k) => !(k in old)), out = [];
  for (const k of added) {
    const from = gone.findIndex((g) => old[g] === now[k] && g.split(' § ')[0] === k.split(' § ')[0]);
    if (from < 0) out.push(`thêm: ${k}`); else gone.splice(from, 1); // chỉ đổi tên hoặc số thứ tự
  }
  return [...out, ...Object.keys(now).filter((k) => k in old && old[k] !== now[k]).map((k) => `đổi: ${k}`), ...gone.map((k) => `bỏ: ${k}`)];
}
function loadSnap(s) {
  if (!fs.existsSync(snapFile(s))) return null;
  try { return JSON.parse(fs.readFileSync(snapFile(s), 'utf8')); } catch { return die(`${s.id}.json hỏng: xóa file này rồi --save lại`); }
}
function state(s) {
  const r = report(s);
  if (!r) return { label: 'chưa review' };
  if (!Number.isInteger(r.blocking)) return { r, label: 'báo cáo thiếu "blocking: <số>"' };
  const old = loadSnap(s);
  if (!old || old.report !== hash(r.text)) return { r, label: 'báo cáo chưa --save' };
  const own = diff(old.own, snapshot(s, r).own), up = old.handover !== handover(s);
  const todo = [r.blocking && `chờ sửa ${r.blocking} mục bắt buộc`, own.length && `đổi ${own.length} mục`, up && 'sổ bàn giao giai đoạn trước đã đổi'].filter(Boolean);
  const locked = !todo.length, soft = r.findings.filter((f) => f.open && !f.must).map((f) => f.id);
  return { r, own, up, locked, label: (locked ? '**ĐÃ KHÓA**' : todo.join(' · ')) + (soft.length ? ` (còn nên sửa: ${soft.join(', ')})` : '') };
}

const arg = process.argv[2];
if (arg === '--status') {
  console.log('| Giai đoạn | Review | Kết luận | Trạng thái |\n|---|---|---|---|');
  let next = null, moved = null;
  for (const s of stages) {
    let st; try { st = state(s); } catch (e) { st = { label: `LỖI: ${e.message}` }; }
    if (!next && !st.locked) next = s.id;
    const wait = st.locked && moved ? ` – chờ ${moved} kiểm xong phần đổi` : '';
    if (st.own?.length || st.up) moved ||= s.id;
    console.log(`| ${s.id} ${s.name} | ${st.r?.date ?? '–'} | ${st.r?.verdict ?? '–'} | ${st.label}${wait} |`);
  }
  console.log('\nChỉ theo dõi sự kiện và nguồn diễn biến; sửa riêng hồ sơ nhân vật, tông môn không làm mở khóa.');
  console.log(`Làm tiếp: ${next ?? 'không còn giai đoạn nào'}`);
  process.exit(0);
}
if (arg === '--save' || arg === '--changed') {
  const s = stages.find((x) => x.id === (process.argv[3] || '').toUpperCase()) ?? die(`Dùng: ${arg} P1…P7`);
  if (arg === '--changed') {
    // Dùng được cả khi báo cáo đang sửa dở, vì so với lần --save gần nhất.
    const r = report(s) ?? die(`Chưa có báo cáo ${s.id}.md`), old = loadSnap(s) ?? die(`${s.id}: báo cáo chưa --save lần nào`);
    const own = diff(old.own, snapshot(s, { ...r, text: '' }).own);
    console.log(own.length ? own.map((x) => `- ${x}`).join('\n') : 'Nội dung giai đoạn không đổi.');
    if (old.handover !== handover(s)) console.log(`- sổ bàn giao của ${stages[s.i - 1].id} ${old.handover ? 'đã đổi' : 'nay đã có (lần trước tự dựng)'}`);
    process.exit(0);
  }
  const r = report(s) ?? die(`Chưa có báo cáo ${s.id}.md`);
  if (!Number.isInteger(r.blocking)) die('Báo cáo thiếu "blocking: <số>" ở frontmatter.');
  const old = loadSnap(s), errs = audit(s, r, old);
  if (errs.length) die(`CHƯA LƯU ${s.id} – ${errs.length} chỗ phải sửa trong báo cáo:\n${errs.map((x) => '- ' + x).join('\n')}`);
  const snap = snapshot(s, r);
  for (const [ref, h0] of Object.entries(old?.cites ?? {})) if (snap.cites[ref] && snap.cites[ref] !== h0) {
    const at_ = linesOf(resolveFile(ref.split(':')[0])).findIndex((l) => hash(l) === h0) + 1;
    console.log(`Xem lại chỗ dẫn ${ref}: ${at_ ? `dòng cũ nay ở ${at_}` : 'dòng này đã được viết lại'}`);
  }
  fs.writeFileSync(snapFile(s), JSON.stringify(snap, null, 1) + '\n');
  console.log(`Đã lưu ${s.id}: ${state(s).label}`);
  process.exit(0);
}

// ---------- chọn giai đoạn
const key = (arg || '').toUpperCase().replace(/^CH-?0*(\d+)$/, (_, n) => `CH-${n.padStart(2, '0')}`);
const S = stages.find((s) => s.id === key)
  || (ent[key]?.type === 'chapter' && stageOf(ent[key].t))
  || (byId[key] && stageOf(byId[key].t));
if (!S) die(`Không hiểu "${arg ?? ''}". Dùng ${stages.map((s) => s.id).join(', ')}, CH-xx, EVT-xxx hoặc --status.`);

const evs = events.filter((e) => stageOf(e.t) === S);
const chs = chapters.filter((c) => c.t <= S.hi && c.tEnd >= S.lo);
// Mọi lần một thực thể có mặt trên sân khấu: qua sự kiện và qua danh sách của chương.
const seen = {};
const mark = (id, t, where) => { (seen[id] ||= []).push({ t, where }); };
for (const e of events) for (const id of new Set([...(e.participants || []), e.location])) if (id) mark(id, e.t, e.id);
for (const c of chapters) for (const id of new Set([...(c.characters || []), ...(c.factions || []), ...(c.locations || [])])) mark(id, c.t, c.id);
for (const w of Object.values(ent).filter((x) => x.type === 'weapon'))
  for (const id of w.events || []) if (byId[id] && !(byId[id].participants || []).includes(w.id)) mark(w.id, byId[id].t, id);
const inStage = (id) => (seen[id] || []).filter((x) => x.t >= S.lo && x.t <= S.hi);
const before = (id) => (seen[id] || []).filter((x) => x.t < S.lo).sort((a, b) => a.t - b.t);
const after = (id) => (seen[id] || []).filter((x) => x.t > S.hi).sort((a, b) => a.t - b.t);
const uniq = (xs) => [...new Set(xs)];
const refs = (xs) => uniq(xs.map((x) => x.where)).join(', ') || '–';
const out = [];
const h = (t) => out.push('', `## ${t}`, '');
const table = (head, rows) => rows.length
  ? out.push(`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map((c) => String(c ?? '–').replace(/\|/g, '/')).join(' | ')} |`))
  : out.push('(không có)');

out.push(`# ${S.id} · ${S.name}`, '', `Vai trò trong toàn truyện: ${S.role}`, `Trạng thái: ${state(S).label}`,
  `Giai đoạn trước: ${stages[S.i - 1]?.id ?? 'không có'} · Giai đoạn sau: ${stages[S.i + 1]?.id ?? 'không có'}`);

h('1. Nguồn diễn biến – đọc trọn, theo thứ tự này');
for (const x of sources(S)) out.push(`- story/${x.ref}`);

h('2. Trình tự sự kiện');
const tag = (id) => (byId[id] ? `${id}·${stageOf(byId[id].t).id}` : id);
table(['Thời điểm', 'Sự kiện', 'Nơi', 'Do', 'Dẫn tới', 'Có mặt', 'Chương'], evs.map((e) => [
  when(e) + (e.tide ? ` (${e.tide === 'peak' ? 'chí cực' : 'tiền triệu'})` : ''), name(e.id), name(e.location),
  (e.causes || []).map(tag).join(', ') || 'gốc', (e.effects || []).map(tag).join(', ') || 'không',
  (e.participants || []).map((p) => ent[p]?.name ?? p).join(', '), e.chapter]));

h('3. Món nợ từ giai đoạn trước');
out.push('Hệ quả mà sự kiện cũ hứa sẽ xảy ra ở giai đoạn này. Diễn biến phải cho thấy hệ quả đó. Bảng chỉ lấy từ `effects`, **không đủ**: tự tìm thêm điều nhân vật đã chứng kiến, đã hứa hoặc đã biết ở giai đoạn trước.', '');
table(['Sự kiện cũ', 'Phải dẫn tới'], events.filter((e) => e.t < S.lo)
  .map((e) => [`${when(e)} ${name(e.id)}`, (e.effects || []).filter((x) => evs.some((v) => v.id === x)).map(name)])
  .filter(([, x]) => x.length).map(([a, x]) => [a, x.join('; ')]));

h('3b. Món nợ để lại cho giai đoạn sau');
out.push('Đưa vào sổ bàn giao.', '');
table(['Sự kiện', 'Hứa dẫn tới'], evs.map((e) => [`${when(e)} ${name(e.id)}`, (e.effects || []).filter((x) => byId[x] && stageOf(byId[x].t).i > S.i).map((x) => `${name(x)} ở ${stageOf(byId[x].t).id}`)])
  .filter(([, x]) => x.length).map(([a, x]) => [a, x.join('; ')]));

const activeAt = (list) => (list || []).filter((o) => (o.from ?? -Infinity) < S.y0 && (o.to == null || o.to >= S.y0));
const changes = (list) => (list || []).filter((o) => (o.from >= S.y0 && o.from <= S.y1) || (o.to != null && o.to >= S.y0 && o.to <= S.y1 && o.from < S.y0));
const life = (o) => `${o.from ?? '?'}→${o.to ?? 'nay'}`;

const cast = (test) => Object.keys(seen).filter((id) => ent[id] && test(ent[id]) && inStage(id).length)
  .sort((a, b) => inStage(b).length - inStage(a).length || a.localeCompare(b));
// Người chơi chỉ thấy từ chính truyện (P4): thực thể mới có mặt trong tiền sử vẫn là lần đầu với họ.
const MAIN = stages.find((s) => s.id === 'P4');
const newToPlayer = (id) => S.i >= MAIN.i && !before(id).some((x) => x.t >= MAIN.lo);
const isNew = (id) => (!before(id).length ? '**LẦN ĐẦU**' : refs(before(id).slice(-1)) + (newToPlayer(id) ? ' (**LẦN ĐẦU trong chính truyện**)' : ''));

h('4. Nhân vật trên sân khấu');
out.push('Có tên trong danh sách của chương chưa chắc có mặt: có thể chỉ được nhắc hoặc thuộc phần phụ. Xem §10 của chương.', '');
table(['Nhân vật', 'Tuổi đầu GĐ', 'Tông đầu GĐ → đổi trong GĐ', 'Xuất hiện ở', 'Lần trước', 'Lần sau'],
  cast((e) => e.type === 'character').map((id) => {
    const c = ent[id], age = typeof c.born === 'number' ? S.y0 - c.born : null;
    const sect = activeAt(c.sect_history).map((o) => o.sect).join('+') || '–';
    const moved = changes(c.sect_history).filter((o) => o.from >= S.y0).map((o) => `${o.sect} ${o.from}`).join(', ');
    return [name(id), S.i < 2 || age === null ? '–' : age < 0 ? `sinh ${c.born}` : age, sect + (moved ? ` → ${moved}` : ''),
      refs(inStage(id)), isNew(id), refs(after(id).slice(0, 1)) + (typeof c.died === 'number' ? ` · mất ${c.died}` : '')];
  }));

h('5. Tông môn và thế lực trên sân khấu');
table(['Thế lực', 'Lập năm', 'Xuất hiện ở', 'Lần trước', 'Lần sau'],
  cast((e) => e.type === 'sect' || e.type === 'faction').map((id) => [name(id), ent[id].founded, refs(inStage(id)), isNew(id), refs(after(id).slice(0, 1))]));

h('6. Thần khí: ai giữ khi vào giai đoạn, đổi tay thế nào');
table(['Thần khí', 'Đầu giai đoạn', 'Đổi trong giai đoạn', 'Sự kiện nhắc tới'],
  Object.values(ent).filter((e) => e.type === 'weapon' && e.forged <= S.y1).sort((a, b) => a.id.localeCompare(b.id)).map((w) => {
    const label = (o) => `${ent[o.owner]?.name ?? o.owner} ${life(o)}${o.custody || o.anomaly ? ' (chiếm/giữ hộ)' : ''}`;
    return [name(w.id), activeAt(w.owners).map(label).join('; ') || (w.forged >= S.y0 ? 'chưa rèn' : 'KHÔNG GHI AI GIỮ'),
      changes(w.owners).filter((o) => o.from >= S.y0).map(label).join('; ') || 'không', refs(inStage(w.id))];
  }));

h('7. Địa điểm và bí cảnh');
table(['Địa điểm', 'Loại', 'Xuất hiện ở', 'Lần trước', 'Lần sau'],
  cast((e) => e.id.startsWith('LOC-')).sort((a, b) => SECRET_PLACE.has(ent[b].kind) - SECRET_PLACE.has(ent[a].kind))
    .map((id) => [name(id), SECRET_PLACE.has(ent[id].kind) ? `**${ent[id].kind}**` : ent[id].kind, refs(inStage(id)), isNew(id), refs(after(id).slice(0, 1))]));

// "Gợi S2: …" là gieo; "S2: …" hoặc "S3 (nghi): …" là lộ.
const secrets = {};
for (const c of chapters) for (const r of c.reveals || []) {
  const kind = /^Gợi/i.test(r) ? 'hint' : 'reveal';
  for (const id of r.split(':')[0].match(/\bS\d+\b/g) || []) ((secrets[id] ||= { hint: [], reveal: [] })[kind]).push(c);
}
const allSecrets = Object.entries(secrets).sort((a, b) => a[0].slice(1) - b[0].slice(1));
if (chs.length) {
  h('8. Bí mật');
  const mk = (xs) => xs.map((c) => (chs.includes(c) ? `**${c.id}**` : c.id)).join(', ') || 'không có';
  table(['Bí mật', 'Gieo ở', 'Lộ ở'], allSecrets.map(([id, s]) => [id, mk(s.hint), mk(s.reveal)]));
}

h('9. Dấu hiệu cần soi (chưa phải lỗi)');
const flag = [];
for (const [i, a] of evs.entries()) for (const b of evs.slice(i + 1)) {
  if (!a.month || a.t !== b.t || a.location === b.location) continue;
  const both = (a.participants || []).filter((p) => ent[p]?.type === 'character' && (b.participants || []).includes(p));
  if (both.length) flag.push(`CÙNG THÁNG HAI NƠI · ${when(a)}: ${both.map((p) => ent[p].name).join(', ')} ở cả ${name(a.location)} (${a.id}) và ${name(b.location)} (${b.id}) – thứ tự trong tháng và đường đi có hợp lý?`);
}
// P4 mở màn chính truyện nên hầu hết đều là lần đầu (bảng 4–7 đã ghi); từ P5 mới đáng hỏi.
if (S.i >= 4) for (const id of cast((e) => e.type === 'character' || e.id.startsWith('LOC-')).filter(newToPlayer)) {
  const told = chapters.filter((c) => c.tEnd < S.lo && read(c.file).includes(ent[id].name)).map((c) => c.id);
  flag.push(`LẦN ĐẦU · ${name(id)} xuất hiện ở ${refs(inStage(id))} – ${told.length ? `trước đó chỉ được nhắc tên ở ${told.join(', ')}` : 'chưa chương nào trước đó nhắc tên'}`);
}
for (const c of Object.values(ent).filter((e) => e.type === 'character' && !inStage(e.id).length && after(e.id).length && before(e.id).length)) {
  const [p, n] = [before(c.id).at(-1), after(c.id)[0]];
  if (S.i >= 3 && p.t >= stages[S.i - 1].lo) flag.push(`VẮNG MẶT · ${name(c.id)}: có ở ${p.where}, trở lại ở ${n.where}, giai đoạn này không thấy – đang ở đâu, làm gì?`);
}
for (const f of Object.values(ent).filter((e) => (e.type === 'sect' || e.type === 'faction') && S.i >= 3 && evs.length && !inStage(e.id).length))
  flag.push(`THẾ LỰC IM LẶNG · ${name(f.id)} không có mặt trong cả giai đoạn – có sự kiện nào buộc họ phải phản ứng?`);
for (const id of cast((e) => e.type === 'sect' || e.type === 'faction'))
  if (S.i >= MAIN.i && inStage(id).every((x) => x.where.startsWith('CH-'))) flag.push(`THẾ LỰC CHỈ CÓ TÊN · ${name(id)} có trong danh sách ${refs(inStage(id))} nhưng không tham gia sự kiện nào – họ có hành động thật không?`);
for (const e of evs) if (!(e.effects || []).length) flag.push(`KHÔNG HỆ QUẢ · ${name(e.id)}`);
for (const [id, s] of allSecrets) {
  const r = s.reveal[0];
  if (r && chs.includes(r) && !s.hint.some((c) => c.number < r.number)) flag.push(`LỘ KHÔNG GIEO · ${id} lộ ở ${r.id}, không chương nào trước đó gợi`);
  if (!r && s.hint.some((c) => chs.includes(c))) flag.push(`GIEO KHÔNG LỘ · ${id}`);
}
if (S.i >= 3) for (const [i, e] of evs.entries()) {
  const gap = i ? e.t - evs[i - 1].t : 0;
  if (gap >= 4) flag.push(`KHOẢNG TRỐNG · ${gap} tháng giữa ${evs[i - 1].id} (${when(evs[i - 1])}) và ${e.id} (${when(e)}): các phe làm gì?`);
}
// Thế lực và mạch chính trước, nhân vật phụ sau.
const ORDER = ['THẾ LỰC', 'KHOẢNG TRỐNG', 'LỘ KHÔNG', 'GIEO KHÔNG', 'CÙNG THÁNG', 'KHÔNG HỆ QUẢ', 'LẦN ĐẦU', 'VẮNG MẶT'];
const rank = (f) => ORDER.findIndex((o) => f.startsWith(o));
flag.sort((a, b) => rank(a) - rank(b));
out.push(...(flag.length ? flag.map((f) => `- ${f}`) : ['(không có)']));
h('10. Danh sách phải kết luận (bảng §5 của báo cáo, mỗi mã một dòng)');
out.push(...checklist(S).map((x) => `- ${x.id} ${x.name}`));
console.log(out.join('\n'));

#!/usr/bin/env node
// Điều phối vòng review story/: biết giai đoạn nào còn phải làm gì, dựng bối cảnh cho người review, kiểm báo cáo,
// và chỉ cho khóa khi đủ điều kiện. Phán đoán nội dung là việc của người review.
//
// Chạy từ thư mục gốc dự án. <GĐ> = L1, L2, P1…P7, T1, T2, N1…N3, G1, X1.
//   stage.mjs --status                      # bảng trạng thái, hàng đợi, file chưa thuộc giai đoạn nào
//   stage.mjs --start | --restart           # mở vòng đầu | mở vòng mới, mở khóa tất cả
//   stage.mjs --next [GĐ] [--review-only]   # việc phải làm tiếp, tính từ trạng thái trên đĩa
//   stage.mjs <GĐ | CH-05 | EVT-120> [--blind]   # bối cảnh; --blind bỏ những gì làm lộ lỗi đã tìm thấy
//   stage.mjs --check <GĐ>                  # kiểm hình thức báo cáo, chưa khóa
//   stage.mjs --edit <GĐ> <file>… [--claim] # khai file sắp sửa; --claim nhận file đã sửa mà quên khai
//   stage.mjs --queue <GĐ> <mức> <việc> <chỗ dẫn> <từ GĐ>   # ghi việc cho giai đoạn khác
//   stage.mjs --verify <GĐ>                 # mở một lượt kiểm lại, in lời giao cho subagent
//   stage.mjs --verdict <GĐ> <file|-> [--bo 1,3] [--chuyen 2:P5]   # nhận kết quả của subagent; bỏ báo động giả, chuyển lỗi của giai đoạn khác vào hàng đợi
//   stage.mjs --save <GĐ>                   # khóa; từ chối nếu còn thiếu bất cứ điều kiện nào
//   stage.mjs --commit <GĐ>                 # commit riêng giai đoạn vừa khóa, chỉ file trong story/
//   stage.mjs --changed <GĐ>                # mục nào đã đổi kể từ lần khóa gần nhất
//   stage.mjs --allow <mục> <lời người dùng> # chỉ khi người dùng đã cho phép một việc cấm
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { RUN, GENERATED, die, loadRun, saveRun, ensureQueue, loadQueue, addQueue, changes, foreign, listFiles, declare, guard, runTools, treeHash, commit } from './lib/round.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const STORY = path.resolve('story');
const REPORTS = path.join(STORY, 'reviews/stages');
process.on('uncaughtException', (e) => { console.error(e.known ? e.message : e.stack); process.exit(1); });
if (!fs.existsSync(path.join(STORY, 'world/timeline.md'))) die('Không thấy story/world/timeline.md: hãy chạy từ thư mục gốc dự án.');
const { parseFrontmatter } = await import(pathToFileURL(path.join(STORY, 'tools/lib/frontmatter.mjs')).href);
// ALL: mọi giai đoạn theo thứ tự chạy; stages: riêng các giai đoạn cốt truyện, theo thứ tự thời gian.
const ALL = JSON.parse(fs.readFileSync(path.join(HERE, '../references/stages.json'), 'utf8')).stages;
const stages = ALL.filter((s) => s.kind !== 'doc'), IDS = ALL.map((s) => s.id);
const LAST = ALL.at(-1); // giai đoạn tổng kết: chỉ khóa sau mọi giai đoạn khác
const find = (x) => ALL.find((s) => s.id === String(x ?? '').toUpperCase()) ?? die(`Không có giai đoạn "${x ?? ''}". Dùng ${IDS.join(', ')}.`);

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
const read = (f) => (fs.existsSync(path.join(STORY, f)) ? fs.readFileSync(path.join(STORY, f), 'utf8').replace(/\r\n/g, '\n')
  : die(`Thiếu story/${f}. File bị xóa hay đổi tên thì lấy lại từ git; không được xóa file trong vòng.`));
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
// File tài liệu: tách theo đầu đề, bỏ qua dòng # nằm trong khối dữ liệu đầu file và khối mã.
function docSections(file) {
  const lines = read(file).split('\n'), out = [];
  let h2 = null, head = '(đầu file)', buf = [], fence = false, fm = lines[0] === '---';
  const flush = () => { if (buf.join('').trim()) out.push({ file, h2, head, text: buf.join('\n'), hash: hash(buf.join('\n')) }); buf = []; };
  lines.forEach((l, i) => {
    if (fm) { if (i && l === '---') fm = false; } else if (/^(```|~~~)/.test(l)) fence = !fence;
    else if (!fence && /^#{2,3} /.test(l)) { flush(); head = clean(l); if (/^## /.test(l)) h2 = head; }
    buf.push(l);
  });
  flush();
  return out;
}
const docFiles = (s) => [...new Set(sources(s).map((x) => x.ref))];
const ENTITY = new Set(['character', 'sect', 'faction', 'weapon', 'world-event']);
function sections(s) {
  if (s.kind === 'doc') return docFiles(s).flatMap(docSections);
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
// Giai đoạn tài liệu: mỗi file thực thể một mục, mỗi đầu đề ## của file luật một mục, cộng các mục kiểm xuyên suốt.
function docChecklist(s) {
  const items = [];
  for (const f of docFiles(s)) {
    const secs = docSections(f), d = parseFrontmatter(read(f))?.data, join = (xs) => hash(xs.map((x) => x.hash).join());
    if (ENTITY.has(d?.type)) { items.push({ id: d.id, name: d.name, hash: join(secs) }); continue; }
    const base = f.replace(/\.md$/, '');
    if (!secs.some((x) => x.h2)) { items.push({ id: base, name: 'cả file', hash: join(secs) }); continue; }
    if (d) items.push({ id: `${base}§dữ-liệu`, name: 'khối dữ liệu đầu file', hash: join(secs.filter((x) => !x.h2)) });
    for (const h2 of new Set(secs.map((x) => x.h2).filter(Boolean)))
      items.push({ id: `${base}§${h2.match(/^(\d+)\./)?.[1] ?? h2}`, name: h2, hash: join(secs.filter((x) => x.h2 === h2)) });
  }
  return [...items, ...(s.checks ?? []).map((c) => ({ ...c, hash: '' }))];
}
function checklist(s) {
  if (s.kind === 'doc') return docChecklist(s);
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
// Bộ mã quy tắc lấy thẳng từ rules.md để không có hai nguồn; dấu "(KAD)" = được phép ghi "không áp dụng".
const RULE_FILE = '.claude/skills/story-stage-review/references/rules.md';
const ALL_RULES = [...fs.readFileSync(path.join(HERE, '../references/rules.md'), 'utf8').matchAll(/^- \*\*([CD]\d[a-z])\*\*( \(KAD\))?/gm)].map((m) => ({ id: m[1], na: !!m[2] }));
const rulesOf = (s) => ALL_RULES.filter((r) => r.id[0] === (s.kind === 'doc' ? 'D' : 'C'));
const REQUIRED = { 1: 'Độ phủ', 2: 'Mạch giai đoạn', 3: 'Phát hiện', 5: 'Bối cảnh theo thời gian', 6: 'Sổ bàn giao', 7: 'Quyết định', 9: 'Đối chiếu quy tắc', 10: 'Kết luận' };
const titleOf = (s, n) => (s.kind === 'doc' && { 2: 'Tóm tắt tài liệu', 5: 'Kết luận từng mục', 6: 'Dữ kiện chuẩn' }[n]) || REQUIRED[n];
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
    return { id: m[1], level, codes: head.match(/\b[CD]\d[a-z]\b/g) || [], law: /LUẬT/.test(head),
      open: !/ĐÃ (SỬA|CHẤP NHẬN)/.test(head), fixed: /ĐÃ SỬA/.test(head), accepted: /ĐÃ CHẤP NHẬN/.test(head), waiting: /CHỜ NGƯỜI DÙNG/.test(head), must: tagged || /^(NGHIÊM TRỌNG|CAO)$/.test(level) };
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
const plain = (x) => x.replace(/\b[CD]\d[a-z]\b|\S*\.md(:[\d-]+)?|(CH|EVT|WE)-\d+(·\w+)?|[()[\],;:·]/g, ' ').replace(/\s+/g, ' ').trim();
const FILLER = /mọi thứ|đoạn này|phân cảnh này|mạch truyện|(rất |đều |khá )?(hợp lý|hợp lệ|ổn thỏa|ổn|chặt chẽ|logic)|đã kiểm( tra)?|đúng quy tắc|không (thấy|có|phát hiện)( ra)? (lỗi|vấn đề|bất thường)( nào| gì)?/gi;
const vague = (x) => {
  const p = plain(x).replace(FILLER, ' ').replace(/\s+/g, ' ').trim();
  const concrete = /\bD\d{2}\b|\b\d{3,4}\b/.test(p) || p.split(/[^\p{L}]+/u).some((w) => NAMES.has(w));
  return p.length < (concrete ? 12 : 60);
};

// Mục "**Tên** – …" của §7, kể cả các dòng gạch đầu dòng bên dưới nó.
const decision = (r, label) => part(r.text, 7).match(new RegExp(`\\*\\*${label}\\*\\*([\\s\\S]*?)(?=^\\*\\*(?:Đã chấp nhận|Nhật ký sửa|Ghi nhận thêm)|(?![\\s\\S]))`, 'm'))?.[1] ?? '';
const passesOf = (s) => run?.passes[s.id] ?? [];

// Báo cáo phải có lý do theo quy tắc cho mọi kết luận và khớp với nhau. Trả về danh sách chỗ sai.
function audit(s, r, old) {
  const errs = [], F = Object.fromEntries(r.findings.map((f) => [f.id, f])), items = checklist(s), RULES = rulesOf(s), doc = s.kind === 'doc';
  for (const n of Object.keys(REQUIRED)) if (!part(r.text, n).trim()) errs.push(`thiếu hoặc trống mục "## ${n}. ${titleOf(s, n)}"`);
  if (Object.keys(F).length !== r.findings.length) errs.push('§3: có hai phát hiện trùng ID');
  const log = decision(r, 'Nhật ký sửa').split(/^(?=- )/m), accepted = decision(r, 'Đã chấp nhận').split(/^(?=- )/m);
  const about = (xs, id) => xs.filter((x) => new RegExp(`^- \\W*${id}\\b`).test(x)).join('\n');
  for (const f of r.findings) {
    if (!/^(NGHIÊM TRỌNG|CAO|TRUNG BÌNH)$/.test(f.level)) errs.push(`${f.id}: mức "${f.level}" không hợp lệ`);
    if (!f.codes.length) errs.push(`${f.id}: chưa ghi mã quy tắc bị vi phạm`);
    for (const c of f.codes) if (!RULES.some((x) => x.id === c)) errs.push(`${f.id}: mã ${c} không thuộc bộ quy tắc của ${s.id}`);
    if (f.law && f.level === 'TRUNG BÌNH') errs.push(`${f.id}: nhãn LUẬT phải từ mức CAO`);
    const why = about(log, f.id), missing = ['Chọn:', 'Bỏ:', 'Vì sao:'].filter((k) => !why.includes(k));
    if (f.fixed && missing.length) errs.push(`${f.id}: ĐÃ SỬA nhưng Nhật ký sửa ở §7 thiếu ${why ? missing.map((x) => `"${x}"`).join(', ') : 'dòng của nó'}`);
    if (f.accepted && !/người dùng/i.test(about(accepted, f.id))) errs.push(`${f.id}: ĐÃ CHẤP NHẬN chỉ dùng khi người dùng nói vậy; §7 "Đã chấp nhận" phải có dòng ${f.id} dẫn lời người dùng`);
  }
  const must = r.findings.filter((f) => f.open && f.must).map((f) => f.id);
  if (must.length !== r.blocking) errs.push(`blocking: ${r.blocking} nhưng §3 còn ${must.length} mục NGHIÊM TRỌNG, CAO hoặc có nhãn đang mở${must.length ? ` (${must.join(', ')})` : ''}`);
  const pointed = (where, text) => {
    const ids = text.match(/\bF\d+/g) || [];
    for (const id of ids) if (!F[id]) errs.push(`${where}: trỏ tới ${id} không có ở §3`); else if (!F[id].open) errs.push(`${where}: ${id} đã đóng, viết lại kết luận kèm lý do mới`);
    return ids.filter((id) => F[id]);
  };
  const rows = rowsOf(part(r.text, 5)), rules = rowsOf(part(r.text, 9)), used = {};
  const reuse = (where, why, max) => ((used[max + plain(why)] ||= { max, at: [] }).at.push(where));
  const [good, bad] = doc ? ['đạt', 'chưa đạt'] : ['chặt', 'lỏng'];
  for (const { id, name: n, hash: hv } of items) {
    const last = rows[id]?.at(-1);
    if (last === undefined) { errs.push(`${id} ${n}: chưa có dòng kết luận ở §5`); continue; }
    if (old?.items?.[id] && old.items[id] !== hv && old.rows?.[id] === hash(rows[id].join('|'))) errs.push(`${id} ${n}: nội dung đã đổi mà dòng §5 còn nguyên – xét lại, viết lại hoặc thêm "(xét lại <ngày>)"`);
    if (last.toLowerCase().startsWith(bad)) { if (!pointed(id, last).length) errs.push(`${id}: "${bad}" phải trỏ tới Fn`); continue; }
    if (!last.toLowerCase().startsWith(good)) { errs.push(`${id}: kết luận phải bắt đầu bằng "${good}" hoặc "${bad} → Fn"`); continue; }
    if (!RULES.some((x) => last.includes(x.id))) errs.push(`${id}: kết luận không dẫn mã quy tắc`);
    const why = last.slice(good.length);
    if (vague(why)) errs.push(`${id}: lý do chung chung, chưa nói điều cụ thể`); else reuse(id, why, 3);
  }
  for (const { id, na } of RULES) {
    const row = rules[id];
    if (!row || row.length < 4) { errs.push(`${id}: chưa có dòng ở §9 (Mã · Kết quả · Lý do · Chỗ dẫn)`); continue; }
    const [, result, why, cite] = row, hit = r.findings.filter((f) => f.open && f.codes.includes(id));
    if (vague(why)) errs.push(`${id}: lý do chung chung, chưa nói điều cụ thể`); else reuse(id, why, 2);
    if (/^không áp dụng/i.test(result)) { if (!na && !(s.id === 'P1' && id.startsWith('C2'))) errs.push(`${id}: quy tắc này luôn áp dụng`); }
    else if (/^(lỏng|chưa đạt)/i.test(result)) {
      const fs_ = pointed(id, result), hard = fs_.some((x) => F[x].must);
      if (!fs_.length) errs.push(`${id}: "${result}" phải trỏ tới Fn`);
      else if (hard !== /^chưa/i.test(result)) errs.push(`${id}: ${hard ? 'còn mục NGHIÊM TRỌNG, CAO hoặc có nhãn, phải ghi "chưa đạt"' : 'chỉ còn mục TRUNG BÌNH, phải ghi "lỏng"'}`);
    } else if (/^đạt/i.test(result)) {
      if (!/(CH|EVT|WE|CHR|SEC|FAC)-\d+|\.md\b/.test(cite)) errs.push(`${id}: thiếu chỗ dẫn`);
      if (/^(C8|D1)/.test(id) && !/(world-rules|systems\/|divine-weapons|cultivation-|soul-|martial-souls|power-balance|worldbuilder)/.test(cite)) errs.push(`${id}: chưa dẫn điều luật`);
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
  // Mỗi lượt kiểm lại đã xong phải có dòng ở §11, đúng số lỗi được nêu và được nhận.
  const log11 = rowsOf(part(r.text, 11));
  for (const p of passesOf(s).filter((x) => x.kept !== undefined)) {
    const row = log11[p.n];
    if (!row || row.length < 5) { errs.push(`§11: chưa có dòng cho lượt kiểm lại ${p.n} (Lượt · Ngày · Nêu · Nhận · Bỏ, vì sao)`); continue; }
    if (+row[2] !== p.raw || +row[3] !== p.kept) errs.push(`§11 lượt ${p.n}: ghi nêu ${row[2]}, nhận ${row[3]} nhưng kết quả đã nộp là nêu ${p.raw}, nhận ${p.kept}`);
    if (p.raw > p.kept && row[4].length < 30) errs.push(`§11 lượt ${p.n}: bỏ ${p.raw - p.kept} lỗi mà chưa nói vì sao`);
  }
  return errs;
}

// ---------- trạng thái
// Giai đoạn cốt truyện sau phụ thuộc giai đoạn trước qua đúng một thứ: sổ bàn giao (§6) của báo cáo trước.
const prevOf = (s) => (s.kind === 'doc' ? null : stages[s.i - 1] ?? null);
const handover = (s) => { const p = prevOf(s), r = p ? report(p) : null; return r ? hash(part(r.text, 6).replace(/(\.md):[\d-]+/g, '$1')) : null; };
const ownOf = (s) => ({ ...(s.kind === 'doc' ? {} : Object.fromEntries(events.filter((e) => stageOf(e.t) === s).map((e) => [e.id, evHash(e)]))),
  ...sections(s).reduce((o, x) => { const k = `${x.file} § ${x.head}`; o[k] = o[k] ? hash(o[k] + x.hash) : x.hash; return o; }, {}) });
// Dấu vết nội dung một giai đoạn: lượt kiểm lại chỉ có giá trị với đúng nội dung nó đã đọc.
const fingerprint = (s) => hash([...Object.values(ownOf(s)).sort(), handover(s)].join());
function snapshot(s, r) {
  const items = checklist(s), rows = rowsOf(part(r.text, 5));
  const cites = citations(r.text).filter((c) => c.a).map((c) => [c.ref, hash(linesOf(resolveFile(c.file))[c.a - 1] ?? '')]);
  return {
    round: run.round, report: hash(r.text), handover: handover(s), own: ownOf(s),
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
  try { return JSON.parse(fs.readFileSync(snapFile(s), 'utf8')); } catch { return die(`${s.id}.json hỏng: lấy lại bản ở commit gần nhất`); }
}

const run = loadRun(), queue = loadQueue(IDS), openFor = (s) => queue.filter((q) => q.open && q.to === s.id);
const STRICT = 4; // từ lượt kiểm lại này chỉ nhận NGHIÊM TRỌNG và CAO, để vòng lặp có điểm dừng
// Bước phải làm tiếp của một giai đoạn, suy từ đĩa chứ không từ trí nhớ của phiên.
function state(s, ch) {
  const r = report(s), old = loadSnap(s);
  if (!run) {
    if (!r) return { step: 'review', label: 'chưa review' };
    const same = old && old.report === hash(r.text) && !diff(old.own, ownOf(s)).length && old.handover === handover(s) && !r.blocking;
    return { r, step: 'review', label: same ? '**ĐÃ KHÓA** (trước khi có vòng)' : 'đã đổi sau lần review cũ' };
  }
  const q = openFor(s), wait = q.length ? ` · hàng đợi ${q.map((x) => x.id).join(', ')}` : '';
  if (!r || r.round !== run.round) return { step: 'review', r: null, label: `chưa review${wait}` };
  const relock = old?.round === run.round, own = relock ? diff(old.own, ownOf(s)) : [], up = relock && old.handover !== handover(s);
  const base = { r, old, relock, own, up }, delta = [own.length && `đổi ${own.length} mục`, up && 'sổ bàn giao giai đoạn trước đã đổi'].filter(Boolean).join(' · ');
  const at_ = (step, label) => ({ ...base, step, label: (delta ? `${delta} · ` : '') + label + wait });
  const asked = r.findings.filter((f) => f.open && f.waiting), open = r.findings.filter((f) => f.open);
  if (asked.length) return at_('ask', `**CHỜ NGƯỜI DÙNG** ${asked.map((f) => f.id).join(', ')}`);
  if (!Number.isInteger(r.blocking)) return at_('report', 'báo cáo thiếu "blocking: <số>"');
  if (open.length) return at_('fix', `chờ sửa ${open.map((f) => f.id).join(', ')}`);
  if (q.length) return at_('queue', 'còn việc');
  const last = passesOf(s).filter((p) => p.kept !== undefined).at(-1);
  // Lượt vừa rồi còn lỗi mà story/ chưa đổi gì: các lỗi đó chưa được sửa, có thể chưa vào báo cáo.
  if (last && !last.clean && last.tree === treeHash()) return { ...at_('fix', `lượt kiểm lại ${last.n} còn ${last.kept} lỗi chưa sửa`), found: last.found };
  const errs = audit(s, r, old);
  if (errs.length) return { ...at_(delta ? 'delta' : 'report', `báo cáo còn ${errs.length} chỗ phải sửa`), errs };
  if (!last?.clean || last.fp !== fingerprint(s)) return at_('verify', `chờ kiểm lại lượt ${(last?.n ?? 0) + 1}`);
  if (!relock || delta || old.report !== hash(r.text)) return at_('save', 'kiểm lại đã sạch, chờ khóa');
  const mine = (ch ?? changes()).filter((x) => run.files[x.file] === s.id || new RegExp(`^story/reviews/stages/${s.id}\\.`).test(x.file));
  return mine.length ? { ...at_('commit', '**ĐÃ KHÓA**, chưa commit'), locked: true } : { ...at_('done', '**ĐÃ KHÓA**'), locked: true };
}

// ---------- độ phủ: mọi file .md phải thuộc ít nhất một giai đoạn; file chỉ được đọc một phần thì nêu phần còn sót
function uncovered() {
  const whole = new Set(), partial = {};
  for (const s of ALL) for (const x of sources(s)) {
    const m = x.ref.match(/^(.*\.md):(\d+)-(\d+)$/);
    if (m) (partial[m[1]] ||= []).push([+m[2], +m[3]]); else whole.add(x.ref);
  }
  const skip = (f) => f === 'CHANGELOG.md' || f.startsWith('reviews/') || GENERATED.includes(`story/${f}`);
  return walk('.').map((f) => f.replace(/^\.\//, '')).filter((f) => !skip(f) && !whole.has(f)).flatMap((f) => {
    if (!partial[f]) return [f];
    return read(f).split('\n').flatMap((l, i) => (/^## /.test(l) && !partial[f].some(([a, b]) => i + 1 >= a && i + 1 <= b) ? [`${f}:${i + 1} ${l}`] : []));
  });
}

// ---------- lời giao cho người kiểm lại: không chứa gì về các lỗi đã tìm thấy
const neutral = (x) => x.replace(/\((?:chờ|đã sửa|sửa theo)[^)]*\)/gi, '').replace(/\b(?:P\d·)?(?:F\d+|SX-\d+|Q\d+)\b/g, '').replace(/ĐÃ (SỬA|CHẤP NHẬN)( [\d-]+)?/g, '').trim();
const settled = () => ALL.flatMap((s) => { const r = report(s); return r ? decision(r, 'Đã chấp nhận').split('\n').map((l) => l.replace(/^[\s–*-]+/, '').trim()).filter((l) => l && !/^chưa có/i.test(l)).map((l) => `- ${neutral(l)}`) : []; });
function brief(s, p) {
  const prev = prevOf(s), pr = prev && report(prev), doc = s.kind === 'doc', set = doc ? 'D' : 'C', chosen = settled();
  return `Bạn là người review độc lập bộ tài liệu thiết kế game ở story/. CHỈ ĐỌC: không tạo, sửa, xóa file nào, không chạy lệnh nào ghi ra đĩa.
Thư mục gốc: ${process.cwd()}

Tự đọc và tự kết luận. KHÔNG mở story/reviews/, story/CHANGELOG.md, story/visualization/, và không xem lịch sử git (log, diff, show, blame, status):
những chỗ đó chứa nhận xét của người khác.

1. Đọc ${RULE_FILE}: bộ quy tắc ${set}, "Cái gì là phát hiện", "Mức độ".
2. Đọc luật để đối chiếu: story/world/world-rules.md${doc ? ', story/README.md §1–§4 và §7, van-hon-van-dao-worldbuilder.md §12, cùng file systems/ liên quan' : ', story/systems/divine-weapons.md §1, story/systems/cultivation-realms.md'}.
3. ${p.scope === 'delta' ? `Giai đoạn ${s.id} (${s.name}) đã được kiểm trọn trước đây; nay chỉ kiểm PHẦN ĐỔI dưới đây. Đọc trọn từng mục, mục liền trước và liền sau, và những nơi khác trong story/ dùng cùng dữ kiện. Chỉ nêu lỗi nằm ở các mục này hoặc do chúng gây ra:
${p.changed.map((x) => `   - ${x}`).join('\n')}` : `Chạy \`node .claude/skills/story-stage-review/scripts/stage.mjs ${s.id} --blind\` để lấy bối cảnh giai đoạn ${s.id} (${s.name}), rồi đọc TRỌN từng nguồn, từ dòng đầu tới dòng cuối; file dài thì đọc nhiều lần:`}
${p.sources.map((x) => `   - ${x}`).join('\n')}
4. ${doc ? `Đi từng mục, từng thực thể ${p.scope === 'delta' ? 'đã đổi' : 'trong danh sách phải kết luận'}. Tính lại số; thử lách từng cơ chế; mỗi con số, năm, tên người giữ thì grep nơi khác trong story/ để đối chiếu.` : `Đi từng sự kiện, từng phân cảnh${p.scope === 'delta' ? ' đã đổi' : ''} theo thứ tự thời gian. Ở mỗi bước hỏi: vì sao lúc này, mỗi người tới từ đâu, ai đáng lẽ phải phản ứng, bước sau có dùng đúng trạng thái không.`} Xét đủ mọi mã quy tắc ${set}.
5. Trước khi nêu một lỗi, tìm lời giải ở nơi khác trong story/. Không nêu lỗi câu chữ.${p.n >= STRICT ? ' Lần này chỉ nêu lỗi mức NGHIÊM TRỌNG và CAO.' : ''} Không có lỗi là kết quả hợp lệ; đừng nêu cho có.
${chosen.length ? `\nTác giả đã chốt những điều sau, không nêu lại:\n${chosen.join('\n')}\n` : ''}${pr && part(pr.text, 6).trim() ? `\nTrạng thái cuối giai đoạn trước (${prev.id}), dùng làm trạng thái đầu vào:\n${neutral(part(pr.text, 6))}\n` : ''}
Trả lời đúng dạng này, không thêm phần nào khác:
ĐÃ ĐỌC
- <từng nguồn ở bước 3 đã đọc trọn, mỗi dòng một đường dẫn>
LỖI
1. <NGHIÊM TRỌNG|CAO|TRUNG BÌNH> · <mã quy tắc> · <file:dòng> · <vấp ở đâu> · <trái với gì, file:dòng> · <câu trả lời phép thử mức>
2. …
Không có lỗi nào thì thay cả phần LỖI bằng một dòng: KHÔNG CÓ LỖI`;
}

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const needRun = () => run ?? die('Chưa có vòng nào: chạy --start trước.');
const mdFiles = () => walk('.').map((f) => f.replace(/^\.\//, '')).filter((f) => !f.startsWith('reviews/'));
const forbid = () => {
  const { bad, warn } = guard(run, parseFrontmatter, mdFiles());
  if (bad.length) die(`VIỆC CẤM – hoàn lại rồi chọn cách sửa khác; không có cách nào khác thì gắn CHỜ NGƯỜI DÙNG và hỏi:\n${bad.map((x) => '- ' + x).join('\n')}`);
  if (warn.length) console.log(`Tự xem lại, phải chắc chỉ đổi chi tiết chứ không đổi kết cục hay bỏ cơ chế:\n${warn.map((x) => '- ' + x).join('\n')}\n`);
};
const STEP = {
  review: (s) => `Đọc trọn nguồn, review, ghi story/reviews/stages/${s.id}.md (round: ${run?.round ?? 1}), rồi --check ${s.id}. Bối cảnh: stage.mjs ${s.id}`,
  report: (s, st) => `Sửa báo cáo theo các chỗ dưới đây (xét lại thật, không điền cho qua):\n${(st.errs ?? []).map((x) => '- ' + x).join('\n')}`,
  delta: (s, st) => `Chỉ xét phần đổi (--changed ${s.id}) rồi cập nhật báo cáo:\n${(st.errs ?? []).map((x) => '- ' + x).join('\n')}`,
  fix: (s, st) => `Sửa hết các phát hiện đang mở. Khai file trước khi sửa: --edit ${s.id} <file>…${st.found ? `\nCác lỗi người kiểm lại nêu, phải có ở §3:\n${st.found.map((x) => '- ' + x).join('\n')}` : ''}`,
  queue: (s) => `Giải quyết hàng đợi: mỗi việc mở một phát hiện ở §3, sửa, rồi ghi "xong" trong queue.md.\n${openFor(s).map((q) => `- ${q.id} · ${q.level} · ${q.text} · ${q.cite} · từ ${q.from}`).join('\n')}`,
  verify: (s) => `Kiểm lại bằng một subagent mới: --verify ${s.id}`,
  save: (s) => `Khóa: --save ${s.id}`,
  commit: (s) => `Commit riêng giai đoạn này: --commit ${s.id}`,
  ask: () => 'DỪNG: hỏi người dùng về các phát hiện CHỜ NGƯỜI DÙNG, mỗi cái kèm các cách sửa và việc cấm mà từng cách chạm phải.',
};

const argv = process.argv.slice(2), arg = argv[0];
const COMMANDS = {
  '--status'() {
    const ch = changes(), sts = ALL.map((s) => { try { return state(s, ch); } catch (e) { return { label: `LỖI: ${e.message}` }; } });
    const n = sts.filter((x) => x.locked).length;
    console.log(run ? `Vòng ${run.round}, bắt đầu ${run.started}: đã khóa ${n}/${ALL.length} giai đoạn.\n` : 'Chưa có vòng nào. Vòng đầu sẽ mở khóa và review lại tất cả.\n');
    console.log('| Giai đoạn | Review | Kết luận | Lượt kiểm lại | Trạng thái |\n|---|---|---|---|---|');
    ALL.forEach((s, i) => console.log(`| ${s.id} ${s.name} | ${sts[i].r?.date ?? '–'} | ${sts[i].r?.verdict ?? '–'} | ${passesOf(s).filter((p) => p.kept !== undefined).length || '–'} | ${sts[i].label} |`));
    const left = queue.filter((q) => q.open), miss = uncovered(), other = foreign(run, ch);
    console.log(`\nHàng đợi: ${left.length ? '\n' + left.map((q) => `- ${q.id} cho ${q.to} · ${q.level} · ${q.text}`).join('\n') : 'trống'}`);
    console.log(`File .md chưa thuộc giai đoạn nào (trừ CHANGELOG.md, reviews/ và file sinh tự động): ${miss.length ? '\n' + miss.map((x) => `- ${x}`).join('\n') : 'không có'}`);
    console.log(`Thay đổi chưa commit không thuộc vòng này: ${other.length ? '\n' + listFiles(other) : 'không có'}`);
    const k = sts.findIndex((x) => !x.locked || x.step === 'commit');
    console.log(`Làm tiếp: ${!run ? '/story-stage-review để bắt đầu vòng 1' : k < 0 ? 'không còn gì, story/ đã qua trọn vòng' : `${ALL[k].id} – ${sts[k].label}`}`);
  },
  '--start'() {
    if (run) die(`Vòng ${run.round} đã có: dùng --next để chạy tiếp, hoặc --restart để làm lại từ đầu.`);
    open_(1, {});
  },
  '--restart'() { open_((run?.round ?? 0) + 1, run?.files ?? {}); },
  '--next'() {
    needRun();
    const only = argv.includes('--review-only'), pick = argv.slice(1).find((x) => !x.startsWith('--')), ch = changes(), other = foreign(run, ch);
    if (other.length) { console.log(`DỪNG: story/ có thay đổi chưa commit không thuộc vòng này. Của vòng mà quên khai thì --edit … --claim; không phải thì báo người dùng.\n${listFiles(other)}`); process.exit(3); }
    // Giai đoạn đang sửa dở làm cho xong trước, rồi mới tới giai đoạn sớm nhất còn việc. Giai đoạn tổng kết luôn sau cùng.
    const busy = ALL.filter((s) => s !== LAST && ch.some((x) => run.files[x.file] === s.id || new RegExp(`^story/reviews/stages/${s.id}\\.`).test(x.file)));
    for (const s of pick ? [find(pick)] : [...busy, ...ALL.filter((x) => !busy.includes(x))]) {
      const st = state(s, ch);
      if (st.step === 'done' || (only && !['review', 'report'].includes(st.step))) continue;
      if (only && st.step === 'report' && st.relock) continue;
      console.log(`Vòng ${run.round} · ${s.id} ${s.name}\nBước: ${st.step} – ${st.label}\n${STEP[st.step](s, st)}`);
      const mine = ch.filter((x) => run.files[x.file] === s.id);
      if (mine.length) console.log(`Đang sửa dở (xem git diff trước khi làm tiếp):\n${listFiles(mine)}`);
      return;
    }
    console.log(`XONG: ${only ? `${pick ? find(pick).id : 'mọi giai đoạn'} đã có báo cáo của vòng ${run.round}` : pick ? `${find(pick).id} đã khóa và đã commit` : `cả ${ALL.length} giai đoạn đã khóa và đã commit`}.`);
  },
  '--check'() {
    needRun();
    const s = find(argv[1]), r = report(s) ?? die(`Chưa có báo cáo ${s.id}.md`);
    if (r.round !== run.round) die(`${s.id}.md phải có "round: ${run.round}" ở frontmatter.`);
    if (!Number.isInteger(r.blocking)) die('Báo cáo thiếu "blocking: <số>" ở frontmatter.');
    const errs = audit(s, r, loadSnap(s));
    if (errs.length) die(`${s.id} – ${errs.length} chỗ phải sửa trong báo cáo:\n${errs.map((x) => '- ' + x).join('\n')}`);
    console.log(`Báo cáo ${s.id} đúng dạng. Đang mở: ${r.findings.filter((f) => f.open).map((f) => f.id).join(', ') || 'không có'}.`);
  },
  '--edit'() {
    needRun();
    const s = find(argv[1]), files = argv.slice(2).filter((x) => x !== '--claim');
    if (!files.length) die('Thiếu tên file.');
    const done = declare(run, s.id, files, argv.includes('--claim'));
    saveRun(run);
    console.log(`Đã khai cho ${s.id}: ${done.join(', ')} (kèm CHANGELOG.md)`);
    const reopen = ALL.filter((x) => x !== s && state(x, []).locked && sources(x).some((y) => done.includes(`story/${y.ref.replace(/:\d+-\d+$/, '')}`)));
    if (reopen.length) console.log(`Sẽ mở lại phần đổi của giai đoạn đã khóa: ${reopen.map((x) => x.id).join(', ')}`);
  },
  '--queue'() {
    needRun();
    const [, to, level, text, cite, from] = argv;
    if (argv.length !== 6) die('Dùng: --queue <GĐ> <mức> "<việc>" "<file:dòng>" <từ GĐ>');
    console.log(`Đã ghi ${addQueue(IDS, find(to).id, level, text, cite, find(from).id)} cho ${find(to).id}.`);
  },
  '--verify'() {
    needRun();
    const s = find(argv[1]), st = state(s);
    if (st.step !== 'verify') die(`${s.id} chưa tới bước kiểm lại. Đang ở bước ${st.step}: ${st.label}`);
    forbid();
    const list = run.passes[s.id] ||= [], changed = st.relock ? [...st.own, ...(st.up ? [`trạng thái đầu vào (cuối ${prevOf(s).id}) đã đổi: soi các mã C2`] : [])] : [];
    if (list.at(-1) && list.at(-1).kept === undefined) list.pop(); // lượt mở dở, chưa có kết quả
    const scope = changed.length ? 'delta' : 'full', touched = new Set(st.own.map((x) => x.replace(/^\S+ /, '').split(' § ')[0]).map((x) => (byId[x] ? 'world/timeline.md' : x)));
    const src = scope === 'full' ? sources(s).map((x) => `story/${x.ref}`) : [...touched].filter((f) => fs.existsSync(path.join(STORY, f))).map((f) => `story/${f}`);
    if (!src.length) src.push(`story/${sources(s)[0].ref}`); // chỉ trạng thái đầu vào đổi: soi chỗ mở đầu giai đoạn
    const p = { n: (list.at(-1)?.n ?? 0) + 1, date: today(), scope, fp: fingerprint(s), tree: treeHash(), sources: src, changed };
    list.push(p); saveRun(run);
    console.log(`Lượt ${p.n} của ${s.id} (${scope === 'full' ? 'đọc trọn' : 'chỉ phần đổi'}). Giao NGUYÊN VĂN phần dưới vạch cho một subagent MỚI, chỉ đọc; không thêm gì.\nKhông sửa story/ tới khi nộp kết quả bằng --verdict ${s.id} <file|->.\n${'-'.repeat(20)}\n${brief(s, p)}`);
  },
  '--verdict'() {
    needRun();
    const s = find(argv[1]), list = passesOf(s), p = list.at(-1);
    if (!p || p.kept !== undefined) die(`${s.id}: không có lượt kiểm lại nào đang mở. Chạy --verify ${s.id} trước.`);
    if (p.tree !== treeHash() || p.fp !== fingerprint(s)) { list.pop(); saveRun(run); die(`Lượt ${p.n} bỏ: story/ đã đổi trong lúc kiểm. Xem git diff, rồi --verify ${s.id} lại.`); }
    const text = fs.readFileSync(argv[2] === '-' || !argv[2] ? 0 : argv[2], 'utf8'), none = /^\W*KHÔNG CÓ LỖI/m.test(text);
    const miss = p.sources.filter((x) => !text.includes(x.replace(/^story\/|:\d+-\d+$/g, '')));
    if (!/ĐÃ ĐỌC/.test(text) || miss.length) die(`Kết quả chưa dùng được: subagent chưa xác nhận đã đọc ${miss.join(', ') || 'nguồn nào'}. Giao lại lượt này cho một subagent mới.`);
    const raw = [...text.matchAll(/^\W*(\d+)\.\s*\W*(NGHIÊM TRỌNG|CAO|TRUNG BÌNH)\W.*$/gm)].map((m) => ({ no: +m[1], level: m[2], line: m[0].replace(/^\W*\d+\.\s*/, '').replace(/\*\*/g, '').trim() }));
    if (none === raw.length > 0) die('Kết quả không đọc được: phải có danh sách lỗi đánh số "1. CAO · …", hoặc đúng một dòng KHÔNG CÓ LỖI.');
    if (new Set(raw.map((x) => x.no)).size !== raw.length) die('Kết quả có hai lỗi trùng số thứ tự.');
    const opt = (k) => (argv.includes(k) ? (argv[argv.indexOf(k) + 1] ?? '').split(',').filter(Boolean) : []), known = (n) => raw.find((x) => x.no === +n) ?? die(`Không có lỗi số ${n}`);
    const drop = opt('--bo').map((n) => known(n).no), move = opt('--chuyen').map((x) => { const [n, to] = x.split(':'); return { ...known(n), to: find(to) }; });
    if (move.some((x) => x.to === s || drop.includes(x.no))) die('--chuyen: phải sang giai đoạn khác, và không trùng với --bo');
    const out_ = new Set([...drop, ...move.map((x) => x.no)]), low = p.n >= STRICT ? raw.filter((x) => x.level === 'TRUNG BÌNH' && !out_.has(x.no)) : [];
    const kept = raw.filter((x) => !out_.has(x.no) && !low.includes(x));
    for (const x of move) {
      const cell = x.line.split(' · ');
      console.log(`Lỗi số ${x.no} → ${addQueue(IDS, x.to.id, x.level, cell.filter((_, i) => i && i !== 2).join(' · ') || x.line, cell[2] || 'xem Việc', s.id)} cho ${x.to.id}`);
    }
    Object.assign(p, { raw: raw.length, kept: kept.length, clean: !kept.length, found: kept.map((x) => x.line.slice(0, 700)) });
    for (const k of ['sources', 'changed', ...(p.clean ? ['tree', 'found'] : [])]) delete p[k];
    for (const x of list.slice(0, -1)) { delete x.found; delete x.tree; }
    saveRun(run);
    console.log(`Lượt ${p.n}: nêu ${raw.length}, nhận ${kept.length}, bỏ ${drop.length}, chuyển ${move.length}${low.length ? `, ${low.length} lỗi TRUNG BÌNH không nhận vì đã từ lượt ${STRICT} (ghi vào "Ghi nhận thêm")` : ''}.\nThêm vào §11: | ${p.n} | ${p.date} | ${raw.length} | ${kept.length} | <từng số bị bỏ hay chuyển và vì sao, kèm chỗ dẫn; không có thì –> |`);
    console.log(p.clean ? `SẠCH. Cập nhật báo cáo rồi --save ${s.id}.` : `Đưa các lỗi số ${kept.map((x) => x.no).join(', ')} vào §3, sửa hết, rồi --verify ${s.id} lại bằng subagent mới.`);
  },
  '--save'() {
    needRun();
    const s = find(argv[1]), r = report(s) ?? die(`Chưa có báo cáo ${s.id}.md`), errs = [];
    if (r.round !== run.round) errs.push(`báo cáo không phải của vòng này: cần "round: ${run.round}"`);
    if (!Number.isInteger(r.blocking)) errs.push('thiếu "blocking: <số>" ở frontmatter');
    const old = loadSnap(s), open = r.findings.filter((f) => f.open);
    errs.push(...audit(s, r, old));
    if (open.length) errs.push(`còn phát hiện chưa đóng: ${open.map((f) => f.id).join(', ')}`);
    for (const q of openFor(s)) errs.push(`hàng đợi còn ${q.id}: ${q.text}`);
    const last = passesOf(s).at(-1);
    if (last?.clean !== true) errs.push(last ? `lượt kiểm lại ${last.n} ${last.kept === undefined ? 'chưa có kết quả' : `còn ${last.kept} lỗi`}: phải có lượt sạch sau lần sửa cuối` : 'chưa kiểm lại bằng subagent lần nào');
    else if (last.fp !== fingerprint(s)) errs.push(`nội dung đã đổi sau lượt kiểm lại ${last.n}: phải --verify lại`);
    if (s === LAST) {
      const ch = changes(), wait = ALL.filter((x) => x !== s && state(x, ch).step !== 'done');
      if (wait.length) errs.push(`giai đoạn tổng kết chỉ khóa sau cùng; còn ${wait.map((x) => x.id).join(', ')} chưa khóa hoặc chưa commit`);
      for (const x of uncovered()) errs.push(`chưa thuộc giai đoạn nào: ${x}`);
    }
    if (!errs.length) errs.push(...runTools()); // công cụ chỉ chạy khi báo cáo đã đủ
    if (errs.length) die(`CHƯA KHÓA ${s.id} – ${errs.length} chỗ phải sửa:\n${errs.map((x) => '- ' + x).join('\n')}`);
    forbid();
    const snap = snapshot(s, r);
    for (const [ref, h0] of Object.entries(old?.cites ?? {})) if (snap.cites[ref] && snap.cites[ref] !== h0) {
      const at_ = linesOf(resolveFile(ref.split(':')[0])).findIndex((l) => hash(l) === h0) + 1;
      console.log(`Xem lại chỗ dẫn ${ref}: ${at_ ? `dòng cũ nay ở ${at_}` : 'dòng này đã được viết lại'}`);
    }
    fs.writeFileSync(snapFile(s), JSON.stringify(snap, null, 1) + '\n');
    console.log(`Đã khóa ${s.id}. Tiếp theo: --commit ${s.id}`);
  },
  '--commit'() {
    needRun();
    const s = find(argv[1]), ch = changes(), st = state(s, ch);
    if (st.step !== 'commit') die(st.step === 'done' ? `${s.id} không có gì để commit.` : `${s.id} chưa khóa (bước ${st.step}: ${st.label}), không commit.`);
    const other = foreign(run, ch);
    if (other.length) die(`Có thay đổi trong story/ không thuộc vòng này. Của vòng mà quên khai thì --edit ${s.id} <file> --claim; không phải thì dừng và báo người dùng:\n${listFiles(other)}`);
    const content = ch.filter((x) => run.files[x.file] === s.id && x.file !== 'story/CHANGELOG.md');
    if (content.length && !ch.some((x) => x.file === 'story/CHANGELOG.md')) die('Đã sửa nội dung mà story/CHANGELOG.md chưa có dòng mới.');
    forbid();
    const errs = runTools();
    if (errs.length) die(`Công cụ báo lỗi, không commit:\n${errs.map((x) => '- ' + x).join('\n')}`);
    const again = passesOf(s).filter((p) => p.clean).length > 1, { files, id } = commit(run, s.id, `docs(story): ${again ? 'kiểm phần đổi' : 'review'} ${s.commit}${run.round > 1 ? ` (vòng ${run.round})` : ''}`);
    console.log(`Đã commit ${id} cho ${s.id}: ${files.length} file, đều trong story/. Chưa push.`);
  },
  '--changed'() {
    // Dùng được cả khi báo cáo đang sửa dở, vì so với lần khóa gần nhất.
    const s = find(argv[1]), old = loadSnap(s) ?? die(`${s.id}: chưa khóa lần nào`), own = diff(old.own, ownOf(s));
    console.log(own.length ? own.map((x) => `- ${x}`).join('\n') : 'Nội dung giai đoạn không đổi.');
    if (old.handover !== handover(s)) console.log(`- sổ bàn giao của ${prevOf(s).id} ${old.handover ? 'đã đổi' : 'nay đã có'}`);
  },
  '--allow'() {
    needRun();
    if (argv.length !== 3 || argv[2].length < 10) die('Dùng: --allow <mục trong ngoặc vuông của thông báo VIỆC CẤM> "<nguyên lời người dùng cho phép>"');
    (run.allowed ||= {})[argv[1]] = `${today()}: ${argv[2]}`; saveRun(run);
    console.log(`Đã ghi: người dùng cho phép ${argv[1]}.`);
  },
};
function open_(round, files) {
  const keep = { round, files }, other = foreign(round > 1 || run ? { files } : null);
  if (other.length) { console.log(`CHƯA BẮT ĐẦU: story/ có thay đổi chưa commit không thuộc vòng này. Báo người dùng, không tự commit hay hoàn lại.\n${listFiles(other)}`); process.exit(3); }
  const miss = uncovered();
  if (miss.length) die(`Chưa thuộc giai đoạn nào, thêm vào read trong stages.json trước:\n${miss.map((x) => '- ' + x).join('\n')}`);
  const errs = runTools();
  if (errs.length) console.log(`Công cụ đang báo lỗi, phải sửa trong vòng này:\n${errs.map((x) => '- ' + x).join('\n')}\n`);
  ensureQueue();
  saveRun({ ...keep, started: today(), passes: {}, allowed: {} });
  console.log(`Đã mở vòng ${round}: ${ALL.length} giai đoạn đều chưa review. Tiếp theo: --next`);
}
if (arg?.startsWith('--')) {
  (COMMANDS[arg] ?? die(`Không hiểu ${arg}. Dùng ${Object.keys(COMMANDS).join(', ')}.`))();
  process.exit(0);
}

// ---------- chọn giai đoạn
const key = (arg || '').toUpperCase().replace(/^CH-?0*(\d+)$/, (_, n) => `CH-${n.padStart(2, '0')}`);
const blind = argv.includes('--blind');
// ---------- bối cảnh giai đoạn tài liệu
if (IDS.includes(key) && find(key).kind === 'doc') { console.log(docContext(find(key))); process.exit(0); }
function docContext(s) {
  const out = [`# ${s.id} · ${s.name}`, '', `Vai trò: ${s.role}`], files = docFiles(s), items = checklist(s);
  if (!blind) out.push(`Trạng thái: ${state(s).label}`);
  out.push('', '## 1. Nguồn – đọc trọn, theo thứ tự này', '', ...files.map((f) => `- story/${f} (${read(f).split('\n').length} dòng)`));
  out.push('', '## 2. Đối chiếu với', '', '- story/world/world-rules.md; bảng nguồn gốc dữ liệu ở story/README.md §1; mẫu nội dung ở story/README.md §4',
    '- van-hon-van-dao-worldbuilder.md: phần đặc tả cùng chủ đề, và §12', '- story/world/timeline.md và cốt truyện P1–P7 cho mọi năm, chức vụ, người giữ thần binh',
    '- `node story/tools/balance-sim.mjs` (thêm `--tier linh|bao|thanh`) cho số liệu binh khí; `node story/tools/build-map.mjs --check --all`');
  const flag = [], bodies = {};
  for (const f of files) {
    const d = parseFrontmatter(read(f))?.data, secs = docSections(f), heads = secs.map((x) => x.head);
    read(f).split('\n').forEach((l, i) => {
      if (/TODO|cần (được )?(cân chỉnh|kiểm thử|kiểm bằng|kiểm tra mô phỏng)|sẽ cân|là đề xuất|chưa (chốt|quyết định)|^#+ .*Vấn đề mở/i.test(l)) flag.push(`CHƯA CHỐT · ${f}:${i + 1} · ${l.trim().slice(0, 110)}`);
    });
    if (!ENTITY.has(d?.type)) continue;
    const need = { character: [20, /^Tuyến truyện riêng/, /^Theo dõi theo chương/], sect: [18, /^Tuyến truyện/, /^Dữ liệu gameplay/], faction: [18, /^Tuyến truyện/, /^Dữ liệu gameplay/], weapon: [11], 'world-event': [6] }[d.type];
    const nums = new Set(heads.map((x) => +x.match(/^(\d+)\./)?.[1]).filter(Boolean)), lost = Array.from({ length: need[0] }, (_, i) => i + 1).filter((n) => !nums.has(n));
    if (lost.length) flag.push(`THIẾU MỤC · ${d.id}: ${lost.join(', ')}`);
    for (const re of need.slice(1)) if (!heads.some((x) => re.test(x))) flag.push(`THIẾU MỤC · ${d.id}: ${re.source.slice(1)}`);
    for (const l of new Set(read(f).split('\n').map((x) => x.trim()).filter((x) => x.length > 90 && !/^[|>]/.test(x)))) (bodies[l] ||= []).push(d.id);
  }
  for (const [l, ids] of Object.entries(bodies)) if (ids.length > 1) flag.push(`TRÙNG ĐOẠN · ${ids.join(', ')}: "${l.slice(0, 80)}…"`);
  const size = (f) => read(f).length;
  for (const type of ENTITY) {
    const xs = files.filter((f) => parseFrontmatter(read(f))?.data?.type === type).sort((a, b) => size(a) - size(b)), mid = xs.length > 2 && size(xs[xs.length >> 1]);
    for (const f of xs) if (mid && size(f) < mid * 0.6) flag.push(`MỎNG · ${f}: ${size(f)} ký tự, trung vị của nhóm là ${mid}`);
  }
  out.push('', '## 3. Dấu hiệu cần soi (chưa phải lỗi)', '', ...(flag.length ? flag.map((x) => `- ${x}`) : ['(không có)']));
  if (!blind) out.push('', '## 4. Hàng đợi cho giai đoạn này', '', ...(openFor(s).length ? openFor(s).map((q) => `- ${q.id} · ${q.level} · ${q.text} · ${q.cite} · từ ${q.from}`) : ['(trống)']));
  out.push('', `## 5. Danh sách phải kết luận (bảng §5 của báo cáo, ${items.length} mục, mỗi mã một dòng)`, '', ...items.map((x) => `- ${x.id} · ${x.name}`));
  return out.join('\n');
}
const S = stages.find((s) => s.id === key)
  || (ent[key]?.type === 'chapter' && stageOf(ent[key].t))
  || (byId[key] && stageOf(byId[key].t));
if (!S) die(`Không hiểu "${arg ?? ''}". Dùng ${IDS.join(', ')}, CH-xx, EVT-xxx hoặc --status.`);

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

out.push(`# ${S.id} · ${S.name}`, '', `Vai trò trong toàn truyện: ${S.role}`, ...(blind ? [] : [`Trạng thái: ${state(S).label}`]),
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
const handoffs = (list) => (list || []).filter((o) => (o.from >= S.y0 && o.from <= S.y1) || (o.to != null && o.to >= S.y0 && o.to <= S.y1 && o.from < S.y0));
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
    const moved = handoffs(c.sect_history).filter((o) => o.from >= S.y0).map((o) => `${o.sect} ${o.from}`).join(', ');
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
      handoffs(w.owners).filter((o) => o.from >= S.y0).map(label).join('; ') || 'không', refs(inStage(w.id))];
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
if (!blind) { h('11. Hàng đợi cho giai đoạn này'); out.push(...(openFor(S).length ? openFor(S).map((q) => `- ${q.id} · ${q.level} · ${q.text} · ${q.cite} · từ ${q.from}`) : ['(trống)'])); }
console.log(out.join('\n'));

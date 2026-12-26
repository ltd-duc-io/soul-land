// Trạng thái của một vòng chạy: run.json, queue.md, thay đổi chưa commit, các việc cấm, công cụ của story/.
// Không biết gì về nội dung giai đoạn; phần đó ở stage.mjs.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';

export const RUN = 'story/reviews/run.json', QUEUE = 'story/reviews/queue.md', CHANGELOG = 'story/CHANGELOG.md';
// Đúng danh sách build-map.mjs ghi ra. Không sửa tay, không tính là file bị sót.
export const GENERATED = ['story/visualization/story-map.html', 'story/visualization/graph.json',
  'story/relationships/character-relationships.md', 'story/relationships/event-connections.md', 'story/relationships/weapon-ownership.md'];
const isReview = (f) => f === RUN || f === QUEUE || /^story\/reviews\/stages\/[A-Z]\d\.(md|json)$/.test(f);

export const die = (m) => { throw Object.assign(new Error(m), { known: true }); };
export const git = (...a) => {
  try { return execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] }); }
  catch (e) { return die(`git ${a[0]} lỗi: ${(e.stderr || e.message).trim()}`); }
};

// ---------- vòng chạy
export function loadRun() {
  if (!fs.existsSync(RUN)) return null;
  try { return JSON.parse(fs.readFileSync(RUN, 'utf8')); } catch { return die(`${RUN} hỏng. Lấy lại bản ở commit gần nhất: git show HEAD:${RUN}`); }
}
export const saveRun = (run) => fs.writeFileSync(RUN, JSON.stringify(run, null, 1) + '\n');

// ---------- hàng đợi
const QUEUE_HEAD = `# Hàng đợi

Lỗi tìm thấy ở giai đoạn này nhưng phải sửa ở giai đoạn khác. Giai đoạn còn việc \`mở\` thì chưa được khóa.
Xong thì đổi Trạng thái thành \`xong <ngày>: đã giải quyết thế nào\`, không xóa dòng.

| ID | Cho | Mức | Việc | Chỗ dẫn | Từ | Trạng thái |
|---|---|---|---|---|---|---|
`;
export function ensureQueue() { if (!fs.existsSync(QUEUE)) fs.writeFileSync(QUEUE, QUEUE_HEAD); }
export function loadQueue(ids) {
  if (!fs.existsSync(QUEUE)) return [];
  const seen = new Set();
  return fs.readFileSync(QUEUE, 'utf8').split(/\r?\n/).flatMap((l, n) => {
    if (!l.startsWith('|') || /^\|\s*(ID\s*\||-)/.test(l)) return [];
    const c = l.split(/(?<!\\)\|/).slice(1, -1).map((x) => x.trim()), bad = (m) => die(`${QUEUE}:${n + 1}: ${m}`);
    if (c.length !== 7) bad(`phải có 7 cột, đang có ${c.length}`);
    const [id, to, level, text, cite, from, status] = c;
    if (!/^Q\d+$/.test(id) || seen.has(id)) bad(`ID "${id}" sai dạng Q<số> hoặc trùng`);
    seen.add(id);
    if (!ids.includes(to)) bad(`cột Cho: không có giai đoạn "${to}"`);
    if (!/^(NGHIÊM TRỌNG|CAO|TRUNG BÌNH)$/.test(level)) bad(`mức "${level}" không hợp lệ`);
    if (!text || !cite) bad('thiếu Việc hoặc Chỗ dẫn');
    if (status !== 'mở' && !/^xong \d{4}-\d{2}-\d{2}: .{10,}/.test(status)) bad('Trạng thái phải là "mở" hoặc "xong YYYY-MM-DD: đã giải quyết thế nào"');
    return [{ id, to, level, text, cite, from, open: status === 'mở' }];
  });
}
export function addQueue(ids, to, level, text, cite, from) {
  ensureQueue();
  const cell = (x) => String(x ?? '').replace(/\s+/g, ' ').replace(/(?<!\\)\|/g, '\\|').trim();
  const n = Math.max(0, ...loadQueue(ids).map((q) => +q.id.slice(1))) + 1, old = fs.readFileSync(QUEUE, 'utf8');
  fs.writeFileSync(QUEUE, `${old.trimEnd()}\n| Q${n} | ${[to, level, text, cite, from].map(cell).join(' | ')} | mở |\n`);
  try { loadQueue(ids); } catch (e) { fs.writeFileSync(QUEUE, old); throw e; }
  return `Q${n}`;
}

// ---------- thay đổi chưa commit
export function changes() {
  if (git('rev-parse', '--show-prefix').trim()) die('Hãy chạy từ thư mục gốc của repo git.');
  return git('status', '--porcelain=v1', '-z', '-uall', '--no-renames', '--', 'story').split('\0').filter((l) => l && !l.endsWith('.DS_Store'))
    .map((l) => ({ code: l.slice(0, 2), file: l.slice(3) }));
}
// Không thuộc vòng: chưa khai bằng --edit, cũng không phải thứ script hay build-map tự ghi.
export const foreign = (run, ch = changes()) => ch.filter(({ file }) => !run || !(run.files[file] || GENERATED.includes(file) || isReview(file)));
export const listFiles = (xs) => xs.map((x) => `- ${x.code} ${x.file}`).join('\n');

export function declare(run, stage, files, claim) {
  const dirty = new Set(changes().map((x) => x.file)), out = [];
  for (const raw of files) {
    const f = path.normalize(raw.startsWith('story/') ? raw : `story/${raw}`);
    if (!f.startsWith('story/')) die(`${raw}: nằm ngoài story/`);
    if (f.startsWith('story/tools/')) die(`${f}: không được sửa công cụ kiểm trong vòng. Công cụ sai thì dừng và báo người dùng.`);
    if (GENERATED.includes(f)) die(`${f}: file sinh tự động, sửa nguồn rồi chạy build-map.mjs`);
    if (f.startsWith('story/reviews/')) die(`${f}: không cần khai`);
    if (!f.endsWith('.md')) die(`${f}: chỉ sửa file .md`);
    if (dirty.has(f) && !run.files[f] && !claim) die(`${f}: đã có thay đổi trước khi khai. Xem "git diff -- ${f}": đúng là của vòng này thì khai lại với --claim, không phải thì dừng và báo người dùng.`);
    out.push(f);
  }
  for (const f of [...out, CHANGELOG]) if (f !== CHANGELOG || run.files[f] || !dirty.has(f) || claim) run.files[f] = stage;
  return out;
}

// ---------- việc cấm, phần máy thấy được: xóa file, đổi sống chết hay phe, làm một ID biến mất khỏi story/
const IDS = /\b(?:(?:CHR|SEC|FAC|LOC|EVT|WE|CH)-\d+|WPN-(?:D\d+|S\d+(?:-[A-Z])?)|MS-G?\d+)\b/g;
export function guard(run, parse, mdFiles) {
  const bad = [], warn = [], say = (key, msg) => { if (!run.allowed?.[key]) bad.push(`${msg} [${key}]`); };
  const all = new Set(mdFiles.filter((f) => f !== 'CHANGELOG.md' && !GENERATED.includes(`story/${f}`))
    .flatMap((f) => fs.readFileSync(`story/${f}`, 'utf8').match(IDS) || []));
  for (const { code, file } of changes()) {
    if (code.includes('D')) { say(file, `xóa file ${file}`); continue; }
    if (code === '??' || code.includes('A') || !file.endsWith('.md') || GENERATED.includes(file) || file.startsWith('story/reviews/')) continue;
    const old = git('show', `HEAD:${file}`), now = fs.readFileSync(file, 'utf8');
    for (const id of new Set(old.match(IDS))) if (!all.has(id)) say(id, `${id} biến mất khỏi story/ (trước ở ${file})`);
    const a = parse(old)?.data, b = parse(now)?.data;
    if (a?.type === 'character') {
      for (const k of ['id', 'status_end', 'sect', 'category']) if (a[k] !== b?.[k]) say(`${a.id}.${k}`, `${a.id}: ${k} đổi từ ${a[k]} thành ${b?.[k]}`);
      if ((a.died == null) !== (b?.died == null)) say(`${a.id}.died`, `${a.id}: died đổi từ ${a.died} thành ${b?.died}`);
    }
    const cut = (t, h) => t.match(new RegExp(`^## (?:\\d+\\. )?${h}[^\\n]*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm'))?.[1]?.trim();
    if (cut(old, 'Kết cục') !== cut(now, 'Kết cục')) warn.push(`${file}: mục Kết cục đã đổi chữ`);
    if (/^story\/(systems|player-progression)\//.test(file)) {
      const heads = (t) => (t.match(/^#{2,3} .*$/gm) || []);
      for (const h of heads(old)) if (!heads(now).includes(h)) warn.push(`${file}: không còn đầu đề "${h}"`);
    }
  }
  return { bad, warn };
}

// ---------- công cụ của story/
export function runTools() {
  const errs = [], node = (...a) => spawnSync(process.execPath, a, { encoding: 'utf8' });
  const map = node('story/tools/build-map.mjs', '--check', '--all'), sum = map.stdout?.match(/(\d+) lỗi · (\d+) cảnh báo/);
  if (!sum) errs.push(`build-map.mjs --check không chạy được: ${(map.stderr || '').trim().split('\n').slice(-3).join(' ')}`);
  else if (+sum[1] || +sum[2] || map.status) errs.push(`build-map.mjs --check --all: ${sum[0]}`);
  for (const a of [['--check-docs'], [], ['--tier', 'linh'], ['--tier', 'bao'], ['--tier', 'thanh']]) {
    const r = node('story/tools/balance-sim.mjs', ...a);
    if (r.status) errs.push(`balance-sim.mjs ${a.join(' ')} trượt (mã thoát ${r.status})`);
  }
  return errs;
}

// Dấu vết của toàn bộ story/ trừ reviews/: phát hiện có ai sửa trong lúc người kiểm lại đang đọc.
export function treeHash() {
  const h = crypto.createHash('sha1');
  const go = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const f = `${d}/${e.name}`;
    if (f === 'story/reviews' || e.name === '.DS_Store') continue;
    if (e.isDirectory()) go(f); else h.update(f).update(fs.readFileSync(f));
  } };
  go('story');
  return h.digest('hex').slice(0, 12);
}

export function commit(run, stage, message) {
  const own = changes().map((x) => x.file).filter((f) => run.files[f] === stage || GENERATED.includes(f) || f === QUEUE || f === RUN
    || f === `story/reviews/stages/${stage}.md` || f === `story/reviews/stages/${stage}.json`);
  const before = fs.readFileSync(RUN, 'utf8');
  for (const [f, s] of Object.entries(run.files)) if (s === stage) delete run.files[f];
  saveRun(run);
  const files = [...new Set([...own, RUN])];
  try {
    git('add', '--', ...files);
    git('commit', '-m', message, '--', ...files);
  } catch (e) {
    fs.writeFileSync(RUN, before);
    try { git('reset', '-q', '--', ...files); } catch { /* giữ lỗi gốc */ }
    throw e;
  }
  return { files, id: git('rev-parse', '--short', 'HEAD').trim() };
}

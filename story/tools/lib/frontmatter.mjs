// Bộ đọc YAML tối giản cho frontmatter (dùng chung bởi build-map.mjs và balance-sim.mjs).
// Hỗ trợ: khóa: giá trị, danh sách "- item", flow [..] và {..} lồng nhau, chuỗi trong ngoặc kép, chú thích #.

function stripComment(line) {
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"' && line[i - 1] !== '\\') q = !q;
    if (c === '#' && !q && (i === 0 || /\s/.test(line[i - 1]))) return line.slice(0, i).trimEnd();
  }
  return line;
}
function scalar(s) {
  s = s.trim();
  if (s === '' || s === 'null' || s === '~') return null;
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) return s.slice(1, -1);
  return s;
}
export function parseFlow(src) {
  let i = 0;
  const ws = () => { while (i < src.length && /\s/.test(src[i])) i++; };
  function value() {
    ws();
    const c = src[i];
    if (c === '[') {
      i++; const arr = []; ws();
      if (src[i] === ']') { i++; return arr; }
      while (i < src.length) {
        arr.push(value()); ws();
        if (src[i] === ',') { i++; continue; }
        if (src[i] === ']') { i++; break; }
        throw new Error(`thiếu ']' tại vị trí ${i}`);
      }
      return arr;
    }
    if (c === '{') {
      i++; const obj = {}; ws();
      if (src[i] === '}') { i++; return obj; }
      while (i < src.length) {
        ws(); let k = '';
        while (i < src.length && src[i] !== ':') k += src[i++];
        i++; obj[k.trim()] = value(); ws();
        if (src[i] === ',') { i++; continue; }
        if (src[i] === '}') { i++; break; }
        throw new Error(`thiếu '}' tại vị trí ${i}`);
      }
      return obj;
    }
    if (c === '"') {
      i++; let s = '';
      while (i < src.length && src[i] !== '"') { if (src[i] === '\\') i++; s += src[i++]; }
      i++; return s;
    }
    let s = '';
    while (i < src.length && !',]}'.includes(src[i])) s += src[i++];
    return scalar(s);
  }
  const v = value(); ws();
  if (i < src.length) throw new Error(`dư ký tự sau giá trị: "${src.slice(i, i + 20)}"`);
  return v;
}
function parseValue(raw) {
  const t = raw.trim();
  if (t.startsWith('[') || t.startsWith('{') || t.startsWith('"')) return parseFlow(t);
  return scalar(t);
}
export function parseFrontmatter(source) {
  // Bỏ BOM và đổi CRLF → LF: trình soạn thảo trên Windows không được làm một file thực thể biến mất khỏi mọi phép kiểm.
  const text = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  if (!text.startsWith('---')) return null;
  const end = text.indexOf('\n---', 3);
  if (end < 0) return null;
  const lines = text.slice(text.indexOf('\n') + 1, end).split('\n');
  const data = {}; const errors = [];
  let listKey = null;
  lines.forEach((rawLine, idx) => {
    const line = stripComment(rawLine);
    if (!line.trim()) return;
    try {
      const item = line.match(/^\s+-\s+(.*)$/);
      if (item && listKey) { data[listKey].push(parseValue(item[1])); return; }
      const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
      if (kv) {
        if (kv[2].trim() === '') { data[kv[1]] = []; listKey = kv[1]; }
        else { data[kv[1]] = parseValue(kv[2]); listKey = null; }
        return;
      }
      errors.push(`dòng ${idx + 2}: không hiểu "${rawLine.trim().slice(0, 60)}"`);
    } catch (e) {
      errors.push(`dòng ${idx + 2}: ${e.message}`);
    }
  });
  return { data, errors, body: text.slice(end + 4) };
}

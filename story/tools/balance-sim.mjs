#!/usr/bin/env node
// Mô phỏng cân bằng 12 Nguyên Cốt (systems/power-balance.md §5, systems/divine-weapons.md §3).
// Không phụ thuộc thư viện ngoài. Chạy từ thư mục gốc dự án:
//   node story/tools/balance-sim.mjs            → bảng tóm tắt + 7 tiêu chí (a)–(g), (budget) và (luật) (mã thoát 1 nếu trượt)
//   node story/tools/balance-sim.mjs --matrix   → thêm ma trận thắng/thua đấu đơn đầy đủ
//   node story/tools/balance-sim.mjs --values   → thêm bảng chấm điểm từng đặc năng / kỹ năng / nhược điểm
//   node story/tools/balance-sim.mjs --json     → in toàn bộ kết quả dạng JSON
//   node story/tools/balance-sim.mjs --tier <thanh|bao|linh> → kiểm 11 dòng tông môn ở cấp đó (mặc định `than`: 12 Nguyên Cốt)
//   node story/tools/balance-sim.mjs --candidate <file.json> → kiểm một thiết kế mới (Ngụy Thần Binh hoặc profile tông)
//   node story/tools/balance-sim.mjs --write    → sinh lại các khối <!-- sinh:… --> trong tài liệu từ frontmatter, rồi chạy
//                                                 mô phỏng cả bốn cấp (mã thoát 1 nếu còn mục trượt, khối thiếu, lạ hoặc trùng)
//   node story/tools/balance-sim.mjs --check-docs → chỉ báo khối sinh lệch nguồn, thiếu, lạ hoặc trùng (mã thoát 1 nếu có)
//   node story/tools/balance-sim.mjs --help     → in cách dùng
// Mã thoát: 0 đạt; 1 trượt tiêu chí, khối sinh có vấn đề hoặc dữ liệu đầu vào sai; 2 tham số dòng lệnh sai (không ghi gì).
//
// Nguồn dữ liệu:
//   - Trục, chi phí đặc năng, hoàn trả: frontmatter `weapons/divine/WPN-D##-*.md` (nguồn duy nhất).
//   - Thông số đặc năng, 3 kỹ năng chủ động, nhược điểm: khối `kit` trong cùng frontmatter đó. Script không chứa
//     bảng số nào; mục §5, §6, §9 của file D và bảng divine-weapons §2–§4 được sinh từ frontmatter bằng `--write`.
//
// Mô hình (đều phi tuyến, không có tổng tuyến tính của trục):
//   - Đấu đơn: thời gian hạ gục (TTK) của mỗi bên, từ ST/TĐ/xuyên phòng của người đánh so với PT/SS/HT
//     của người chịu; khống chế rút ngắn thời gian ra đòn theo hàm bão hòa; hồi phục giảm sát thương ròng
//     theo hiệu suất giảm dần. Tỉ lệ thắng = logistic của log(TTK_B / TTK_A).
//   - 6 tình huống đội (quần chiến, công/thủ thành, boss, hỗ trợ đội, thám hiểm, truy/thoát): nhân hệ số đồng đội
//     (Lanchester), khâu yếu nhất (trung bình nhân), hiệu suất giảm dần. Mô tả đầy đủ: systems/power-balance.md §5.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseFrontmatter } from './lib/frontmatter.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// ============================================================ 1. Hằng số quy đổi
// Một điểm ở mọi trục có giá trị như nhau (power-balance §1). Bảng dưới cho biết 100 điểm trục
// tương ứng với bao nhiêu đơn vị trong trận, ở cùng UL. Bảng giá trị hiệu ứng (§3) dùng đúng các quy đổi này.
export const K = {
  HP: 1000,            // sinh lực chuẩn (cùng UL)
  HIT_PER_ST: 0.10,    // 1 "đòn chuẩn" = 0,1 × ST sinh lực; ST 100 → 10 HP mỗi đòn, 1 đòn/giây
  SPD_PER_TD: 1 / 250, // tốc độ ra đòn = 1 + TĐ/250
  PT_SCALE: 150,       // hệ số chịu đòn = 1 / (1 + PT/150)
  CC_PER_KC: 0.48,     // KC 100 → 48 giây khống chế cứng mỗi phút (trước kháng)
  CC_SAT: 100,         // phần thời gian bị khống chế = c / (c + 100), c = giây/phút sau kháng
  REGEN_PER_SS: 0.08,  // SS 100 → hồi 8 HP/giây
  REGEN_PER_HT: 0.07,  // HT tự hồi / tự cường hóa bằng 7/8 SS
  TH_DMG: 1 / 800,     // TH: tận dụng địa hình / đổi tầm, +1/800 sát thương mỗi điểm
  SUSTAIN_CAP: 0.6,    // sát thương ròng = nhận × (1 − 0,6 × hồi / (hồi + nhận))
  TEN_K: 250,          // kháng khống chế = (SS + TH/2) / (SS + TH/2 + 250)
  SOUL_DPS: 14,        // sát thương của võ hồn + hồn hoàn (chung cho mọi người cùng UL)
  SOUL_SKILL_SHARE: 0.6, // phần do hồn kỹ (bị câm lặng / phong ấn / hút được)
  SOUL_RANGED: 0.5,    // phần hồn kỹ tầm xa (bị Thiên Công Đỉnh hút, bị tường chặn)
  SOUL_CC: 10,         // khống chế từ hồn kỹ, giây/phút
  DOMAIN: 0.08,        // Lĩnh Vực (R7+): +8% sát thương gây ra, −8% sát thương nhận
  REF_INC: 15,         // sát thương nhận tham chiếu (HP/giây) để định giá khiên có thời hạn
  TAU: 0.25,           // độ biến động trận: TTK hơn kém 1,24 lần ↔ 70/30
  MOB_BASE: 100,       // cơ động nền của mọi hồn sư cùng UL (thân pháp nền như nhau, từ R8 là Hư Bộ), binh khí cộng thêm TĐ + 0,3 × TH
  ENGAGE: 10,          // cửa sổ giao tranh (giây) của tình huống đơn độc: thám hiểm, truy/thoát
  SUMMON_HIT: 0.65,    // hư ảnh triệu hồi đánh trúng 65%, ở mọi tình huống và trong bảng giá
  NEEDLE_LOSS: 0.2,    // Châm Tận ngoài đấu đơn: phần châm mất chức năng (đấu đơn tính theo KC + TĐ đối thủ, xem needleLossVs)
  SETUP_WINDOW: 60,    // Bố Trận Cần Thời: cửa sổ trận (giây) dùng để quy hiệu lực trận khi bị phục kích
};

// Bảng giá trị hiệu ứng (điểm ngân sách). Suy ra từ K:
//   ST 100 ↔ 10 HP/giây ↔ 60 đòn chuẩn/phút         → 1 đòn chuẩn mỗi phút = 1,67 điểm
//   KC 100 ↔ 48 giây khống chế cứng/phút             → 1 giây/phút = 2,08 điểm
//   SS 100 ↔ 8 HP/giây = 48% sinh lực/phút           → 1% sinh lực/phút = 2,08 điểm (1 HP/giây = 12,5 điểm)
//   Sát thương nhận tham chiếu 15 HP/giây             → +1% phòng thủ, hiệu lực 100% = 1,9 điểm
//   +1% sát thương, hiệu lực 100% = 1,9 điểm (định giá theo cùng mức với +1% phòng thủ)
export const V = {
  DMG: 100 / 60,           // mỗi đòn chuẩn / phút
  CC: 100 / 48,            // mỗi giây khống chế cứng / phút
  SILENCE: 0.6,            // câm lặng hồn kỹ = 60% khống chế cứng
  SLOW: 0.25,              // làm chậm = 25%
  KNOCK: 0.6,              // đẩy lùi / hất văng / kéo = 60%
  TAUNT: 0.5,              // khiêu khích = 50% (chỉ có giá trị trong đội)
  HPM: 100 / 48,           // mỗi 1% sinh lực / phút (hồi phục, khiên đã hấp thụ)
  BUFF_DMG: 1.9,           // +1% sát thương, hiệu lực 100%, 1 người
  BUFF_DEF: 1.9,           // +1% phòng thủ, hiệu lực 100%, 1 người
  DEBUFF: 1.9,             // −1% mọi chỉ số kẻ địch, hiệu lực 100%, 1 người
  PEN: 0.35,               // bỏ qua 1% PT trên toàn bộ sát thương binh khí, hiệu lực 100%
  PHA_AP: 15,              // nhãn Phá Áp (chỉ có tác dụng khi chênh cảnh giới; định giá cố định)
  BREAK: 10,               // phá khiên/trận pháp vùng, mỗi lần/phút
  DOMAIN_CUT: 1.5,         // mỗi giây vô hiệu Lĩnh Vực đối phương / phút
  IMMUNE_SKILL: 2.5,       // mỗi giây miễn hồn kỹ / phút
  IMMUNE_ALL: 4.0,         // mỗi giây miễn mọi sát thương / phút
  STEALTH: 3.0,            // mỗi giây tàng hình / phút
  LIFESTEAL: 1.8,          // mỗi 1% hút máu trung bình trên sát thương binh khí
  REFLECT: 1.5,            // mỗi 1% phản sát thương, hiệu lực 100%
  MOB: 2.0,                // mỗi lần lướt ≤ 10 trượng / phút
  ABSORB: 2.0,             // mỗi giây hút đạn/hồn kỹ tầm xa / phút
  WALL: 0.8,               // mỗi giây tường chặn đạn / phút (đã gồm hệ số vùng)
  SEAL: 0.9,               // mỗi giây phong ấn 1 hồn kỹ chọn lọc / phút
  AMP: 1.2,                // +1% uy lực hồn kỹ, hiệu lực 100%, 1 người
  ECHO: 1.0,               // lặp hồn kỹ đồng minh, mỗi đòn chuẩn / phút
  TELE: 6,                 // gọi đồng minh về vị trí, mỗi lần / phút (đã gồm số người)
  CLEANSE: 4,              // giải hiệu ứng, mỗi lần / phút / người
  UL_GIVE: 1.0,            // chuyển 1% UL cho đồng minh, hiệu lực 100%
  SENSE: 1.0,              // tiện ích cảm ứng / dò đường (điểm trực tiếp)
  CHEAT_DEATH: 2.08,       // chặn đòn chí tử, tính như khiên = % sinh lực đã cứu / phút
  CC_REFLECT: 8,           // trả khống chế về người dùng, mỗi lần / phút
  MISDIRECT: 1.6,          // mỗi 1% xác suất đánh nhầm, hiệu lực 100%, 1 người
};

// Hệ số nhiều mục tiêu (hiệu suất giảm dần): G(1)=1, G(3)=1,5, G(5)=2, trần ở 6 mục tiêu.
export const G = (n = 1) => 1 + 0.25 * (Math.min(n, 6) - 1);
// Hồi phục / khiên cho nhiều người: một nửa phần cho đồng đội bị tràn (hồi quá máu, khiên chưa dùng).
export const Gh = (n = 1) => 1 + 0.5 * (G(n) - 1);

// ============================================================ 2–3. Đọc dữ liệu (nguồn duy nhất: frontmatter file thần binh)
// Mỗi file `weapons/divine/WPN-D##-*.md` chứa trục, chi phí, hoàn trả và khối `kit` (đặc năng, 3 kỹ năng, nhược điểm).
// Khối kit gồm thông số mô phỏng (`fx`) và câu mô tả có chỗ trống (`text`): {cd} = hồi chiêu, {i.khóa} = thông số
// của hiệu ứng thứ i, {i.khóa%} = thông số đó nhân 100 kèm dấu %. Bảng divine-weapons §2–§4 và mục §5, §6, §9 của file D
// được sinh từ đây bằng `--write`, nên con số chỉ nằm ở một chỗ.
//
// fx: dmg m = số đòn chuẩn; cc s = giây, k = hard|silence|slow|knock|taunt; n = số mục tiêu;
// shield/heal p = phần sinh lực tối đa; buff/debuff p = tỉ lệ; dur = thời lượng; cd = hồi chiêu (0 = bị động).
// Cờ của kỹ năng: heavy = đòn chủ lực (chịu Khởi Thế Trì Trệ), channel = hiệu ứng duy trì (chịu Khúc Đoạn),
//     loyal = phụ thuộc số người trung thành (chịu Cô Vương). Cờ của hiệu ứng: team = chỉ tác động lên đồng minh.

// Kiểm khối kit trước khi chấm: loại hiệu ứng, kiểu khống chế hay trường lạ sẽ bị tính giá 0 hoặc ra NaN.
// Mỗi loại: req = trường số bắt buộc, opt = trường được phép thêm ('num' số, 'bool' đúng/sai, mảng = tập giá trị).
const fxSpec = (req = [], opt = {}) => ({ req, opt });
const TEAM = { team: 'bool' }, N = { n: 'num' };
const ABILITY_FX = {
  dmg: fxSpec(['m'], N), dot: fxSpec(['dps']),
  cc: fxSpec(['s'], { ...N, ...TEAM, k: ['hard', 'silence', 'slow', 'knock', 'taunt'] }),
  shield: fxSpec(['p'], { ...N, dur: 'num' }), shieldFromHits: fxSpec(['p', 'dur'], { ...N, ...TEAM }),
  heal: fxSpec(['p'], N), healRate: fxSpec(['pps'], N),
  buff: fxSpec(['p'], { ...N, ...TEAM, dur: 'num', stat: ['dmg', 'def'] }),
  debuff: fxSpec(['p'], { ...N, dur: 'num', oath: 'bool' }), antiHeal: fxSpec(['p']),
  pen: fxSpec(['p'], { share: 'num' }), phaAp: fxSpec(), breakStruct: fxSpec([], { shieldOnly: 'bool' }),
  domainCut: fxSpec(['s']), immune: fxSpec(['s'], { vs: ['skill', 'all'] }), stealth: fxSpec(['s']),
  lifesteal: fxSpec(['lo', 'hi']), reflect: fxSpec(['p'], { dur: 'num' }), mob: fxSpec(['c']),
  summon: fxSpec(['c', 'pw', 'dur']), absorb: fxSpec(['s']), wall: fxSpec(['s'], { big: 'bool' }), seal: fxSpec(['s']),
  amp: fxSpec(['p'], { ...N, dur: 'num' }), echo: fxSpec(['m'], TEAM), tele: fxSpec([], TEAM), cleanse: fxSpec([], N),
  ulGive: fxSpec(['p'], { ...TEAM, dur: 'num' }), sense: fxSpec(['v']), cheatDeath: fxSpec(['p']), ccReflect: fxSpec(),
  misdirect: fxSpec(['p'], { ...N, dur: 'num' }), antiCC: fxSpec(['p'], N), antiKnock: fxSpec([], { dur: 'num' }),
  antiKite: fxSpec(), selfCost: fxSpec(['p']),
};
const DRAWBACK_FX = {
  speedLossOnCC: fxSpec(['s']), selfDmgPerSkill: fxSpec(['p']), berserk: fxSpec([], { thr: 'num', s: 'num' }),
  windup: fxSpec(['s']), immobile: fxSpec(), summonBacklash: fxSpec(['p']), contracts: fxSpec(['avail'], { need: 'num' }),
  slowSelf: fxSpec(['p']), needleLoss: fxSpec(), setup: fxSpec(['s', 'ambush', 'dur']), channelBreak: fxSpec(),
  loyalScale: fxSpec(['alone', 'full']), fallenDrain: fxSpec(['p', 'max'], { dur: 'num' }), ulDrainPerUse: fxSpec(['p', 'max', 'dur']),
  lifespan: fxSpec(), willTest: fxSpec(['fail', 's']),
};
// Hiệu ứng tính theo số lần dùng mỗi phút: cần hồi chiêu. Hiệu ứng có thời lượng: cần dur.
const NEED_CD = ['dmg', 'cc', 'shield', 'shieldFromHits', 'heal', 'domainCut', 'immune', 'stealth', 'mob', 'summon', 'absorb', 'wall', 'seal', 'echo', 'tele', 'cleanse', 'cheatDeath', 'ccReflect', 'selfCost'];
const NEED_DUR = ['buff', 'debuff', 'amp', 'misdirect', 'ulGive', 'reflect'];
const ABILITY_KEYS = ['slot', 'id', 'name', 'cd', 'trigger', 'fx', 'text', 'label', 'head', 'heavy', 'channel', 'loyal', 'cost'];
const isNum = v => typeof v === 'number' && Number.isFinite(v) && v >= 0;

export function checkKit(list, src = '') {
  const fail = msg => { throw new Error(`${src ? src + ': ' : ''}${msg}`); };
  if (!Array.isArray(list)) fail('kit phải là danh sách');
  for (const s of ['special', 'drawback']) if (list.filter(x => x?.slot === s).length > 1) fail(`kit có hơn một mục "${s}"`);
  for (const ab of list) {
    const who = `kỹ năng "${ab?.name ?? '(không tên)'}"`;
    if (!['special', 'skill', 'drawback'].includes(ab?.slot)) fail(`${who}: trường "slot" sai (${ab?.slot}); chỉ nhận special, skill, drawback`);
    for (const k in ab) if (!ABILITY_KEYS.includes(k)) fail(`${who}: trường lạ "${k}"`);
    for (const k of ['cd', 'cost']) if (ab[k] != null && !isNum(ab[k])) fail(`${who}: trường "${k}" phải là số không âm`);
    if (ab.trigger != null && !(isNum(ab.trigger) && ab.trigger > 0 && ab.trigger <= 1)) fail(`${who}: trường "trigger" phải là số trong (0, 1]`);
    if (ab.fx != null && !Array.isArray(ab.fx)) fail(`${who}: trường "fx" phải là danh sách`);
    const specs = ab.slot === 'drawback' ? DRAWBACK_FX : ABILITY_FX;
    for (const fx of ab.fx || []) {
      if (!Object.hasOwn(specs, fx?.t)) fail(`${who}: hiệu ứng lạ "${fx?.t}" (trường "t")`);
      const { req, opt } = specs[fx.t];
      const at = `${who}, hiệu ứng "${fx.t}"`;
      const need = [...req];
      if (fx.t === 'cc') need.push('k');
      if (fx.t === 'buff') need.push('stat');
      if (fx.t === 'immune') need.push('vs');
      if (NEED_DUR.includes(fx.t)) need.push('dur');
      if (NEED_CD.includes(fx.t) && !ab.cd) fail(`${at}: cần "cd" lớn hơn 0 (không có hồi chiêu thì giá và tác dụng đều bằng 0)`);
      if (fx.t === 'pen' && ab.cd) need.push('share');
      for (const k of need) if (fx[k] == null) fail(`${at}: thiếu thông số "${k}"`);
      for (const [k, v] of Object.entries(fx)) {
        if (k === 't') continue;
        const type = req.includes(k) ? 'num' : Object.hasOwn(opt, k) ? opt[k] : null;
        if (!type) fail(`${at}: trường lạ "${k}"`);
        if (type === 'num' && !isNum(v)) fail(`${at}: trường "${k}" phải là số không âm (đang là ${JSON.stringify(v)})`);
        if (type === 'bool' && typeof v !== 'boolean') fail(`${at}: trường "${k}" phải là true hoặc false`);
        if (Array.isArray(type) && !type.includes(v)) fail(`${at}: trường "${k}" nhận ${type.join(', ')} (đang là ${JSON.stringify(v)})`);
      }
    }
  }
}

export function kitFromList(list = [], src = '') {
  checkKit(list, src);
  // trigger (0–1): tỉ lệ số lần điều kiện kích hoạt được đáp ứng; mô phỏng dùng hồi chiêu hiệu dụng cd / trigger.
  const ab = x => ({ ...x, cd: x.trigger && x.cd ? x.cd / x.trigger : x.cd ?? 0, cdText: x.cd ?? 0, fx: x.fx || [] });
  const special = list.find(x => x.slot === 'special');
  const drawback = list.find(x => x.slot === 'drawback');
  return {
    special: special ? ab(special) : { name: '–', cd: 0, fx: [] },
    skills: list.filter(x => x.slot === 'skill').map(ab),
    drawback: drawback ? { ...drawback, fx: drawback.fx || [] } : { name: '–', fx: [] },
  };
}

export function loadWeapons(root = ROOT) {
  const dir = path.join(root, 'weapons', 'divine');
  const out = {};
  for (const f of fs.readdirSync(dir).filter(x => /^WPN-D\d\d-.*\.md$/.test(x)).sort()) {
    const fm = parseFrontmatter(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!fm) continue;
    const d = fm.data;
    const id = String(d.id || '').replace(/^WPN-/, '');
    if (out[id]) throw new Error(`hai file cùng khai ${d.id}: ${out[id].file} và ${f}`);
    out[id] = { id, name: d.name, file: f, axes: d.axes || {}, budget: d.budget, cost: d.special_cost, refund: d.drawback_refund,
      form: d.form, element: d.element, style: d.style, kit: kitFromList(d.kit, f), fm: d };
  }
  const want = Array.from({ length: 12 }, (_, i) => `D${String(i + 1).padStart(2, '0')}`);
  const missing = want.filter(id => !out[id]), extra = Object.keys(out).filter(id => !want.includes(id));
  if (missing.length || extra.length) throw new Error(`weapons/divine phải có đúng 12 Nguyên Cốt D01–D12${missing.length ? `; thiếu: ${missing.join(', ')}` : ''}${extra.length ? `; ID lạ: ${extra.join(', ')}` : ''}`);
  return out;
}

// Nạp khi cần (không nạp lúc import) để lỗi dữ liệu được bắt và báo gọn.
let kitCache;
const defaultKit = id => (kitCache ||= loadWeapons())[id]?.kit;

// ============================================================ 4. Chấm điểm theo bảng hiệu ứng
const perMin = cd => (cd > 0 ? 60 / cd : 0);

function fxValue(fx, ab) {
  const f = perMin(ab.cd);
  const n = fx.n || 1;
  const up = fx.dur && ab.cd ? Math.min(1, fx.dur / ab.cd) : 1;
  switch (fx.t) {
    case 'dmg': return V.DMG * fx.m * f * G(n);
    case 'dot': return V.DMG * fx.dps * 60;                                   // đòn chuẩn mỗi giây, bị động
    case 'cc': {
      const w = { hard: 1, silence: V.SILENCE, slow: V.SLOW, knock: V.KNOCK, taunt: V.TAUNT }[fx.k];
      return V.CC * w * fx.s * f * G(n);
    }
    case 'shield': return V.HPM * 100 * Math.min(fx.p, K.REF_INC * (fx.dur || 5) / K.HP) * f * Gh(n);
    case 'shieldFromHits': return V.HPM * 100 * (fx.p * K.REF_INC * G(2) * fx.dur / K.HP) * f * Gh(n);
    case 'heal': return V.HPM * 100 * fx.p * f * Gh(n);
    case 'healRate': return V.HPM * 100 * fx.pps * 60 * Gh(n);
    case 'buff': return (fx.stat === 'dmg' ? V.BUFF_DMG : V.BUFF_DEF) * fx.p * 100 * up * G(n);
    case 'debuff': return V.DEBUFF * fx.p * 100 * up * G(n) * (fx.oath ? 0.5 : 1); // chỉ kẻ mang thề ước
    case 'antiHeal': return V.DEBUFF * fx.p * 100 * 0.3;                       // chỉ có tác dụng khi địch hồi máu
    case 'pen': return V.PEN * fx.p * 100 * (ab.cd ? fx.share : 1) * 3;        // share: phần sát thương được xuyên
    case 'phaAp': return V.PHA_AP;
    case 'breakStruct': return V.BREAK * Math.max(1, f) * (fx.shieldOnly ? 0.5 : 1);
    case 'domainCut': return V.DOMAIN_CUT * fx.s * f;
    case 'immune': return (fx.vs === 'skill' ? V.IMMUNE_SKILL : V.IMMUNE_ALL) * fx.s * f;
    case 'stealth': return V.STEALTH * fx.s * f;
    case 'lifesteal': return V.LIFESTEAL * 100 * (fx.lo + fx.hi) / 2 * 0.75;    // trung bình theo sinh lực đã mất
    case 'reflect': return V.REFLECT * fx.p * 100 * up;
    case 'mob': return V.MOB * fx.c * f;
    case 'summon': return fx.c * (fx.pw * 29 * up * (100 / 15) * K.SUMMON_HIT + V.HPM * fx.pw * 100 * f * 0.25); // sát thương (hư ảnh đánh trúng 65%) + sinh lực hư ảnh hút đòn (25%)
    case 'absorb': return V.ABSORB * fx.s * f;
    case 'wall': return V.WALL * fx.s * f * (fx.big ? 1.6 : 1);
    case 'seal': return V.SEAL * fx.s * f;
    case 'amp': return V.AMP * fx.p * 100 * up * G(n);
    case 'echo': return V.ECHO * fx.m * f;
    case 'tele': return V.TELE * f;
    case 'cleanse': return V.CLEANSE * f * G(fx.n || 1);
    case 'ulGive': return V.UL_GIVE * fx.p * 100 * up;
    case 'sense': return V.SENSE * fx.v;
    case 'cheatDeath': return V.CHEAT_DEATH * fx.p * 100 * f;
    case 'ccReflect': return V.CC_REFLECT * f;
    case 'misdirect': return V.MISDIRECT * fx.p * 100 * up * G(n);
    case 'antiCC': return V.CC * 0.15 * fx.p * 100 * G(n) * 0.4;
    case 'antiKnock': return 1;
    case 'antiKite': return 3;
    case 'selfCost': return -V.HPM * fx.p * 100 * f;
    default: return 0;
  }
}

// Giá trị nhược điểm (dương = mức thiệt hại). Tính trên cùng thang điểm, với bộ kỹ năng của chính cốt đó.
function drawbackValue(id, kit) {
  const skillUses = kit.skills.reduce((s, a) => s + perMin(a.cd), 0);
  const heavyShare = heavyDamageShare(kit);
  let v = 0;
  for (const fx of kit.drawback.fx) {
    switch (fx.t) {
      case 'speedLossOnCC': v += 4 + fx.s * 2.4; break;                  // mất thưởng TĐ theo số lần bị khống chế
      case 'selfDmgPerSkill': v += V.HPM * fx.p * 100 * skillUses; break;
      case 'berserk': v += 4; break;                                     // chỉ thiệt hại khi có đồng minh
      case 'windup': v += fx.s * 10 * heavyShare + 6; break;
      case 'immobile': v += 22; break;
      case 'summonBacklash': v += V.HPM * fx.p * 100 * summonCount(kit) * 0.5 * perMin(kit.special.cd); break; // nửa số hư ảnh bị diệt
      case 'contracts': v += (1 - fx.avail) * summonValue(kit); break;    // phần hư ảnh không có vì thiếu giao ước
      case 'slowSelf': v += fx.p * 100 * 0.8; break;
      case 'needleLoss': v += 24; break;
      case 'setup': v += 10 + fx.s * 1.0 + (1 - fx.ambush) * fx.dur * 0.5; break;
      case 'channelBreak': v += 24; break;
      case 'loyalScale': v += (1 - fx.alone) * 40; break;
      case 'fallenDrain': v += fx.p * 100 * fx.max * 0.6; break;
      case 'ulDrainPerUse': v += fx.p * 100 * Math.min(fx.max, fx.dur / kit.special.cd) * 2.6; break;
      case 'lifespan': v += 0; break;                                    // thọ nguyên: ngoài trận, không hoàn trả
      case 'willTest': v += fx.fail * fx.s * perMin(kit.special.cd) * V.CC * 1.4 + 4; break;
    }
  }
  return v;
}

const summonValue = kit => [kit.special, ...kit.skills].reduce((s, ab) => s + ab.fx.filter(f => f.t === 'summon').reduce((t, f) => t + fxValue(f, ab), 0), 0);
function summonCount(kit) {
  const ct = kit.drawback.fx.find(f => f.t === 'contracts');
  const c = [kit.special, ...kit.skills].reduce((s, ab) => s + ab.fx.filter(f => f.t === 'summon').reduce((t, f) => t + f.c, 0), 0);
  return c * (ct ? ct.avail : 1);
}

function heavyDamageShare(kit) {
  let heavy = 0, all = 0;
  for (const ab of [kit.special, ...kit.skills]) for (const fx of ab.fx) if (fx.t === 'dmg') {
    const d = fx.m * perMin(ab.cd); all += d; if (ab.heavy) heavy += d;
  }
  return all ? heavy / all : 0;
}

export function scoreKit(id, kit = defaultKit(id)) {
  const abil = a => a.fx.reduce((s, fx) => s + fxValue(fx, a), 0);
  const special = abil(kit.special);
  const skills = kit.skills.map(abil);
  const drawback = drawbackValue(id, kit);
  return { special, skills, gross: special + skills.reduce((a, b) => a + b, 0), drawback,
    net: special + skills.reduce((a, b) => a + b, 0) - drawback };
}

// ============================================================ 5. Hồ sơ chiến đấu
function has(kit, t) { return kit.drawback.fx.find(f => f.t === t); }

export function profile(w, kit = defaultKit(w.id), ctx = { allies: 0, loyal: 0 }) {
  const a = w.axes;
  const p = { id: w.id, a, kit };
  const loyalF = (() => {
    const ls = has(kit, 'loyalScale');
    if (!ls) return 1;
    return ls.alone + (1 - ls.alone) * Math.min(1, ctx.loyal / ls.full);
  })();
  p.loyalF = loyalF;
  p.hit = K.HIT_PER_ST * a.ST;
  p.spd = 1 + a.TD * K.SPD_PER_TD;
  p.ten = (a.SS + a.TH / 2) / (a.SS + a.TH / 2 + K.TEN_K);
  p.regen = a.SS * K.REGEN_PER_SS + a.HT * K.REGEN_PER_HT;
  p.mob = a.TD + a.TH * 0.3;
  // tổng hợp hiệu ứng thành tốc độ trung bình
  const r = { burst: 0, burstAoE: 0, heavyBurst: 0, cc: 0, ccAoE: 0, sil: 0, silAoE: 0, slowAoE: 0, taunt: 0,
    shield: 0, heal: 0, teamHeal: 0, buffDmg: 0, buffDef: 0, teamBuffDmg: 0, teamBuffDef: 0, debuff: 0, debuffAoE: 0,
    pen: 0, lifesteal: 0, reflect: 0, dash: 0, stealth: 0, immuneSkill: 0, summonDps: 0, summonSoak: 0,
    absorb: 0, wall: 0, seal: 0, amp: 0, echo: 0, tele: 0, cleanse: 0, antiCC: 0, ulGive: 0, sense: 0,
    cheat: 0, ccReflect: 0, misdirect: 0, misdirectAoE: 0, breakStruct: 0, phaAp: 0, domainCut: 0, dot: 0, antiHeal: 0,
    selfCost: 0, antiKite: 0, channelShare: 0 };
  let channelVal = 0, totalVal = 0;
  // Bố Trận Cần Thời. amb = tỉ lệ trận bị phục kích: đấu đơn / đơn độc 50%, hỗ trợ 30%, quần chiến 20%, công/thủ thành và boss 0.
  // Khi bị phục kích: trận chỉ còn `ambush` hiệu lực trong `dur` giây đầu, và người cầm mất `s` giây bố trí, không ra đòn.
  const st = has(kit, 'setup'), amb = ctx.ambush ?? 0.5, SW = K.SETUP_WINDOW;
  p.setupF = st ? 1 - amb * (1 - st.ambush) * st.dur / SW : 1;
  p.setupIdle = st ? amb * st.s / SW : 0;
  for (const ab of [kit.special, ...kit.skills]) {
    const f = perMin(ab.cd) / 60; // lần/giây
    const isSpecial = ab === kit.special;
    const lf = ab.loyal ? loyalF : 1;
    const before = isSpecial ? { ...r } : null;
    for (const fx of ab.fx) {
      const n = fx.n || 1;
      const up = fx.dur && ab.cd ? Math.min(1, fx.dur / ab.cd) : (fx.dur ? 1 : 0);
      const val = fxValue(fx, ab); totalVal += Math.abs(val); if (ab.channel) channelVal += Math.abs(val);
      switch (fx.t) {
        case 'dmg': r.burst += fx.m * f; r.burstAoE += fx.m * f * G(n); if (ab.heavy) r.heavyBurst += fx.m * f; break;
        case 'dot': r.dot += fx.dps; break;
        case 'cc': {
          const s = fx.s * f * 60 * lf;
          if (fx.k === 'hard') { r.cc += s; r.ccAoE += s * G(n); }
          if (fx.k === 'knock') { r.cc += s * V.KNOCK; r.ccAoE += s * V.KNOCK * G(n); }
          if (fx.k === 'silence') { r.sil += s; r.silAoE += s * G(n); }
          if (fx.k === 'slow') { r.cc += s * V.SLOW; r.slowAoE += s * G(n); }
          if (fx.k === 'taunt') r.taunt += s * G(n);
          break;
        }
        case 'shield': {
          const amt = Math.min(fx.p, K.REF_INC * (fx.dur || 5) / K.HP) * K.HP * f;
          r.shield += amt; if (n > 1) r.teamHeal += amt * (Gh(n) - 1);
          break;
        }
        case 'shieldFromHits': r.teamHeal += fx.p * K.REF_INC * G(2) * fx.dur * f * G(n); break;
        case 'heal': r.heal += fx.p * K.HP * f; if (n > 1) r.teamHeal += fx.p * K.HP * f * (Gh(n) - 1); break;
        case 'healRate': r.heal += fx.pps * K.HP; if (n > 1) r.teamHeal += fx.pps * K.HP * (Gh(n) - 1); break;
        case 'buff':
          // team: chỉ đồng minh được hưởng, người cầm không nhận phần cho bản thân.
          {
            const self = fx.team ? 0 : fx.p * up * lf, team = fx.p * up * lf * (fx.team ? G(n) : G(n) - 1);
            if (fx.stat === 'dmg') { r.buffDmg += self; r.teamBuffDmg += team; }
            else { r.buffDef += self; r.teamBuffDef += team; }
          }
          break;
        case 'debuff': { const o = fx.oath ? 0.5 : 1; r.debuff += fx.p * up * o * lf; r.debuffAoE += fx.p * up * o * lf * G(n); break; }
        case 'antiHeal': r.antiHeal += fx.p; break;
        case 'pen': r.pen += fx.p * (ab.cd ? fx.share : 1); break;
        case 'phaAp': r.phaAp = 1; break;
        case 'breakStruct': r.breakStruct += (fx.shieldOnly ? 0.5 : 1) * Math.max(1, perMin(ab.cd)); break;
        case 'domainCut': r.domainCut += fx.s * f; break;
        case 'immune': r.immuneSkill += fx.s * f; break;
        case 'stealth': r.stealth += fx.s * f; break;
        case 'lifesteal': r.lifesteal += (fx.lo + fx.hi) / 2 * 0.75; break;
        case 'reflect': r.reflect += fx.p * up; break;
        case 'mob': r.dash += fx.c * f * 60; break;
        case 'summon': r.summonDps += fx.c * fx.pw * Math.min(1, fx.dur / ab.cd); r.summonSoak += fx.c * fx.pw * K.HP * f; break;
        case 'absorb': r.absorb += fx.s * f; break;
        case 'wall': r.wall += fx.s * f * (fx.big ? 1.6 : 1); break;
        case 'seal': r.seal += Math.min(1, fx.s * f); break;
        case 'amp': r.amp += fx.p * up * G(n); break;
        case 'echo': r.echo += fx.m * f; break;
        case 'tele': r.tele += f * 60 * lf; break;
        case 'cleanse': r.cleanse += f * 60 * G(fx.n || 1); break;
        case 'antiCC': r.antiCC += fx.p; break;
        case 'ulGive': r.ulGive += fx.p * up * lf; break;
        case 'sense': r.sense += fx.v; break;
        case 'cheatDeath': r.cheat += fx.p * K.HP * f; break; // HP/giây, tính như khiên
        case 'ccReflect': r.ccReflect += f * 60; break;
        case 'misdirect': r.misdirect += fx.p * up; r.misdirectAoE += fx.p * up * G(n); break;
        case 'selfCost': r.selfCost += fx.p * K.HP * f; break;
        case 'antiKite': r.antiKite = 1; break;
      }
    }
    // Bố Trận Cần Thời: MỌI hiệu ứng của trận (đặc năng) giảm theo setupF
    if (before && p.setupF < 1) for (const k in r) r[k] = before[k] + (r[k] - before[k]) * p.setupF;
  }
  r.channelShare = totalVal ? channelVal / totalVal : 0;
  // nhược điểm cố định
  const ss = has(kit, 'slowSelf'); if (ss) p.mob *= 1 - ss.p;
  if (has(kit, 'immobile')) p.mob *= 0.75; // chỉ nhân phần cơ động binh khí cộng thêm; K.MOB_BASE không đổi → cơ động tổng D04 ≈ −4,3% (power-balance §5.3)
  const sd = has(kit, 'selfDmgPerSkill');
  r.selfDmg = (sd ? sd.p * K.HP * kit.skills.reduce((s, x) => s + perMin(x.cd) / 60, 0) : 0) + r.selfCost;
  const ul = has(kit, 'ulDrainPerUse');
  p.ulLoss = ul ? ul.p * Math.min(ul.max, ul.dur / kit.special.cd) * 0.85 : 0;
  const wt = has(kit, 'willTest');
  p.willLoss = wt ? wt.fail * wt.s * perMin(kit.special.cd) / 60 : 0;
  // Ước Phản: số hư ảnh = số giao ước sẵn có; người cầm chuẩn có trung bình avail × tối đa
  const ct = has(kit, 'contracts');
  p.contractF = ct ? ct.avail : 1;
  r.summonDps *= p.contractF; r.summonSoak *= p.contractF;
  p.r = r;
  return p;
}

// Châm Tận: châm bị chặn, rơi hay bị giữ thì mất MỌI chức năng (đòn kỹ năng, độc, câm lặng, hồi phục, giải hiệu ứng, suy yếu).
const NEEDLE_KEYS = ['burst', 'burstAoE', 'dot', 'antiHeal', 'sil', 'silAoE', 'heal', 'teamHeal', 'cleanse', 'debuff', 'debuffAoE'];
function withNeedleLoss(p, loss) {
  if (!has(p.kit, 'needleLoss')) return p;
  const r = { ...p.r };
  for (const k of NEEDLE_KEYS) r[k] *= 1 - loss;
  return { ...p, r };
}
// Đấu đơn: đối thủ càng nhiều khống chế và tốc độ thì càng dễ chặn, giữ châm (8–30%).
const needleLossVs = Y => Math.min(0.3, 0.08 + (Y.a.KC + Y.a.TD) / 1500);

// ============================================================ 6. Đấu đơn
const ccFrac = c => c / (c + K.CC_SAT);

export function duel(A0, B0) {
  const A = withNeedleLoss(A0, needleLossVs(B0)), B = withNeedleLoss(B0, needleLossVs(A0));
  const side = (X, Y) => {
    // khống chế X áp lên Y
    const ccRaw = X.a.KC * K.CC_PER_KC + X.r.cc + K.SOUL_CC;
    const ccY = ccFrac(ccRaw * (1 - Y.ten) * (1 - Y.r.antiCC * 0.5)) * (1 - 0.15 * Math.min(1, Y.r.ccReflect / 2));
    const silY = ccFrac(X.r.sil * (1 - Y.ten * 0.5));
    return { ccY, silY, ccEvents: (ccRaw * (1 - Y.ten)) / 3 };
  };
  const ab = side(A, B), ba = side(B, A);
  const dmgTo = (X, Y, xy, yx) => {
    // X đánh Y. yx: khống chế Y áp lên X; xy: khống chế X áp lên Y
    let spd = X.spd;
    const sl = has(X.kit, 'speedLossOnCC');
    if (sl) spd = 1 + (X.spd - 1) * (1 - Math.min(1, yx.ccEvents * sl.s / 60));
    let weapon = X.hit * spd;
    let skill = X.hit * X.r.burst;
    const wu = has(X.kit, 'windup');
    if (wu) { const pInt = Math.max(0, Math.min(0.4, (Y.a.TD - 30) / 300)); skill -= X.hit * X.r.heavyBurst * pInt; }
    weapon += X.hit * X.r.dot;
    const summon = (X.a.ST * K.HIT_PER_ST * X.spd + K.SOUL_DPS) * X.r.summonDps * K.SUMMON_HIT;
    // hồn kỹ của X: bị câm lặng, phong ấn, hút, miễn
    const sealY = Y.r.seal * 0.5;            // hồn kỹ bị phong ấn là hồn kỹ mạnh nhất: mất ~50% đầu ra hồn kỹ
    const soulSkill = K.SOUL_DPS * K.SOUL_SKILL_SHARE * (1 - yx.silY) * (1 - sealY)
      * (1 - Math.min(1, Y.r.absorb) * K.SOUL_RANGED) * (1 - Math.min(1, Y.r.wall * 0.5) * K.SOUL_RANGED)
      * (1 - Math.min(1, Y.r.immuneSkill));
    const soulBase = K.SOUL_DPS * (1 - K.SOUL_SKILL_SHARE);
    let domain = 1 + K.DOMAIN * (1 - Math.min(1, Y.r.domainCut)) - K.DOMAIN * (1 - Math.min(1, X.r.domainCut));
    let out = (weapon + skill + summon) * (1 + X.r.buffDmg) + (soulSkill + soulBase) * (1 + X.r.amp / G(5));
    out *= (1 + X.a.TH * K.TH_DMG) * domain * (1 - yx.ccY) * (1 - Y.r.debuff) * (1 - X.ulLoss) * (1 - X.willLoss) * (1 - X.setupIdle) * (1 - Y.r.misdirect);
    // thả diều: Y cơ động hơn thì X mất đầu ra; X có hiệu ứng chống thả diều thì chỉ mất một nửa
    const kite = (X.r.antiKite ? 0.5 : 1) * Math.max(0, Math.min(0.15, (Y.mob + Y.r.dash * 8 - X.mob - X.r.dash * 8) / 800));
    out *= 1 - kite;
    // phòng thủ của Y
    const pt = Y.a.PT * (1 + Y.r.buffDef);
    const weaponPart = (weapon + skill) * (1 + X.r.buffDmg);
    const pen = Math.min(0.6, X.r.pen);
    const mitW = 1 / (1 + pt * (1 - pen) / K.PT_SCALE), mit = 1 / (1 + pt / K.PT_SCALE);
    const share = weaponPart / Math.max(1e-9, (weapon + skill + summon) * (1 + X.r.buffDmg) + soulSkill + soulBase);
    let inc = out * (share * mitW + (1 - share) * mit);
    // Định Đỉnh: đứng yên khi đỉnh hoạt động → đối thủ nhanh đánh trúng nhiều hơn
    if (has(Y.kit, 'immobile')) inc *= 1 + 0.12 * Math.max(0, Math.min(1, (X.a.TD - 40) / 100));
    return { inc };
  };
  const toB = dmgTo(A, B, ab, ba), toA = dmgTo(B, A, ba, ab);
  const sustain = (X, toY, Xin) => {
    let s = X.regen + X.r.heal + X.r.shield + X.r.cheat + X.r.summonSoak * 0.4;
    s *= 1 - (Xin.antiHeal || 0);
    s += X.r.lifesteal * (toY.inc * 0.6); // hút máu trên phần sát thương binh khí
    // tự hại (Huyết Phệ, phản phệ) không bị bão hòa: cộng thẳng vào sát thương nhận (xem selfHurt)
    // Khúc Đoạn: khi bị khống chế cứng, mất hiệu ứng duy trì
    if (has(X.kit, 'channelBreak')) s -= (X.r.heal) * Math.min(0.7, Xin.ccEvents / 6);
    return s;
  };
  const reflectTo = (X, incX) => X.r.reflect * incX; // X phản lại một phần sát thương nhận
  const incA = toA.inc + reflectTo(B, toB.inc);
  const incB = toB.inc + reflectTo(A, toA.inc);
  const sA = sustain(A, toB, { antiHeal: B.r.antiHeal, ccEvents: ba.ccEvents });
  const sB = sustain(B, toA, { antiHeal: A.r.antiHeal, ccEvents: ab.ccEvents });
  // hồi phục giảm sát thương ròng theo hiệu suất giảm dần, tối đa 60%
  const net = (inc, s) => (s >= 0 ? inc * (1 - K.SUSTAIN_CAP * s / (s + inc)) : inc - s);
  const selfHurt = X => X.r.selfDmg + (has(X.kit, 'summonBacklash') ? has(X.kit, 'summonBacklash').p * K.HP * summonCount(X.kit) * 0.5 / X.kit.special.cd : 0);
  const nB = net(incB, sB) + selfHurt(B), nA = net(incA, sA) + selfHurt(A);
  const ttkA = K.HP / Math.max(0.05, nB); // thời gian A hạ B
  const ttkB = K.HP / Math.max(0.05, nA);
  const pA = 1 / (1 + Math.exp(-Math.log(ttkB / ttkA) / K.TAU));
  return { pA, ttkA, ttkB };
}

// ============================================================ 7. Tình huống đội
// Đồng đội chuẩn: cùng UL, binh khí Thánh khí, không đặc năng thần binh.
const STD = { dps: 14, ehp: 1600, sustain: 2 };
const gmean = (xs, ws) => Math.exp(xs.reduce((s, x, i) => s + ws[i] * Math.log(Math.max(1e-6, x)), 0) / ws.reduce((a, b) => a + b, 0));

function selfDps(p, vs = { PT: 80 }) {
  const mitW = 1 / (1 + vs.PT * (1 - Math.min(0.6, p.r.pen)) / K.PT_SCALE);
  const w = (p.hit * p.spd + p.hit * p.r.burst + p.hit * p.r.dot) * (1 + p.r.buffDmg) * mitW;
  const soul = K.SOUL_DPS * (1 + p.r.amp / G(5)) / (1 + vs.PT / K.PT_SCALE);
  const summon = (p.hit * p.spd + K.SOUL_DPS) * p.r.summonDps * K.SUMMON_HIT;
  return (w + soul + summon) * (1 - p.ulLoss) * (1 - p.willLoss) * (1 - p.setupIdle);
}
function aoeDps(p) {
  const base = selfDps(p);
  const extra = p.hit * (p.r.burstAoE - p.r.burst) * 0.65 * (1 + p.r.buffDmg);
  return base + extra;
}
function selfEhp(p) {
  const mit = 1 / (1 + p.a.PT * (1 + p.r.buffDef) / K.PT_SCALE);
  return K.HP / mit;
}
function selfSustain(p) {
  return p.regen + p.r.heal + p.r.shield + p.r.cheat - p.r.selfDmg + p.r.lifesteal * selfDps(p) * 0.6 + p.r.summonSoak * 0.3;
}

export function scenarios(w, kit = defaultKit(w.id)) {
  const solo = withNeedleLoss(profile(w, kit, { allies: 0, loyal: 0 }), K.NEEDLE_LOSS);
  const grp = withNeedleLoss(profile(w, kit, { allies: 9, loyal: 9, ambush: 0.2 }), K.NEEDLE_LOSS);
  const planned = withNeedleLoss(profile(w, kit, { allies: 9, loyal: 9, ambush: 0 }), K.NEEDLE_LOSS); // công/thủ thành, boss: luôn có thời gian chuẩn bị
  // Khởi Thế Trì Trệ trong tình huống đơn độc: phần đòn chủ lực × thời gian vận lực / cửa sổ giao tranh
  const wu = has(kit, 'windup');
  const windupF = wu ? 1 - heavyDamageShare(kit) * Math.min(1, wu.s / K.ENGAGE) : 1;
  const res = {};

  // --- Quần chiến: 10 đấu 10 (người cầm + 9 đồng đội chuẩn đã thề trung thành), Lanchester: sức mạnh = O × D.
  {
    const p = grp;
    const enemies = 10;
    const teamBuffD = 1 + (p.r.teamBuffDmg + p.r.amp * 0.45 + p.r.echo * 0.12 + p.r.ulGive * 0.3) / 3;
    const teamBuffT = 1 + p.r.teamBuffDef / 3;
    let O = (aoeDps(p) + 9 * STD.dps * teamBuffD);
    // khống chế và câm lặng diện rộng làm giảm đầu ra địch; hàm bão hòa
    const ccA = ccFrac((p.r.ccAoE + p.a.KC * K.CC_PER_KC * 1.3 + p.r.slowAoE * V.SLOW) / enemies * 3);
    const silA = ccFrac(p.r.silAoE / enemies * 8) * K.SOUL_SKILL_SHARE; // câm lặng đúng lúc địch dồn hồn kỹ: ×8
    const misA = Math.min(0.3, p.r.misdirectAoE / enemies * 5);
    const debA = Math.min(0.3, p.r.debuffAoE / enemies * 3);
    const enemyOutF = (1 - ccA) * (1 - silA) * (1 - misA) * (1 - debA) * (1 - Math.min(0.2, p.r.wall * 0.15 + p.r.absorb * 0.2));
    let D = (selfEhp(p) + selfSustain(p) * 30) + 9 * STD.ehp * teamBuffT
      + (p.r.teamHeal + p.a.HT * 0.05) * 30 * 1.0 + p.r.taunt * 6;
    // HT trục: hồi phục / cường hóa cho đồng đội theo hiệu suất giảm dần
    O *= 1 + 0.5 * (1 - Math.exp(-p.a.HT / 200));
    D *= 1 + 0.7 * (1 - Math.exp(-p.a.HT / 200));
    // nhược điểm trong quần chiến
    const bz = has(kit, 'berserk'); if (bz) O *= 0.95;
    if (has(kit, 'channelBreak')) { O *= 1 - 0.1 * p.r.channelShare; D *= 0.97; }
    const fd = has(kit, 'fallenDrain'); if (fd) { O *= 1 - 0.5 * fd.p * fd.max * 0.5; }
    if (has(kit, 'immobile')) D *= 0.98;
    res.qc = O * D / enemyOutF / 1e5; // chia: địch còn ít đầu ra thì phe mình mạnh hơn (power-balance §5.3)
  }

  // --- Công / thủ thành: khâu yếu nhất giữa phá (công) và giữ (thủ), lấy trung bình nhân có trọng số nghiêng về khâu mạnh.
  {
    const p = planned;
    const breakP = 1 + p.r.breakStruct * 1.2 + p.r.phaAp * 0.6 + Math.min(0.6, p.r.pen) * 2 + p.r.sense * 0.03;
    const cong = (aoeDps(p) * 0.6 + selfDps(p) * 0.4) * breakP * (1 + p.r.teamBuffDmg / 3 + p.r.amp * 0.3) * (1 + 0.2 * (1 - Math.exp(-p.a.HT / 200)));
    const hold = (selfEhp(p) / 1000) * (1 + p.r.wall * 2.5 + p.r.absorb * 2 + p.r.taunt / 40)
      * (1 + (p.r.teamHeal + p.r.teamBuffDef * 40 + p.a.HT * 0.08) / 25) * (1 + ccFrac(p.r.ccAoE + p.a.KC * K.CC_PER_KC) * 1.2);
    const hi = Math.max(cong / 25, hold / 2.2), lo = Math.min(cong / 25, hold / 2.2);
    res.ct = gmean([hi, lo], [0.7, 0.3]);
  }

  // --- Đánh boss: 5 người, trận dài 180 giây; boss miễn khống chế cứng (giá trị 15%), câm lặng 30%.
  {
    const p = planned;
    const dps = selfDps(p, { PT: 120 }) + 4 * STD.dps * (1 + (p.r.teamBuffDmg + p.r.amp * 0.4 + p.r.echo * 0.1 + p.r.ulGive * 0.3) / 3)
      * (1 + 0.15 * (1 - Math.exp(-p.a.HT / 200)));
    const ctl = 1 + 0.15 * ccFrac(p.r.cc + p.a.KC * K.CC_PER_KC) + 0.3 * ccFrac(p.r.sil) * 0.5 + Math.min(0.15, p.r.debuff);
    const sustainTeam = selfSustain(p) + p.r.teamHeal + p.a.HT * 0.06 + STD.sustain * 4 + p.r.wall * 5 + p.r.taunt * 0.15;
    const ehp = selfEhp(p) + 4 * STD.ehp * (1 + p.r.teamBuffDef / 3);
    const bossDps = 70;
    const surv = Math.min(1, (ehp / Math.max(5, bossDps - sustainTeam * 1.2)) / 180);
    res.boss = dps * ctl * surv ** 0.8;
    if (has(kit, 'berserk')) res.boss *= 0.97;
  }

  // --- Hỗ trợ: đội tinh nhuệ 5 đấu 5, chỉ tính phần người cầm làm cho 4 đồng đội và làm yếu đội địch
  //     (không tính sát thương / sinh lực của bản thân). Nhân hệ số đồng đội, hiệu suất giảm dần.
  {
    const p = withNeedleLoss(profile(w, kit, { allies: 4, loyal: 4, ambush: 0.3 }), K.NEEDLE_LOSS);
    const ally = (1 + 0.6 * (1 - Math.exp(-p.a.HT / 180)))
      * (1 + (p.r.teamBuffDmg + p.r.teamBuffDef) / 2 + p.r.amp * 0.5 + p.r.echo * 0.15 + p.r.ulGive * 0.3)
      * (1 + (p.r.teamHeal + p.r.cleanse * 2 + p.r.antiCC * 20) / 40);
    const enemyOut = (1 - ccFrac((p.r.ccAoE + p.r.slowAoE * V.SLOW) / 5 * 2))
      * (1 - ccFrac(p.r.silAoE / 5 * 6) * K.SOUL_SKILL_SHARE) * (1 - Math.min(0.3, p.r.misdirectAoE / 5 * 3))
      * (1 - Math.min(0.3, p.r.debuffAoE / 5 * 3)) * (1 - Math.min(0.15, p.r.wall * 0.1 + p.r.absorb * 0.15 + p.r.taunt / 200));
    res.ht = ally / enemyOut;
    if (has(kit, 'channelBreak')) res.ht *= 0.95;
  }

  // --- Thám hiểm bí cảnh: khâu yếu nhất giữa tiện ích/cảm ứng (TH), sống sót đơn độc, cơ động.
  {
    const p = solo;
    const util = 30 + p.a.TH + p.r.sense * 4 + p.r.summonDps * 20;
    const survive = selfEhp(p) / 1000 * (1 + selfSustain(p) / 8) * (1 + p.r.stealth * 3 + p.r.immuneSkill * 2) + selfDps(p) / 15;
    const mob = K.MOB_BASE + p.mob + p.r.dash * 6;
    res.th = gmean([util / 100, survive, mob / 100], [0.4, 0.3, 0.3]) * windupF;
  }

  // --- Truy kích / đào thoát: trung bình nhân của khả năng đuổi và khả năng thoát.
  {
    const p = solo;
    const chase = (K.MOB_BASE + p.mob + p.r.dash * 10) * (1 + ccFrac(p.r.cc + p.a.KC * 0.1) * 1.5) * (1 + p.r.antiKite * 0.15) * (1 + selfDps(p) / 60);
    const escape = (K.MOB_BASE + p.mob + p.r.dash * 10 + p.r.stealth * 300 + p.r.immuneSkill * 100) * (1 + p.ten) * (1 + selfSustain(p) / 30);
    res.tk = gmean([chase, escape], [0.5, 0.5]) * windupF;
  }
  return res;
}

// ============================================================ 8. Chạy toàn bộ
export const SCN = [
  ['dd', 'Đấu đơn'], ['qc', 'Quần chiến'], ['ct', 'Công/thủ thành'], ['boss', 'Đánh boss'], ['ht', 'Hỗ trợ đội'], ['th', 'Thám hiểm'], ['tk', 'Truy/thoát'],
];
const SCN_LOWER = { dd: 'đấu đơn', qc: 'quần chiến', ct: 'công/thủ thành', boss: 'đánh boss', ht: 'hỗ trợ đội', th: 'thám hiểm', tk: 'truy kích/đào thoát' };

// Ngưỡng tiêu chí (power-balance §5.4). Đổi ở đây thì sửa power-balance §5.4 (bảng đó trích từ CRIT qua --write).
export const CRIT = { avgLo: 0.45, avgHi: 0.55, worst: 0.30, bandLo: 55, bandHi: 165, compLo: 90, compHi: 110, kitTol: 0.10, valTol: 0.10 };

// Luật theo cấp (power-balance §2, §5.4). crit = các tiêu chí bắt buộc ở cấp đó.
export const TIERS = {
  than: { name: 'Thần', label: 'Thần-1', budget: 560, cost: [0.10, 0.22], exact: true, crit: ['a', 'b', 'c', 'd', 'e', 'f', 'g'] },
  thanh: { name: 'Thánh', label: 'Thánh-2', budget: 385, cost: [0.03, 0.15], exact: false, avg: [0.40, 0.60], crit: ['a', 'b', 'cw', 'd', 'e', 'f'] },
  bao: { name: 'Bảo', label: 'Bảo-2', budget: 215, cost: [0.03, 0.15], exact: false, avg: [0.40, 0.60], crit: ['a', 'b', 'cw', 'd', 'e', 'f'] },
  linh: { name: 'Linh', label: 'Linh-2', budget: 120, cost: [0, 0], exact: false, avg: [0.40, 0.60], crit: ['a', 'b', 'cw', 'e', 'f'] },
};
export const CRIT_TEXT = {
  a: `tỉ lệ thắng trung bình đấu đơn ${Math.round(CRIT.avgLo * 100)}–${Math.round(CRIT.avgHi * 100)}%`,
  b: `không cặp nào lệch quá ${Math.round((1 - CRIT.worst) * 100)}/${Math.round(CRIT.worst * 100)}`,
  c: 'top 3 ở ít nhất 1 tình huống và bottom 3 ở ít nhất 1 tình huống',
  cw: 'có điểm yếu: ít nhất 1 tình huống dưới trung bình nhóm (điểm < 100)',
  d: `giá trị đặc năng + kỹ năng và giá trị nhược điểm theo bảng §5.1 khớp chi phí và hoàn trả khai báo, từng vế và cả hiệu số, ±${CRIT.valTol * 100}%`,
  e: `mọi điểm tình huống trong ${CRIT.bandLo}–${CRIT.bandHi} (trung bình nhóm = 100), tức cao nhất / thấp nhất ≤ ${(CRIT.bandHi / CRIT.bandLo).toFixed(0)} lần`,
  f: `điểm tổng hợp (trung bình nhân 7 tình huống) trong ${CRIT.compLo}–${CRIT.compHi}`,
  g: `kiểm chéo: đổi bộ kỹ năng thành số điểm trục tương đương, điểm tổng hợp đổi không quá ±${CRIT.kitTol * 100}%`,
  luat: 'quy tắc §3.4, §3.5, §3.7: Phá Áp chỉ từ cấp Thánh, hồi chiêu ≥ 60 s; cấp Thần có đúng 3 kỹ năng chủ động, chi phí đặc năng trên 10% ngân sách thì kèm nhược điểm hoặc điều kiện kích hoạt',
};
const LAW_LOWER = 'quy tắc §3.5: Phá Áp chỉ từ cấp Thánh, hồi chiêu ≥ 60 s';
// Tên tiêu chí khi hiển thị (khóa trong mã không dấu).
const critName = k => (k === 'luat' ? 'luật' : k);

// Quy tắc §3 mà mô phỏng không đo được. Cấp dưới Thần chỉ áp điều kiện Phá Áp.
function lawOk(kit, tierKey, cost, budget) {
  const phaAp = [kit.special, ...kit.skills].filter(ab => ab.fx.some(fx => fx.t === 'phaAp'));
  if (phaAp.length && !(['thanh', 'than'].includes(tierKey) && phaAp.every(ab => ab.cdText >= 60))) return false;
  if (tierKey !== 'than') return true;
  if (kit.skills.length !== 3) return false;
  return cost <= 0.10 * budget || kit.drawback.fx.length > 0 || kit.special.trigger < 1;
}

// Bộ kỹ năng rỗng: dùng cho kiểm chéo (g) và binh khí Linh khí.
export const NULL_KIT = { special: { name: '–', cd: 0, fx: [] }, skills: [], drawback: { name: '–', fx: [] } };

// Điểm tổng hợp của binh khí khi bộ kỹ năng (đặc năng + 3 kỹ năng − nhược điểm) được đổi thành điểm trục
// cùng tổng (chia theo tỉ lệ trục hiện có, trần trục giữ nguyên), so với trung bình nhóm thật.
// Phần vượt trần bị bỏ, nên tổng có thể hụt vài điểm (D06 ≈ 13).
function axesOnlyComposite(w, P, ids, mean) {
  const S = Object.values(w.axes).reduce((a, b) => a + b, 0);
  const axes = {}; for (const k in w.axes) axes[k] = Math.min(0.35 * w.budget, w.axes[k] * w.budget / S);
  const w2 = { ...w, axes };
  const p2 = profile(w2, NULL_KIT);
  const others = ids.filter(x => x !== w.id);
  const sc = { dd: others.reduce((s, x) => s + duel(p2, P[x]).pA, 0) / others.length, ...scenarios(w2, NULL_KIT) };
  return Math.exp(SCN.reduce((s, [k]) => s + Math.log(sc[k] / mean[k] * 100), 0) / SCN.length);
}

// weapons: { id: {id, name, axes, budget, cost, refund, kit} }. opt.tier: khóa của TIERS; opt.refIds: nhóm làm mốc
// chuẩn hóa (mặc định cả nhóm; khi kiểm Ngụy Thần, mốc là 12 Nguyên Cốt để ứng viên không kéo trung bình).
export function runAll(weapons = loadWeapons(), kits = null, opt = {}) {
  const tier = TIERS[opt.tier || 'than'];
  const kitOf = id => (kits && kits[id]) || weapons[id].kit || NULL_KIT;
  const ids = Object.keys(weapons).sort();
  const refIds = opt.refIds || ids;
  const P = Object.fromEntries(ids.map(id => [id, profile(weapons[id], kitOf(id))]));
  const M = {};
  for (const a of ids) { M[a] = {}; for (const b of ids) M[a][b] = a === b ? 0.5 : null; }
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
    const r = duel(P[ids[i]], P[ids[j]]);
    M[ids[i]][ids[j]] = r.pA; M[ids[j]][ids[i]] = 1 - r.pA;
  }
  const rows = {};
  for (const id of ids) {
    // Có nhóm mốc (kiểm ứng viên): mọi dòng chỉ đấu với mốc, cốt mốc tính cả một trận 50% với chính nó
    // (đúng trận mà bản chép của nó phải đấu), nên ứng viên không kéo mốc.
    const others = opt.refIds ? refIds : ids.filter(x => x !== id);
    const avg = others.reduce((s, x) => s + M[id][x], 0) / others.length;
    const worst = Math.min(...others.map(x => M[id][x])), best = Math.max(...others.map(x => M[id][x]));
    const sc = scenarios(weapons[id], kitOf(id));
    const val = scoreKit(id, kitOf(id));
    const w = weapons[id];
    const sumAxes = Object.values(w.axes).reduce((a, b) => a + b, 0);
    rows[id] = { id, name: w.name, avg, worst, best, worstVs: others.find(x => M[id][x] === worst), bestVs: others.find(x => M[id][x] === best),
      sc: { dd: avg, ...sc }, val, declaredNet: w.cost - w.refund, sumAxes, total: sumAxes + w.cost - w.refund,
      maxAxis: Math.max(...Object.values(w.axes)), minAxis: Math.min(...Object.values(w.axes)), cost: w.cost, refund: w.refund, budget: w.budget };
  }
  // chuẩn hóa điểm tình huống về thang 100 = trung bình nhóm mốc, rồi xếp hạng
  const rank = {}, mean = {};
  for (const [k] of SCN) {
    mean[k] = refIds.reduce((s, id) => s + rows[id].sc[k], 0) / refIds.length;
    for (const id of ids) rows[id].sc[k] = rows[id].sc[k] / mean[k] * 100;
    const order = [...ids].sort((x, y) => rows[y].sc[k] - rows[x].sc[k]);
    rank[k] = order;
    order.forEach((id, i) => { (rows[id].rank ||= {})[k] = i + 1; });
    // refRank: hạng so với nhóm mốc (12 cốt). Ứng viên không chiếm chỗ của cốt mốc, nên bản chép một cốt nhận đúng điểm và hạng của cốt ấy.
    for (const id of ids) (rows[id].refRank ||= {})[k] = 1 + refIds.filter(x => x !== id && rows[x].sc[k] > rows[id].sc[k] + 1e-9).length;
  }
  // điểm tổng hợp: trung bình nhân 7 tình huống (thang 100 = trung bình nhóm)
  for (const id of ids) rows[id].composite = Math.exp(SCN.reduce((s, [k]) => s + Math.log(rows[id].sc[k]), 0) / SCN.length);
  // kiểm chéo giá trị (g): thay bộ kỹ năng bằng đúng số điểm trục mà nó chiếm, đo lại điểm tổng hợp bằng mô phỏng
  if (tier.crit.includes('g')) for (const id of ids) rows[id].axesOnly = axesOnlyComposite(weapons[id], P, refIds, mean);
  // tiêu chí
  for (const id of ids) {
    const r = rows[id];
    const ranks = Object.values(r.refRank);
    const near = (v, x) => Math.abs(v - x) <= CRIT.valTol * Math.max(1, x);
    const all = {
      a: r.avg >= (tier.avg || [CRIT.avgLo])[0] && r.avg <= (tier.avg || [0, CRIT.avgHi])[1],
      b: r.worst >= CRIT.worst && r.best <= 1 - CRIT.worst,
      c: ranks.some(x => x <= 3) && ranks.some(x => x >= refIds.length - 2),
      cw: SCN.some(([k]) => r.sc[k] < 100),
      d: near(r.val.net, r.declaredNet) && near(r.val.gross, r.cost) && near(r.val.drawback, r.refund),
      e: SCN.every(([k]) => r.sc[k] >= CRIT.bandLo && r.sc[k] <= CRIT.bandHi),
      f: r.composite >= CRIT.compLo && r.composite <= CRIT.compHi,
      g: r.axesOnly == null || Math.abs(r.composite / r.axesOnly - 1) <= CRIT.kitTol,
    };
    r.crit = Object.fromEntries(tier.crit.map(k => [k, all[k]]));
    const B = r.budget;
    // Cấp Thần: tổng đúng bằng ngân sách, và ngân sách khai phải đúng ngân sách của cấp.
    r.crit.budget = r.minAxis >= 0 && (tier.exact ? r.total === B && B === tier.budget : Math.abs(r.total - B) <= 0.05 * B) && r.maxAxis <= 0.35 * B
      && r.refund <= 0.08 * B && r.cost >= tier.cost[0] * B - 0.5 && r.cost <= tier.cost[1] * B + 0.5;
    r.crit.luat = lawOk(kitOf(id), opt.tier || 'than', r.cost, B);
    r.pass = Object.values(r.crit).every(Boolean);
  }
  return { ids, M, rows, rank, mean, tier: opt.tier || 'than', kits: Object.fromEntries(ids.map(id => [id, kitOf(id)])) };
}

// ============================================================ 9. Ngụy Thần Binh: kiểm một bản thiết kế bất kỳ
// File JSON: { "name": "...", "base": "D01", "axes": {ST, PT, TD, KC, SS, HT, TH},
//              "kit"?: [ ...cùng định dạng khối kit của file D... ], "special_cost"?: số, "drawback_refund"?: số (chỉ đọc khi có kit riêng) }
// base = Nguyên Cốt đã cộng minh khi rèn: Ngụy Thần mang bản mô phỏng bộ kỹ năng của cốt đó (giá đã kiểm).
// kit riêng chỉ dành cho người thiết kế nội dung; khi có kit, chi phí và hoàn trả tính theo bảng §5.1.
// Ứng viên đấu với 12 Nguyên Cốt, điểm tình huống chuẩn hóa theo trung bình của 12 cốt, cùng mọi tiêu chí cấp Thần.
export function checkCandidate(cand, weapons = loadWeapons()) {
  if (cand.tier && cand.tier !== 'than') return checkProfile(cand);
  const base = cand.base ? weapons[cand.base] : null;
  if (cand.base && !base) throw new Error(`không có Nguyên Cốt ${cand.base}`);
  const kit = cand.kit ? kitFromList(cand.kit, 'ứng viên') : base ? base.kit : null;
  if (!kit) throw new Error('ứng viên cần "base" (Nguyên Cốt đã cộng minh) hoặc "kit"');
  const val = scoreKit('NT', kit);
  // Mang bộ kỹ năng của base thì chi phí và hoàn trả LUÔN là của base (power-balance §3.8), bỏ qua giá trị tự khai.
  const copied = base && !cand.kit;
  const cost = copied ? base.cost : cand.special_cost ?? Math.round(val.gross);
  const refund = copied ? base.refund : cand.drawback_refund ?? Math.round(val.drawback);
  const axes = Object.fromEntries(['ST', 'PT', 'TD', 'KC', 'SS', 'HT', 'TH'].map(k => [k, Number(cand.axes?.[k] || 0)]));
  const w = { id: 'NT', name: cand.name || 'Ngụy Thần', axes, budget: 560, cost, refund, kit };
  const res = runAll({ ...weapons, NT: w }, null, { refIds: Object.keys(weapons).sort() });
  return { res, row: res.rows.NT, w };
}

// Profile tông môn người chơi (dòng SP) ở cấp Linh / Bảo / Thánh: { "tier"?: "linh|bao|thanh" (bỏ trống = cả ba), "name": "...",
//   "profile": {ST, PT, TD, KC, SS, HT, TH} (tổng 100, trần 35), "special"?: { cùng định dạng mục specials } }.
// Đấu với 11 dòng tông NPC cùng cấp, chuẩn hóa theo trung bình 11 dòng, cùng tiêu chí cấp đó.
export function checkProfile(cand) {
  const tier = TIERS[cand.tier]; if (!tier) throw new Error(`tier phải là một trong: ${Object.keys(TIERS).join(', ')}`);
  const pr = Object.fromEntries(AXES.map(k => [k, Number(cand.profile?.[k] || 0)]));
  const sum = AXES.reduce((a, k) => a + pr[k], 0);
  const W = tierWeapons(cand.tier);
  const kit = cand.special && cand.tier !== 'linh' ? kitFromList([{ ...cand.special, slot: 'special' }], 'ứng viên') : NULL_KIT;
  const cost = kit === NULL_KIT ? 0 : cand.special.cost ?? Math.round(scoreKit('SP', kit).special);
  const axes = Object.fromEntries(AXES.map(k => [k, Math.round((tier.budget - cost) * pr[k] / 100)]));
  const w = { id: 'SP', name: cand.name || 'Tông người chơi', axes, budget: tier.budget, cost, refund: 0, kit };
  const res = runAll({ ...W, SP: w }, null, { tier: cand.tier, refIds: Object.keys(W).sort() });
  const row = res.rows.SP;
  row.crit.profile = sum === 100 && AXES.every(k => pr[k] >= 0 && pr[k] <= 35);
  // Chưa khai báo đặc năng (chỉ kiểm profile): bỏ khung chi phí đặc năng, giữ tổng và trần trục.
  if (kit === NULL_KIT) row.crit.budget = Math.abs(row.total - tier.budget) <= 0.05 * tier.budget && row.maxAxis <= 0.35 * tier.budget;
  row.pass = Object.values(row.crit).every(Boolean);
  return { res, row, w, tier: cand.tier };
}

// ============================================================ 10. Binh khí dưới cấp Thần (dòng tông môn, bậc 2)
// Profile tông môn: bảng power-balance §4 (nguồn duy nhất). Đặc tính Bảo khí và đặc năng Thánh khí: frontmatter
// `specials` của systems/weapons.md (cùng định dạng kit, mỗi mục có id WPN-S##-B|T và chi phí khai báo `cost`).
// Trục = (ngân sách − chi phí đặc năng) × profile, làm tròn.
const AXES = ['ST', 'PT', 'TD', 'KC', 'SS', 'HT', 'TH'];
export function loadProfiles(root = ROOT) {
  const text = fs.readFileSync(path.join(root, 'systems', 'power-balance.md'), 'utf8');
  const out = {};
  for (const m of text.matchAll(/^\| (S\d\d) \| ([^|]+) \|((?: *\d+ *\|){7})/gm)) {
    if (out[m[1]]) throw new Error(`power-balance §4: dòng ${m[1]} xuất hiện hai lần`);
    out[m[1]] = { id: m[1], name: m[2].trim(), profile: Object.fromEntries(m[3].split('|').filter(x => x.trim()).map((v, i) => [AXES[i], Number(v)])) };
  }
  const want = Array.from({ length: 11 }, (_, i) => `S${String(i + 1).padStart(2, '0')}`);
  const missing = want.filter(id => !out[id]), extra = Object.keys(out).filter(id => !want.includes(id));
  if (missing.length || extra.length) throw new Error(`power-balance §4 phải có đúng 11 dòng S01–S11, mỗi ô là số nguyên${missing.length ? `; thiếu hoặc sai ô: ${missing.join(', ')}` : ''}${extra.length ? `; dòng lạ: ${extra.join(', ')}` : ''}`);
  for (const id of want) {
    const v = AXES.map(k => out[id].profile[k]), sum = v.reduce((a, b) => a + b, 0);
    if (sum !== 100) throw new Error(`power-balance §4: profile ${id} có tổng ${sum}, phải là 100`);
    const over = AXES.filter(k => out[id].profile[k] > 35);
    if (over.length) throw new Error(`power-balance §4: profile ${id} vượt trần 35 ở ${over.join(', ')}`);
  }
  return out;
}
export function loadSpecials(root = ROOT) {
  const fm = parseFrontmatter(fs.readFileSync(path.join(root, 'systems', 'weapons.md'), 'utf8'));
  return Object.fromEntries((fm?.data?.specials || []).map(x => [x.id, x]));
}
export function tierWeapons(tierKey, root = ROOT) {
  const tier = TIERS[tierKey]; const letter = { thanh: 'T', bao: 'B', linh: 'L' }[tierKey];
  const prof = loadProfiles(root), sp = loadSpecials(root);
  const out = {};
  for (const sid of Object.keys(prof).sort()) {
    const wid = `WPN-${sid}-${letter}`;
    const s = sp[wid];
    const kit = s ? kitFromList([{ ...s, slot: 'special' }], wid) : NULL_KIT;
    const cost = s ? s.cost : 0;
    const axes = Object.fromEntries(AXES.map(k => [k, Math.round((tier.budget - cost) * prof[sid].profile[k] / 100)]));
    out[sid] = { id: sid, wid, name: prof[sid].name, axes, budget: tier.budget, cost, refund: 0, kit, special: s };
  }
  return out;
}

// ============================================================ 11. Hiển thị số liệu và sinh tài liệu (--write)
const vn = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toString().replace('.', ',');
const vp = x => vn(x * 100, 1);
export function renderTpl(tpl, ab) {
  return String(tpl).replace(/\{(cd|(\d+)\.(\w+)(%?))\}/g, (m, all, i, key, pc) => {
    if (all === 'cd') return vn(ab.cdText ?? ab.cd, 2);
    const v = ab.fx[+i] && ab.fx[+i][key];
    if (v == null) throw new Error(`chỗ trống ${m} không có thông số trong "${ab.name}"`);
    return pc ? vn(v * 100, 2) + '%' : vn(v, 3);
  });
}
function head(ab) {
  if (ab.head) return renderTpl(ab.head, ab);
  if (!ab.cd) return ab.channel ? 'duy trì' : 'bị động';
  return `hồi ${vn(ab.cdText ?? ab.cd, 2)} s${ab.heavy ? ', khởi thế' : ''}`;
}
const title = ab => `**${ab.name}**${ab.label ? ` – **${ab.label}**` : ''}`;

function weaponsTable(res, W) {
  const L = ['| ID | Tên | Hình thái | Thuộc tính | ST | PT | TĐ | KC | SS | HT | TH | Σ trục | Đặc năng (chi phí) | Nhược điểm (hoàn) | Phong cách |',
    '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|'];
  for (const id of res.ids) {
    const w = W[id], k = w.kit, a = w.axes;
    const form = String(w.form || '').replace(/^./, c => c.toUpperCase());
    L.push(`| [WPN-${id}](../weapons/divine/${w.file}) | ${w.name} | ${form} | ${w.element || ''} | ${AXES.map(x => a[x]).join(' | ')} | ${res.rows[id].sumAxes} | ${title(k.special)} (${w.cost}) | ${k.drawback.name} (${w.refund}) | ${w.style || ''} |`);
  }
  const rows = res.ids.map(id => res.rows[id]);
  const mx = rows.reduce((b, r) => (r.maxAxis > b.maxAxis ? r : b));
  const mxAxis = AXES.find(x => W[mx.id].axes[x] === mx.maxAxis);
  const rf = rows.reduce((b, r) => (r.refund > b.refund ? r : b));
  const c0 = rows.reduce((b, r) => (r.cost < b.cost ? r : b)), c1 = rows.reduce((b, r) => (r.cost > b.cost ? r : b));
  const { budget: B, cost: [lo, hi] } = TIERS.than;
  const ok = rows.every(r => r.total === B && r.budget === B);
  const inRange = rows.every(r => r.cost >= lo * B - 0.5 && r.cost <= hi * B + 0.5);
  const over = bad => (bad ? ', **VƯỢT TRẦN**' : '');
  L.push('', `Kiểm tra (điều kiện **cần**): ${ok ? 'mọi dòng' : '**không phải mọi dòng**'} \`Σ trục + chi phí − hoàn = ${B}\`; trục lớn nhất là ${mxAxis} ${mx.maxAxis} của ${mx.id} = ${vp(mx.maxAxis / B)}% (trần 35%${over(mx.maxAxis > 0.35 * B)}); hoàn lớn nhất ${rf.refund} (${rf.id}) = ${vp(rf.refund / B)}% (trần 8%${over(rf.refund > 0.08 * B)}); chi phí đặc năng từ ${c0.cost} (${vp(c0.cost / B)}%) tới ${c1.cost} (${vp(c1.cost / B)}%), ${inRange ? 'trong khung' : '**NGOÀI KHUNG**'} ${lo * 100}–${Math.round(hi * 100)}%.`);
  return L.join('\n');
}

function kitTable(res, W) {
  const L = ['| ID | Đặc năng | 3 kỹ năng chủ động | Nhược điểm |', '|---|---|---|---|'];
  for (const id of res.ids) {
    const k = W[id].kit;
    L.push(`| ${id} | ${title(k.special)} (${head(k.special)}): ${renderTpl(k.special.text, k.special)} | ` +
      k.skills.map(s => `*${s.name}* (${head(s)}): ${renderTpl(s.text, s)}`).join(' · ') +
      ` | **${k.drawback.name}:** ${renderTpl(k.drawback.text, k.drawback)} |`);
  }
  return L.join('\n');
}

function simTables(res) {
  const { ids, M, rows } = res;
  const n = ids.length;
  const L = [`Kết quả của lần chạy ứng với số liệu hiện hành: **${ids.filter(id => rows[id].pass).length}/${n} cốt đạt cả 7 tiêu chí** (a)–(g), điều kiện ngân sách và quy tắc (luật).`, '',
    '### 3.1. Đấu đơn (cùng UL, chế độ Chiến Đấu)', '', 'Tỉ lệ thắng của cốt ở hàng trước cốt ở cột (%).', '',
    `| | ${ids.join(' | ')} | **TB** |`, `|---|${ids.map(() => '---').join('|')}|---|`];
  for (const a of ids) L.push(`| ${a} | ${ids.map(b => (a === b ? '–' : Math.round(M[a][b] * 100))).join(' | ')} | **${vp(rows[a].avg)}** |`);
  const avgs = ids.map(id => rows[id].avg);
  const pairs = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const p = M[ids[i]][ids[j]]; pairs.push(p >= 0.5 ? [ids[i], ids[j], p] : [ids[j], ids[i], 1 - p]); }
  pairs.sort((x, y) => y[2] - x[2]);
  const pr = ([a, b, p]) => `${a} – ${b} (${Math.round(p * 100)}/${100 - Math.round(p * 100)})`;
  const fail = (k, msg) => (ids.every(id => rows[id].crit[k]) ? '' : `, **${msg}**`);
  const limit = `${Math.round((1 - CRIT.worst) * 100)}/${Math.round(CRIT.worst * 100)}`;
  const pairsOk = pairs[0][2] <= 1 - CRIT.worst;
  L.push('', `Mọi trung bình nằm trong ${vp(Math.min(...avgs))}–${vp(Math.max(...avgs))}% (tiêu chí a: ${Math.round(CRIT.avgLo * 100)}–${Math.round(CRIT.avgHi * 100)}%${fail('a', 'CÓ CỐT TRƯỢT')}). Cặp lệch nhất là ${pr(pairs[0])} và ${pr(pairs[1])}, ${pairsOk ? `đều không quá ${limit}` : `**CÓ CẶP VƯỢT** ${limit}`} (tiêu chí b).`);
  L.push('', '### 3.2. Điểm theo tình huống', '', 'Điểm chuẩn hóa (100 = trung bình nhóm); số trong ngoặc là hạng trong 12 cốt. **Đậm** = top 3, *nghiêng* = bottom 3. Cột "Tổng hợp" là trung bình nhân 7 tình huống (tiêu chí f); cột "Kiểm chéo" là tỉ số điểm tổng hợp thật / điểm tổng hợp khi đổi bộ kỹ năng thành điểm trục (tiêu chí g).', '',
    `| ID | ${SCN.map(([, x]) => x).join(' | ')} | Tổng hợp | Kiểm chéo |`, `|---|${SCN.map(() => '---').join('|')}|---|---|`);
  for (const id of ids) {
    const r = rows[id];
    const cell = k => { const s = `${Math.round(r.sc[k])} (${r.rank[k]})`; return r.rank[k] <= 3 ? `**${s}**` : r.rank[k] >= n - 2 ? `*${s}*` : s; };
    L.push(`| ${id} | ${SCN.map(([k]) => cell(k)).join(' | ')} | ${vn(r.composite)} | ${r.axesOnly ? vn(r.composite / r.axesOnly, 2) : '–'} |`);
  }
  const spread = SCN.map(([k, nm]) => { const v = ids.map(id => rows[id].sc[k]); return [nm, Math.max(...v) / Math.min(...v)]; });
  const wsp = spread.reduce((b, x) => (x[1] > b[1] ? x : b));
  const all = ids.flatMap(id => SCN.map(([k]) => rows[id].sc[k]));
  const comps = ids.map(id => rows[id].composite);
  const xs = ids.filter(id => rows[id].axesOnly).map(id => rows[id].composite / rows[id].axesOnly);
  L.push('', `Biên độ (tiêu chí e): mọi điểm tình huống nằm trong ${Math.round(Math.min(...all))}–${Math.round(Math.max(...all))} (khung ${CRIT.bandLo}–${CRIT.bandHi}${fail('e', 'CÓ CỐT TRƯỢT')}); tình huống chênh nhiều nhất là ${wsp[0].toLowerCase()}, cao nhất gấp ${vn(wsp[1], 2)} lần thấp nhất. Điểm tổng hợp từ ${vn(Math.min(...comps))} tới ${vn(Math.max(...comps))} (tiêu chí f: ${CRIT.compLo}–${CRIT.compHi}${fail('f', 'CÓ CỐT TRƯỢT')}). Kiểm chéo từ ${vn(Math.min(...xs), 2)} tới ${vn(Math.max(...xs), 2)} (tiêu chí g: ${vn(1 - CRIT.kitTol, 2)}–${vn(1 + CRIT.kitTol, 2)}${fail('g', 'CÓ CỐT TRƯỢT')}). Tiêu chí c và d: ${ids.every(id => rows[id].crit.c && rows[id].crit.d) ? 'mọi cốt đạt' : '**CÓ CỐT TRƯỢT**'}.`);
  return L.join('\n');
}

const nameOf = (res, id) => `${id} ${res.rows[id].name}`;
function rankLine(res, id, rel = '../../systems/divine-weapons.md') {
  const r = res.rows[id], n = res.ids.length;
  const fmt = k => `${SCN_LOWER[k]} (hạng ${r.rank[k]}, ${Math.round(r.sc[k])})`;
  const strong = SCN.filter(([k]) => r.rank[k] <= 3).map(([k]) => fmt(k));
  const weak = SCN.filter(([k]) => r.rank[k] >= n - 2).map(([k]) => fmt(k));
  const p = x => Math.round(x * 100);
  return `Theo mô phỏng ([divine-weapons §3](${rel})): **mạnh** ở ${strong.join(', ')}; **yếu** ở ${weak.join(', ')}. Điểm tổng hợp ${vn(r.composite)} (trung bình nhóm 100). Đấu đơn thắng trung bình ${vp(r.avg)}%; thuận lợi nhất trước ${nameOf(res, r.bestVs)} (${p(r.best)}/${100 - p(r.best)}), bất lợi nhất trước ${nameOf(res, r.worstVs)} (${p(r.worst)}/${100 - p(r.worst)}).`;
}

const AX_NAME = { ST: 'ST', PT: 'PT', TD: 'TĐ', KC: 'KC', SS: 'SS', HT: 'HT', TH: 'TH' };
function axisLine(W, id) {
  const ids = Object.keys(W).sort(), n = ids.length, w = W[id];
  const rk = k => 1 + ids.filter(x => W[x].axes[k] > w.axes[k]).length;
  const desc = k => `${AX_NAME[k]} ${w.axes[k]} (hạng ${rk(k)}/${n})`;
  const hi = AXES.filter(k => rk(k) <= 2), lo = AXES.filter(k => rk(k) >= n - 1);
  const top = hi.length ? hi : [AXES.reduce((b, k) => (w.axes[k] > w.axes[b] ? k : b))];
  const cr = 1 + ids.filter(x => W[x].cost > w.cost).length;
  return `Trục nổi bật: ${top.map(desc).join(', ')}. ${lo.length ? `Trục thấp: ${lo.map(desc).join(', ')}. ` : ''}Trục lớn nhất chiếm ${vp(Math.max(...AXES.map(k => w.axes[k])) / w.budget)}% ngân sách (trần 35%). Chi phí đặc năng ${w.cost} (hạng ${cr}/${n}), hoàn trả nhược điểm ${w.refund}.`;
}

function kitBlock(w) {
  const k = w.kit;
  return [`**Đặc năng – ${k.special.name}${k.special.label ? ` (nhãn **${k.special.label}**)` : ''}** (${head(k.special)}): ${renderTpl(k.special.text, k.special)}.`, '',
    `**Nhược điểm – ${k.drawback.name}:** ${renderTpl(k.drawback.text, k.drawback)}.`, '',
    '**Kỹ năng chủ động** (chế độ Chiến Đấu, R8+; chi phí đã gộp vào chi phí đặc năng theo [power-balance §3.7](../../systems/power-balance.md)):',
    ...k.skills.map(s => `- *${s.name}* (${head(s)}): ${renderTpl(s.text, s)}.`)].join('\n');
}

function critTable() {
  const L = ['| Tiêu chí | Nội dung | Thần | Thánh, Bảo | Linh |', '|---|---|---|---|---|'];
  const cell = (tk, k) => {
    if (!TIERS[tk].crit.includes(k)) return '–';
    if (k !== 'a') return 'có';
    const [lo, hi] = TIERS[tk].avg || [CRIT.avgLo, CRIT.avgHi];
    return `${Math.round(lo * 100)}–${Math.round(hi * 100)}%`;
  };
  for (const k of ['a', 'b', 'c', 'cw', 'd', 'e', 'f', 'g']) L.push(`| (${k}) | ${k === 'a' ? 'tỉ lệ thắng trung bình đấu đơn trong khoảng ghi ở cột cấp' : CRIT_TEXT[k]} | ${cell('than', k)} | ${cell('thanh', k)} | ${cell('linh', k)} |`);
  L.push(`| (luật) | ${CRIT_TEXT.luat} | có | chỉ điều kiện Phá Áp | chỉ điều kiện Phá Áp |`);
  return L.join('\n');
}

function tierTables(root) {
  const blocks = {};
  for (const tk of ['linh', 'bao', 'thanh']) {
    const tier = TIERS[tk]; const W = tierWeapons(tk, root); const res = runAll(W, null, { tier: tk });
    const L = [`**${tier.label}** (ngân sách ${tier.budget}${tk === 'linh' ? ', 100% vào trục' : ' = trục + chi phí đặc năng theo §3.4'})`, '',
      `| Dòng | ST | PT | TĐ | KC | SS | HT | TH | Σ trục | Đặc năng (chi phí) |`, '|---|---|---|---|---|---|---|---|---|---|'];
    for (const id of res.ids) { const w = W[id]; L.push(`| ${id} | ${AXES.map(x => w.axes[x]).join(' | ')} | ${res.rows[id].sumAxes} | ${w.special ? `*${w.special.name}* (${w.cost})` : '–'} |`); }
    blocks[`chi-so-${tk}`] = L.join('\n');
    const R = [`| Dòng | TB đơn | Kém nhất | ${SCN.map(([, x]) => x).join(' | ')} | Tổng hợp | Đạt |`, `|---|---|---|${SCN.map(() => '---').join('|')}|---|---|`];
    for (const id of res.ids) {
      const r = res.rows[id];
      R.push(`| ${id} | ${vp(r.avg)}% | ${Math.round(r.worst * 100)}% (${r.worstVs}) | ${SCN.map(([k]) => `${Math.round(r.sc[k])} (${r.rank[k]})`).join(' | ')} | ${vn(r.composite)} | ${r.pass ? 'đạt' : 'TRƯỢT ' + Object.entries(r.crit).filter(([, v]) => !v).map(([k]) => critName(k)).join(',')} |`);
    }
    blocks[`mo-phong-${tk}`] = `**${tier.label}:** ${res.ids.filter(id => res.rows[id].pass).length}/${res.ids.length} dòng đạt.\n\n` + R.join('\n');
  }
  const S = loadSpecials(root);
  const T = ['| ID | Đặc năng | Hiệu ứng | Giá trị theo §5.1 | Chi phí khai báo |', '|---|---|---|---|---|'];
  for (const id of Object.keys(S).sort()) {
    const ab = kitFromList([{ ...S[id], slot: 'special' }]).special;
    T.push(`| ${id} | *${ab.name}* (${head(ab)}) | ${renderTpl(ab.text, ab)} | ${vn(scoreKit(id, { ...NULL_KIT, special: ab }).special)} | ${S[id].cost} |`);
  }
  blocks['dac-nang'] = T.join('\n');
  return blocks;
}

// Danh sách khối sinh: [file tương đối, tên khối, nội dung]
export function docBlocks(root = ROOT) {
  const W = loadWeapons(root); const res = runAll(W);
  const out = [];
  out.push(['systems/divine-weapons.md', 'chi-so', weaponsTable(res, W)]);
  out.push(['systems/divine-weapons.md', 'mo-phong', simTables(res)]);
  out.push(['systems/divine-weapons.md', 'ky-nang', kitTable(res, W)]);
  out.push(['systems/power-balance.md', 'tieu-chi', critTable()]);
  for (const id of res.ids) {
    out.push([`weapons/divine/${W[id].file}`, 'truc', axisLine(W, id)]);
    out.push([`weapons/divine/${W[id].file}`, 'kit', kitBlock(W[id])]);
    out.push([`weapons/divine/${W[id].file}`, 'xep-hang', rankLine(res, id)]);
  }
  for (const [tag, content] of Object.entries(tierTables(root))) out.push(['systems/weapons.md', tag, content]);
  return out;
}

const readText = f => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const blockRe = tag => new RegExp(`(<!-- sinh:${tag}(?: [^>]*)? -->\\n)([\\s\\S]*?)(\\n?<!-- /sinh:${tag} -->)`);
// apply = true: ghi file; false: chỉ báo các khối lệch. Trả về danh sách {file, tag, problem}.
export function syncDocs(root = ROOT, apply = false) {
  const issues = []; const texts = new Map();
  const blocks = docBlocks(root);
  for (const [rel, tag, content] of blocks) {
    const f = path.join(root, rel);
    if (!texts.has(f)) texts.set(f, readText(f));
    const t = texts.get(f); const m = t.match(blockRe(tag));
    if (!m) { issues.push({ file: rel, tag, problem: 'thiếu khối' }); continue; }
    if (m[2].trimEnd() !== content.trimEnd()) {
      issues.push({ file: rel, tag, problem: 'lệch nguồn' });
      texts.set(f, t.replace(blockRe(tag), (_, a, _b, c) => a + content.trimEnd() + '\n' + c.replace(/^\n/, '')));
    }
  }
  // Khối không được sinh (tên lạ) hoặc lặp tên sẽ không bao giờ được cập nhật: báo riêng.
  for (const [f, t] of texts) {
    const rel = path.relative(root, f).split(path.sep).join('/');
    const tags = new Set(blocks.filter(x => x[0] === rel).map(x => x[1]));
    const count = {};
    for (const m of t.matchAll(/^<!-- sinh:([^\s>]+)/gm)) count[m[1]] = (count[m[1]] || 0) + 1;
    for (const [tag, n] of Object.entries(count)) {
      if (!tags.has(tag)) issues.push({ file: rel, tag, problem: 'khối lạ' });
      else if (n > 1) issues.push({ file: rel, tag, problem: 'khối trùng' });
    }
  }
  if (apply) for (const [f, t] of texts) if (t !== readText(f)) fs.writeFileSync(f, t);
  return issues;
}

// ============================================================ 12. In kết quả
const pct = x => (x * 100).toFixed(1).padStart(5);
const pad = (s, n) => String(s).padEnd(n);
const yn = b => (b == null ? '  – ' : b ? 'đạt' : 'TRƯỢT');

function report(res, opts) {
  const { ids, M, rows } = res;
  const tier = TIERS[res.tier];
  const crit = [...tier.crit, 'budget', 'luat'];
  const L = [];
  L.push(`Mô phỏng cân bằng ${tier.name === 'Thần' ? '12 Nguyên Cốt' : `dòng binh khí tông môn ${tier.label}`} – cùng UL (power-balance §5)`);
  L.push('');
  L.push(`ID  Tên                 TB đơn  Kém nhất (vs)   ĐĐ  QC  CT  Bo  HT  TH  TK  Tổng hợp | Ròng/khai báo | ${crit.map(k => pad(`(${critName(k)})`, 5)).join(' ')}`);
  for (const id of ids) {
    const r = rows[id];
    const rk = SCN.map(([k]) => String(r.rank[k]).padStart(2)).join('  ');
    L.push(`${pad(id, 3)} ${pad(r.name, 19)} ${pct(r.avg)}%  ${pct(r.worst)}% (${pad(r.worstVs, 3)})  ${rk}  ${r.composite.toFixed(1).padStart(6)}   | ${r.val.net.toFixed(1).padStart(6)} / ${String(r.declaredNet).padStart(3)} | ` +
      crit.map(k => pad(yn(r.crit[k]), 5)).join(' '));
  }
  const passN = ids.filter(id => rows[id].pass).length;
  L.push('');
  L.push(`Cột ĐĐ…TK: hạng ở từng tình huống (1 = mạnh nhất). Tổng hợp: trung bình nhân 7 điểm tình huống (100 = trung bình nhóm).`);
  for (const k of tier.crit) L.push(`  (${k}) ${k === 'a' && tier.avg ? `tỉ lệ thắng trung bình đấu đơn ${Math.round(tier.avg[0] * 100)}–${Math.round(tier.avg[1] * 100)}%` : CRIT_TEXT[k]}`);
  L.push(`  (budget) ngân sách ${tier.exact ? 'đúng' : '±5%'}, trần trục 35%, hoàn trả ≤ 8%, đặc năng ${tier.cost[0] * 100}–${tier.cost[1] * 100}%`);
  L.push(`  (luật) ${tier.name === 'Thần' ? CRIT_TEXT.luat : LAW_LOWER}`);
  L.push(`Kết quả: ${passN}/${ids.length} đạt đủ tiêu chí.`);
  if (opts.matrix) {
    L.push('', 'Ma trận thắng (% hàng thắng cột):', '     ' + ids.map(x => x.padStart(5)).join(''));
    for (const a of ids) L.push(pad(a, 3) + '  ' + ids.map(b => (a === b ? '    –' : pct(M[a][b]))).join(''));
    L.push('', 'Điểm tình huống (100 = trung bình nhóm):', 'ID   ' + SCN.map(([, n]) => n.padStart(15)).join(''));
    for (const id of ids) L.push(pad(id, 3) + '  ' + SCN.map(([k]) => rows[id].sc[k].toFixed(0).padStart(15)).join(''));
  }
  if (opts.values) {
    L.push('', 'Chấm điểm theo bảng hiệu ứng (điểm ngân sách):');
    for (const id of ids) {
      const v = rows[id].val, kit = res.kits[id];
      L.push(`${id} đặc năng ${kit.special.name} ${v.special.toFixed(1)}` + kit.skills.map((s, i) => ` | ${s.name} ${v.skills[i].toFixed(1)}`).join('') +
        ` | Σ ${v.gross.toFixed(1)} (khai báo ${rows[id].cost}) | nhược điểm ${kit.drawback.name} −${v.drawback.toFixed(1)} (hoàn ${rows[id].refund})`);
    }
  }
  return L.join('\n');
}

function reportCandidate({ row: r, w, res, tier }) {
  const T = TIERS[tier || 'than'], n = res.ids.length;
  const L = [tier && tier !== 'than' ? `Kiểm profile "${w.name}" ở cấp ${T.label} so với 11 dòng tông môn (power-balance §5.4)` : `Kiểm Ngụy Thần Binh "${w.name}" so với 12 Nguyên Cốt (cùng tiêu chí cấp Thần, power-balance §5.4)`, '',
    `Trục: ${AXES.map(k => `${k} ${w.axes[k]}`).join(', ')} · chi phí đặc năng ${w.cost} · hoàn ${w.refund} · tổng ${r.total}/${w.budget}`,
    `Đấu đơn: thắng trung bình ${pct(r.avg)}%, kém nhất ${pct(r.worst)}% (${r.worstVs}), tốt nhất ${pct(r.best)}% (${r.bestVs})`,
    `Điểm tình huống (100 = trung bình nhóm mốc): ${SCN.map(([k, nm]) => `${nm} ${Math.round(r.sc[k])} (hạng ${r.refRank[k]} so với ${n - 1} mốc)`).join(', ')}`,
    `Điểm tổng hợp: ${r.composite.toFixed(1)}${r.axesOnly ? ` · kiểm chéo: ${(r.composite / r.axesOnly).toFixed(2)}` : ''}`, ''];
  const extra = { budget: `ngân sách ${w.budget}${T.exact ? '' : ' ±5%'}, mỗi trục từ 0 tới trần 35%${w.kit === NULL_KIT ? ' (đặc năng: chưa khai báo, không kiểm khung chi phí và hoàn trả)' : `, hoàn ≤ 8%, đặc năng ${T.cost[0] * 100}–${T.cost[1] * 100}%`}`, profile: 'profile tổng 100, mỗi trục 0–35' };
  for (const [k, v] of Object.entries(r.crit)) L.push(`  (${critName(k)}) ${yn(v).padEnd(5)} ${k === 'a' && T.avg ? `tỉ lệ thắng trung bình đấu đơn ${T.avg[0] * 100}–${T.avg[1] * 100}%` : k === 'luat' && T.name !== 'Thần' ? LAW_LOWER : CRIT_TEXT[k] || extra[k]}`);
  const hurt = res.ids.filter(id => id !== w.id && res.M[id][w.id] < CRIT.worst);
  if (hurt.length) L.push(`  Ứng viên khắc chế quá ${Math.round((1 - CRIT.worst) * 100)}/${Math.round(CRIT.worst * 100)}: ${hurt.join(', ')}`);
  L.push('', r.pass ? 'KẾT LUẬN: ĐẠT – bản thiết kế hợp lệ.' : tier && tier !== 'than' ? 'KẾT LUẬN: TRƯỢT – profile chưa hợp lệ ở cấp này; sửa phân bổ rồi kiểm lại.' : 'KẾT LUẬN: TRƯỢT – Luật Đồng Lượng không cho Triều Tinh kết tinh; sửa phân bổ trục rồi kiểm lại.');
  return L.join('\n');
}

// ============================================================ 13. Dòng lệnh
const USAGE = `Cách dùng: node story/tools/balance-sim.mjs [cờ]
  (không cờ)                  kiểm 12 Nguyên Cốt
  --tier <than|thanh|bao|linh> kiểm ở cấp đó (than = 12 Nguyên Cốt; ba cấp còn lại = 11 dòng tông môn)
  --matrix, --values, --json  thêm ma trận, bảng chấm điểm, hoặc in JSON
  --candidate <file.json>     kiểm một thiết kế mới (không đi cùng --tier)
  --write                     sinh lại các khối <!-- sinh:… --> rồi chạy mô phỏng cả bốn cấp
  --check-docs                chỉ kiểm các khối sinh, không ghi
  --help                      in cách dùng
Mã thoát: 0 đạt; 1 trượt tiêu chí, khối sinh có vấn đề hoặc dữ liệu đầu vào sai; 2 tham số sai (không ghi gì).`;

function parseArgs(argv) {
  const flags = new Set(), values = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (['--matrix', '--values', '--json', '--write', '--check-docs', '--help'].includes(a)) flags.add(a);
    else if (a === '--tier' || a === '--candidate') {
      const v = argv[++i];
      if (v === undefined || v === '' || v.startsWith('--')) return { error: `${a} thiếu giá trị` };
      values[a] = v;
    } else return { error: `tham số lạ: ${a}` };
  }
  if (flags.has('--help')) return { flags, values };
  if (values['--tier'] && values['--candidate']) return { error: 'không dùng --tier cùng --candidate' };
  if (values['--tier'] && !Object.hasOwn(TIERS, values['--tier'])) return { error: `--tier phải là một trong: ${Object.keys(TIERS).join(', ')}` };
  return { flags, values };
}

// Mọi cốt và mọi dòng ở bốn cấp; trả về các dòng mô tả mục trượt.
function failures(root = ROOT) {
  const out = [];
  for (const tk of Object.keys(TIERS)) {
    const res = tk === 'than' ? runAll(loadWeapons(root)) : runAll(tierWeapons(tk, root), null, { tier: tk });
    for (const id of res.ids) {
      const r = res.rows[id];
      if (!r.pass) out.push(`TRƯỢT: cấp ${TIERS[tk].name} ${id} ${r.name}: ${Object.entries(r.crit).filter(([, v]) => !v).map(([k]) => `(${critName(k)})`).join(', ')}`);
    }
  }
  return out;
}

function main({ flags, values, error }) {
  if (flags?.has('--help')) { console.log(USAGE); return 0; }
  if (error) { console.error(`LỖI: ${error}\n\n${USAGE}`); return 2; }
  const opts = { matrix: flags.has('--matrix'), values: flags.has('--values'), json: flags.has('--json') };
  if (values['--candidate']) {
    const cand = JSON.parse(fs.readFileSync(path.resolve(values['--candidate']), 'utf8'));
    // Profile tông người chơi không ghi tier (hoặc tier "all"): kiểm cả ba cấp Linh, Bảo, Thánh (power-balance §3.8).
    const tiers = cand.profile && (!cand.tier || cand.tier === 'all') ? ['linh', 'bao', 'thanh'] : [null];
    const outs = tiers.map(t => checkCandidate(t ? { ...cand, tier: t } : cand));
    console.log(opts.json ? JSON.stringify(outs.map(o => o.row), null, 1) : outs.map(reportCandidate).join('\n\n' + '-'.repeat(60) + '\n\n'));
    return outs.every(o => o.row.pass) ? 0 : 1;
  }
  if (flags.has('--write') || flags.has('--check-docs')) {
    const write = flags.has('--write');
    const issues = syncDocs(ROOT, write);
    const label = { 'thiếu khối': 'THIẾU', 'khối lạ': 'LẠ', 'khối trùng': 'TRÙNG', 'lệch nguồn': write ? 'đã cập nhật' : 'LỆCH' };
    for (const x of issues) console.log(`${label[x.problem]}: ${x.file} [sinh:${x.tag}] ${x.problem}`);
    if (!issues.length) console.log('Mọi khối sinh tự động khớp nguồn.');
    if (!write) return issues.length ? 1 : 0;
    // --write vẫn ghi khối, sau đó báo mục trượt cân bằng.
    const bad = failures();
    for (const line of bad) console.log(line);
    return bad.length || issues.some(x => x.problem !== 'lệch nguồn') ? 1 : 0;
  }
  const tk = values['--tier'] || 'than';
  const res = tk === 'than' ? runAll() : runAll(tierWeapons(tk), null, { tier: tk });
  if (opts.json) console.log(JSON.stringify(res, null, 1));
  else console.log(report(res, opts));
  return res.ids.every(id => res.rows[id].pass) ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  // Dữ liệu sai: in một dòng lỗi, không in stack trace.
  try { process.exitCode = main(parseArgs(process.argv.slice(2))); }
  catch (e) { console.error(`LỖI: ${e.message}`); process.exitCode = 1; }
}

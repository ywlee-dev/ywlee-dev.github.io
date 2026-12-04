/* 부품 모양 (2026-12-04 시험판에서 옮김, 옛 네모판은 _보관_box-부품전.js) — 모양 하나에 뜻 하나:
   🧠 뇌 = 부팅 칩(⏻ + 차례 불) · 📘 룰 = 판단 칩(◇?) · 🔌 배선 = 점 박힌 판 ·
   ⚙️ 장비 = 자리마다: 방 안 = 칩(한 방 전용) · 🗄️ 보관함 = 메모리(같이 꺼내 봄) · 🚪 창구 = 소켓(위아래 건물 이음)
   코드 지도 공용 — 부서 안에는 자기 것만, 부서끼리는 복도로만.
   지도 파일은 내용만 적고 DeptMap({ frames, men, lines, cast }) 을 부른다.
   frames  틀: k('bld' 건물 · 'dept' 부서 · 'hall' 복도 · 'out' 바깥 회사 · 'os' 택배 띠 = Windows · 랜카드) x y w h name does
   men     [이름, 왼쪽 x, 가운데 y] — 폭 178
   lines   [길, 글, 글 x, 글 y, 맞춤, 종류, 짤예정] — 'in' 부서 안 · 'rule' 룰과 · 'hall' 복도와 · 'hall2' 복도 안(양쪽 화살) · 'note' 📌 쪽지가 실행되는 길(보라) · 'far' 바깥 회사와 택배 사이(회색, 00-전체그림 2026-12-04)
           짤예정 = 1 이면 점선 (2026-12-01 더함 — 설계 장에서 새로 짤 선)
   cast    이름(=파일 이름) → k(b 뇌 · w 배선 · r 룰 · m 장비) job code done(코드 있음) part(일부만 있음) lib(가져다 쓰는 것)
   부서 칸에 남의 것을 넣지 않는다. 둘이 같이 쓰는 것은 복도에 놓는다. */
(() => {
const $ = (i) => document.getElementById(i);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" style="font-size:${o.z || 13.5}px;text-anchor:${o.a || 'middle'};fill:${o.f || 'var(--fg)'};${o.b ? 'font-weight:700;' : ''}${o.m ? 'font-family:Consolas,monospace;' : ''}${o.i ? 'font-style:italic;' : ''}">${esc(s)}</text>`;
const DEFS = '<defs><pattern id="bb" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.1" fill="var(--wire)" fill-opacity=".35"/></pattern><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="context-stroke"/></marker></defs>';
const K = { b: ['🧠 뇌', 'var(--card)', 'var(--fg)', 10], w: ['🔌 배선', 'var(--wire-bg)', 'var(--wire)', 8], r: ['📘 룰', 'var(--rule-bg)', 'var(--rule)', 5], m: ['⚙️ 장비', 'var(--mech-bg)', 'var(--mech)', 4] };
const C = { in: 'var(--hot)', rule: 'var(--rule)', hall: 'var(--mech)', hall2: 'var(--mech)', note: '#b48cf0', far: 'var(--metal)' };
const SIDE = [14, 26, 38, 50, 128, 140, 152, 164];
const SUF = (kind, where) => kind === 'b' ? ' · 부팅' : kind === 'r' ? ' · 판단' : kind !== 'm' ? '' : where === 'store' ? ' · 메모리' : where === 'gate' ? ' · 소켓' : ' · 칩';
const PART = (kind, where, x, y, h, col, boot) => {
  const body = (f) => `<rect x="${x + 1}" y="${y + 1}" width="176" height="${h - 2}" rx="3" fill="${f}"/>`;
  if (where === 'store') {   /* 메모리: 초록 기판 + 위에 검은 메모리 칩 줄 + 아래 금색 단자 + 불 */
    const chips = [12, 34, 128, 150].map(d => `<rect x="${x + d}" y="${y - 11}" width="18" height="11" rx="1.5" fill="#15171a" stroke="#4a4e56"/>`).join('');
    const gold = SIDE.map(d => `<rect x="${x + d - 4}" y="${y + h}" width="8" height="8" rx="1.5" fill="#e0b048"/>`).join('');
    return body('#1d4a33') + chips + gold + `<circle cx="${x + 166}" cy="${y + 12}" r="5" fill="var(--hot)"/><circle cx="${x + 166}" cy="${y + 12}" r="8.5" fill="none" stroke="var(--hot)" stroke-opacity=".45" stroke-width="2"/>`;
  }
  if (where === 'gate') {    /* 소켓: 은색 테 + 위 · 아래 가운데에 꽂는 구멍 (선이 여기로 꽂힌다) */
    const port = (yy) => `<rect x="${x + 64}" y="${yy}" width="50" height="11" rx="3" fill="#c9ccd2"/><rect x="${x + 71}" y="${yy + 3}" width="36" height="5" rx="1" fill="#15171a"/>`;
    return body('#202328') + `<rect x="${x + 4}" y="${y + 4}" width="170" height="${h - 8}" rx="3" fill="none" stroke="#c9ccd2" stroke-width="2"/>` + port(y - 8) + port(y + h - 3);
  }
  if (kind === 'b') {  /* 부팅 칩: ⏻ 전원 버튼 — 무엇을 깨우는지는 그림 위 '깨우는 차례' 띠와 부서 번호표로 보인다 */
    const px = x + 17, py = y + 16;
    const power = `<circle cx="${px}" cy="${py}" r="11" fill="#2a2d33" stroke="var(--fg)" stroke-width="1.5"/><path d="M${px - 3.8} ${py - 4.2}a5.6 5.6 0 1 0 7.6 0M${px} ${py - 6.5}v5.5" fill="none" stroke="var(--hot)" stroke-width="2" stroke-linecap="round"/>`;
    return body('#1f2126') + power;
  }
  if (kind === 'm') {  /* 칩: 검은 몸 + 은색 다리 + 반달 홈 */
    const o = SIDE.map(d => `<path d="M${x + d} ${y - 7}v7M${x + d} ${y + h}v7" stroke="#b8bcc4" stroke-width="3" stroke-linecap="square"/>`).join('');
    return body('#15171a') + o + `<path d="M${x} ${y + 6}a7 7 0 0 1 0 14" fill="var(--sea)" stroke="${col}" stroke-width="2"/>`;
  }
  if (kind === 'r') {  /* 판단 칩: 남색 몸 + 왼쪽 다리(넣기) · 오른쪽 다리(답) + 왼쪽 위 순서도 마름모 ◇? */
    const legs = [12, 22, h - 22, h - 12].map(d => `<path d="M${x - 7} ${y + d}h7" stroke="${col}" stroke-width="3"/>`).join('') + [h / 2 - 12, h / 2 + 12].map(d => `<path d="M${x + 178} ${y + d}h7" stroke="${col}" stroke-width="3"/>`).join('');
    const gx = x + 20, gy = y + 16;   /* 순서도 마름모 ◇ + ? = "물으면 예/아니오로 답한다" */
    const gate = `<path d="M${gx} ${gy - 10}l10 10l-10 10l-10 -10z" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="1.8"/><text x="${gx}" y="${gy + 4.5}" style="font-size:12px;font-weight:700;text-anchor:middle;fill:${col}">?</text>`;
    return body('#0f1e2d') + legs + gate;
  }
  if (kind === 'w') return `<rect x="${x + 2}" y="${y + 2}" width="174" height="${h - 4}" rx="6" fill="url(#bb)"/><path d="M${x + 10} ${y + 6}h158M${x + 10} ${y + h - 6}h158" stroke="#e06060" stroke-width="1.2" opacity=".45"/>`;
  return '';
};
/* 장비 보기표 — 세 자리의 장비를 나란히 */
/* 부품 보기표 전부 — 00-기초 8절. 지도 칸과 같은 PART 로 그린다 (모양이 늘 같게) */
window.PartSheet = (el) => {
  const cell = (cx, y, kind, where, title, name, a, b) => { const k = K[kind], x = cx - 89;
    return `<rect x="${x}" y="${y}" width="178" height="74" rx="${k[3]}" fill="${k[1]}" stroke="${k[2]}" stroke-width="2"/>` + PART(kind, where, x, y, 74, k[2])
      + tx(cx, y + 20, title, { f: k[2], z: 12 }) + tx(cx, y + 41, name, { b: 1, m: 1, z: 15 })
      + tx(cx, y + 108, a, { b: 1, z: 15 }) + tx(cx, y + 129, b, { z: 13, f: 'var(--muted)' }); };
  el.innerHTML = DEFS
    + cell(150, 30, 'b', '', '🧠 뇌 · 부팅', 'main.js', '⏻ 켤 때 부서를 차례로 깨움', '다 깨우면 쉰다')
    + cell(450, 30, 'w', '', '🔌 배선', 'relay.wiring', '점 박힌 판 — 잇기만', '뇌가 부서에서 맨 먼저 부르는 곳')
    + cell(750, 30, 'r', '', '📘 룰 · 판단', 'relay.rules', '◇? 넣으면 답만', '왼쪽 다리로 넣고 · 오른쪽으로 답')
    + cell(150, 210, 'm', '', '⚙️ 장비 · 칩', 'tcp-api.mech', '검은 칩 — 한 방 전용', '다리가 그 방 보드에 박혀 일함')
    + cell(450, 210, 'm', 'store', '⚙️ 장비 · 메모리', 'tcp-store.mech', '🗄️ 보관함 복도 — 같이 꺼내 봄', '메모리 칩 · 금색 단자 · 바뀌면 불')
    + cell(750, 210, 'm', 'gate', '⚙️ 장비 · 소켓', 'preload.js', '🚪 창구 복도 — 위아래 건물 이음', '위 구멍 = main · 아래 구멍 = 화면');
};
/* 다른 페이지(00-기초)가 같은 모양으로 그리도록 꺼내 둔다 */
window.PartShape = PART; window.PartK = K; window.PartSuf = SUF;
window.PartLegend = (el) => {
  const one = (x, where, name, a, b) => `<rect x="${x}" y="40" width="178" height="74" rx="4" fill="var(--mech-bg)" stroke="var(--mech)" stroke-width="2"/>` + PART('m', where, x, 40, 74, 'var(--mech)') + tx(x + 89, 60, '⚙️ 장비' + SUF('m', where), { f: 'var(--mech)', z: 12 }) + tx(x + 89, 82, name, { b: 1, m: 1, z: 15 }) + tx(x + 89, 145, a, { b: 1, z: 15 }) + tx(x + 89, 166, b, { z: 13, f: 'var(--muted)' });
  el.innerHTML = tx(110, 20, '방 안', { b: 1, z: 14, f: 'var(--hot)' }) + tx(410, 20, '🗄️ 보관함 복도', { b: 1, z: 14, f: 'var(--hot)' }) + tx(710, 20, '🚪 창구 복도', { b: 1, z: 14, f: 'var(--hot)' })
    + one(21, '', 'tcp-api.mech', '칩 — 한 방 전용', '검은 칩 · 다리가 그 방 보드에 박힘')
    + one(321, 'store', 'tcp-store.mech', '메모리 — 같이 꺼내 봄', '메모리 칩 · 금색 단자 · 바뀌면 불')
    + one(621, 'gate', 'preload.js', '소켓 — 위아래 건물 이음', '위 구멍 = main · 아래 구멍 = 화면');
};
window.DeptMap = ({ frames, men, lines, cast }) => {
  /* 부품 무늬 (2026-12-04 다시) — 생김새가 곧 자리 뜻:
     방 장비 = 칩(검은 몸 · 위아래 다리 · 반달 홈) "그 방 보드에 꽂혀 그 방만 씀"
     보관함 장비 = 기억 막대(위 · 아래 금색 단자 + 불) "위에서 넣고 아래서 꺼내 봄, 바뀌면 불"
     창구 장비 = 플러그(위 · 아래 은색 머리 + 꽂는 날) "위 건물 · 아래 건물 양쪽에 꽂힘"
     선이 붙는 가운데(x 60~118)는 비워 둔다 */
  const hallOf = (x, cy) => { const f = frames.find(f => f.k === 'hall' && x + 89 > f.x && x + 89 < f.x + f.w && cy > f.y && cy < f.y + f.h); return f ? f.name : ''; };
  const whereOf = (x, cy, id) => { const n = hallOf(x, cy); return n.includes('창구') ? 'gate' : n.includes('보관함') || /store/.test(id) ? 'store' : ''; };  /* 이름 없는 '복도' 의 ○○-store 도 메모리 */
  const part = (kind, hall, x, y, h, col) => PART(kind, hall.includes('보관함') ? 'store' : hall.includes('창구') ? 'gate' : '', x, y, h, col);
  const man = ([id, x, cy]) => {
    const c = cast[id], kind = c ? c.k : 'm', k = K[kind], h = c && c.job ? 74 : 54, y = cy - h / 2, mark = c && c.lib ? ' · ' + c.lib : c && c.part ? ' ◐' : '';
    return `<g class="man" data-c="${id}"><rect x="${x}" y="${y}" width="178" height="${h}" rx="${k[3]}" fill="${k[1]}" stroke="${c ? k[2] : 'red'}" stroke-width="2" ${c && (c.done || c.lib) ? '' : 'stroke-dasharray="6 4"'}/>` + PART(kind, whereOf(x, cy, id), x, y, h, k[2]) + tx(x + 89, y + 20, k[0] + SUF(kind, whereOf(x, cy, id)) + mark, { f: k[2], z: 12 }) + tx(x + 89, y + 41, id, { b: 1, m: 1, z: 15, i: c && c.lib, f: c ? '' : 'red' }) + (c && c.job ? tx(x + 89, y + 61, c.job, { z: 12.5, f: 'var(--muted)' }) : '') + '</g>';
  };
  let h = DEFS;
  frames.forEach(f => {
    const s = { bld: ['none', 'var(--line)', 18, 'stroke-dasharray="8 6"', 1.5], dept: ['var(--card)', 'var(--wire)', 14, '', 2], hall: ['var(--mech-bg)', 'none', 0, 'fill-opacity=".45"', 0], out: ['var(--card)', 'var(--metal)', 10, '', 2], os: ['var(--card)', 'var(--off)', 6, 'stroke-dasharray="3 4" fill-opacity=".6"', 1.5] }[f.k];
    h += `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="${s[2]}" fill="${s[0]}" stroke="${s[1]}" stroke-width="${s[4]}" ${s[3]}/>`;
    if (f.k === 'hall') h += `<path d="M${f.x} ${f.y}H${f.x + f.w}M${f.x} ${f.y + f.h}H${f.x + f.w}" stroke="var(--mech)" stroke-width="3"/>`;
    h += tx(f.x + 18, f.y + 28, f.name, { a: 'start', b: 1, z: f.k === 'bld' ? 16 : 17, f: f.k === 'hall' ? 'var(--mech)' : '' });
    if (f.does) h += tx(f.x + 18, f.y + 50, f.does, { a: 'start', f: 'var(--muted)', z: 13 });
  });
  /* 깨우는 차례 (2026-12-04) — 같은 건물 안에서 설명(does)이 ①②③… 로 시작하는 부서 = 뇌가 그 번호 차례에 깨우는 부서.
     부서 오른쪽 위에 큰 번호표, 그림 위에 '⏻ 뇌 → ① 부서 → ② 부서 … → 쉼' 띠. 띠가 한 칸씩 켜지면 그림의 그 부서도 초록으로 켜진다 */
  const CIRC = '①②③④⑤⑥⑦⑧⑨', inF = (f, x, y) => x > f.x && x < f.x + f.w && y > f.y && y < f.y + f.h, boots = [];
  men.forEach(([id, x, cy]) => {
    if (!cast[id] || cast[id].k !== 'b') return;
    const bl = frames.find(f => f.k === 'bld' && inF(f, x + 89, cy));
    const ds = frames.filter(f => f.k === 'dept' && f.does && CIRC.includes(f.does[0]) && (!bl || inF(bl, f.x + 1, f.y + 1))).map(f => [CIRC.indexOf(f.does[0]), f]);
    if (!ds.length) return;
    const bi = boots.length; boots.push({ id, ds, n: Math.max(...ds.map(d => d[0])) + 1 });
    ds.forEach(([i, f]) => {
      h += `<rect class="wake" data-b="${bi}" data-i="${i}" x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="14" fill="#4be08a" fill-opacity=".08" stroke="#4be08a" stroke-width="5"/>`;
      h += `<g class="wake-no" data-b="${bi}" data-i="${i}"><circle cx="${f.x + f.w - 24}" cy="${f.y + 24}" r="15" fill="var(--hot)"/>` + tx(f.x + f.w - 24, f.y + 30, String(i + 1), { b: 1, z: 17, f: 'var(--bg)' }) + '</g>';
    });
  });
  lines.forEach(([d, t, x, y, a, k, plan]) => {
    if (d) h += `<path d="${d}" fill="none" stroke="${C[k]}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ah)" ${k === 'hall2' ? 'marker-start="url(#ah)"' : ''} ${plan ? 'stroke-dasharray="7 5"' : ''}/>`;
    if (t) h += tx(x, y, t, { a, f: C[k], b: 1 });
  });
  $('fig').innerHTML = h + men.map(man).join('');
  /* 한 번에 하나만 켠다: 첫 뇌(main.js)의 차례를 다 돌고 → 다음 뇌(App.vue) → 처음부터. 한 걸음 1.8초 */
  let HOLD = null;
  const SHOW = (bi, i) => {
    document.querySelectorAll('.boot').forEach((b, k) => b.querySelectorAll('li').forEach(li => li.classList.toggle('on', k === bi && +li.dataset.i === i)));
    document.querySelectorAll('#fig .wake, #fig .wake-no').forEach(r => r.classList.toggle('on', +r.dataset.b === bi && +r.dataset.i === i));
    boots.forEach(({ id, n }, k) => document.querySelectorAll(`#fig .man[data-c="${id}"]`).forEach(m => m.classList.toggle('boot-on', k === bi && i < n)));
  };
  boots.forEach(({ id, ds, n }, bi) => {
    const box = document.createElement('div'); box.className = 'boot';
    const step = (i) => { const fs = ds.filter(d => d[0] === i).map(d => d[1]);  /* 같은 번호 부서가 여럿이면 함께 */
      return `<li data-i="${i}" class="${fs.length ? '' : 'none'}"><i>${i + 1}</i><b>${fs.length ? fs.map(f => esc(f.name)).join(' · ') : '이 장에 칸 없음'}</b>${fs.length ? `<small>${esc(fs.length > 1 ? fs[0].does.slice(1).trim().split(' · ')[0] : fs[0].does.slice(1).trim())}</small>` : ''}</li>`; };
    box.innerHTML = `<div class="boot-h">⏻ <code>${esc(id)}</code> 가 켤 때 깨우는 차례</div><ol>${[...Array(n)].map((_, i) => step(i)).join('<span class="to">→</span>')}<span class="to">→</span><li data-i="${n}" class="rest"><i>😴</i><b>다 깨우면 쉼</b></li></ol>`;
    if (bi === 0) $('fig').closest('.fig').before(box); else boots[bi - 1].box.after(box);
    boots[bi].box = box;
    box.querySelectorAll('li').forEach(li => { li.onmouseenter = () => { HOLD = [bi, +li.dataset.i]; SHOW(bi, +li.dataset.i); }; li.onmouseleave = () => { HOLD = null; }; });
  });
  if (boots.length) {
    const seq = boots.flatMap(({ n }, bi) => [...Array(n + 1)].map((_, i) => [bi, i]));
    let t = 0; SHOW(...seq[0]);
    setInterval(() => { if (HOLD) return; t = (t + 1) % seq.length; SHOW(...seq[t]); }, 1800);
  }
  let cur = null;
  document.querySelectorAll('#fig .man').forEach(e => e.onclick = () => {
    const id = e.dataset.c; cur = cur === id ? null : id; const c = cast[cur];
    document.querySelectorAll('#fig .man').forEach(x => x.classList.toggle('lit', x.dataset.c === cur));
    $('peek').hidden = !c;
    if (c) $('peek').innerHTML = `<b class="${{ w: 'w', r: 'r', m: 'e' }[c.k] || ''}">${K[c.k][0]} ${cur}</b> <span class="sub">${c.lib ? c.lib : c.done ? '✅ 진짜 코드' : c.part ? '◐ 일부만 짬' : '☐ 짤 예정'}${c.job ? ' · ' + esc(c.job) : ''}</span><pre>${esc(c.code)}</pre>`;
  });
};
})();

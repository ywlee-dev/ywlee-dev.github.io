/* 코드 지도 공용 — 부서 안에는 자기 것만, 부서끼리는 복도로만.
   지도 파일은 내용만 적고 DeptMap({ frames, men, lines, cast }) 을 부른다.
   frames  틀: k('bld' 건물 · 'dept' 부서 · 'hall' 복도) x y w h name does
   men     [이름, 왼쪽 x, 가운데 y] — 폭 178
   lines   [길, 글, 글 x, 글 y, 맞춤, 종류] — 'in' 부서 안 · 'rule' 룰과 · 'hall' 복도와 · 'hall2' 복도 안(양쪽 화살)
   cast    이름(=파일 이름) → k(b 뇌 · w 배선 · r 룰 · m 장비) job code done(코드 있음) part(일부만 있음) lib(가져다 쓰는 것)
   부서 칸에 남의 것을 넣지 않는다. 둘이 같이 쓰는 것은 복도에 놓는다. */
(() => {
const $ = (i) => document.getElementById(i);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" style="font-size:${o.z || 13.5}px;text-anchor:${o.a || 'middle'};fill:${o.f || 'var(--fg)'};${o.b ? 'font-weight:700;' : ''}${o.m ? 'font-family:Consolas,monospace;' : ''}${o.i ? 'font-style:italic;' : ''}">${esc(s)}</text>`;
const DEFS = '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="context-stroke"/></marker></defs>';
const K = { b: ['🧠 뇌', 'var(--card)', 'var(--fg)', 10], w: ['🔌 배선', 'var(--wire-bg)', 'var(--wire)', 8], r: ['📘 룰', 'var(--rule-bg)', 'var(--rule)', 22], m: ['⚙️ 장비', 'var(--mech-bg)', 'var(--mech)', 4] };
const C = { in: 'var(--hot)', rule: 'var(--rule)', hall: 'var(--mech)', hall2: 'var(--mech)' };
window.DeptMap = ({ frames, men, lines, cast }) => {
  const man = ([id, x, cy]) => {
    const c = cast[id], k = K[c ? c.k : 'm'], h = c && c.job ? 74 : 54, y = cy - h / 2, mark = c && c.lib ? ' · ' + c.lib : c && c.part ? ' ◐' : '';
    return `<g class="man" data-c="${id}"><rect x="${x}" y="${y}" width="178" height="${h}" rx="${k[3]}" fill="${k[1]}" stroke="${c ? k[2] : 'red'}" stroke-width="2" ${c && (c.done || c.lib) ? '' : 'stroke-dasharray="6 4"'}/>` + tx(x + 89, y + 20, k[0] + mark, { f: k[2], z: 12 }) + tx(x + 89, y + 41, id, { b: 1, m: 1, z: 15, i: c && c.lib, f: c ? '' : 'red' }) + (c && c.job ? tx(x + 89, y + 61, c.job, { z: 12.5, f: 'var(--muted)' }) : '') + '</g>';
  };
  let h = DEFS;
  frames.forEach(f => {
    const s = { bld: ['none', 'var(--line)', 18, 'stroke-dasharray="8 6"', 1.5], dept: ['var(--card)', 'var(--wire)', 14, '', 2], hall: ['var(--mech-bg)', 'none', 0, 'fill-opacity=".45"', 0] }[f.k];
    h += `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="${s[2]}" fill="${s[0]}" stroke="${s[1]}" stroke-width="${s[4]}" ${s[3]}/>`;
    if (f.k === 'hall') h += `<path d="M${f.x} ${f.y}H${f.x + f.w}M${f.x} ${f.y + f.h}H${f.x + f.w}" stroke="var(--mech)" stroke-width="3"/>`;
    h += tx(f.x + 18, f.y + 28, f.name, { a: 'start', b: 1, z: f.k === 'bld' ? 16 : 17, f: f.k === 'hall' ? 'var(--mech)' : '' });
    if (f.does) h += tx(f.x + 18, f.y + 50, f.does, { a: 'start', f: 'var(--muted)', z: 13 });
  });
  lines.forEach(([d, t, x, y, a, k]) => {
    if (d) h += `<path d="${d}" fill="none" stroke="${C[k]}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ah)" ${k === 'hall2' ? 'marker-start="url(#ah)"' : ''}/>`;
    if (t) h += tx(x, y, t, { a, f: C[k], b: 1 });
  });
  $('fig').innerHTML = h + men.map(man).join('');
  let cur = null;
  document.querySelectorAll('.man').forEach(e => e.onclick = () => {
    const id = e.dataset.c; cur = cur === id ? null : id; const c = cast[cur];
    document.querySelectorAll('.man').forEach(x => x.classList.toggle('lit', x.dataset.c === cur));
    $('peek').hidden = !c;
    if (c) $('peek').innerHTML = `<b class="${{ w: 'w', r: 'r', m: 'e' }[c.k] || ''}">${K[c.k][0]} ${cur}</b> <span class="sub">${c.lib ? c.lib : c.done ? '✅ 진짜 코드' : c.part ? '◐ 일부만 짬' : '☐ 짤 예정'}${c.job ? ' · ' + esc(c.job) : ''}</span><pre>${esc(c.code)}</pre>`;
  });
};
})();

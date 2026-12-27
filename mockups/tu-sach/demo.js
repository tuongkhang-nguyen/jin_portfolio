const $ = (q, r = document) => r.querySelector(q);
const rnd = (n) => Math.abs(Math.sin(n * 127.1 + 11.7) * 43758.5453) % 1;
// [nền, chữ, nhấn, phụ] theo từng thể loại để cả kệ hòa màu
const PAL = [
  [['#14213d', '#f2e9d8', '#c8553d', '#e0a458'], ['#7a1f2b', '#f6e7d2', '#e3a857', '#4a0f18'], ['#1f4037', '#f1ead9', '#d9a441', '#122b24'], ['#e4d8bd', '#1d1d1f', '#a63a2b', '#2f4858'], ['#2d2a32', '#eee6d8', '#d96c3b', '#6f8f9b']],
  [['#b9512f', '#fff3e2', '#f2b56b', '#7c2f1d'], ['#2f5d7c', '#f5eee0', '#e8a87c', '#1a4059'], ['#dbc49d', '#2c2a26', '#b6523a', '#5e7d6a'], ['#566a4a', '#f7f1e1', '#e6c37a', '#38462f'], ['#5b3a56', '#f6e9df', '#d98b73', '#3b2338']],
  [['#1b1e4b', '#f0eefc', '#ef7b45', '#5d62c9'], ['#0f4c5c', '#eaf6f4', '#f4b942', '#08303a'], ['#c23f17', '#fff1dc', '#ffb347', '#6d200c'], ['#101418', '#e7edf0', '#5bc0be', '#3a506b']],
  [['#a4161a', '#fbe9c6', '#e9b44c', '#6d0d11'], ['#e8b7ad', '#3b1f2b', '#a63d57', '#f8e6d9'], ['#2d6a5f', '#f5ecd5', '#e3b23c', '#173f38'], ['#ead9ae', '#3a2618', '#b5442e', '#6b7f5e']],
];
// [phông, đậm, bề ngang trung bình một chữ, viết hoa]
const FONTS = [['Anton', 400, .47, 1], ['Playfair Display', 800, .54], ['Oswald', 600, .5, 1], ['Lora', 600, .54], ['Yeseva One', 400, .58], ['Be Vietnam Pro', 800, .6], ['Pattaya', 400, .5]];
const ART = {
  arcs: (n, a, b, g) => [80, 68, 56, 44, 32, 20, 9].map((r, i) => `<circle cx="${n % 2 ? 0 : 100}" cy="146" r="${r}" fill="${[a, g, b][i % 3]}"/>`).join(''),
  bars: (n, a, b) => Array.from({ length: 8 }, (_, i) => { const h = 22 + rnd(n * 9 + i) * 48; return `<rect x="${i * 12.5}" y="${146 - h}" width="12.6" height="${h}" fill="${i % 2 ? a : b}"/>`; }).join(''),
  sun: (n, a, b) => `<circle cx="${40 + rnd(n) * 24}" cy="92" r="27" fill="${a}"/>` + [98, 107, 117, 128].map((y, i) => `<rect y="${y}" width="100" height="${4 + i * 2}" fill="${b}"/>`).join('') + `<rect y="140" width="100" height="6" fill="${b}"/>`,
  hills: (n, a, b, g) => `<circle cx="${70 - rnd(n) * 40}" cy="76" r="11" fill="${a}"/><path d="M0 104Q25 78 50 100T100 92V146H0z" fill="${b}"/><path d="M0 122Q30 98 62 118T100 112V146H0z" fill="${a}"/><path d="M0 136Q34 118 66 134T100 130V146H0z" fill="${g}"/>`,
  tiles: (n, a, b, g, k) => Array.from({ length: 12 }, (_, i) => { const x = (i % 4) * 25, y = 71 + (i / 4 | 0) * 25, r = (rnd(n * 5 + i) * 4 | 0) * 90, c = [[a, b], [b, a], [a, k], [b, g]][rnd(n * 3 + i * 7) * 4 | 0]; return `<g transform="rotate(${r} ${x + 12.5} ${y + 12.5})"><path d="M${x} ${y}h25v25h-25z" fill="${c[0]}"/><path d="M${x} ${y}h25a25 25 0 0 1-25 25z" fill="${c[1]}"/></g>`; }).join(''),
  rays: (n, a, b) => Array.from({ length: 9 }, (_, i) => { const p = (d) => { const t = Math.PI * d / 18; return `${50 - Math.cos(t) * 130} ${146 - Math.sin(t) * 78}`; }; return `<path d="M50 146L${p(i * 2)}L${p(i * 2 + 1)}z" fill="${i % 2 ? b : a}"/>`; }).join('') + `<circle cx="50" cy="146" r="22" fill="${a}"/>`,
  lens: (n, a, b, g, k) => [46, 37, 28, 19, 9].map((r, i) => `<ellipse cx="54" cy="102" rx="${r}" ry="${r * .62}" fill="${[b, a, g, k, a][i]}"/>`).join(''),
  label: (n, a, b) => `<rect x="12" y="8" width="80" height="130" fill="none" stroke="${a}" stroke-width="1.2"/><rect x="15" y="11" width="74" height="124" fill="none" stroke="${a}" stroke-width=".5"/><path d="M52 96l9 11-9 11-9-11z" fill="${a}"/>`,
};
const KINDS = Object.keys(ART);
BOOKS.forEach((b, i) => {
  b.n = i; const set = PAL[b.g]; const local = BOOKS.slice(0, i).filter((x) => x.g === b.g).length;
  [b.bg, b.ink, b.ac, b.sub] = set[local % set.length]; b.kind = KINDS[(i * 3 + (i / 8 | 0)) % 8]; b.font = FONTS[(i * 2 + (i / 7 | 0)) % 7];
  b.vars = `--bg:${b.bg};--ink:${b.ink};--gold:${b.ac}`;
});
const face = (f) => `font-family:'${f[0]}';font-weight:${f[1]};${f[3] ? 'text-transform:uppercase;' : ''}`;
const cover = (b) => {
  const f = b.font, wide = b.kind === 'label' ? 56 : 80, word = Math.max(...b.t.split(' ').map((w) => w.length));
  const size = Math.min(20, wide / (word * f[2]), Math.sqrt((wide * (b.kind === 'label' ? 46 : 40)) / (b.t.length * f[2] * 1.25)));
  return `<span class="cv ${b.kind === 'label' ? 'lab' : 'high'}" style="${b.vars}"><svg viewBox="0 0 100 146" preserveAspectRatio="none">${ART[b.kind](b.n + 1, b.ac, b.sub, b.bg, b.ink)}</svg><span class="tt" style="${face(f)}font-size:${size.toFixed(1)}cqw">${b.t}</span><span class="au">${b.a}</span></span>`;
};
/** Chữ trên gáy: tên dài dùng phông hẹp để vẫn đọc được. */
const slim = (b) => (b.t.length > 24 ? ['Oswald', 500, .43] : b.font);
const btn = (b, inside, cls = '', style = '') => `<button class="${cls}" style="${style}" data-n="${b.n}" aria-label="${b.t}, ${b.a}">${inside}</button>`;
const people = (fn) => AUTHORS.map(fn).join('');
const of = (g) => BOOKS.filter((b) => b.g === g);

// 1. Phòng đọc
const spine = (b) => btn(b, `<b style="${face(slim(b))}${b.t.length > 24 ? `white-space:normal;text-align:center;text-wrap:balance;line-height:1.12;font-size:min(33cqw,${(150 / (b.t.length * .43 * 1.15)).toFixed(1)}cqh)` : `font-size:min(52cqw,${(80 / (b.t.length * b.font[2] * 1.04)).toFixed(1)}cqh)`}">${b.t}</b>`, 'sp', `${b.vars};--sw:${(b.t.length > 24 ? 42 : 30) + rnd(b.n + 3) * 20 | 0}px;--sh:${78 + rnd(b.n + 40) * 20 | 0}%`);
$('.a .case').innerHTML = GENRES.map((name, g) => { const all = of(g), out = all.filter((b) => b.f).concat(all.filter((b) => !b.f)).slice(0, 2), rest = all.filter((b) => !out.includes(b)); const cut = Math.ceil(rest.length / 2);
  return `<div class="niche"><h2>${name}</h2><div class="row">${rest.slice(0, cut).map(spine).join('')}${out.map((b) => btn(b, cover(b))).join('')}${rest.slice(cut).map(spine).join('')}</div></div>`; }).join('');
$('.a .who').innerHTML = people((x) => `<div><img src="${x.p}" alt="">${x.n}</div>`);
// 2. Nhà sách sáng
$('.b nav').innerHTML = `<b>Tất cả</b>` + GENRES.map((g) => `<span>${g}</span>`).join('');
$('.b .big').innerHTML = BOOKS.filter((b) => b.f).map((b, i) => `<li>${btn(b, cover(b), '', `--k:${[1, .86, 1.08, .9, 1, .84][i % 6]}`)}</li>`).join('');
$('.b .small').innerHTML = BOOKS.filter((b) => !b.f).map((b) => `<li>${btn(b, cover(b))}</li>`).join('');
$('.b .who').innerHTML = people((x) => `<div><img src="${x.p}" alt="">${x.n}</div>`);
// 3. Chồng sách
$('.c').insertAdjacentHTML('afterbegin', CITY);
$('.piles').innerHTML = GENRES.map((name, g) => `<div class="pile">${g === 2 ? CAT : ''}<h2>${name}</h2>${of(g).map((b) => btn(b, `<b style="${face(slim(b))}font-size:min(56cqh,${(80 / (b.t.length * slim(b)[2] * 1.04)).toFixed(1)}cqw)">${b.t}</b>`, 'ly', `${b.vars};--lw:${(b.t.length > 24 ? 21.5 : 17 + rnd(b.n + 8) * 4).toFixed(1)};--lh:clamp(1.7rem,${(3.9 + rnd(b.n + 20) * 1.3).toFixed(1)}vh,3.2rem);--dx:${(rnd(b.n + 60) * 26 - 13).toFixed(0)}`)).join('')}</div>`).join('');
$('.line').innerHTML = people((x) => `<div style="--r:${(rnd(x.n.length) * 7 - 3.5).toFixed(1)}deg"><img src="${x.p}" alt="">${x.n}</div>`);
// 4. Bức tường chữ
const met = new Set();
$('.d p').innerHTML = GENRES.map((name, g) => `<span class="g">${name}</span>` + of(g).map((b) => { const who = !met.has(b.a) && AUTHORS.find((x) => x.n === b.a); met.add(b.a); return (who ? `<img src="${who.p}" alt="">` : '') + btn(b, b.t); }).join('<i>/</i>')).join(' ');
const wall = $('.d'), pre = $('#pre');
wall.addEventListener('pointermove', (e) => { const w = 240, h = 350; pre.style.transform = `translate(${Math.min(e.clientX + 28, innerWidth - w - 20)}px,${Math.max(10, Math.min(e.clientY - h / 2, innerHeight - h - 10))}px)`; });
wall.addEventListener('pointerover', (e) => { const n = e.target.closest('[data-n]')?.dataset.n; pre.style.opacity = n ? 1 : 0; if (!n) return; const b = BOOKS[n]; pre.innerHTML = cover(b); wall.style.cssText = `--bg:${b.bg};--ink:${b.ink};--ac:${b.ac}`; });

const NOTE = { a: 'Tủ gỗ óc chó, đèn hắt vàng trên từng ngăn. Mỗi thể loại một ngăn: vài cuốn quay bìa ra, còn lại đứng gáy như tủ thật. Ấm và sang nhất.', b: 'Tường trắng có nắng hắt qua cửa sổ, kệ mảnh, bìa sách là điểm nhấn duy nhất. Hiện đại, gọn và dễ xem nhất.', c: 'Sách xếp nằm thành từng chồng trên bàn, sau lưng là thành phố lúc hoàng hôn. Tên sách đọc ngang được, cùng thế giới với căn phòng và con mèo.', d: 'Chỉ có chữ thật lớn. Rê chuột vào tên nào thì bìa hiện ra và cả trang đổi theo màu cuốn đó. Lạ nhất, chứa được nhiều sách nhất.' };
const go = (s) => { document.body.dataset.s = s; $('#bar p').textContent = NOTE[s]; document.querySelectorAll('[data-go]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.go === s)); history.replaceState(null, '', '#' + s); pre.style.opacity = 0; scrollTo(0, 0); };
document.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => go(b.dataset.go)));
$('#hide').onclick = (e) => { e.target.textContent = $('#bar').classList.toggle('off') ? 'Hiện bảng' : 'Ẩn bảng'; };
go('abcd'.includes(location.hash[1]) && location.hash[1] || 'a');

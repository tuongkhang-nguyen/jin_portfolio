const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const stage = $('#stage'), scene = $('#scene'), text = $('#text'), tags = $('#tags'), hint = $('#hint');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const OPTIONS = {
  1: ['Mời bấm', 'Nhãn vàng trên màn hình, màn hình sáng lên khi rê chuột, dòng "Cuộn xuống" to và rõ hơn.'],
  2: ['Biển treo', 'Câu "Sẵn sàng cho công việc mới" thành tấm biển treo tường, thấy được ngay từ đầu.'],
  3: ['Bấm đồ vật', 'Rê chuột rồi bấm thử vào sách, ly cà phê và con mèo.'],
  4: ['Giờ thật', 'Trời và ánh sáng đổi theo giờ của người xem. Kéo thanh giờ để xem cả ngày.'],
  5: ['Đồ của bạn', 'Ba bộ đồ mẫu. Bản thật sẽ vẽ theo sở thích của bạn.'],
  6: ['Nhân vật', 'Nhân vật mẫu vẫy tay chào. Bản thật sẽ vẽ theo kiểu tóc, kính, áo của bạn.'],
};
const LAYOUTS = {
  0: ['Bố cục cũ', 'Chữ bên trái, căn phòng bên phải.'],
  7: ['7. Tràn màn hình', 'Tên thành chữ lớn trên tường, máy tính ở chính giữa, cửa sổ nhìn ra cả thành phố.'],
  8: ['8. Từ ghế', 'Màn hình máy tính chiếm gần hết khung hình và hiện luôn lời chào.'],
};
const SETS = { music: 'Âm nhạc', ball: 'Bóng đá', game: 'Chơi game' };
const now = new Date();
const state = { on: new Set(), layout: 0, set: 'music', hour: now.getHours() + now.getMinutes() / 60, lamp: false, note: '' };

/* ---------- Đồ vật, vẽ theo toạ độ tranh gốc 800 x 640 ---------- */
const at = (x, y, s, ox, oy, body) => `<g transform="translate(${x} ${y}) scale(${s}) translate(${-ox} ${-oy})">${body}</g>`;
const hit = (name, label, body) => `<g class="thing-hit" data-thing="${name}" data-label="${label}">${body}</g>`;
const lamp = () => `<g class="lamp" data-lamp><rect x="66" y="528" width="92" height="14" rx="7" fill="#d63d2a"/><path d="M112 530 88 446l24-74" fill="none" stroke="#d63d2a" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><path d="m104 352 74-14 30 48-76 34z" fill="#d63d2a" transform="rotate(-6 150 380)"/><ellipse cx="172" cy="404" rx="24" ry="10" transform="rotate(-24 172 404)" fill="#ffe08a"/></g>`;
const beam = () => `<path class="glow" d="M150 392 60 536h250L196 372z" fill="#ffe08a"/>`;
const coffee = () => hit('coffee', 'Liên hệ', `<path d="m208 440-10-34" stroke="#ef8f7d" stroke-width="6" stroke-linecap="round"/><path d="M184 440h56l-6 102h-44z" fill="#fff" opacity=".55"/><path d="M187 462h50l-3 50h-44z" fill="#6b3a1f"/><path d="M189 508h46l-2 30h-41z" fill="#f0dcb8"/><g fill="#fff" opacity=".6"><rect x="194" y="456" width="16" height="15" rx="3" transform="rotate(-10 202 464)"/><rect x="214" y="462" width="16" height="15" rx="3" transform="rotate(14 222 470)"/></g>`);
const keyboard = () => `<path d="M318 566h232l16 34H302z" fill="#fff8ea"/><path d="M328 575h212M324 583h220M320 591h228" stroke="#c9bda4" stroke-width="4" stroke-dasharray="13 4"/>`;
const cat = () => hit('cat', 'Meo!', `<path class="tail" d="M690 520c50 4 66-34 50-66-6-12-22-6-18 6 8 24-4 34-36 34z" fill="#e8873c"/><path d="M604 542c-10-74 14-118 50-118s62 44 52 118z" fill="#f09a4d"/><path d="M632 542c-4-46 6-68 22-68s28 22 24 68z" fill="#fff3df"/><path d="m602 402 4-54 34 26zM706 402l-4-54-34 26z" fill="#f09a4d"/><path d="m610 384 2-22 16 14zM698 384l-2-22-16 14z" fill="#f7b9a0"/><ellipse cx="654" cy="408" rx="55" ry="46" fill="#f09a4d"/><path d="M654 363v20M640 365l3 15M668 365l-3 15M600 404l16 3M708 404l-16 3" stroke="#c9692a" stroke-width="5" stroke-linecap="round"/>${[634, 674].map(x => `<ellipse cx="${x}" cy="406" rx="12" ry="13" fill="#fff"/><circle data-pupil cx="${x}" cy="406" r="7" fill="#17322b"/>`).join('')}<path d="M648 424h12l-6 6z" fill="#d6604a"/><path d="M654 430c0 8-12 8-13 2M654 430c0 8 12 8 13 2" fill="none" stroke="#7a3d17" stroke-width="3" stroke-linecap="round"/><ellipse cx="632" cy="540" rx="17" ry="9" fill="#fff3df"/><ellipse cx="678" cy="540" rx="17" ry="9" fill="#fff3df"/>`);
const bars = [[437, 382, 34, '#ff8f7d'], [476, 382, 44, '#fff8ea'], [446, 393, 60, '#8fd0f0'], [446, 404, 28, '#f3b63f'], [479, 404, 52, '#fff8ea'], [455, 415, 62, '#7fd1a4'], [446, 426, 24, '#f3b63f'], [437, 437, 18, '#ff8f7d']];
const monitor = () => `<g class="mon" data-mon><rect class="halo" x="252" y="286" width="336" height="210" rx="22" fill="#fff"/><path fill="#23303a" d="M392 470h56l10 62h-76z"/><rect x="352" y="526" width="136" height="14" rx="7" fill="#23303a"/><rect x="262" y="296" width="316" height="190" rx="14" fill="#23303a"/><rect data-screen x="274" y="308" width="292" height="166" rx="5" fill="var(--desktop)"/><g data-mini><rect x="274" y="308" width="292" height="13" rx="4" fill="var(--paper)"/><path d="M274 321.500h292" stroke="#1b1626" stroke-width="1.500"/><g fill="var(--ps)"><rect x="281" y="312" width="30" height="5" rx="2.500"/><rect x="321" y="312" width="20" height="5" rx="2.500"/><rect x="348" y="312" width="20" height="5" rx="2.500"/></g><g stroke="#1b1626" stroke-width="1.500"><rect x="293" y="340" width="122" height="96" rx="5" fill="#1b1626"/><rect x="290" y="337" width="122" height="96" rx="5" fill="var(--paper)"/><path d="M290 352v-10a5 5 0 0 1 5-5h112a5 5 0 0 1 5 5v10z" fill="#c8f169"/><rect x="431" y="361" width="118" height="92" rx="5" fill="#0e0a1a"/><rect x="428" y="358" width="118" height="92" rx="5" fill="#1b1626"/><path d="M428 373v-10a5 5 0 0 1 5-5h108a5 5 0 0 1 5 5v10z" fill="#ffa9c6"/></g><rect x="300" y="363" width="76" height="12" rx="4" fill="var(--pi)"/><g fill="var(--ps)"><rect x="300" y="383" width="98" height="5" rx="2.500"/><rect x="300" y="393" width="86" height="5" rx="2.500"/></g><rect x="300" y="408" width="34" height="14" rx="4" fill="#ff7a59"/>${bars.map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.500" fill="${c}"/>`).join('')}</g><rect class="shine" x="274" y="308" width="292" height="166" rx="5" fill="#fff"/></g>`;

/* Gốc toạ độ của các món dưới đây là điểm giữa cạnh đáy */
const books = () => hit('books', 'Kỹ năng', `<path fill="#d63d2a" d="M-91-86h24V0h-24z"/><path fill="#fff8ea" d="M-67-72h18V0h-18z"/><path fill="#f3b63f" d="M-49-92h28V0h-28z"/><path fill="#2c6e8f" d="m-15-78 22-6L29-6 7 0z"/>`);
const plant = () => `<path fill="#d98a5b" d="M57-32h42l-6 32H63z"/><path fill="#2f8a5b" d="M77-30c-4-30-30-34-32-52 20 0 32 16 33 34 0-30 12-46 26-50 2 22-14 40-20 54 8-14 20-20 32-18-4 18-24 24-32 32z"/>`;
const frame = (body, bg) => `<rect x="-66" y="-166" width="132" height="166" rx="6" fill="#5a2d14"/><rect x="-57" y="-157" width="114" height="148" fill="${bg}"/>${body}`;
const ship = ['....#....', '...###...', '...#o#...', '..##o##..', '.#######.', '#########', '#.##.##.#', '...*.*...'];
const small = {
  music: `<rect x="-66" y="-74" width="74" height="74" rx="3" fill="#d63d2a"/><circle cx="6" cy="-37" r="33" fill="#1b1626"/><path d="M-66-74H-1a5 5 0 0 1 5 5v64a5 5 0 0 1-5 5h-65z" fill="#d63d2a"/><circle cx="-31" cy="-37" r="20" fill="#f3b63f"/><circle cx="-31" cy="-37" r="7" fill="#d63d2a"/><path d="M39-22v-14a21 21 0 0 1 42 0v14" transform="translate(-8 0)" fill="none" stroke="#23303a" stroke-width="7"/><rect x="24" y="-30" width="15" height="28" rx="7" fill="#2c6e8f"/><rect x="65" y="-30" width="15" height="28" rx="7" fill="#2c6e8f"/>`,
  ball: `<circle cx="-34" cy="-34" r="34" fill="#fff8ea"/><g fill="#23303a"><path d="m-34-48 13 9.500-5 15.500h-16l-5-15.500z"/><path d="M-43-67q9-2.500 18 0l-9 8zM-67-42q1-9 6-15l5 11zM-1-42q-1-9-6-15l-5 11zM-58-10q-5-5-7-11h11zM-10-10q5-5 7-11h-11z"/></g><path d="M-34-59v11M-56-46l9 7.500M-12-46l-9 7.500M-54-21l12-3M-14-21l-12-3" stroke="#23303a" stroke-width="2.500"/><path d="M34-78h40v22a20 20 0 0 1-40 0z" fill="#f3b63f"/><path d="M34-71H23q-1 21 14 23M74-71h11q1 21-14 23" fill="none" stroke="#f3b63f" stroke-width="5"/><path d="M50-38h8v18h-8z" fill="#d9982a"/><path d="M38-20h32v20H38z" fill="#5a2d14"/>`,
  game: `<g transform="rotate(-5 -34 0)"><rect x="-62" y="-84" width="52" height="84" rx="8" fill="#ffd75e"/><rect x="-55" y="-76" width="38" height="32" rx="3" fill="#23303a"/><path d="M-50-52h8v-8h8v8h8" stroke="#7fd1a4" stroke-width="4" fill="none"/><path d="M-46-34v16M-54-26h16" stroke="#23303a" stroke-width="5"/><circle cx="-22" cy="-31" r="4.500" fill="#d63d2a"/><circle cx="-29" cy="-20" r="4.500" fill="#d63d2a"/></g><path d="M18-44h42c16 0 24 16 24 32 0 16-14 14-20 4l-5-8H19l-5 8c-6 10-20 12-20-4 0-16 8-32 24-32z" fill="#2c6e8f"/><path d="M17-36v14M10-29h14" stroke="#fff8ea" stroke-width="5"/><circle cx="56" cy="-34" r="4" fill="#ffd75e"/><circle cx="65" cy="-26" r="4" fill="#ff8f7d"/>`,
};
const large = {
  music: `<rect x="-7" y="-232" width="14" height="140" fill="#5a2d14"/><path d="M-11-264h22l-3 34H-8z" fill="#3b1d0e"/><g fill="#e9dcc2"><circle cx="-14" cy="-257" r="3.500"/><circle cx="14" cy="-257" r="3.500"/><circle cx="-13" cy="-244" r="3.500"/><circle cx="13" cy="-244" r="3.500"/></g><path d="M0 0c-32 0-48-20-48-44 0-20 16-26 16-38 0-10-6-14-6-28 0-18 14-30 38-30s38 12 38 30c0 14-6 18-6 28 0 12 16 18 16 38C48-20 32 0 0 0z" fill="#e39a45"/><circle cy="-84" r="14" fill="#5a2d14"/><rect x="-18" y="-42" width="36" height="8" rx="3" fill="#5a2d14"/><path d="M-3-236V-38M0-236V-38M3-236V-38" stroke="#fff3df" stroke-width="1"/>`,
  ball: frame(`<path d="M-18-138q18 14 36 0l28 14-9 27-12-5v74h-50v-74l-12 5-9-27z" fill="#d63d2a"/><path d="M-18-138q18 14 36 0" fill="none" stroke="#fff8ea" stroke-width="4"/><text y="-58" text-anchor="middle" style="font-family:'Baloo 2 Variable'" font-weight="800" font-size="40" fill="#fff8ea">24</text>`, '#fff8ea'),
  game: frame(ship.flatMap((row, y) => [...row].map((c, x) => c === '.' ? '' : `<rect x="${-45 + x * 10}" y="${-126 + y * 10}" width="10.300" height="10.300" fill="${{ '#': '#8fd0f0', o: '#ffd75e', '*': '#ff7a59' }[c]}"/>`)).join('') + '<g fill="#fff8ea"><path d="M-46-146h4v4h-4zM28-140h4v4h-4zM-10-148h4v4h-4zM44-104h4v4h-4zM-50-84h4v4h-4zM36-28h4v4h-4zM-38-30h4v4h-4z"/></g>', '#1b1626'),
};
const person = () => `<g><path d="M-80 0c-2-58 22-82 56-90h48C58-82 82-58 80 0z" fill="#2c6e8f"/><path d="M62-52 100-54" stroke="#2c6e8f" stroke-width="32" stroke-linecap="round"/><g class="wave"><path d="M100-56 104-104" stroke="#2c6e8f" stroke-width="30" stroke-linecap="round"/><path d="M90-114h29" stroke="#235973" stroke-width="9" stroke-linecap="round"/><g stroke="#f0b78e" stroke-linecap="round"><path d="M104-128v-8" stroke-width="25"/><path d="M95-142 91-161M102-144v-23M109-143l4-21M115-138l8-15M94-126l-11-10" stroke-width="7.500"/></g></g><path d="M-15-118h30v24q-15 16-30 0z" fill="#dc9c72"/><path d="M-32-88q32 30 64 0l-8-9q-24 20-48 0z" fill="#235973"/><path d="M-10-72v24M10-72v20" stroke="#fff8ea" stroke-width="3.500" stroke-linecap="round"/><circle cx="-36" cy="-145" r="8" fill="#e6aa80"/><circle cx="36" cy="-145" r="8" fill="#e6aa80"/><path d="M-36-158c0-30 72-30 72 0v18c0 24-18 38-36 38s-36-14-36-38z" fill="#f0b78e"/><path d="M-39-146c-8-38 8-58 36-58 8-6 22-2 26 4 18 6 22 28 16 54-4-6-5-14-8-22-14 2-30-2-38-10-6 8-16 12-26 12-3 6-3 14-6 20z" fill="#2a1d1a"/><g fill="none" stroke="#23303a" stroke-width="3"><rect x="-27" y="-152" width="22" height="18" rx="7"/><rect x="5" y="-152" width="22" height="18" rx="7"/><path d="M-5-145H5"/></g><circle cx="-16" cy="-143" r="3.500" fill="#23303a"/><circle cx="16" cy="-143" r="3.500" fill="#23303a"/><path d="M-10-121q10 10 20 0" fill="none" stroke="#8c4a2c" stroke-width="3.500" stroke-linecap="round"/></g>`;

/* Bầu trời: mặt trời và mặt trăng đi theo giờ */
const rand = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const has = n => state.on.has(n);
function heaven(x0, x1, yLow, yHigh, day, night) {
  const h = state.hour, arc = u => [x0 + (x1 - x0) * u, yLow - Math.sin(Math.PI * u) * (yLow - yHigh)];
  const isNight = has(4) ? h < 5.7 || h > 18.3 : state.lamp;
  const [sx, sy] = has(4) ? arc((h - 5.5) / 13) : day, [mx, my] = has(4) ? arc((h > 12 ? h - 18 : h + 6) / 12) : night;
  const stars = Array.from({ length: 26 }, (_, i) => `<circle cx="${x0 + (x1 - x0) * rand(i)}" cy="${yHigh - 30 + (yLow - yHigh) * rand(i + 50) * .8}" r="${i % 3 ? 1.4 : 2.2}"/>`).join('');
  return `<g class="stars" fill="#fff8ea">${stars}</g>` + (isNight ? `<path transform="translate(${mx} ${my})" d="M8-24A25 25 0 1 0 24 8 20 20 0 0 1 8-24z" fill="#ffe9ad"/>` : `<circle cx="${sx}" cy="${sy}" r="27" fill="${has(4) && (h < 7 || h > 16.6) ? '#ffd27a' : '#ffe08a'}"/>`);
}
const clouds = (x, y) => `<g class="cloud" fill="#fff"><ellipse cx="${x}" cy="${y}" rx="34" ry="12"/><ellipse cx="${x + 15}" cy="${y - 10}" rx="20" ry="13"/></g>`;
const smallWindow = () => {
  const lit = [[494, 194], [540, 160], [552, 178], [540, 198], [596, 190], [608, 208], [652, 172], [664, 192], [652, 212], [700, 200], [464, 222]];
  return `<clipPath id="pane"><rect x="456" y="40" width="268" height="238" rx="4"/></clipPath><rect x="440" y="24" width="300" height="270" rx="14" fill="#fff8ea"/><g clip-path="url(#pane)"><rect x="456" y="40" width="268" height="238" fill="var(--sky)"/>${heaven(470, 710, 240, 84, [660, 96], [655, 96])}${clouds(520, 104)}<path fill="var(--city)" d="M456 278v-70h30v-26h26v40h20v-76h12v-22h8v22h12v60h22v-32h34v52h18v-68h28v44h22v-24h36v110z"/>${lit.map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="8" fill="var(--lit)"/>`).join('')}</g><path d="M590 40v238M456 160h268" stroke="#fff8ea" stroke-width="9"/><rect x="426" y="288" width="328" height="16" rx="6" fill="#e9dcc2"/>`;
};
const wideWindow = (top) => {
  const low = 498; let city = '', lit = '', x = -900, i = 3;
  while (x < 2000) {
    i++; const r = (i * 0.754877) % 1, w = 34 + ((i * 0.5698) % 1) * 46, h = 50 + r * 105;
    city += `M${x} ${low}v${-h}h${w}v${h}z`;
    if (i % 5 === 0) city += `M${x + w / 2 - 3} ${low - h}v-26h6v26z`;
    for (let a = 0; a < 4; a++) if ((i * 7 + a * 3) % 5 < 2) lit += `<rect x="${x + 9 + (a % 2) * (w - 26)}" y="${low - h + 14 + a * 17}" width="7" height="9" fill="var(--lit)"/>`;
    x += w + (i % 4 ? 0 : 14);
  }
  return `<rect x="-900" y="${top - 14}" width="2900" height="${low - top + 28}" fill="#fff8ea"/><rect x="-900" y="${top}" width="2900" height="${low - top}" fill="var(--sky)"/>${heaven(30, 1070, 440, top + 42, [905, top + 48], [905, top + 48])}${clouds(130, top + 62)}${clouds(760, top + 34)}<path fill="var(--city)" d="${city}"/>${lit}${[-650, -350, -50, 250, 850, 1150, 1450, 1750].map(v => `<rect x="${v - 5}" y="${top}" width="10" height="${low - top}" fill="#fff8ea"/>`).join('')}<rect x="-900" y="${low}" width="2900" height="23" fill="#e9dcc2"/>`;
};
const wideDesk = () => `<rect x="-900" y="520" width="2900" height="12" fill="var(--edge)"/><rect x="-900" y="531" width="2900" height="500" fill="var(--desk)"/>`;
const WIDE = 'class="wide" viewBox="0 0 1100 640" preserveAspectRatio="xMidYMax meet"';

/* ---------- Dựng cảnh ---------- */
const things = () => has(5) ? hit('books', 'Kỹ năng', small[state.set]) : books();
function build() {
  const L = state.layout;
  if (L === 0) scene.innerHTML = `<div class="desk"></div><svg class="art" viewBox="0 0 800 640">${smallWindow()}` +
    (has(5) ? `<rect x="142" y="190" width="156" height="13" rx="4" fill="var(--edge)"/>${at(220, 190, .92, 0, 0, things())}${state.set === 'music' ? `<g transform="translate(352 284) rotate(7)">${large.music}</g>` : at(362, 226, 1, 0, 0, large[state.set])}`
      : `<rect x="156" y="132" width="230" height="13" rx="4" fill="var(--edge)"/><g transform="translate(271 132)">${books()}${plant()}</g>`) +
    (has(6) ? `<g transform="translate(-58 532)">${person()}</g>` : '') + `${beam()}${monitor()}${keyboard()}${lamp()}${coffee()}${cat()}</svg>`;
  if (L === 7) {
    const left = has(6) ? 1085 : 72;
    scene.innerHTML = `<svg ${WIDE}>${wideWindow(268)}${wideDesk()}${has(6) ? `<g transform="translate(66 532) scale(.86)">${person()}</g>` : ''}` +
      `${at(left, 540, 1, 0, 0, has(5) ? things() : `<g>${books()}</g>`)}${has(5) ? (has(6) ? '' : at(1088, 542, .92, 0, 0, large[state.set])) : has(6) ? '' : at(980, 540, 1.1, 0, 0, plant())}` +
      `${at(212, 540, 1.12, 112, 540, beam() + lamp())}${at(550, 542, 1.38, 420, 540, monitor())}${at(550, 566, 1.25, 434, 566, keyboard())}${at(806, 552, 1.05, 212, 542, coffee())}${at(925, 546, 1.15, 654, 545, cat())}</svg>`;
  }
  if (L === 8) scene.innerHTML = `<svg ${WIDE}>${wideWindow(96)}${wideDesk()}${at(34, 548, 1.15, 0, 0, has(5) ? things() : books())}</svg>
    <div class="big" data-mon><div class="screen" data-screen><div class="pane a"><i>Xin chào</i><div>${copy(true)}</div></div><div class="pane b"><i>Kỹ năng</i><pre><em>$ Giao diện</em>\nReact TypeScript Next.js\n<em>$ Máy chủ</em>\nNode.js NestJS PostgreSQL\n<em>$ Công cụ</em>\nGit Docker Figma</pre></div></div>${has(2) ? '<p class="note">Sẵn sàng cho công việc mới</p>' : ''}</div>
    <svg ${WIDE.replace('wide', 'wide front')}>${at(550, 596, 1.35, 434, 566, keyboard())}${at(86, 622, 1.45, 212, 542, coffee())}${at(1072, 622, 1.4, 654, 545, cat())}</svg>`;
}
const HELLO = 'Chào, tôi là Văn A', ROLE = 'Lập trình viên web, TP. Hồ Chí Minh';
const acts = () => `<div class="acts"><button type="button" class="btn">Xem dự án</button><button type="button" class="btn" data-lamp>${isLit() ? 'Tắt' : 'Bật'} đèn bàn</button></div>`;
const sign = () => has(2) ? `<div class="sign"><svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="M12 30 50 3 88 30" fill="none" stroke="#a85c35" stroke-width="2.500" vector-effect="non-scaling-stroke"/></svg><span>Sẵn sàng cho công việc mới</span></div>` : '';
function copy(screen) {
  const sum = `<p class="sum">Tôi xây ứng dụng web từ giao diện đến API. Hơn 2 năm qua, tôi làm việc cùng các nhóm sản phẩm để đưa tính năng từ bản thiết kế đến tay người dùng.${has(2) ? '' : ' <b>Sẵn sàng cho công việc mới.</b>'}</p>`;
  if (state.layout === 7) return `<h1>${HELLO}</h1><div class="side"><div><p class="role">${ROLE.replace(', ', ',<br>')}</p>${sign()}</div>${acts()}</div>`;
  return `<h1>${HELLO}</h1><p class="role">${ROLE}</p>${sum}${acts()}${screen ? '' : sign()}`;
}

/* ---------- Ánh sáng theo giờ ---------- */
const KEYS = [ // giờ, tường, trời, thành phố, bàn, mép bàn
  [0, '#212e54', '#0d1533', '#1a264f', '#75463a', '#5d3428'], [4.8, '#26355e', '#17224a', '#23315f', '#7d4a3a', '#643829'],
  [6, '#e3cfd0', '#f7b79b', '#cf8f98', '#c07650', '#a05a3a'], [7.5, '#c9e4d6', '#a9d8ee', '#7fb9d6', '#c9774a', '#a85c35'],
  [11, '#bfe3d3', '#8fd0f0', '#6db4d8', '#c9774a', '#a85c35'], [15.5, '#cde5c8', '#9bd1e6', '#77b0cb', '#cc7a49', '#a85c35'],
  [17.4, '#f3c795', '#ff9d66', '#b9627a', '#c26b44', '#9c5030'], [18.4, '#5d4c7c', '#6d4a80', '#43345f', '#8e5140', '#6f3d2e'],
  [19.6, '#26355e', '#101a3c', '#1d2a56', '#7d4a3a', '#643829'], [24, '#212e54', '#0d1533', '#1a264f', '#75463a', '#5d3428'],
];
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const lum = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const isLit = () => state.lampSet ?? (has(4) ? state.hour < 5.6 || state.hour > 18 : state.lamp);
function light() {
  const names = ['--wall', '--sky', '--city', '--desk', '--edge'], extra = ['--ink', '--lit', '--star', '--glow'];
  [...names, ...extra].forEach(n => stage.style.removeProperty(n));
  stage.classList.toggle('night', !has(4) && state.lamp); stage.classList.remove('dark');
  let dark = state.lamp;
  if (has(4)) {
    const h = state.hour, i = Math.max(1, KEYS.findIndex(k => k[0] >= h)), a = KEYS[i - 1], b = KEYS[i], m = (h - a[0]) / (b[0] - a[0]);
    const mix = names.map((_, n) => rgb(a[n + 1]).map((v, j) => Math.round(v + (rgb(b[n + 1])[j] - v) * m)));
    names.forEach((n, j) => stage.style.setProperty(n, `rgb(${mix[j]})`));
    dark = ratio(mix[0], rgb('#f4f1e4')) > ratio(mix[0], rgb('#17322b'));
    const deep = h < 5 || h > 19 ? 1 : 0, eve = h < 5.8 || h > 18;
    stage.style.setProperty('--ink', dark ? '#f4f1e4' : '#17322b');
    stage.style.setProperty('--lit', eve ? '#ffd76e' : `rgb(${mix[1]})`);
    stage.style.setProperty('--star', deep); stage.style.setProperty('--glow', isLit() ? 1 : 0);
    stage.classList.toggle('dark', dark);
  }
  stage.classList.toggle('dim', dark);
  const c = has(4) ? state.hour : now.getHours() + now.getMinutes() / 60;
  $('#clock').textContent = clockText(c);
}
const clockText = h => { const m = Math.round(h * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };

/* ---------- Nhãn ---------- */
let timer;
function label() {
  tags.innerHTML = '';
  const base = stage.getBoundingClientRect();
  const put = (el, words, kind, down = 0) => {
    const b = el.getBoundingClientRect(), t = document.createElement('div');
    t.className = 'tag ' + kind; t.textContent = words; tags.append(t);
    const half = t.offsetWidth / 2 + 8, y = Math.max(base.top + 96, b.top - 14 + down);
    t.style.left = Math.min(base.width - half, Math.max(half, b.left + b.width / 2 - base.left)) + 'px'; t.style.top = y - base.top + 'px';
    return t;
  };
  if (has(1) && state.layout !== 8) put($('[data-screen]'), 'Bấm để vào', 'enter', state.layout === 7 ? 34 : 0);
  if (has(1) && state.layout === 8) { const s = $('[data-screen]').getBoundingClientRect(); const t = put($('[data-screen]'), 'Bấm để vào', 'enter'); t.style.top = s.bottom - base.top - 22 + 'px'; }
  if (has(3)) $$('[data-thing]').forEach(el => {
    const t = put(el, el.dataset.label, 'thing');
    el.onpointerenter = () => t.classList.add('on'); el.onpointerleave = () => t.classList.remove('on');
    el.onclick = () => { t.classList.add('on'); el.classList.remove('poke'); void el.getBoundingClientRect(); el.classList.add('poke'); if (el.dataset.thing !== 'cat') say(`Trên trang thật, bấm vào đây sẽ mở phần <b>${el.dataset.thing === 'books' ? 'Kỹ năng' : 'Liên hệ'}</b>.`); };
  });
}
function flash() { clearTimeout(timer); $$('.tag.thing').forEach(t => t.classList.add('on')); timer = setTimeout(() => $$('.tag.thing').forEach(t => t.classList.remove('on')), 2600); }

/* ---------- Vẽ lại ---------- */
function render() {
  stage.className = 'stage ' + [...state.on].map(n => 'o' + n).join(' ') + ' l' + state.layout;
  light(); build();
  text.innerHTML = state.layout === 8 ? '' : copy();
  label(); gaze();
}
function say(html) { $('#note').innerHTML = html; }
function panel() {
  $$('[data-option]').forEach(b => { b.setAttribute('aria-pressed', has(+b.dataset.option)); b.disabled = b.dataset.option === '6' && state.layout === 8; b.title = b.disabled ? 'Ở góc nhìn này người xem chính là người ngồi ghế' : ''; });
  $$('[data-layout]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.layout === state.layout));
  const pick = [...state.on].sort().join(',');
  $$('[data-preset]').forEach(b => b.setAttribute('aria-pressed', !state.layout && b.dataset.preset === pick));
  $('#extra').innerHTML = (has(4) ? `<label>Giờ <input type="range" id="hour" min="0" max="23.9" step="0.1" value="${state.hour}"><output>${clockText(state.hour)}</output></label>` : '') +
    (has(5) ? `<div class="group" role="group" aria-label="Bộ đồ đạc">${Object.entries(SETS).map(([k, v]) => `<button type="button" data-set="${k}" aria-pressed="${k === state.set}">${v}</button>`).join('')}</div>` : '');
  history.replaceState(null, '', '#' + [...state.on, state.layout].filter(Boolean).sort().join(','));
}
const update = () => { if (state.layout === 8) state.on.delete(6); render(); panel(); };
$('#toggles').innerHTML = Object.entries(OPTIONS).map(([n, [name]]) => `<button type="button" data-option="${n}">${n}. ${name}</button>`).join('');
$('#layouts').innerHTML = Object.entries(LAYOUTS).map(([n, [name]]) => `<button type="button" data-layout="${n}">${name}</button>`).join('');

$('#panel').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset; leave();
  if (d.preset !== undefined) { state.on = new Set(d.preset.split(',').filter(Boolean).map(Number)); state.layout = 0; state.lampSet = undefined; state.lamp = false; say(d.preset ? 'Gồm số <b>1, 2, 4 và 5</b>. Bật tắt thêm số khác tuỳ bạn.' : 'Đây là trang <b>hiện tại</b>, chưa đổi gì.'); }
  else if (d.option) { const n = +d.option; has(n) ? state.on.delete(n) : state.on.add(n); if (n === 4) state.lampSet = undefined; say(has(n) ? `<b>${n}. ${OPTIONS[n][0]}:</b> ${OPTIONS[n][1]}` : `Đã tắt số ${n}.`); }
  else if (d.layout) { state.layout = +d.layout; say(`<b>${LAYOUTS[d.layout][0]}:</b> ${LAYOUTS[d.layout][1]}`); }
  else if (d.set) state.set = d.set;
  else if (b.id === 'hide') { show(false); return; }
  else return;
  update(); if (d.option === '3' && has(3)) flash();
});
$('#panel').addEventListener('input', e => { if (e.target.id !== 'hour') return; state.hour = +e.target.value; state.lampSet = undefined; e.target.nextElementSibling.textContent = clockText(state.hour); render(); });
const show = on => { $('#panel').hidden = !on; $('#show').hidden = on; };
$('#show').onclick = () => show(true);

/* ---------- Mắt mèo, đèn, cảnh phóng ---------- */
let mouse;
function gaze() {
  if (!mouse) return;
  $$('[data-pupil]').forEach(p => { p.removeAttribute('transform'); const b = p.getBoundingClientRect(), a = Math.atan2(mouse.clientY - b.top, mouse.clientX - b.left); p.setAttribute('transform', `translate(${Math.cos(a) * 5} ${Math.sin(a) * 5})`); });
}
let asked; addEventListener('pointermove', e => { mouse = e; asked ||= requestAnimationFrame(() => { asked = 0; gaze(); }); });
let busy = false;
async function enter() {
  if (busy || !$('#inside').hidden) return; busy = true;
  const s = $('[data-screen]').getBoundingClientRect(), v = stage.getBoundingClientRect(), k = Math.max(v.width / s.width, v.height / s.height) * 1.04;
  const o = (p, size, v0, v1) => ((p - v0 + size / 2) * k - v1 / 2) / (k - 1);
  scene.style.transformOrigin = `${o(s.left, s.width, v.left, v.width)}px ${o(s.top, s.height, v.top, v.height)}px`;
  tags.hidden = true;
  if (!calm) {
    const fade = [text, hint].map(el => el.animate({ opacity: [1, 0] }, { duration: 420, fill: 'forwards' }));
    const steps = Array.from({ length: 41 }, (_, i) => { const x = i / 40; return { transform: `scale(${k ** (x * x * (3 - 2 * x))})` }; });
    const fly = scene.animate(steps, { duration: state.layout === 8 ? 1300 : 2000, fill: 'forwards' });
    await fly.finished.catch(() => {});
    $('#inside').hidden = false; fly.cancel(); fade.forEach(f => f.cancel());
  } else $('#inside').hidden = false;
  busy = false; $('#back').focus({ preventScroll: true });
}
function leave() { $('#inside').hidden = true; tags.hidden = false; }
$('#back').onclick = leave;
stage.addEventListener('click', e => {
  if (e.target.closest('[data-lamp]')) { if (has(4)) state.lampSet = !isLit(); else state.lamp = !state.lamp; render(); return; }
  if (e.target.closest('.btn')) { say('Trên trang thật, nút này đưa tới phần <b>Dự án</b>.'); return; }
  if (e.target.closest('[data-mon]')) enter();
});
stage.addEventListener('wheel', e => { if (e.deltaY > 0) enter(); else if (!busy) leave(); }, { passive: true });
new ResizeObserver(() => busy || label()).observe(stage);
document.fonts.ready.then(label);

const start = location.hash.slice(1).split(',').map(Number).filter(Boolean);
state.on = new Set(start.filter(n => OPTIONS[n])); state.layout = start.find(n => n > 6 && LAYOUTS[n]) ?? 0;
say('Bấm từng số để bật hoặc tắt, có thể kết hợp nhiều số. Bấm vào máy tính để xem cảnh phóng.');
update();

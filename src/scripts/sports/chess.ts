/** Cờ vua: kéo quân (hoặc bấm quân rồi bấm ô) để chiếu hết mèo trong một nước. */
import { bits, cat, clamp, mix, place, show, spring, type Make, type Spot } from './kit';

/** Mỗi thế phải có đúng một nước chiếu hết. */
const PUZZLES = [
  { fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR', from: 'h5', to: 'f7' },
  { fen: '6rk/6pp/8/6N1/8/8/6PP/6K1', from: 'g5', to: 'f7' },
  { fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1', from: 'd1', to: 'd8' },
  { fen: 'r4rk1/5ppp/8/6N1/8/3Q4/5PPP/6K1', from: 'd3', to: 'h7' },
  { fen: '7k/R7/5N2/8/8/8/6PP/6K1', from: 'a7', to: 'h7' },
  { fen: '3rkr2/8/8/8/2Q5/8/6PP/6K1', from: 'c4', to: 'e6' },
  { fen: '8/4N1pk/8/R7/8/8/6PP/6K1', from: 'a5', to: 'h5' },
  { fen: '6k1/5p1p/5BpP/8/8/8/5PP1/3R2K1', from: 'd1', to: 'd8' },
];

/* Bàn cờ nhìn hơi nghiêng: hàng xa nhỏ hơn hàng gần. row chạy từ 0 (xa) tới 8 (gần). */
const wide = (row: number) => 1250 / (33 - row);
const TOP = 150;
const drop = (row: number) => TOP + ((wide(row) - wide(0)) / (wide(8) - wide(0))) * 246;
const corner = (col: number, row: number): Spot => ({ x: (col - 4) * wide(row), y: drop(row) });
const cellAt = ({ x, y }: Spot) => {
  let row = 0;
  while (row < 8 && drop(row + 1) < y) row++;
  if (y < TOP || row > 7) return -1;
  const part = (y - drop(row)) / (drop(row + 1) - drop(row));
  const col = Math.floor(x / wide(row + part) + 4);
  return col < 0 || col > 7 ? -1 : row * 8 + col;
};
const seat = (cell: number): Spot => corner((cell % 8) + 0.5, Math.floor(cell / 8) + 0.76);
const nameOf = (cell: number) => 'abcdefgh'[cell % 8] + (8 - Math.floor(cell / 8));
const cellOf = (name: string) => 'abcdefgh'.indexOf(name[0]) + (8 - Number(name[1])) * 8;
const white = (piece: string) => piece < 'a';

interface Piece { kind: string; cell: number; item: SVGGElement; at: Spot; from: Spot; part: number; /** Ô ghé thử khi đi sai, rồi quay về. */ visit?: number; lift: ReturnType<typeof spring>; fall: ReturnType<typeof spring>; gone: number }

export const chess: Make = ({ court, words, find, all, say, score }) => {
  const layer = find('pieces');
  const [head, tail, held, spotlight] = ['head', 'tail', 'held', 'mate'].map((name) => find(name));
  const cells = all('cell');
  const dots = all('dot');
  const next = find<HTMLButtonElement>('next');
  const face = cat(head);
  const dust = bits(find('bits'));
  const names = words.pieces.split(',');
  let puzzle = 0;
  let solved = 0;
  let pieces: Piece[] = [];
  let picked: Piece | undefined;
  let dragging = false;
  let already = false;
  let hold: Spot = { x: 0, y: 0 };
  let goals: number[] = [];
  let time = 0;
  let wrong = 0;
  let won = false;
  let watch: Spot = { x: 0, y: 300 };

  const on = (cell: number) => pieces.find((piece) => piece.cell === cell && !piece.gone);
  const label = () => cells.forEach((item, cell) => {
    const piece = on(cell);
    item.setAttribute('aria-label', piece ? `${nameOf(cell)}, ${names['pnbrqk'.indexOf(piece.kind.toLowerCase())]} ${white(piece.kind) ? words.white : words.black}` : nameOf(cell));
  });
  /** Các ô quân đó đi được, chưa xét chuyện vua bị chiếu. */
  const moves = ({ kind, cell }: Piece) => {
    const list: number[] = [];
    const row = Math.floor(cell / 8);
    const col = cell % 8;
    const go = (down: number, side: number, far = 8) => {
      for (let i = 1; i <= far; i++) {
        const r = row + down * i;
        const c = col + side * i;
        if (r < 0 || r > 7 || c < 0 || c > 7) return;
        const there = on(r * 8 + c);
        if (there && white(there.kind) === white(kind)) return;
        list.push(r * 8 + c);
        if (there) return;
      }
    };
    const type = kind.toLowerCase();
    if (type === 'n') [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(([d, s]) => go(d, s, 1));
    if ('bqk'.includes(type)) [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([d, s]) => go(d, s, type === 'k' ? 1 : 8));
    if ('rqk'.includes(type)) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([d, s]) => go(d, s, type === 'k' ? 1 : 8));
    if (type === 'p') {
      if (!on(cell - 8)) { list.push(cell - 8); if (row === 6 && !on(cell - 16)) list.push(cell - 16); }
      for (const side of [-1, 1]) { const there = on(cell - 8 + side); if (col + side >= 0 && col + side < 8 && there && !white(there.kind)) list.push(cell - 8 + side); }
    }
    return list;
  };
  const sort = () => { [...pieces].sort((a, b) => a.cell - b.cell).forEach((piece) => layer.append(piece.item)); if (picked) layer.append(picked.item); };
  const send = (piece: Piece) => { piece.from = { ...piece.at }; piece.part = 0; };
  const letGo = () => { if (picked) picked.lift.to = 0; picked = undefined; dragging = false; goals = []; };
  const pick = (piece: Piece) => {
    letGo();
    piece.visit = undefined;
    picked = piece;
    piece.lift.to = 1;
    goals = moves(piece);
    sort();
    // Mèo giật mình khi bạn cầm đúng quân
    if (piece.cell === cellOf(PUZZLES[puzzle].from)) face.feel('wow', 1);
  };
  const setUp = () => {
    letGo();
    won = false;
    wrong = 0;
    layer.replaceChildren();
    pieces = [];
    [...PUZZLES[puzzle].fen.replace(/\d/g, (gap) => ' '.repeat(Number(gap))).replaceAll('/', '')].forEach((kind, cell) => {
      if (kind === ' ') return;
      const item = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      item.innerHTML = `<ellipse rx="15" ry="5" fill="#1b1626" opacity=".28"/><g class="${white(kind) ? 'white' : 'black'}"><use href="#pc-${kind.toLowerCase()}" x="-23" y="-42" width="46" height="46"/></g>`;
      const at = seat(cell);
      pieces.push({ kind, cell, item, at: { ...at }, from: at, part: 1, lift: spring(300, 20), fall: spring(90, 6), gone: 0 });
    });
    sort();
    label();
    score(`${puzzle + 1}/${PUZZLES.length}`);
    say(words.how);
    next.toggleAttribute('data-ready', false);
  };
  const tryMove = (cell: number) => {
    const piece = picked!;
    if (cell === piece.cell || !goals.includes(cell)) { send(piece); letGo(); sort(); return; }
    const { from, to } = PUZZLES[puzzle];
    const pulled = dragging;
    const right = piece.cell === cellOf(from) && cell === cellOf(to);
    letGo();
    if (!right) {
      // Đi thử rồi trượt về chỗ cũ
      if (!pulled) piece.visit = cell;
      send(piece);
      wrong = 1;
      say(words.wrong);
      face.feel('happy');
      return;
    }
    const prey = on(cell);
    if (prey) { prey.gone = 0.01; const at = seat(cell); dust.burst(at.x, at.y - 18, ['#1b1626', '#fff8ea'], { amount: 9, speed: 190 }); }
    piece.cell = cell;
    send(piece);
    sort();
    won = true;
    solved++;
    const king = pieces.find((item) => item.kind === 'k')!;
    king.fall.to = 1;
    const at = seat(king.cell);
    place(spotlight, at.x, at.y);
    dust.burst(at.x, at.y - 30, ['#ffd75e', '#ff7a59', '#fff', '#8fd0ff'], { amount: 24, speed: 300, life: 1.1 });
    face.feel('sad', 4);
    say(solved >= PUZZLES.length ? words.all : words.won);
    label();
    next.toggleAttribute('data-ready', true);
  };
  const mixSpot = (a: Spot, b: Spot, part: number) => ({ x: mix(a.x, b.x, part), y: mix(a.y, b.y, part) });
  const choose = (cell: number) => {
    if (won || cell < 0) return;
    const piece = on(cell);
    if (piece && white(piece.kind)) { if (piece === picked) { letGo(); sort(); } else pick(piece); } else if (picked) tryMove(cell);
  };
  next.addEventListener('click', () => { puzzle = (puzzle + 1) % PUZZLES.length; setUp(); });
  // Bàn phím: mỗi ô là một nút
  cells.forEach((item, cell) => item.addEventListener('click', (event) => { if (!event.detail) { choose(cell); court.dispatchEvent(new Event('wake')); } }));
  cells.forEach((item, cell) => item.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[event.key];
    if (step) { event.preventDefault(); const to = cell + step; if (to >= 0 && to < 64 && (Math.abs(step) === 8 || Math.floor(to / 8) === Math.floor(cell / 8))) { item.setAttribute('tabindex', '-1'); cells[to].setAttribute('tabindex', '0'); cells[to].focus(); } return; }
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    choose(cell);
    court.dispatchEvent(new Event('wake'));
  }));

  return {
    step: (h) => {
      time += h;
      dust.step(h);
      face.step(h);
      wrong = Math.max(0, wrong - h * 2);
      for (const piece of pieces) {
        piece.lift.step(h);
        if (piece.fall.to) { piece.fall.step(h); if (piece.fall.at > 1) { piece.fall.at = 1; piece.fall.speed *= -0.35; } }
        piece.part = Math.min(1, piece.part + h * 3.6);
        if (piece.part === 1 && piece.visit !== undefined) { piece.at = seat(piece.visit); piece.visit = undefined; send(piece); }
        if (piece.gone) piece.gone = Math.min(1, piece.gone + h * 2.4);
      }
    },
    draw: () => {
      for (const piece of pieces) {
        const home = seat(piece.visit ?? piece.cell);
        const part = 1 - (1 - piece.part) ** 3;
        if (piece !== picked || !dragging) piece.at = mixSpot(piece.from, home, part);
        const row = clamp((piece.at.y - TOP) / 246, 0, 1);
        const size = mix(wide(0), wide(8), row) / 44;
        const hop = piece.part < 1 ? Math.sin(part * Math.PI) * 26 : 0;
        const [ground, figure] = piece.item.children;
        place(piece.item, piece.at.x, piece.at.y, 0, size);
        place(figure, piece.gone * 50, -piece.lift.at * 15 - hop - Math.sin(piece.gone * Math.PI) * 40, piece.fall.at * 88 + piece.gone * 200);
        show(ground, 1 - piece.lift.at * 0.35);
        if (piece.gone) show(piece.item, 1 - piece.gone);
      }
      show(held, picked ? 1 : 0);
      if (picked) held.setAttribute('d', outline(picked.cell));
      dots.forEach((dot, i) => {
        const cell = goals[i];
        show(dot, cell === undefined ? 0 : 1);
        if (cell !== undefined) { const at = corner((cell % 8) + 0.5, Math.floor(cell / 8) + 0.5); place(dot, at.x, at.y, 0, on(cell) ? 1.9 : 1); }
      });
      show(spotlight, won ? 1 : 0);
      layer.setAttribute('transform', `translate(${(Math.sin(wrong * 26) * wrong * 3).toFixed(1)} 0)`);
      tail.setAttribute('d', `M58 150C92 146 ${(100 + Math.sin(time * 2) * 7).toFixed(1)} 118 ${(88 + Math.sin(time * 2 + 0.8) * 12).toFixed(1)} 92`);
      face.look(watch.x, watch.y - 92);
      dust.draw();
    },
    busy: () => dragging || dust.busy(),
    down: (at) => {
      if (won) return;
      watch = at;
      // Quân đứng cao hơn ô của nó, nên bấm vào thân quân cũng tính
      const near = [...pieces].filter((piece) => white(piece.kind) && !piece.gone).sort((a, b) => b.cell - a.cell).find((piece) => { const s = seat(piece.cell); return Math.abs(at.x - s.x) < 15 && at.y < s.y + 5 && at.y > s.y - 34; });
      const cell = cellAt(at);
      if (picked && goals.includes(cell)) { tryMove(cell); return; }
      const piece = near ?? on(cell);
      if (!piece || !white(piece.kind)) { if (picked) { letGo(); sort(); } return; }
      already = piece === picked;
      if (!already) pick(piece);
      hold = { x: piece.at.x - at.x, y: piece.at.y - at.y };
    },
    move: (at, pressed) => {
      watch = at;
      if (!pressed || !picked || won) return;
      if (!dragging) { const s = seat(picked.cell); if (Math.hypot(at.x + hold.x - s.x, at.y + hold.y - s.y) < 6) return; dragging = true; }
      picked.at = { x: at.x + hold.x, y: at.y + hold.y };
      picked.part = 1;
    },
    up: ({ to }) => {
      if (!picked) return;
      if (!dragging) { if (already) { letGo(); sort(); } already = false; return; }
      const piece = picked;
      const at = { x: to.x + hold.x, y: to.y + hold.y - 3 };
      piece.at = { x: to.x + hold.x, y: to.y + hold.y };
      tryMove(cellAt(at));
      dragging = false;
    },
    drop: () => { if (picked) { send(picked); letGo(); sort(); } },
    reset: () => { puzzle = solved = 0; watch = { x: 0, y: 300 }; dust.clear(); face.calm(); setUp(); },
  };
};
const outline = (cell: number) => {
  const col = cell % 8;
  const row = Math.floor(cell / 8);
  return `M${[corner(col, row), corner(col + 1, row), corner(col + 1, row + 1), corner(col, row + 1)].map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}z`;
};

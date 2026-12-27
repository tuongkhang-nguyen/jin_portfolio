/** Esports: mười mục tiêu bật lên lần lượt, bấm trúng càng nhanh càng tốt. Mèo ngồi xem ở góc webcam. */
import { bits, cat, place, show, some, spring, type Make, type Spot } from './kit';

const ROUND = 10;
/** Mục tiêu tự biến mất sau chừng này giây. */
const STAY = 1.5;

export const esports: Make = ({ words, find, say, score }) => {
  const [target, cross, pop, label, head, count] = ['target', 'cross', 'pop', 'label', 'head', 'count'].map((name) => find(name));
  const face = cat(head);
  const sparks = bits(find('bits'));
  const size = spring(420, 20);
  const kick = spring(600, 22);
  let pointer: Spot = { x: 0, y: 170 };
  let spot: Spot = { x: 0, y: 170 };
  let phase: 'idle' | 'gap' | 'live' = 'idle';
  let clock = 0;
  let shown = 0;
  let hits = 0;
  let sum = 0;
  let best = Infinity;
  let ring = 0;
  let mark: Spot = { x: 0, y: 0 };
  let ended = 0;

  const next = () => {
    if (shown === ROUND) {
      phase = 'idle';
      ended = performance.now();
      const mean = hits ? Math.round(sum / hits) : 0;
      // Phải trúng ít nhất tám mục tiêu thì mới tính kỷ lục
      if (hits >= 8) best = Math.min(best, mean);
      score(hits ? `${mean} ms` : '–', best === Infinity ? '–' : `${best} ms`);
      say(words.done.replace('{n}', String(hits)));
      face.feel(hits >= 8 ? 'happy' : 'calm', 3);
      return;
    }
    phase = 'gap';
    clock = some(0.22, 0.6);
  };
  const begin = () => {
    if (performance.now() - ended < 400) return;
    hits = sum = shown = 0;
    count.textContent = `0/${ROUND}`;
    say(words.go);
    next();
  };
  const appear = () => {
    let to: Spot;
    // Tránh khung webcam ở góc phải dưới, và đừng hiện sát chỗ cũ
    do to = { x: some(-172, 172), y: some(84, 254) }; while ((to.x > 74 && to.y > 176) || Math.hypot(to.x - spot.x, to.y - spot.y) < 70);
    spot = to;
    phase = 'live';
    clock = 0;
    shown++;
    size.set(0);
    size.to = 1;
  };
  const gone = (hit: boolean) => {
    if (hit) {
      const ms = Math.round(clock * 1000);
      hits++;
      sum += ms;
      label.textContent = `${ms} ms`;
      mark = { ...spot };
      ring = 1;
      sparks.burst(spot.x, spot.y, ['#ff5a4a', '#ffd75e', '#7fe0d0', '#fff'], { amount: 13, speed: 260, size: 3.4, life: 0.6 });
      face.feel(ms < 420 ? 'happy' : 'calm', 0.7);
      score(`${Math.round(sum / hits)} ms`);
    } else face.feel('sad', 0.8);
    count.textContent = `${hits}/${ROUND}`;
    size.set(0);
    next();
  };
  const shoot = (at: Spot) => {
    kick.push(9);
    if (phase === 'idle') { begin(); return; }
    if (phase === 'live' && Math.hypot(at.x - spot.x, at.y - spot.y) < 34) gone(true);
  };

  return {
    step: (h) => {
      size.step(h);
      kick.step(h);
      sparks.step(h);
      face.step(h);
      ring = Math.max(0, ring - h * 1.9);
      if (phase === 'gap' && (clock -= h) <= 0) appear();
      else if (phase === 'live' && (clock += h) > STAY) gone(false);
    },
    draw: () => {
      const life = phase === 'live' ? Math.max(0, size.at) * (1 - Math.max(0, clock - 0.5) * 0.55) : 0;
      place(target, spot.x, spot.y, 0, Math.max(0.01, life));
      show(target, life > 0.02);
      place(cross, pointer.x, pointer.y, kick.at * 16, 1 + kick.at * 0.35);
      place(pop, mark.x, mark.y, 0, 1 + (1 - ring) * 1.6);
      show(pop, Math.max(0, ring * 2 - 1));
      place(label, mark.x, mark.y - 8 - (1 - ring) * 30);
      show(label, Math.min(1, ring * 2));
      const eye = phase === 'live' ? spot : pointer;
      face.look(eye.x - 158, eye.y - 252);
      sparks.draw();
    },
    busy: () => phase !== 'idle',
    down: (at) => { pointer = at; shoot(at); },
    move: (at) => { pointer = at; },
    key: () => { if (phase === 'live') { pointer = { ...spot }; shoot(spot); } else if (phase === 'idle') shoot(pointer); else clock = some(0.4, 0.8); },
    reset: () => {
      phase = 'idle';
      hits = sum = shown = 0;
      ended = 0;
      ring = 0;
      pointer = { x: 0, y: 170 };
      size.set(0);
      kick.set(0);
      sparks.clear();
      face.calm();
      count.textContent = `0/${ROUND}`;
      score('–');
      say(words.how);
    },
  };
};

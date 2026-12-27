/** Đồ dùng chung cho các trò trong góc thể thao. Tọa độ tính theo khung vẽ -240 0 480 440, tâm ngang là 0. */
import { calm } from '../calm';

export interface Spot { x: number; y: number }
/** Một lần chạm: từ đâu đến đâu, trong bao lâu, và cong lệch bao nhiêu so với đường thẳng. */
export interface Swipe { from: Spot; to: Spot; seconds: number; bend: number; moved: boolean }

export interface Game {
  /** Một bước vật lý, nhiều nhất 1/120 giây. */
  step: (h: number) => void;
  draw: () => void;
  /** Còn đang chuyển động thì chưa cho máy nghỉ. */
  busy: () => boolean;
  down?: (at: Spot, touch: boolean, target: Element) => void;
  move?: (at: Spot, held: boolean, touch: boolean) => void;
  up?: (swipe: Swipe, touch: boolean) => void;
  /** Hủy giữa chừng, ví dụ ngón tay trượt khỏi màn hình. */
  drop?: () => void;
  /** Chơi bằng bàn phím: Enter hoặc phím cách. */
  key?: () => void;
  reset: () => void;
}

export interface Desk {
  court: HTMLElement;
  words: Record<string, string>;
  find: <T extends Element = SVGGElement>(name: string) => T;
  all: <T extends Element = SVGGElement>(name: string) => T[];
  say: (text: string) => void;
  score: (value: string | number, best?: string | number) => void;
}
export type Make = (desk: Desk) => Game;

export const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
export const mix = (from: number, to: number, part: number) => from + (to - from) * part;
export const some = (low: number, high: number) => low + Math.random() * (high - low);
export const place = (item: Element, x: number, y: number, turn = 0, wide = 1, tall = wide) =>
  item.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)}) scale(${wide.toFixed(3)} ${tall.toFixed(3)})`);
export const show = (item: Element, on: boolean | number) => item.setAttribute('opacity', String(Number(on)));

/** Lò xo: kéo về `to`, đẩy bằng push. */
export const spring = (stiff: number, damp: number, at = 0) => {
  const self = {
    at,
    to: at,
    speed: 0,
    push: (amount: number) => { self.speed += amount; },
    step: (h: number) => {
      self.speed += ((self.to - self.at) * stiff - self.speed * damp) * h;
      self.at += self.speed * h;
    },
    still: () => Math.abs(self.speed) + Math.abs(self.to - self.at) < 0.01,
    set: (value: number) => { self.at = self.to = value; self.speed = 0; },
  };
  return self;
};

/** Mảnh vụn bắn ra: bụi, giấy màu, tia lửa. Dùng lại một số vòng tròn có sẵn. */
export const bits = (layer: Element, count = 26) => {
  const list = Array.from({ length: count }, () => {
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    dot.setAttribute('opacity', '0');
    layer.append(dot);
    return { dot, x: 0, y: 0, vx: 0, vy: 0, life: 0, whole: 1, fall: 0, spin: 0 };
  });
  let next = 0;
  let alive = 0;
  return {
    burst: (x: number, y: number, colors: string[], { amount = 12, speed = 240, size = 4, fall = 600, life = 0.8 } = {}) => {
      if (calm.matches) return;
      for (let i = 0; i < amount; i++) {
        const bit = list[next = (next + 1) % count];
        const way = Math.random() * Math.PI * 2;
        const fast = speed * some(0.35, 1);
        Object.assign(bit, { x, y, vx: Math.cos(way) * fast, vy: Math.sin(way) * fast - speed * 0.35, life: life * some(0.6, 1), whole: life, fall, spin: some(-600, 600) });
        bit.dot.setAttribute('fill', colors[i % colors.length]);
        bit.dot.setAttribute('rx', String(size));
        bit.dot.setAttribute('ry', String(size * some(0.5, 1)));
      }
      alive = life;
    },
    step: (h: number) => {
      if (alive <= 0) return;
      alive -= h;
      for (const bit of list) {
        if (bit.life <= 0) continue;
        bit.life -= h;
        bit.vy += bit.fall * h;
        bit.vx *= 1 - h * 1.2;
        bit.x += bit.vx * h;
        bit.y += bit.vy * h;
      }
    },
    draw: () => {
      for (const bit of list) {
        if (bit.life > 0) { place(bit.dot, bit.x, bit.y, bit.life * bit.spin); show(bit.dot, Math.min(1, (bit.life / bit.whole) * 2.5)); }
        else if (bit.whole) { show(bit.dot, 0); bit.whole = 0; }
      }
    },
    busy: () => alive > 0,
    clear: () => { alive = 0; list.forEach((bit) => { bit.life = bit.whole = 0; show(bit.dot, 0); }); },
  };
};

const MOUTHS = {
  calm: ['M-8 17q4 5 8-1 4 6 8 1', 'none'],
  happy: ['M-11 14q11 6 22 0-2 15-11 15T-11 14z', '#7a1c13'],
  sad: ['M-9 23q9-9 18 0', 'none'],
  wow: ['M-6 20a6 7 0 1 0 12 0 6 7 0 1 0-12 0z', '#7a1c13'],
};
/** Mặt mèo: mắt nhìn theo đồ vật, thỉnh thoảng chớp, đổi nét mặt theo trận đấu. */
export const cat = (head: Element) => {
  const get = (name: string) => head.querySelector(`[data-${name}]`)!;
  const [open, shut, pupils, mouth] = ['open', 'shut', 'pupils', 'mouth'].map(get);
  let hold = 0;
  let wait = some(1, 4);
  let feeling = 'calm';
  let closed = false;
  const wear = (name: keyof typeof MOUTHS) => {
    feeling = name;
    mouth.setAttribute('d', MOUTHS[name][0]);
    mouth.setAttribute('fill', MOUTHS[name][1]);
  };
  const lids = (down: boolean) => { if (down !== closed) { closed = down; show(open, !down); show(shut, down); } };
  return {
    /** Nhìn về một điểm, tính từ giữa mặt. */
    look: (x: number, y: number) => {
      const far = Math.hypot(x, y) || 1;
      const reach = Math.min(4.2, far / 12) / far;
      pupils.setAttribute('transform', `translate(${(x * reach).toFixed(1)} ${(y * reach).toFixed(1)})`);
    },
    feel: (name: keyof typeof MOUTHS, seconds = 1.5) => { wear(name); hold = seconds; },
    step: (h: number) => {
      if (hold > 0 && (hold -= h) <= 0) wear('calm');
      wait -= h;
      if (wait < 0) wait = some(1.8, 5);
      lids(feeling === 'happy' || (feeling === 'calm' && wait < 0.13));
    },
    calm: () => { hold = 0; wear('calm'); },
  };
};

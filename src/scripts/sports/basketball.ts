/** Bóng rổ: kéo bóng ra sau rồi thả. Bóng nảy thật trên vành, bảng và sàn. */
import { bits, cat, clamp, place, show, some, spring, type Make, type Spot } from './kit';

const FLOOR = 396;
const R = 21;
const RIM = { left: 84, right: 144, y: 172 };
const BOARD = { x: 156, top: 84, bottom: 196 };
const GRAVITY = 920;
const POWER = 7.4;

export const basketball: Make = ({ words, find, all, say, score }) => {
  const [ball, shade, net, front, friend, head, tail, pull] = ['ball', 'shade', 'net', 'rim', 'friend', 'head', 'tail', 'pull'].map((name) => find(name));
  const dots = all('dot');
  const face = cat(head);
  const dust = bits(find('bits'));
  const sag = spring(260, 7);
  const tug = spring(160, 6);
  const drop = spring(420, 13);
  const squash = spring(420, 15);
  const hop = spring(220, 10);
  let home: Spot = { x: -150, y: FLOOR - R };
  let spot = { ...home };
  let speed: Spot = { x: 0, y: 0 };
  let turn = 0;
  let phase: 'ready' | 'fly' = 'ready';
  let aim: Spot | undefined;
  let from: Spot = home;
  let flown = 0;
  let scored = false;
  let touched = false;
  let streak = 0;
  let best = 0;
  let time = 0;

  const ready = () => {
    phase = 'ready';
    if (scored) home = { x: some(-196, -40), y: FLOOR - R };
    spot = { x: home.x, y: home.y };
    speed = { x: 0, y: 0 };
    scored = touched = false;
    turn = 0;
    squash.push(-4);
  };
  const force = () => {
    const x = clamp(from.x - aim!.x, -130, 130);
    const y = clamp(from.y - aim!.y, -130, 130);
    return { x: x * POWER, y: y * POWER };
  };
  const launch = (v: Spot) => {
    phase = 'fly';
    speed = v;
    flown = 0;
    squash.push(7);
    face.look(0, -10);
  };
  /** Nảy khỏi một điểm cứng, ví dụ hai mép vành. */
  const bounce = (x: number, y: number, r: number, keep: number) => {
    const dx = spot.x - x;
    const dy = spot.y - y;
    const far = Math.hypot(dx, dy);
    if (far >= R + r || !far) return false;
    const nx = dx / far;
    const ny = dy / far;
    spot.x = x + nx * (R + r);
    spot.y = y + ny * (R + r);
    const into = speed.x * nx + speed.y * ny;
    if (into < 0) { speed.x -= (1 + keep) * into * nx; speed.y -= (1 + keep) * into * ny; }
    return into < -40;
  };

  return {
    step: (h) => {
      time += h;
      [sag, tug, drop, squash, hop].forEach((item) => item.step(h));
      dust.step(h);
      face.step(h);
      if (phase !== 'fly') return;
      flown += h;
      const before = spot.y;
      speed.y += GRAVITY * h;
      spot.x += speed.x * h;
      spot.y += speed.y * h;
      turn += speed.x * h * 1.6;
      if (bounce(RIM.left, RIM.y, 4, 0.5)) { touched = true; drop.push(5); }
      if (bounce(RIM.right, RIM.y, 4, 0.5)) { touched = true; drop.push(5); }
      // Bảng rổ
      if (spot.y > BOARD.top - R / 2 && spot.y < BOARD.bottom + R / 2 && Math.abs(spot.x - BOARD.x) < R + 5) {
        const way = spot.x < BOARD.x ? -1 : 1;
        spot.x = BOARD.x + way * (R + 5);
        if (speed.x * way < 0) { speed.x *= -0.55; touched = true; drop.push(4); }
      }
      if (!scored && before <= RIM.y && spot.y > RIM.y && spot.x > RIM.left && spot.x < RIM.right) {
        scored = true;
        streak++;
        best = Math.max(best, streak);
        score(streak, best);
        say(touched ? words.won : words.swish);
        sag.push(26);
        tug.push(speed.x * 0.05);
        speed.x *= 0.35;
        speed.y *= 0.62;
        hop.push(-420);
        face.feel('happy');
        dust.burst(114, RIM.y + 24, ['#ffd75e', '#ff7a59', '#fff', '#8fd0ff'], { amount: 20, speed: 260, life: 1 });
      }
      if (spot.y > FLOOR - R) {
        spot.y = FLOOR - R;
        if (speed.y > 90) { squash.push(speed.y * 0.012); speed.y *= -0.62; } else speed.y = 0;
        speed.x *= 0.86;
      }
      if (flown > 4.2 || (flown > 1 && Math.abs(spot.x) > 620) || (spot.y >= FLOOR - R - 0.5 && !speed.y && Math.abs(speed.x) < 30)) {
        if (!scored) { streak = 0; score(0, best); say(words.missed); face.feel('sad', 1.2); }
        ready();
      }
    },
    draw: () => {
      const s = squash.at;
      const held = phase === 'ready' && aim ? force() : undefined;
      place(ball, spot.x - (held ? held.x * 0.022 : 0), spot.y - (held ? held.y * 0.022 : 0) + s * 9, turn, 1 + s * 0.45, 1 - s * 0.45);
      place(shade, spot.x, FLOOR + 1, 0, clamp(1 - (FLOOR - spot.y) / 520, 0.25, 1));
      dots.forEach((dot, i) => {
        const t = (i + 1.4) * 0.058;
        const on = held && Math.hypot(held.x, held.y) > 150;
        show(dot, on ? 1 - i / dots.length : 0);
        if (on) place(dot, home.x + held.x * t, home.y + held.y * t + 0.5 * GRAVITY * t * t, 0, 1 - i * 0.045);
      });
      pull.setAttribute('d', held ? `M${home.x} ${home.y}L${(home.x - held.x / POWER).toFixed(1)} ${(home.y - held.y / POWER).toFixed(1)}` : '');
      // Lưới: phồng ra và đung đưa sau khi bóng lọt qua
      const mid = (RIM.left + RIM.right) / 2;
      const deep = 46 + sag.at * 9;
      const wide = 17 + Math.abs(sag.at) * 4;
      const lean = tug.at * 6;
      const line = (part: number, side: number) => `${(mid + side * (30 - (30 - wide) * part) + lean * part * part).toFixed(1)} ${(RIM.y + drop.at * 16 * (1 - part) + deep * part).toFixed(1)}`;
      let d = '';
      for (const [a, b] of [[-1, -0.33], [-0.33, 0.33], [0.33, 1], [-0.33, -1], [0.33, -0.33], [1, 0.33]]) d += `M${line(0, a)}L${line(0.36, (a + b) / 2)}L${line(0.7, b)}L${line(1, (a + b) / 2)}`;
      net.setAttribute('d', d);
      front.setAttribute('transform', `rotate(${(drop.at * 14).toFixed(2)} ${BOARD.x} ${RIM.y})`);
      place(friend, 206, FLOOR - 2 + Math.min(0, hop.at));
      tail.setAttribute('d', `M18-8C44-6 ${(46 + Math.sin(time * 2.4) * 7).toFixed(1)}-28 ${(38 + Math.sin(time * 2.4 + 0.8) * 10).toFixed(1)}-44`);
      face.look(spot.x - 206, spot.y - FLOOR + 74);
      dust.draw();
    },
    busy: () => phase === 'fly' || !!aim,
    down: (at) => { if (phase === 'ready') { from = aim = at; } },
    move: (at, held) => { if (held && aim) aim = at; },
    up: () => {
      if (!aim) return;
      const v = force();
      aim = undefined;
      if (phase !== 'ready') return;
      if (Math.hypot(v.x, v.y) < 150) { say(words.how); return; }
      launch(v);
    },
    drop: () => { aim = undefined; },
    // Bàn phím: máy tính lực giúp, có sai số để vẫn hồi hộp
    key: () => {
      if (phase !== 'ready') return;
      const dx = 114 - home.x;
      const up = home.y - RIM.y;
      const t = Math.sqrt((2 * (up + 110)) / GRAVITY) + Math.sqrt(220 / GRAVITY);
      launch({ x: (dx / t) * some(0.93, 1.07), y: -Math.sqrt(2 * GRAVITY * (up + 110)) });
    },
    reset: () => {
      home = { x: -150, y: FLOOR - R };
      scored = false;
      aim = undefined;
      streak = 0;
      ready();
      [sag, tug, drop, squash, hop].forEach((item) => item.set(0));
      dust.clear();
      face.calm();
      score(0, best);
      say(words.how);
    },
  };
};

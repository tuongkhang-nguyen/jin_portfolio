/** Bắn cung: nhấn giữ để kéo dây, thả tay để bắn. Gió đẩy lệch mũi tên. Ba mũi một lượt. */
import { bits, clamp, mix, place, show, some, spring, type Make, type Spot } from './kit';

const MIDDLE = { x: 0, y: 168 };
const RING = 10.4;
const ARROWS = 3;

export const archery: Make = ({ words, find, all, say, score }) => {
  const [sight, bow, limbs, string, nocked, flying, flag, windText, butt] = ['sight', 'bow', 'limbs', 'string', 'nocked', 'flying', 'flag', 'wind', 'butt'].map((name) => find(name));
  const stuck = all('stuck');
  const dust = bits(find('bits'));
  const shiver = spring(900, 9);
  const jolt = spring(300, 12);
  let point: Spot = { x: 60, y: 210 };
  let aim: Spot = { ...point };
  let real: Spot = { ...point };
  let draw = 0;
  let pulling = false;
  let held = 0;
  let time = 0;
  let wind = 1;
  let shot = 0;
  let total = 0;
  let best = 0;
  let flight = -1;
  let start: Spot = { ...aim };
  let goal: Spot = { ...aim };
  let grab: Spot | undefined;
  let base: Spot = { ...point };
  let newest = -1;
  let newestAt: Spot = { x: 0, y: 0 };
  let twang = 0;

  const blow = () => {
    wind = Math.round(some(-3.4, 3.4));
    windText.textContent = wind ? `${wind > 0 ? '→' : '←'} ${Math.abs(wind)}` : '0';
  };
  const round = () => { shot = total = 0; newest = -1; stuck.forEach((arrow) => show(arrow, 0)); blow(); score(0, best); };
  const pull = () => {
    if (flight >= 0) return;
    if (shot === ARROWS) round();
    pulling = true;
    held = 0;
    say(words.go);
  };
  const loose = () => {
    if (!pulling) return;
    pulling = false;
    if (draw < 0.45) { say(words.short); return; }
    flight = 0;
    start = { ...real };
    // Kéo chưa căng thì tên rơi thấp
    goal = { x: real.x + wind * 7, y: real.y + (1 - draw) * 70 };
    twang = 1;
  };
  const land = () => {
    flight = -1;
    const far = Math.hypot(goal.x - MIDDLE.x, goal.y - MIDDLE.y);
    const points = Math.max(0, 10 - Math.floor(far / RING));
    if (points) {
      newest = shot;
      newestAt = { ...goal };
      shiver.push(130);
      jolt.push(10);
      place(stuck[shot], goal.x, goal.y);
      show(stuck[shot], 1);
      dust.burst(goal.x, goal.y, ['#f3e3b5', '#fff'], { amount: 6, speed: 110, size: 2.4, life: 0.4 });
    } else {
      dust.burst(goal.x, Math.max(goal.y, 300), ['#6fa544', '#a9d374'], { amount: 9, speed: 120, life: 0.5 });
    }
    shot++;
    total += points;
    best = Math.max(best, total);
    score(total, best);
    say(shot === ARROWS ? words.total.replace('{n}', String(total)) : points >= 9 ? words.won : points ? words.points.replace('{n}', String(points)) : words.missed);
    if (points >= 9) dust.burst(goal.x, goal.y, ['#ffd75e', '#d63d2a', '#4f9bd1', '#fff'], { amount: 20, speed: 280, life: 1 });
  };

  return {
    step: (h) => {
      time += h;
      dust.step(h);
      shiver.step(h);
      jolt.step(h);
      twang = Math.max(0, twang - h * 3);
      if (pulling) held += h;
      draw = pulling ? 1 - Math.exp(-held * 3.6) : mix(draw, 0, Math.min(1, h * 26));
      aim.x = mix(aim.x, point.x, Math.min(1, h * 13));
      aim.y = mix(aim.y, point.y, Math.min(1, h * 13));
      // Tay run: mới kéo còn run, căng dây thì vững, giữ lâu quá lại mỏi
      const shake = pulling ? 13 - draw * 9 + Math.max(0, held - 2.2) * 6 : 9;
      real = { x: aim.x + Math.sin(time * 1.9) * shake + Math.sin(time * 4.7) * shake * 0.3, y: aim.y + Math.sin(time * 2.5 + 1) * shake * 0.8 };
      if (flight >= 0) { flight += h / 0.34; if (flight >= 1) land(); }
    },
    draw: () => {
      place(sight, real.x, real.y, 0, 1.35 - draw * 0.45);
      show(sight, flight >= 0 ? 0 : 1);
      // Cung nằm phía dưới, xoay theo hướng ngắm
      place(bow, aim.x * 0.32, 356 + draw * 4, clamp((real.x / 260) * 20, -20, 20));
      const buzz = Math.sin(time * 90) * twang * 5;
      const tip = { x: 118 - draw * 16, y: 26 + draw * 26 };
      limbs.setAttribute('d', `M${-tip.x} ${tip.y}C-96 ${-8 + draw * 6}-52-20 0-20S96 ${-8 + draw * 6} ${tip.x} ${tip.y}`);
      const back = 26 + draw * 74 + buzz;
      string.setAttribute('d', `M${-tip.x} ${tip.y}L0 ${back.toFixed(1)}L${tip.x} ${tip.y}`);
      place(nocked, 0, back);
      show(nocked, flight >= 0 || (shot === ARROWS && !pulling) ? 0 : 1);
      if (flight >= 0) {
        const p = Math.min(1, flight);
        const from = { x: start.x * 0.32, y: 356 };
        const lift = Math.sin(p * Math.PI) * 26;
        const x = mix(from.x, goal.x, p);
        const y = mix(from.y, goal.y, p) - lift;
        place(flying, x, y, (Math.atan2(goal.y - from.y, goal.x - from.x) * 180) / Math.PI + 90, mix(1.6, 0.42, p));
      }
      show(flying, flight >= 0 ? 1 : 0);
      if (newest >= 0) place(stuck[newest], newestAt.x, newestAt.y, shiver.at * 2.4);
      place(butt, 0, 0, jolt.at * 2);
      const f = wind * 9;
      const flap = Math.sin(time * (3 + Math.abs(wind) * 1.6)) * 5;
      const limp = 34 - Math.min(3, Math.abs(wind)) * 10;
      flag.setAttribute('d', `M0 0Q${(f * 0.9 + Math.sign(wind || 1) * 12).toFixed(1)} ${(flap + limp * 0.3).toFixed(1)} ${(f * 1.5 + Math.sign(wind || 1) * 24).toFixed(1)} ${(limp - flap).toFixed(1)}L${(f * 1.5 + Math.sign(wind || 1) * 20).toFixed(1)} ${(limp + 16 - flap).toFixed(1)}Q${(f * 0.9 + Math.sign(wind || 1) * 9).toFixed(1)} ${(22 + flap + limp * 0.3).toFixed(1)} 0 22z`);
      dust.draw();
    },
    busy: () => pulling || flight >= 0,
    down: (at, touch) => {
      // Ngón tay che mất bia, nên trên điện thoại thì kéo để dịch tâm ngắm thay vì đặt ngay dưới ngón
      if (touch) { grab = at; base = { ...point }; } else point = { x: clamp(at.x, -220, 220), y: clamp(at.y, 30, 330) };
      pull();
    },
    move: (at, held_, touch) => {
      if (touch) { if (held_ && grab) point = { x: clamp(base.x + (at.x - grab.x) * 0.9, -220, 220), y: clamp(base.y + (at.y - grab.y) * 0.9, 30, 330) }; } else point = { x: clamp(at.x, -220, 220), y: clamp(at.y, 30, 330) };
    },
    up: () => { grab = undefined; loose(); },
    drop: () => { grab = undefined; pulling = false; },
    key: () => { if (pulling) loose(); else { point = { x: some(-30, 30) - wind * 7, y: MIDDLE.y + some(-22, 22) }; pull(); } },
    reset: () => {
      point = { x: 60, y: 210 };
      aim = { ...point };
      real = { ...point };
      draw = twang = 0;
      pulling = false;
      flight = -1;
      shiver.set(0);
      jolt.set(0);
      dust.clear();
      round();
      say(words.how);
    },
  };
};

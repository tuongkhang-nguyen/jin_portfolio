/** Cầu lông: di vợt tới chỗ cầu là đánh trả, vung vợt nhanh thì cầu đi căng. Cầu có sức cản không khí như thật. */
import { bits, cat, clamp, mix, place, show, some, spring, type Make, type Spot } from './kit';

const GROUND = 392;
const NET = 262;
const GRAVITY = 760;
const DRAG = 0.0052;

export const badminton: Make = ({ words, find, all, say, score }) => {
  const [racket, arm, shuttle, shade, drop, foe, foeArm, foeRacket, head, tail, sleeve] = ['racket', 'arm', 'shuttle', 'shade', 'drop', 'foe', 'foe-arm', 'foe-racket', 'head', 'tail', 'sleeve'].map((name) => find(name));
  const legs = all('leg');
  const face = cat(head);
  const dust = bits(find('bits'));
  const swing = spring(240, 15);
  const foeSwing = spring(240, 15);
  let hand: Spot = { x: -130, y: 260 };
  let goal: Spot = { ...hand };
  let speed: Spot = { x: 0, y: 0 };
  let spot: Spot = { x: -110, y: 220 };
  let fly: Spot = { x: 0, y: 0 };
  let phase: 'serve' | 'mine' | 'theirs' | 'down' = 'serve';
  let turn = 180;
  let cool = 0;
  let rest = 0;
  let rally = 0;
  let best = 0;
  let foeX = 140;
  let foeGoal = 140;
  let run = 0;
  let time = 0;
  let land = 0;

  /** Tính lực đánh để cầu rơi đúng chỗ, và chắc chắn qua lưới. */
  const aim = (from: Spot, to: number, degrees: number) => {
    const way = Math.sign(to - from.x);
    for (let tilt = degrees; tilt < 80; tilt += 6) {
      let low = 120;
      let high = 2200;
      let clears = false;
      for (let i = 0; i < 14; i++) {
        const v = (low + high) / 2;
        const p = { ...from };
        const s = { x: Math.cos((tilt * Math.PI) / 180) * v * way, y: -Math.sin((tilt * Math.PI) / 180) * v };
        clears = from.x * way > 0;
        while (p.y < GROUND) {
          const fast = Math.hypot(s.x, s.y);
          const was = p.x;
          s.x -= DRAG * fast * s.x * 0.016;
          s.y += (GRAVITY - DRAG * fast * s.y) * 0.016;
          p.x += s.x * 0.016;
          p.y += s.y * 0.016;
          if (was * p.x <= 0) clears = p.y < NET - 14;
        }
        if ((p.x - to) * way < 0) low = v; else high = v;
      }
      if (clears) return { x: Math.cos((tilt * Math.PI) / 180) * low * way, y: -Math.sin((tilt * Math.PI) / 180) * low };
    }
    return { x: way * 330, y: -760 };
  };
  /** Chỗ cầu sẽ xuống tới độ cao cho trước. */
  const ahead = (height: number) => {
    const p = { ...spot };
    const s = { ...fly };
    for (let i = 0; i < 400 && (p.y < height || s.y < 0); i++) {
      const fast = Math.hypot(s.x, s.y);
      s.x -= DRAG * fast * s.x * 0.012;
      s.y += (GRAVITY - DRAG * fast * s.y) * 0.012;
      p.x += s.x * 0.012;
      p.y += s.y * 0.012;
    }
    return p.x;
  };
  const serve = () => { phase = 'serve'; rally = 0; foeGoal = 140; };
  const strike = (to = some(80, 205), tilt?: number) => {
    const hard = clamp((speed.x - speed.y * 0.3) / 1400, 0, 1);
    swing.push(26);
    cool = 0.35;
    fly = aim(spot, to, tilt ?? mix(56, 24, hard));
    phase = 'theirs';
    // Cầu càng căng, càng đánh qua lại nhiều thì mèo càng dễ hụt
    const late = Math.random() < 0.06 + hard * 0.3 + rally * 0.008;
    foeGoal = clamp(ahead(268) + 36 + (late ? some(70, 120) * (Math.random() < 0.5 ? -1 : 1) : 0), 40, 236);
    dust.burst(spot.x, spot.y, ['#fff', '#ffd75e'], { amount: hard > 0.5 ? 12 : 5, speed: 160, size: 2.6, fall: 200, life: 0.4 });
    say(hard > 0.6 ? words.smash : words.how);
  };
  const point = (won: boolean) => {
    phase = 'down';
    rest = 1.1;
    dust.burst(spot.x, GROUND - 4, won ? ['#ffd75e', '#ff7a59', '#fff', '#8fd0ff'] : ['#5f93ae'], { amount: won ? 24 : 8, speed: won ? 300 : 130, life: won ? 1 : 0.5 });
    say(won ? words.won : words.miss);
    face.feel(won ? 'sad' : 'happy');
  };

  return {
    step: (h) => {
      time += h;
      const old = { ...hand };
      hand.x = mix(hand.x, goal.x, Math.min(1, h * 24));
      hand.y = mix(hand.y, goal.y, Math.min(1, h * 24));
      speed.x = mix(speed.x, (hand.x - old.x) / h, 0.16);
      speed.y = mix(speed.y, (hand.y - old.y) / h, 0.16);
      swing.step(h);
      foeSwing.step(h);
      dust.step(h);
      face.step(h);
      cool -= h;
      const step = clamp(foeGoal - foeX, -290 * h, 290 * h);
      foeX += step;
      run = Math.abs(step) > 0.1 ? run + h * 15 : 0;
      if (phase === 'serve') { spot = { x: hand.x + 20, y: hand.y - 6 + Math.sin(time * 3) * 3 }; turn = 200; return; }
      if (phase === 'down') { if ((rest -= h) <= 0) serve(); return; }
      const fast = Math.hypot(fly.x, fly.y);
      const was = spot.x;
      fly.x -= DRAG * fast * fly.x * h;
      fly.y += (GRAVITY - DRAG * fast * fly.y) * h;
      spot.x += fly.x * h;
      spot.y += fly.y * h;
      turn = (Math.atan2(fly.y, fly.x) * 180) / Math.PI - 90;
      // Vướng lưới
      if (was * spot.x <= 0 && spot.y > NET) { spot.x = was; fly.x *= -0.1; }
      if (phase === 'mine' && cool < 0 && spot.x < 6 && Math.hypot(spot.x - hand.x, spot.y - hand.y) < 40) {
        rally++;
        best = Math.max(best, rally);
        score(rally, best);
        strike();
      }
      if (phase === 'theirs' && spot.x > 10 && fly.y > 0 && spot.y > 244 && Math.abs(spot.x - foeX + 36) < 32) {
        foeSwing.push(-26);
        fly = aim(spot, some(-205, -70), some(46, 64));
        phase = 'mine';
        land = ahead(GROUND);
        foeGoal = 140;
      }
      if (spot.y > GROUND - 5) { spot.y = GROUND - 5; point(spot.x > 0); }
    },
    draw: () => {
      const tilt = -14 + swing.at * 34 + clamp(speed.x * 0.02, -16, 16);
      place(racket, hand.x, hand.y, tilt);
      const grip = { x: hand.x - Math.sin((tilt * Math.PI) / 180) * 92, y: hand.y + Math.cos((tilt * Math.PI) / 180) * 92 };
      // Cẳng tay thuôn dần về cổ tay, vươn ra từ góc dưới màn hình
      const elbow = { x: -250 + grip.x * 0.35, y: 500 };
      const long = Math.hypot(grip.x - elbow.x, grip.y - elbow.y) || 1;
      const ux = (grip.x - elbow.x) / long;
      const uy = (grip.y - elbow.y) / long;
      const on = (along: number, side: number) => `${(elbow.x + ux * along - uy * side).toFixed(1)} ${(elbow.y + uy * along + ux * side).toFixed(1)}`;
      arm.setAttribute('d', `M${on(0, -21)}Q${on(long * 0.4, -23)} ${on(long, -7.5)}L${on(long, 7.5)}Q${on(long * 0.4, 21)} ${on(0, 21)}z`);
      sleeve.setAttribute('d', `M${on(long - 30, 0)}L${on(long - 17, 0)}`);
      place(shuttle, spot.x, spot.y, turn);
      place(shade, spot.x, GROUND + 2, 0, clamp(1 - (GROUND - spot.y) / 620, 0.3, 1));
      show(drop, phase === 'mine' ? 0.5 + Math.sin(time * 12) * 0.3 : 0);
      place(drop, land, GROUND + 2);
      // Mèo chạy theo cầu
      const bob = run ? -Math.abs(Math.sin(run)) * 7 : Math.sin(time * 3) * 1.6;
      place(foe, foeX, GROUND + bob);
      legs.forEach((leg, i) => { const side = i ? 1 : -1; const kick = run ? Math.sin(run + (i ? Math.PI : 0)) * 15 : 0; leg.setAttribute('d', `M${side * 9}-20Q${(side * 13 + kick * 0.6).toFixed(1)}-9 ${(side * 11 + kick).toFixed(1)} ${(-bob - Math.max(0, kick) * 0.4).toFixed(1)}`); });
      const lift = clamp((330 - spot.y) / 200, 0, 1) * (spot.x > -20 ? 1 : 0.3);
      const paw = { x: -36 + foeSwing.at * -6, y: -58 - lift * 16 };
      foeArm.setAttribute('d', `M-14-48Q-28-42 ${paw.x.toFixed(1)} ${paw.y.toFixed(1)}`);
      place(foeRacket, paw.x, paw.y, -8 + foeSwing.at * 34, 0.86);
      tail.setAttribute('d', `M14-22C38-18 ${(44 + Math.sin(time * 2.8) * 7).toFixed(1)}-38 ${(34 + Math.sin(time * 2.8 + 0.8) * 11).toFixed(1)}-54`);
      face.look(spot.x - foeX, spot.y - GROUND + 88);
      dust.draw();
    },
    busy: () => phase === 'mine' || phase === 'theirs' || phase === 'down',
    down: (at, touch) => {
      goal = { x: clamp(at.x, -236, -18), y: clamp(at.y - (touch ? 56 : 0), 90, 372) };
      if (phase === 'serve') { score(0, best); strike(some(90, 190), 58); }
    },
    move: (at, _held, touch) => { goal = { x: clamp(at.x, -236, -18), y: clamp(at.y - (touch ? 56 : 0), 90, 372) }; },
    // Bàn phím: bấm lúc cầu đang tới thì vợt tự lao ra
    key: () => {
      if (phase === 'serve') { score(0, best); strike(some(90, 190), 58); return; }
      if (phase === 'mine' && spot.x < 20) goal = { x: clamp(spot.x + fly.x * 0.08, -236, -18), y: clamp(spot.y + fly.y * 0.08, 90, 372) };
    },
    reset: () => {
      hand = { x: -130, y: 260 };
      goal = { ...hand };
      speed = { x: 0, y: 0 };
      foeX = 140;
      run = 0;
      serve();
      spot = { x: -110, y: 254 };
      swing.set(0);
      foeSwing.set(0);
      dust.clear();
      face.calm();
      score(0, best);
      say(words.how);
    },
  };
};

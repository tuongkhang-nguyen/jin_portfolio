/** Bóng đá: vuốt bóng lên khung thành, vuốt cong thì bóng xoáy. Mèo bắt gôn. */
import { bits, cat, clamp, mix, place, show, some, spring, type Make, type Spot } from './kit';

const START = { x: 0, y: 376 };
const POST = 170;
const BAR = 74;
const GROUND = 238;
/** Cỡ bóng khi bay tới khung thành, so với lúc ở chân. */
const FAR = 0.52;

export const football: Make = ({ words, find, all, say, score }) => {
  const [ball, shade, net, keeper, body, trail, tail, head] = ['ball', 'shade', 'net', 'keeper', 'body', 'trail', 'tail', 'head'].map((name) => find(name));
  const arms = all('arm');
  const gloves = all('glove');
  const legs = all('leg');
  const fans = all('fan');
  const face = cat(head);
  const dust = bits(find('bits'));
  const squash = spring(420, 16);
  const ripple = spring(170, 5);
  const cheer = { left: 0 };
  let time = 0;
  let goals = 0;
  let shots = 0;
  let phase: 'ready' | 'flight' | 'after' = 'ready';
  let part = 0;
  let length = 0.5;
  let from: Spot = START;
  let bow: Spot = START;
  let to: Spot = START;
  let spot = { ...START };
  let size = 1;
  let turn = 0;
  let fly = { x: 0, y: 0, grow: 0, floor: GROUND };
  let rest = 0;
  let hit: Spot = { x: 0, y: 150 };
  let past: Spot[] = [];
  let guess: Spot = { x: 0, y: 160 };
  /** Mèo: vị trí chân, độ nghiêng và chỗ hai tay với tới. */
  let hero = { x: 0, y: GROUND, lean: 0, reach: 0 };
  let caught = false;

  const ready = () => {
    phase = 'ready';
    spot = { ...START };
    size = 1;
    turn = 0;
    past = [];
    caught = false;
    squash.push(-3);
  };
  const shoot = (target: Spot, speed: number, bend: number) => {
    if (phase !== 'ready') return;
    phase = 'flight';
    part = 0;
    from = { ...START };
    to = target;
    length = mix(0.68, 0.44, clamp(speed, 0, 1));
    bow = { x: (START.x + target.x) / 2 + bend * 2.4, y: (START.y + target.y) / 2 - 26 };
    squash.push(9);
    dust.burst(START.x, START.y + 18, ['#8ed07f', '#3c8f4d'], { amount: 9, speed: 150 });
    // Mèo đoán đúng hướng khoảng một nửa số lần, và với không tới góc cao
    const right = Math.random() < 0.52;
    guess = { x: clamp(right ? target.x + some(-26, 26) : some(-140, 140), -118, 118), y: clamp(right ? target.y + some(-14, 14) : some(118, 215), 112, 222) };
  };
  const hands = () => {
    const angle = (hero.lean * Math.PI) / 180;
    return [-1, 1].map((side) => {
      const idle = { x: side * (46 + Math.sin(time * 3.2 + side) * 4), y: -84 + Math.cos(time * 3.2) * 6 };
      const dx = guess.x + side * 9 - hero.x;
      const dy = guess.y - hero.y;
      const local = { x: dx * Math.cos(-angle) - dy * Math.sin(-angle), y: dx * Math.sin(-angle) + dy * Math.cos(-angle) };
      const shoulder = { x: side * 17, y: -58 };
      const far = Math.hypot(local.x - shoulder.x, local.y - shoulder.y) || 1;
      const reach = Math.min(1, 74 / far);
      return { shoulder, x: mix(idle.x, shoulder.x + (local.x - shoulder.x) * reach, hero.reach), y: mix(idle.y, shoulder.y + (local.y - shoulder.y) * reach, hero.reach), side };
    });
  };
  const outside = (local: Spot) => {
    const angle = (hero.lean * Math.PI) / 180;
    return { x: hero.x + local.x * Math.cos(angle) - local.y * Math.sin(angle), y: hero.y + local.x * Math.sin(angle) + local.y * Math.cos(angle) };
  };
  const arrive = () => {
    phase = 'after';
    rest = 1.25;
    shots++;
    const wide = Math.abs(spot.x);
    const onPost = (Math.abs(wide - POST) < 13 && spot.y > BAR - 10) || (Math.abs(spot.y - BAR) < 11 && wide < POST + 8);
    const inside = wide < POST && spot.y > BAR;
    const chest = outside({ x: 0, y: -62 });
    caught = inside && !onPost && (hands().some((hand) => { const h = outside(hand); return Math.hypot(h.x - spot.x, h.y - spot.y) < 24; }) || Math.hypot(chest.x - spot.x, chest.y - spot.y) < 38);
    fly = { x: (to.x - bow.x) * 0.5, y: 40, grow: 0, floor: GROUND };
    if (onPost) {
      say(words.post);
      fly = { x: -Math.sign(spot.x || 1) * some(40, 160), y: 30, grow: 0.5, floor: 330 };
      dust.burst(spot.x, spot.y, ['#fff8ea', '#ffd75e'], { amount: 8 });
      face.feel('wow');
    } else if (caught) {
      say(words.saved);
      fly = { x: some(-1, 1) * 150, y: -170, grow: 0.65, floor: 340 };
      dust.burst(spot.x, spot.y, ['#fff', '#ffd75e'], { amount: 8 });
      face.feel('happy');
    } else if (inside) {
      goals++;
      say(words.goal);
      hit = { ...spot };
      ripple.set(0);
      ripple.push(13);
      fly = { x: fly.x * 0.12, y: 20, grow: 0, floor: GROUND - 6 };
      cheer.left = 1.5;
      dust.burst(spot.x, spot.y - 20, ['#ffd75e', '#ff7a59', '#fff', '#8fd0ff'], { amount: 26, speed: 330, life: 1.1 });
      face.feel('sad', 1.6);
    } else {
      say(words.wide);
      fly = { x: (to.x - from.x) * 0.9, y: -90, grow: -0.35, floor: 900 };
      face.feel('happy');
    }
    score(`${goals}/${shots}`);
  };

  return {
    step: (h) => {
      time += h;
      squash.step(h);
      ripple.step(h);
      dust.step(h);
      face.step(h);
      cheer.left = Math.max(0, cheer.left - h);
      if (phase === 'flight') {
        part = Math.min(1, part + h / length);
        const p = 1 - (1 - part) ** 1.45;
        spot.x = (1 - p) ** 2 * from.x + 2 * p * (1 - p) * bow.x + p * p * to.x;
        spot.y = (1 - p) ** 2 * from.y + 2 * p * (1 - p) * bow.y + p * p * to.y;
        size = mix(1, FAR, p);
        turn += h * (420 + Math.abs(bow.x) * 6) * Math.sign(bow.x || 1);
        // Phản xạ chậm một nhịp rồi mới bật nhảy
        const leap = clamp((part - 0.2) / 0.8, 0, 1);
        const eased = 1 - (1 - leap) ** 2.2;
        hero.reach = eased;
        hero.x = mix(hero.x, guess.x * 0.62, leap ** 2 * 0.35);
        hero.lean = (guess.x / 118) * 62 * eased;
        hero.y = GROUND - Math.sin(leap * Math.PI * 0.62) * clamp((230 - guess.y) * 0.32, 4, 40);
        if (part >= 1) arrive();
      } else if (phase === 'after') {
        rest -= h;
        fly.y += 780 * h;
        spot.x += fly.x * h;
        spot.y += fly.y * h;
        size = clamp(size + fly.grow * h, 0.2, 0.9);
        turn += fly.x * h * 3;
        const floor = fly.floor - 26 * size;
        if (spot.y > floor && fly.y > 0) { spot.y = floor; fly.y *= -0.52; fly.x *= 0.72; }
        hero.y = Math.min(GROUND, hero.y + 150 * h);
        if (rest < 0.45) { hero.reach *= 1 - h * 9; hero.lean *= 1 - h * 9; hero.x *= 1 - h * 5; }
        if (rest <= 0) ready();
      } else {
        hero.reach *= 1 - h * 9;
        hero.lean = mix(hero.lean, Math.sin(time * 1.7) * 3, h * 8);
        hero.x = mix(hero.x, Math.sin(time * 1.7) * 24, h * 5);
        hero.y = GROUND - Math.abs(Math.sin(time * 3.4)) * 4;
      }
      if (phase === 'flight') { past.push({ ...spot }); if (past.length > 22) past.shift(); } else if (past.length) past.shift();
    },
    draw: () => {
      const s = squash.at;
      place(ball, spot.x, spot.y, turn, size * (1 + s * 0.4), size * (1 - s * 0.4));
      const low = phase === 'ready' ? START.y + 24 : phase === 'after' ? fly.floor : mix(START.y + 24, GROUND, part);
      place(shade, spot.x, Math.min(low, 420), 0, size * clamp(1.1 - (low - spot.y) / 420, 0.3, 1));
      trail.setAttribute('d', past.length > 2 ? `M${past.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}` : '');
      // Mèo
      place(keeper, hero.x, hero.y);
      place(body, 0, 0, hero.lean);
      hands().forEach((hand, i) => {
        const bendX = (hand.shoulder.x + hand.x) / 2 + hand.side * 9;
        const bendY = (hand.shoulder.y + hand.y) / 2 + 9;
        arms[i].setAttribute('d', `M${hand.shoulder.x} ${hand.shoulder.y}Q${bendX.toFixed(1)} ${bendY.toFixed(1)} ${hand.x.toFixed(1)} ${hand.y.toFixed(1)}`);
        place(gloves[i], hand.x, hand.y);
      });
      const crouch = Math.abs(Math.sin(time * 3.4)) * 4;
      legs.forEach((leg, i) => { const side = i ? 1 : -1; leg.setAttribute('d', `M${side * 11}-24Q${side * (19 + hero.reach * 6)} ${-12 + crouch * 0.4} ${side * (13 + hero.reach * 10)} ${(hero.reach * 8 + crouch * (1 - hero.reach)).toFixed(1)}`); });
      tail.setAttribute('d', `M16-26C40-20 ${(46 + Math.sin(time * 2.6) * 7).toFixed(1)}-40 ${(38 + Math.sin(time * 2.6 + 0.8) * 12).toFixed(1)}-58`);
      face.look(spot.x - hero.x, spot.y - hero.y + 96);
      // Lưới bị kéo về phía bóng rồi rung lại
      if (!ripple.still() || !net.hasAttribute('d')) {
        const at = (col: number, row: number) => {
          const x = -POST + (col * POST * 2) / 14;
          const y = BAR + (row * (GROUND - BAR)) / 7;
          const near = Math.exp(-((x - hit.x) ** 2 + (y - hit.y) ** 2) / 5200) * ripple.at;
          const wave = Math.sin(x * 0.05 + time * 14) * ripple.at * 5 * Math.min(1, row / 2);
          return `${(x + (hit.x - x) * near * 0.62).toFixed(1)} ${(y + (hit.y - y) * near * 0.5 + wave).toFixed(1)}`;
        };
        let d = '';
        for (let col = 0; col < 15; col++) d += `M${Array.from({ length: 8 }, (_, row) => at(col, row)).join('L')}`;
        for (let row = 0; row < 8; row++) d += `M${Array.from({ length: 15 }, (_, col) => at(col, row)).join('L')}`;
        net.setAttribute('d', d);
      }
      if (cheer.left > 0 || fans[0]?.dataset.up) {
        fans.forEach((fan, i) => { fan.setAttribute('transform', `translate(0 ${(-Math.abs(Math.sin(time * 9 + i * 1.7)) * 17 * Math.min(1, cheer.left)).toFixed(1)})`); });
        if (fans[0]) { if (cheer.left > 0) fans[0].dataset.up = '1'; else delete fans[0].dataset.up; }
      }
      dust.draw();
    },
    busy: () => phase !== 'ready' || cheer.left > 0,
    down: () => { if (phase === 'ready') squash.push(5); },
    up: ({ from: start, to: end, seconds, bend, moved }) => {
      if (phase !== 'ready') return;
      if (!moved) { if (end.y < 250) shoot({ x: clamp(end.x, -230, 230), y: clamp(end.y, 40, 224) }, 0.5, 0); return; }
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      if (dy > -24) return;
      const speed = clamp(Math.hypot(dx, dy) / seconds / 1500, 0, 1);
      // Thả tay trong khung thành thì bóng tới đúng chỗ đó, thả sớm thì bay tiếp theo hướng vuốt
      const target = end.y < 235 ? { x: end.x, y: end.y } : { x: START.x + (dx / -dy) * 226, y: mix(214, 92, speed) };
      shoot({ x: clamp(target.x, -260, 260), y: clamp(target.y, 26, 224) }, speed, bend);
    },
    key: () => shoot({ x: some(-150, 150), y: some(94, 215) }, 0.7, some(-30, 30)),
    reset: () => {
      goals = shots = 0;
      cheer.left = 0;
      ready();
      squash.set(0);
      ripple.set(0);
      hero = { x: 0, y: GROUND, lean: 0, reach: 0 };
      dust.clear();
      face.calm();
      fans.forEach((fan) => fan.removeAttribute('transform'));
      net.removeAttribute('d');
      show(shade, 0.22);
      score('0/0');
      say(words.how);
    },
  };
};

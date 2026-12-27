/** Bowling: vuốt bóng dọc đường băng. Ki và bóng va vào nhau thật, nên mỗi lần đổ một kiểu. */
import { bits, clamp, mix, place, show, some, type Make, type Spot } from './kit';

/** Nửa bề ngang đường băng, tính bằng xăng-ti-mét. */
const HALF = 53;
const DECK = 420;
const BALL = 11;
const PIN = 6;
const PINS = [[0, 0], [-15, 26], [15, 26], [-30, 52], [0, 52], [30, 52], [-45, 78], [-15, 78], [15, 78], [45, 78]];

/** Phối cảnh: càng xa càng nhỏ. Bãi ki được kéo giãn ra cho dễ nhìn. */
const near = (z: number) => 920 / (z + 286);
const deep = (z: number) => (z > DECK - 20 ? DECK - 20 + (z - DECK + 20) * 2.1 : z);
const HIGH = 108;
const project = (x: number, z: number) => { const k = near(deep(z)); return { x: x * k, y: 34 + HIGH * k, k }; };

export const bowling: Make = ({ words, find, all, say, score }) => {
  const [ball, holes, shade, guide] = ['ball', 'holes', 'shade', 'guide'].map((name) => find(name));
  const dust = bits(find('bits'));
  const pins = all('pin').map((item) => ({ item, x: 0, z: 0, vx: 0, vz: 0, tilt: 0, way: 1, down: false, gone: false, fade: 1, pop: 0 }));
  /** Thứ tự vẽ: hàng sau trước, hàng đầu sau cùng. */
  const order = [6, 7, 8, 9, 3, 4, 5, 1, 2, 0];
  let x = 0;
  let z = 0;
  let vx = 0;
  let vz = 0;
  let hook = 0;
  let roll = 0;
  let phase: 'ready' | 'roll' | 'settle' = 'ready';
  let rest = 0;
  let turn = 0;
  let best = 0;
  let held = false;
  let gutter = false;
  let time = 0;

  const rack = () => {
    turn = 0;
    pins.forEach((pin, i) => { const [px, pz] = PINS[order[i]]; Object.assign(pin, { x: px, z: DECK + pz, vx: 0, vz: 0, tilt: 0, down: false, gone: false, fade: 1, pop: 1 }); });
  };
  const ready = () => { phase = 'ready'; x = z = vx = vz = hook = roll = 0; gutter = false; };
  const throwBall = (to: number, speed: number, bend: number) => {
    if (phase !== 'ready') return;
    phase = 'roll';
    rest = 0;
    vz = mix(300, 560, speed);
    const seconds = DECK / vz;
    // Tay người không bao giờ đều tuyệt đối
    to += some(-3.5, 3.5);
    // Vuốt cong: bóng đi lệch ra rồi vòng về đúng chỗ ngắm
    hook = clamp(bend, -60, 60) * -1.5;
    vx = (to - x) / seconds - (hook * seconds) / 2;
    held = false;
  };
  /** Hai vật tròn chạm nhau: truyền lực theo khối lượng. */
  const knock = (a: { x: number; z: number; vx: number; vz: number }, b: typeof a, reach: number, massA: number, massB: number) => {
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const far = Math.hypot(dx, dz) || 0.01;
    if (far >= reach) return 0;
    const nx = dx / far;
    const nz = dz / far;
    const into = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
    if (into <= 0) return 0;
    const push = (1.72 * into) / (1 / massA + 1 / massB);
    a.vx -= (push / massA) * nx;
    a.vz -= (push / massA) * nz;
    b.vx += (push / massB) * nx;
    b.vz += (push / massB) * nz;
    return into;
  };
  const finish = () => {
    const down = pins.filter((pin) => pin.down).length;
    if (!turn) {
      best = Math.max(best, down);
      score(down, best);
      if (down === 10) { say(words.strike); cheer(); turn = 2; } else { say(down ? words.again : words.gutter); turn = 1; }
    } else {
      best = Math.max(best, down);
      score(down, best);
      say(down === 10 ? words.spare : words.how);
      if (down === 10) cheer();
      turn = 2;
    }
  };
  const cheer = () => dust.burst(0, 150, ['#ffd75e', '#ff7ab8', '#7fe0d0', '#fff'], { amount: 26, speed: 340, life: 1.2 });

  return {
    step: (h) => {
      time += h;
      dust.step(h);
      pins.forEach((pin) => { pin.pop = Math.max(0, pin.pop - h * 3); });
      if (phase === 'ready') return;
      if (phase === 'roll') {
        vx += hook * h;
        x += vx * h;
        z += vz * h;
        roll += vz * h * 4;
        if (!gutter && Math.abs(x) > HALF - 2 && z < DECK + 90) { gutter = true; x = Math.sign(x) * (HALF + 9); vx = hook = 0; }
        const me = { x, z, vx, vz };
        if (!gutter) {
          for (const pin of pins) {
            if (pin.gone) continue;
            const force = knock(me, pin, BALL + PIN, 6.6, 1.5);
            if (force > 20) { if (!pin.down) dust.burst(project(pin.x, pin.z).x, project(pin.x, pin.z).y - 24, ['#fff', '#ffd75e'], { amount: 3, speed: 170, size: 2.5, life: 0.4 }); pin.down = true; pin.way = Math.sign(pin.vx) || 1; }
          }
          ({ x, z, vx, vz } = me);
          vz = Math.max(vz, 190);
        }
        if (z > DECK + 130) { phase = 'settle'; rest = 0.95; }
      }
      for (const pin of pins) {
        if (pin.gone) continue;
        if (pin.down) {
          pin.tilt = Math.min(1, pin.tilt + h * (2.4 + Math.hypot(pin.vx, pin.vz) * 0.012));
          for (const other of pins) {
            if (other === pin || other.gone) continue;
            // Ki đang ngã nằm ngang nên quét rộng hơn
            if (knock(pin, other, PIN * 2 + pin.tilt * 7, 1.5, 1.5) > 26 && !other.down) { other.down = true; other.way = Math.sign(other.vx) || 1; }
          }
        }
        pin.x += pin.vx * h;
        pin.z += pin.vz * h;
        pin.vx *= 1 - h * 1.7;
        pin.vz *= 1 - h * 1.7;
      }
      if (phase === 'settle') {
        rest -= h;
        if (rest < 0.35) pins.forEach((pin) => { if (pin.down) pin.fade = Math.max(0, pin.fade - h * 4); });
        if (rest <= 0) {
          pins.forEach((pin) => { if (pin.down) pin.gone = true; });
          finish();
          if (turn === 2) rack();
          ready();
        }
      }
    },
    draw: () => {
      const at = project(x, z);
      const size = (at.k / near(0)) * 1;
      const sunk = gutter ? 8 * size : 0;
      place(ball, at.x, at.y - 31 * size + sunk, 0, size);
      show(ball, z > DECK + 95 ? 0 : 1);
      const spin = ((roll % 360) + 360) % 360;
      // Ba lỗ trên bóng chạy theo vòng lăn, quay ra sau thì khuất
      place(holes, 0, -Math.cos((spin * Math.PI) / 180) * 21, hook * 0.4, 1, Math.max(0.1, Math.abs(Math.sin(((spin + 90) * Math.PI) / 180)) * 0.6 + 0.4));
      show(holes, spin < 100 || spin > 260 ? 1 : 0);
      place(shade, at.x, at.y + sunk, 0, size);
      show(shade, z > DECK + 95 ? 0 : 0.3);
      show(guide, phase === 'ready' ? 0.55 + Math.sin(time * 3) * 0.25 : 0);
      place(guide, at.x, 0);
      for (const pin of pins) {
        const p = project(pin.x, pin.z);
        const s = p.k / near(DECK);
        place(pin.item, p.x, p.y - pin.pop * 34 - Math.sin(pin.tilt * Math.PI) * 13, pin.way * pin.tilt * 96, s);
        show(pin.item, pin.gone ? 0 : pin.fade * (1 - pin.pop) * (pin.z > DECK + 150 ? 0 : 1));
      }
      dust.draw();
    },
    busy: () => phase !== 'ready',
    down: (at) => { if (phase === 'ready' && at.y > 300) { held = true; x = clamp(at.x / near(0), -HALF + 12, HALF - 12); } },
    // Kéo ngang lúc còn ở vạch để chọn chỗ đứng
    move: (at, pressed) => { if (pressed && held && phase === 'ready' && at.y > 330) x = clamp(at.x / near(0), -HALF + 12, HALF - 12); },
    up: ({ from, to, seconds, bend, moved }) => {
      if (phase !== 'ready') return;
      held = false;
      const deck = project(0, DECK);
      if (!moved) { if (to.y < 300) throwBall(clamp(to.x / deck.k, -70, 70), 0.55, 0); return; }
      const dy = from.y - to.y;
      if (dy < 26) return;
      const start = project(x, 0);
      // Kéo dài đường vuốt tới hàng ki đầu tiên để biết bóng nhắm vào đâu
      const target: Spot = to.y < deck.y + 40 ? { x: to.x, y: deck.y } : { x: start.x + ((to.x - start.x) * (start.y - deck.y)) / Math.max(20, start.y - to.y), y: deck.y };
      throwBall(clamp(target.x / deck.k, -90, 90), clamp(Math.hypot(to.x - from.x, dy) / seconds / 1500, 0, 1), bend);
    },
    drop: () => { held = false; },
    key: () => throwBall(some(-16, 16), some(0.4, 0.9), 0),
    reset: () => {
      rack();
      pins.forEach((pin) => { pin.pop = 0; });
      ready();
      dust.clear();
      score(0, best);
      say(words.how);
    },
  };
};

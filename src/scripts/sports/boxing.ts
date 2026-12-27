/** Boxing: đấm vào đâu găng lao tới đó. Bao cát đung đưa và lùi ra sau, mèo giữ bao phía sau bị giật theo. */
import { bits, cat, clamp, mix, place, show, spring, type Make, type Spot } from './kit';

/** Quá chừng này giây không đấm tiếp thì mất chuỗi đòn. */
const COMBO_TIME = 0.95;
const TOP = 6;

export const boxing: Make = ({ words, find, all, say, score }) => {
  const [bag, star, ring, friend, head, shade, clock] = ['bag', 'star', 'ring', 'friend', 'head', 'shade', 'clock'].map((name) => find(name));
  const paws = all('paw');
  const face = cat(head);
  const sweat = bits(find('bits'));
  const angle = spring(26, 1.5);
  const depth = spring(120, 7);
  const jolt = spring(210, 9);
  const hands = all('glove').map((item, i) => ({ item, way: i ? -1 : 1, time: 1, goal: { x: 0, y: 200 }, landed: true }));
  let pointer: Spot = { x: 0, y: 260 };
  let lag: Spot = { x: 0, y: 260 };
  let time = 0;
  let combo = 0;
  let best = 0;
  let left = 0;
  let flash = 0;
  let mark: Spot = { x: 0, y: 200 };

  const punch = (at: Spot) => {
    const swing = Math.sin((angle.at * Math.PI) / 180);
    const y = clamp(at.y, 120, 320);
    const middle = -swing * (y - TOP);
    // Gần giữa bao thì đổi tay liên tục, lệch bên nào thì dùng tay bên đó
    const side = Math.abs(at.x - middle) < 26 ? (hands[0].time < hands[1].time ? 1 : 0) : at.x > middle ? 1 : 0;
    const hand = hands[side];
    // Bấm quá nhanh: tính cú trước rồi mới ra cú sau
    if (!hand.landed) land(hand);
    hand.goal = { x: middle + clamp(at.x - middle, -44, 44), y };
    hand.time = 0;
    hand.landed = false;
  };
  const land = (hand: (typeof hands)[number]) => {
    hand.landed = true;
    combo++;
    best = Math.max(best, combo);
    left = COMBO_TIME;
    const strong = 1 + Math.min(combo, 20) * 0.03;
    angle.push(hand.way * -32 * strong * ((hand.goal.y - TOP) / 260));
    depth.push(9 * strong);
    jolt.push(60 * strong);
    flash = 1;
    mark = { ...hand.goal };
    sweat.burst(mark.x, mark.y, ['#ffd75e', '#fff8ea', '#ff9c7a'], { amount: 7, speed: 260, size: 3, life: 0.5 });
    if (combo % 10 === 0) { face.feel('wow'); say(words.fire); }
    score(combo, best);
  };

  return {
    step: (h) => {
      time += h;
      angle.step(h);
      angle.at = clamp(angle.at, -24, 24);
      depth.step(h);
      jolt.step(h);
      sweat.step(h);
      face.step(h);
      lag.x = mix(lag.x, pointer.x, Math.min(1, h * 9));
      lag.y = mix(lag.y, pointer.y, Math.min(1, h * 9));
      flash = Math.max(0, flash - h * 5.5);
      for (const hand of hands) {
        hand.time += h;
        if (!hand.landed && hand.time >= 0.07) land(hand);
      }
      if (left > 0 && (left -= h) <= 0) { combo = 0; score(0, best); say(words.how); }
    },
    draw: () => {
      const back = 1 - depth.at * 0.09;
      place(bag, 0, TOP, angle.at, back);
      place(shade, -Math.sin((angle.at * Math.PI) / 180) * 300, 396, 0, back);
      place(friend, -Math.sin((angle.at * Math.PI) / 180) * 170 + 60, 152 + jolt.at * 1.2, 14 + angle.at * 0.7 + jolt.at * 1.5);
      paws.forEach((paw, i) => { const side = i ? 1 : -1; const reach = 214 - TOP; const a = (angle.at * Math.PI) / 180; place(paw, -Math.sin(a) * reach + side * 63 * back, TOP + reach * back, angle.at); });
      face.look(lag.x * 1.4, lag.y - 60);
      place(star, mark.x, mark.y, combo * 47, 0.55 + (1 - flash) * 0.6);
      show(star, flash);
      place(ring, mark.x, mark.y, 0, 0.5 + (1 - flash) * 1.4);
      show(ring, flash * 0.8);
      hands.forEach((hand, i) => {
        // Tư thế thủ: hai tay nhún nhẹ và hơi theo con trỏ
        const bob = Math.sin(time * 4.2 + i * 1.4) * 5;
        const homeX = hand.way * -134 + lag.x * 0.13;
        const homeY = 352 + bob + (lag.y - 260) * 0.09;
        const out = hand.time < 0.07 ? (hand.time / 0.07) ** 2 : hand.time < 0.34 ? 1 - (1 - (1 - (hand.time - 0.07) / 0.27) ** 2) : 0;
        const size = mix(1.16, 0.84, out);
        place(hand.item, mix(homeX, hand.goal.x - hand.way * 6, out), mix(homeY, hand.goal.y + 32, out), hand.way * mix(18, 5, out), hand.way * size, size);
      });
      clock.setAttribute('width', (96 * clamp(left / COMBO_TIME, 0, 1)).toFixed(1));
      sweat.draw();
    },
    busy: () => left > 0,
    down: (at) => { pointer = at; punch(at); },
    move: (at) => { pointer = at; },
    key: () => punch({ x: combo % 2 ? 30 : -30, y: 210 }),
    reset: () => {
      combo = 0;
      left = flash = 0;
      pointer = lag = { x: 0, y: 260 };
      lag = { ...pointer };
      [angle, depth, jolt].forEach((item) => item.set(0));
      hands.forEach((hand) => { hand.time = 1; hand.landed = true; });
      sweat.clear();
      face.calm();
      score(0, best);
      say(words.how);
    },
  };
};

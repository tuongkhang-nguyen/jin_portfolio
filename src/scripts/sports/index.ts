/**
 * Góc thể thao: mỗi lúc một môn, tràn cả màn hình. Lấy một món trên kệ thì đổi sang sân môn đó.
 * Tệp này lo phần chung (đổi sân, vuốt chạm, vòng lặp chuyển động). Luật từng môn nằm ở tệp cùng tên.
 */
import { calm, frames, nook, settled } from '../nook';
import { archery } from './archery';
import { badminton } from './badminton';
import { basketball } from './basketball';
import { bowling } from './bowling';
import { boxing } from './boxing';
import { chess } from './chess';
import { esports } from './esports';
import { football } from './football';
import { clamp, type Game, type Make, type Spot } from './kit';

const games: Record<string, Make> = { football, boxing, badminton, chess, basketball, bowling, archery, esports };
/** Không ai chạm vào chừng này mili giây thì dừng vẽ cho máy nghỉ. */
const REST_TIME = 10000;
/** Bước vật lý dài nhất, tính bằng giây. */
const STEP = 1 / 120;

const dialog = document.querySelector<HTMLDialogElement>('[data-sports]');

if (dialog) {
  const courts = [...dialog.querySelectorAll<HTMLElement>('[data-court]')];
  const picks = [...dialog.querySelectorAll<HTMLButtonElement>('[data-pick]')];
  const made = new Map<HTMLElement, Game>();
  let court = courts[0];
  let game: Game | undefined;
  let frame = 0;
  let last = 0;
  let used = 0;

  const tick = (now: number) => {
    if (!game || (now - used > REST_TIME && !game.busy())) { frame = 0; return; }
    // Khung hình bị chậm thì trò chơi chậm lại theo, không nhảy cóc
    let left = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    for (; left > 0; left -= STEP) game.step(Math.min(left, STEP));
    game.draw();
    frame = requestAnimationFrame(tick);
  };
  const wake = () => {
    used = performance.now();
    if (!frame && dialog.open) { last = 0; frame = requestAnimationFrame(tick); }
  };
  const sleep = () => { cancelAnimationFrame(frame); frame = 0; };

  /** Dựng trò chơi ở lần đầu bước vào sân. */
  const build = (place: HTMLElement) => {
    const known = made.get(place);
    if (known) return known;
    const find = <T extends Element>(name: string) => place.querySelector<T>(`[data-${name}]`)!;
    const all = <T extends Element>(name: string) => [...place.querySelectorAll<T>(`[data-${name}]`)];
    const note = find<HTMLElement>('note');
    const big = place.querySelector('[data-big]');
    const fresh = games[place.dataset.court!]({
      court: place,
      words: JSON.parse(place.dataset.words!),
      find,
      all,
      say: (text) => { if (note.textContent !== text) note.textContent = text; },
      score: (value, best) => {
        const text = String(value);
        const small = find('score');
        if (small.textContent !== text) {
          small.textContent = text;
          if (big) {
            big.textContent = text;
            if (!calm.matches && place.dataset.live !== undefined) big.animate({ transform: ['scale(1.18)', 'none'] }, { duration: 260, easing: 'ease-out' });
          }
        }
        if (best !== undefined) find('best').textContent = String(best);
      },
    });
    made.set(place, fresh);
    fresh.reset();
    fresh.draw();

    place.addEventListener('wake', wake);

    /* Vuốt chạm */
    const field = find<HTMLElement>('play');
    const paper = place.querySelector<SVGSVGElement>('.front')!;
    let back = new DOMMatrix();
    let path: (Spot & { time: number })[] | undefined;
    let finger = -1;
    const at = (event: PointerEvent): Spot => {
      const spot = new DOMPoint(event.clientX, event.clientY).matrixTransform(back);
      return { x: spot.x, y: spot.y };
    };
    const measure = () => { back = paper.getScreenCTM()!.inverse(); };
    field.addEventListener('pointerenter', measure);
    field.addEventListener('pointerdown', (event) => {
      if (event.button || path) return;
      measure();
      wake();
      finger = event.pointerId;
      field.setPointerCapture(finger);
      const spot = at(event);
      path = [{ ...spot, time: event.timeStamp }];
      place.dataset.live = '';
      fresh.down?.(spot, event.pointerType === 'touch', event.target as Element);
    });
    field.addEventListener('pointermove', (event) => {
      if (path && event.pointerId !== finger) return;
      wake();
      const spot = at(event);
      path?.push({ ...spot, time: event.timeStamp });
      fresh.move?.(spot, !!path, event.pointerType === 'touch');
    });
    field.addEventListener('pointerup', (event) => {
      if (!path || event.pointerId !== finger) return;
      const track = path;
      path = undefined;
      wake();
      const from = track[0];
      const to = at(event);
      const far = Math.hypot(to.x - from.x, to.y - from.y);
      // Độ cong: điểm lệch xa nhất khỏi đoạn thẳng nối đầu với cuối
      let bend = 0;
      if (far > 30) {
        for (const spot of track) {
          const off = ((to.x - from.x) * (spot.y - from.y) - (to.y - from.y) * (spot.x - from.x)) / far;
          if (Math.abs(off) > Math.abs(bend)) bend = off;
        }
      }
      // Chỉ tính đoạn vuốt cuối, để người giữ lâu rồi mới vuốt không bị coi là chậm
      const recent = track.find((spot) => event.timeStamp - spot.time < 350) ?? from;
      fresh.up?.({ from, to, seconds: clamp((event.timeStamp - recent.time) / 1000, 0.05, 0.35), bend: clamp(bend, -90, 90), moved: far > 16 }, event.pointerType === 'touch');
    });
    field.addEventListener('pointercancel', () => { if (path) { path = undefined; fresh.drop?.(); } });
    // Bàn phím không có thao tác chuột đi kèm
    field.addEventListener('click', (event) => { if (!event.detail && fresh.key) { place.dataset.live = ''; wake(); fresh.key(); } });
    return fresh;
  };

  let changing = false;
  const enter = async (name: string) => {
    const next = courts.find((item) => item.dataset.court === name)!;
    if (next === court || changing) return;
    changing = true;
    const old = court;
    const way = courts.indexOf(next) > courts.indexOf(old) ? 1 : -1;
    sleep();
    court = next;
    picks.forEach((pick) => pick.setAttribute('aria-pressed', String(pick.dataset.pick === name)));
    // Sân mới ló ra một điểm ảnh ở mép để vẽ xong trước, rồi mới trượt vào cho êm
    if (!calm.matches) next.style.transform = `translateX(calc(${way * 100}% - ${way}px))`;
    next.hidden = false;
    game = build(next);
    if (!calm.matches) {
      await frames();
      next.style.transform = '';
      const move = { duration: 520, easing: 'cubic-bezier(0.3, 0.9, 0.3, 1)' };
      await settled([
        next.animate({ transform: [`translateX(${way * 100}%)`, 'none'] }, move),
        old.animate({ transform: ['none', `translateX(${way * -100}%)`] }, move),
      ]);
    }
    old.hidden = true;
    made.get(old)?.reset();
    made.get(old)?.draw();
    changing = false;
    wake();
  };
  picks.forEach((pick) => pick.addEventListener('click', () => enter(pick.dataset.pick!)));

  game = build(court);
  nook({
    name: 'sports',
    dialog,
    parts: [[court], [dialog.querySelector<HTMLElement>('[data-shelf]')!]],
    later: courts.slice(1),
    opened: wake,
    closed: () => { sleep(); made.forEach((item) => { item.reset(); item.draw(); }); courts.forEach((item) => delete item.dataset.live); },
  }).openIfLinked();
}

import { calm } from './calm';

/**
 * Góc nhỏ trong căn phòng (tủ sách, góc thể thao): bấm vào đồ vật thì máy quay lại gần rồi mở ra.
 * Địa chỉ có thêm #ten-goc, nên nút Back của trình duyệt cũng đóng được.
 */
export { calm };
const root = document.documentElement;
export const settled = (list: Animation[]) => Promise.all(list.map((item) => item.finished.catch(() => undefined)));
export const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
export const frames = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));

/** Lần đầu mở, card đồ họa cần một nhịp để vẽ. Chờ tới khi khung hình đều trở lại. */
const steady = (limit = 1400) =>
  new Promise<void>((done) => {
    const start = performance.now();
    let last = start;
    let calmFrames = 0;
    const tick = (now: number) => {
      calmFrames = now - last < 34 ? calmFrames + 1 : 0;
      last = now;
      if (calmFrames >= 6 || now - start > limit) done();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

/* ---------- Vẽ sẵn ----------
 * Lần vẽ đầu tiên của cả một góc tốn gần một giây trên máy yếu. Nên lúc người xem đang rảnh tay, mỗi góc được dựng ngầm
 * từng phần nhỏ (gần như trong suốt) để phông chữ, ảnh và card đồ họa sẵn sàng trước khi có người bấm mở.
 */
/** Ngừng thao tác chừng này mili giây mới coi là rảnh tay. */
const QUIET_TIME = 300;
let touched = 0;
for (const type of ['scroll', 'wheel', 'pointerdown', 'touchmove', 'keydown'] as const) {
  addEventListener(type, () => { touched = performance.now(); }, { passive: true, capture: true });
}
const spare = () => new Promise<void>((done) => ('requestIdleCallback' in window ? requestIdleCallback(() => done(), { timeout: 500 }) : setTimeout(done, 50)));
/** Máy quay đang bay vào hoặc ra khỏi màn hình (room.ts). */
const flying = () => !!document.querySelector('.bar[data-moving]:not([data-inside])');
/** Người xem đang cuộn, đang bấm, máy quay đang bay, tab đang ẩn hoặc một góc đang mở. */
const busy = () => performance.now() - touched < QUIET_TIME || document.hidden || !!root.dataset.nook || flying();
/** Chờ tới lúc rảnh tay. */
const quiet = async () => {
  do {
    while (busy()) await wait(200);
    await spare();
  } while (busy());
};
/** Các góc xếp hàng vẽ sẵn, mỗi lúc một góc. */
let queue: Promise<unknown> = new Promise<void>((done) => {
  const start = () => setTimeout(done, 700);
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
});

/** Người xem bật chế độ tiết kiệm dữ liệu. */
const saving = () => !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

/** Một chuyển động của máy quay, dừng giữa chừng được. near: đã đi được phần lớn đường, đang chậm dần. */
interface Move { near: Promise<unknown>; done: Promise<unknown>; cancel: () => void }
const still: Move = { near: Promise.resolve(), done: Promise.resolve(), cancel: () => {} };
/** Máy quay đi tới phần này của thời gian thì góc bắt đầu hiện ra, để hai chuyển động nối liền nhau. */
const NEAR = 0.7;

interface Nook {
  /** Tên trên địa chỉ, cũng là giá trị data-open-nook của các nút mở. */
  name: string;
  dialog: HTMLDialogElement;
  /** Việc cần xong trước khi hiện, ví dụ tải phông chữ. */
  ready?: () => Promise<unknown>;
  /** Những phần được vẽ sẵn lần lượt, mỗi lần một nhóm. */
  parts?: HTMLElement[][];
  /** Những phần đang ẩn (hidden), sẽ được vẽ thử sau cùng để lần đầu mở ra không khựng. */
  later?: HTMLElement[];
  /** Trả về true nếu phím Esc đã được dùng cho việc khác. */
  escape?: () => boolean;
  opened?: () => void;
  closed?: () => void;
}

export const nook = ({ name, dialog, ready, parts = [], later = [], escape, opened, closed }: Nook) => {
  const hash = `#${name}`;
  const scene = document.querySelector<HTMLElement>('.scene');
  const view = document.querySelector<HTMLElement>('.room-view');
  const spot = document.querySelector<HTMLElement>(`[data-nook="${name}"]`);
  const words = [...document.querySelectorAll<HTMLElement>('[data-room-text], [data-room-hint], [data-room-tag], [data-nook]')];
  let running = still;
  let turn = 0;

  /** Máy quay lại gần đồ vật, hoặc lùi ra. Đứng yên nếu nó không ở trước mắt.
   * Tự đổi scale ở từng khung hình thay vì dùng animate(): với animate(), trình duyệt vẽ lại cả bức tranh ở cỡ to nhất
   * ngay lúc bắt đầu nên bị khựng. */
  const lean = (closer: boolean, time: number): Move => {
    const box = spot?.getBoundingClientRect();
    if (!scene || !view || !box?.width || calm.matches || root.classList.contains('in') || scrollY > 2) return still;
    const area = view.getBoundingClientRect();
    const home = scene.getBoundingClientRect();
    const x = box.left - area.left + box.width / 2;
    const y = box.top - area.top + box.height / 2;
    const size = 4;
    // Kéo đồ vật về giữa, nhưng không để lộ mép tranh
    const right = Math.min(x * (size - 1), Math.max((x - area.width) * (size - 1), area.width / 2 - x));
    const down = Math.max(area.height / 2 - y, (y - area.height) * (size - 1));
    // room.ts đã đặt tâm phóng cho cảnh phóng vào màn hình, nên bù phần lệch vào translate
    const [left, top] = getComputedStyle(scene).transformOrigin.split(' ').map(parseFloat);
    const moveX = right + (1 - size) * (x - left - (home.left - area.left));
    const moveY = down + (1 - size) * (y - top - (home.top - area.top));
    const fades = words.map((word) => word.animate({ opacity: closer ? [1, 0] : [0, 1] }, { duration: time * 0.4, delay: closer ? 0 : time * 0.6, fill: 'both' }));
    const paint = (near: number) => {
      scene.style.translate = `${moveX * near}px ${moveY * near}px`;
      scene.style.scale = String(1 + (size - 1) * near);
    };
    let stopped = false;
    let arrive = () => {};
    const near = new Promise<void>((finish) => { arrive = finish; });
    const done = new Promise<void>((finish) => {
      let spent = 0;
      let previous = 0;
      const tick = (now: number) => {
        if (stopped) { arrive(); return finish(); }
        // Khung hình nào bị chậm thì phim chậm lại một nhịp, không nhảy cóc
        spent += previous ? Math.min(now - previous, 34) : 0;
        previous = now;
        const part = Math.min(1, spent / time);
        const eased = part * part * part * (part * (part * 6 - 15) + 10);
        paint(closer ? eased : 1 - eased);
        if (part >= NEAR) arrive();
        if (part < 1) requestAnimationFrame(tick);
        else finish();
      };
      paint(closer ? 0 : 1);
      requestAnimationFrame(tick);
    });
    const cancel = () => {
      stopped = true;
      fades.forEach((fade) => fade.cancel());
      scene.style.translate = scene.style.scale = '';
    };
    return { near, done, cancel };
  };

  /** Những nhóm chưa từng được vẽ. Nhóm rỗng ở đầu là phần khung: nền, tiêu đề, nút. */
  let undrawn: HTMLElement[][] = [[], ...parts];
  const hush = (group: HTMLElement[], on: boolean) => group.forEach((part) => { part.style.visibility = on ? 'hidden' : ''; });
  /** Hiện nhóm tiếp theo rồi chờ vẽ xong. */
  const drawNext = async () => {
    hush(undrawn.shift() ?? [], false);
    await frames();
  };
  /** Vẽ sẵn cả góc, từng nhóm một. Có người bấm mở thì nhường ngay. */
  let warming: Promise<void> | undefined;
  const warm = async () => {
    if (saving()) return;
    await quiet();
    await ready?.();
    // Đã có người mở trong lúc chờ thì không cần nữa
    if (dialog.open || root.dataset.nook === name || !undrawn.length) return;
    hush(undrawn.flat(), true);
    dialog.inert = true;
    dialog.dataset.warm = '';
    while (undrawn.length) {
      await quiet();
      if (dialog.dataset.warm === undefined) return;
      await drawNext();
    }
    cool();
  };
  const cool = () => {
    delete dialog.dataset.warm;
    dialog.inert = false;
  };
  const prepare = () => (warming ??= warm());
  queue = queue.then(prepare);
  /** Vẽ thử các phần đang ẩn, từng phần một. Xếp sau khi mọi góc đã vẽ xong phần chính. */
  const drawLater = async () => {
    if (saving()) return;
    for (const item of later) {
      await quiet();
      if (!item.hidden) continue;
      dialog.inert = true;
      dialog.dataset.warm = '';
      item.hidden = false;
      await frames();
      // Có người vừa bấm mở đúng lúc này thì vẫn cất đi như cũ
      item.hidden = true;
      if (!dialog.open) cool();
    }
  };
  if (later.length) addEventListener('load', () => { queue = queue.then(drawLater); }, { once: true });
  document.querySelectorAll(`[data-open-nook="${name}"]`).forEach((door) => door.addEventListener('pointerenter', prepare, { once: true }));

  /** Khoá phần trang phía sau. showModal() bắt trình duyệt tính lại cả trang, máy yếu mất tới nửa giây, nên trong lúc
   * chuyển động chỉ mở thường bằng show(), hình đứng yên rồi mới khoá. */
  const lock = () => {
    dialog.removeAttribute('open');
    dialog.showModal();
  };
  /** Đã mở nhưng gần như trong suốt, để vẽ xong trước khi hiện ra. */
  const unseen = (on: boolean) => {
    dialog.style.opacity = on ? '0.01' : '';
    dialog.style.pointerEvents = on ? 'none' : '';
  };

  const show = async (smooth: boolean) => {
    if (dialog.open || root.dataset.nook) return;
    const ticket = ++turn;
    root.dataset.nook = name;
    cool();
    // Chưa kịp vẽ sẵn: khung hiện trước, các nhóm còn lại hiện dần để không đứng hình lâu
    if (!smooth) undrawn = [];
    hush(parts.flat(), false);
    hush(undrawn.flat(), true);
    const prepared = ready?.();
    const fading = smooth && !calm.matches;
    if (fading && !undrawn.length) {
      // Đã vẽ sẵn: mở ngầm trước khi máy quay chạy, rồi hiện dần ngay trong lúc máy quay đang dừng lại
      unseen(true);
      dialog.show();
      await frames();
      if (ticket !== turn) return;
      running = lean(true, 900);
      await running.near;
    } else {
      // Chưa vẽ sẵn: máy quay dừng hẳn rồi mới vẽ, để chuyển động không bị khựng giữa chừng
      running = smooth ? lean(true, 900) : still;
      if (running !== still) await Promise.all([running.done, Promise.race([prepared, wait(1500)])]);
      if (ticket !== turn) return;
      unseen(fading);
      dialog.show();
      if (fading) await steady();
    }
    if (ticket !== turn) return;
    unseen(false);
    if (fading) await settled([dialog.animate({ opacity: [0.01, 1] }, { duration: 380, easing: 'ease-out' })]);
    await running.done;
    if (ticket !== turn) return;
    lock();
    opened?.();
    root.classList.add('reading');
    running.cancel();
    running = still;
    while (undrawn.length && ticket === turn) await drawNext();
  };

  const hide = async () => {
    if (root.dataset.nook !== name) return;
    const ticket = ++turn;
    // Bấm Back lúc góc còn chưa hiện hẳn thì mờ đi từ mức đang thấy, không chớp sáng lên
    const seen = Number(getComputedStyle(dialog).opacity);
    root.classList.remove('reading');
    running.cancel();
    // Thanh cuộn vừa hiện lại, chờ căn phòng đo xong rồi mới lùi máy quay
    await frames();
    if (ticket !== turn) return;
    running = lean(false, 850);
    if (dialog.open) {
      const fade = dialog.animate({ opacity: [seen, 0] }, { duration: calm.matches ? 0 : 300, easing: 'ease-in', fill: 'forwards' });
      // Đóng hẳn cũng nặng như khoá, nên chờ máy quay dừng
      await Promise.all([settled([fade]), running.done]);
      dialog.close();
      fade.cancel();
      unseen(false);
      closed?.();
    }
    await running.done;
    if (ticket !== turn) return;
    running.cancel();
    running = still;
    delete root.dataset.nook;
  };

  /** Đóng: nếu có bước mở trong lịch sử thì lùi lại một bước, không thì chỉ bỏ tên góc khỏi địa chỉ. */
  const leave = () => {
    if (history.state?.nook) return history.back();
    history.replaceState(history.state, '', location.pathname + location.search);
    hide();
  };

  document.querySelectorAll<HTMLElement>(`[data-open-nook="${name}"]`).forEach((door) =>
    door.addEventListener('click', (event) => {
      event.preventDefault();
      if (root.dataset.nook) return;
      history.pushState({ ...history.state, nook: name }, '', hash);
      show(true);
    }),
  );
  dialog.querySelector('[data-leave]')?.addEventListener('click', leave);
  const back = () => { if (!dialog.style.opacity && !escape?.()) leave(); };
  // Trình duyệt chỉ cho chặn 'cancel' một lần giữa hai thao tác, lần sau nó đóng luôn cả góc. Nên phím Esc được bắt từ lúc nhấn.
  addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || event.isComposing || !dialog.matches(':modal')) return;
    event.preventDefault();
    if (!event.repeat) back();
  });
  // Các cách đóng khác, như nút Back của Android
  dialog.addEventListener('cancel', (event) => {
    if (event.cancelable) {
      event.preventDefault();
      back();
    } else {
      closed?.();
      leave();
    }
  });
  addEventListener('popstate', () => (location.hash === hash ? show(true) : hide()));
  return { leave, openIfLinked: () => { if (location.hash === hash) show(false); } };
};

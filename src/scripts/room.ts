import { calm } from './calm';
import './settings';

declare global {
  interface Window {
    /** Nằm trong Base.astro để chạy trước khi trang được vẽ. Tham số: day, night, hoặc auto theo giờ thật. */
    paintRoom: (light?: string) => void;
  }
}

/**
 * Căn phòng: con mèo, và cảnh phóng vào màn hình khi cuộn.
 * Nguyên tắc giữ độ mượt: đo kích thước một lần rồi nhớ lại, mỗi khung hình chỉ đổi transform và opacity.
 */
const root = document.documentElement;

/* ---------- Con mèo ---------- */
const cats = [...document.querySelectorAll<HTMLElement>('[data-cat]')].map((element) => ({
  element,
  pupils: [...element.querySelectorAll('[data-pupil]')],
  visible: false,
  look: -1,
}));
const watcher = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const cat = cats.find(({ element }) => element === entry.target);
    if (!cat) continue;
    cat.visible = entry.isIntersecting;
    cat.element.toggleAttribute('data-rest', !cat.visible);
  }
});
cats.forEach(({ element }) => watcher.observe(element));

const DIRECTIONS = 24;
let mouse: PointerEvent | undefined;
let looking = 0;
function look() {
  looking = 0;
  if (!mouse) return;
  for (const cat of cats) {
    if (!cat.visible) continue;
    const box = cat.element.getBoundingClientRect();
    const angle = Math.atan2(mouse.clientY - box.top - box.height * 0.3, mouse.clientX - box.left - box.width * 0.375);
    const direction = Math.round((angle / (Math.PI * 2)) * DIRECTIONS);
    // Hướng nhìn chưa đổi thì không vẽ lại
    if (direction === cat.look) continue;
    cat.look = direction;
    const snapped = (direction / DIRECTIONS) * Math.PI * 2;
    const shift = `translate(${(Math.cos(snapped) * 5).toFixed(2)} ${(Math.sin(snapped) * 5).toFixed(2)})`;
    cat.pupils.forEach((pupil) => pupil.setAttribute('transform', shift));
  }
}
addEventListener('pointermove', (event) => {
  mouse = event;
  looking ||= requestAnimationFrame(look);
}, { passive: true });

function blink() {
  if (!calm.matches) {
    const awake = cats.filter(({ visible }) => visible);
    awake.forEach(({ element }) => element.toggleAttribute('data-blink', true));
    setTimeout(() => awake.forEach(({ element }) => element.removeAttribute('data-blink')), 130);
  }
  setTimeout(blink, 3000 + Math.random() * 3000);
}
setTimeout(blink, 2500);

/* ---------- Cảnh phóng ----------
 * Căn phòng và bên trong máy tính là hai nơi riêng. Vào tới nơi thì "cửa đóng" (class "in"): căn phòng rời khỏi
 * trang, nên cuộn lên chỉ dừng ở đầu nội dung chứ không bị kéo ngược ra. Muốn ra thì bấm link tới #room.
 */
/** Thời gian máy quay đi từ căn phòng vào màn hình, tính bằng mili giây. Tăng lên nếu muốn chậm hơn. */
const ZOOM_TIME = 1600;
/** Thời gian lướt tiếp tới mục ở xa hơn, ví dụ Dự án. */
const GLIDE_TIME = 1300;
/** Bấm nút về căn phòng khi đang đọc ở dưới: lướt về đầu trang lâu nhất chừng này rồi máy quay lùi ra. */
const LEAVE_TIME = 300;
/** Từ tiến độ này trở lên nội dung che kín màn hình, máy quay có chạy cũng không ai thấy. */
const COVERED = 0.84;
/** Độ trễ của máy quay khi lăn chuột, để từng nấc lăn hoà vào nhau. */
const FOLLOW_TIME = 110;
/** Ngừng cuộn chừng này mili giây ở giữa chừng thì máy quay tự đi nốt. */
const IDLE_TIME = 140;

const room = document.querySelector<HTMLElement>('.room');
const view = document.querySelector<HTMLElement>('.room-view');
const scene = document.querySelector<HTMLElement>('.scene');
const display = document.querySelector<SVGElement>('[data-screen]');
const mini = document.querySelector<SVGElement>('[data-mini]');
const text = document.querySelector<HTMLElement>('[data-room-text]');
const hint = document.querySelector<HTMLElement>('[data-room-hint]');
const tag = document.querySelector<HTMLElement>('[data-room-tag]');
const os = document.querySelector<HTMLElement>('[data-os]');
const bar = document.querySelector<HTMLElement>('[data-bar]');

if (room && view && scene && display && mini && text && hint && tag && os && bar) {
  let full = 1;
  let track = 1;
  let frame = 0;
  let last = -1;
  let shown = -1;
  let before = 0;
  let flight = 0;
  /** Hướng máy quay đang chạy trong cảnh phóng: 1 là vào, -1 là ra, 0 là không chạy. */
  let zooming = 0;
  /** Hướng cuộn gần nhất, để biết nên đi nốt vào trong hay lùi ra. */
  let heading = 1;
  let lastY = scrollY;
  let touching = false;
  let idle = 0;
  const isIn = () => root.classList.contains('in');
  const remember = (place: 'in' | 'room') => {
    try { sessionStorage.setItem('place', place); } catch { /* chế độ riêng tư */ }
  };
  const clamp = (value: number) => Math.min(1, Math.max(0, value));

  const measure = () => {
    if (isIn()) return draw(1);
    scene.style.transform = '';
    const box = display.getBoundingClientRect();
    const area = view.getBoundingClientRect();
    // Tranh nằm dưới phần chữ, còn transform-origin tính từ góc của chính .scene
    const home = scene.getBoundingClientRect();
    track = Math.max(1, room.offsetHeight - area.height);
    // Độ phóng để màn hình phủ kín khung nhìn, dư một chút để giấu góc bo
    full = Math.max(area.width / box.width, area.height / box.height) * 1.04;
    // Điểm đứng yên khi phóng, chọn sao cho tâm màn hình về đúng giữa khung nhìn
    const origin = (start: number, size: number, areaStart: number, areaSize: number) =>
      ((start - areaStart + size / 2) * full - areaSize / 2) / (full - 1);
    scene.style.transformOrigin = `${origin(box.left, box.width, area.left, area.width) + area.left - home.left}px ${origin(box.top, box.height, area.top, area.height) + area.top - home.top}px`;
    last = shown = -1;
    follow(performance.now());
  };

  /** Vẽ cảnh ở một thời điểm: 0 là căn phòng, 1 là đã ở trong màn hình. */
  const draw = (progress: number) => {
    shown = progress;
    if (progress === last) return;
    last = progress;
    const linear = clamp((progress - 0.04) / 0.9);
    const eased = linear * linear * (3 - 2 * linear);
    // Luỹ thừa để tốc độ phóng nhìn đều mắt
    scene.style.transform = `scale(${full ** eased})`;
    const fade = 1 - clamp(progress / 0.2);
    text.style.opacity = hint.style.opacity = tag.style.opacity = String(fade);
    text.style.transform = `translateY(${-Math.min(progress, 0.2) * 160}px)`;
    text.style.visibility = fade ? '' : 'hidden';
    mini.style.opacity = String(1 - clamp((eased - 0.86) / 0.1));
    const inside = eased > 0.965;
    bar.toggleAttribute('data-moving', progress > 0.05);
    bar.toggleAttribute('data-inside', inside);
    os.toggleAttribute('data-inside', inside);
  };

  /** Khi người xem tự cuộn, máy quay bám theo vị trí cuộn với một chút quán tính. */
  const follow = (now: number) => {
    frame = 0;
    // Không có cảnh phóng thì nội dung đã hiện sẵn
    if (!root.classList.contains('zoom') || flight || isIn()) return;
    // Căn phòng nằm ở đầu trang nên vị trí cuộn chính là tiến độ
    const goal = clamp(scrollY / track);
    const passed = scrollY > track + innerHeight * 0.2;
    if (shown < 0 || passed || Math.abs(goal - shown) < 0.0008) {
      before = 0;
      draw(goal);
      // Vừa vào tới nơi là đóng cửa ngay, trừ khi ngón tay còn đang kéo
      if (goal === 1 && !touching) shut();
      return;
    }
    const step = before ? Math.min(now - before, 34) : 16;
    before = now;
    draw(shown + (goal - shown) * (1 - Math.exp(-step / FOLLOW_TIME)));
    frame = requestAnimationFrame(follow);
  };

  /** Chạy một đoạn chuyển động. Khung hình nào bị chậm thì phim chậm lại một nhịp, không nhảy cóc. */
  const play = (time: number, paint: (part: number) => void) =>
    new Promise<boolean>((done) => {
      const ticket = flight;
      let spent = 0;
      let previous = 0;
      const tick = (now: number) => {
        if (flight !== ticket) return done(false);
        spent += previous ? Math.min(now - previous, 34) : 0;
        previous = now;
        const part = Math.min(1, spent / time);
        paint(part);
        if (part < 1) requestAnimationFrame(tick);
        else done(true);
      };
      requestAnimationFrame(tick);
    });
  const soft = (part: number) => 0.5 - Math.cos(part * Math.PI) / 2;
  const jump = (top: number) => {
    scrollTo({ top, behavior: 'instant' });
    lastY = scrollY;
  };

  /** Lăn chuột ở căn phòng: một nấc là máy quay đi trọn đường, lăn ngược lại thì quay đầu. */
  const steer = (event: WheelEvent) => {
    // Đang vào hoặc ra tủ sách: máy quay bận, chỉ tủ sách được cuộn
    if (root.dataset.nook) {
      if (!root.classList.contains('reading') && event.cancelable) event.preventDefault();
      return;
    }
    if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    if (event.cancelable) event.preventDefault();
    const way = Math.sign(event.deltaY);
    if (Math.abs(event.deltaY) < 4 || way === zooming || (way < 0 && shown === 0)) return;
    travel(way);
  };

  /** Đã vào trong: bỏ căn phòng khỏi trang, giữ nguyên thứ đang nhìn thấy. */
  const shut = () => {
    if (isIn()) return;
    const top = Math.max(0, scrollY - track);
    draw(1);
    root.classList.add('in');
    jump(top);
    removeEventListener('wheel', steer);
    remember('in');
    history.replaceState({ place: 'in' }, '');
    history.scrollRestoration = 'auto';
  };
  /** Mở cửa: đưa căn phòng trở lại phía trên, chưa di chuyển gì. */
  const open = () => {
    if (!isIn()) return;
    const top = scrollY;
    root.classList.remove('in');
    measure();
    jump(top + track);
    draw(1);
    addEventListener('wheel', steer, { passive: false });
    remember('room');
  };

  /** Người xem dừng tay: không để trang kẹt giữa căn phòng và màn hình. */
  const settle = () => {
    if (root.dataset.nook || flight || touching || isIn() || !root.classList.contains('zoom')) return;
    const progress = scrollY / track;
    if (progress >= 1) {
      if (shown === 1) shut();
      else rest();
    } else if (progress > 0.004) travel(heading > 0 ? 1 : -1);
  };
  const rest = () => {
    clearTimeout(idle);
    idle = window.setTimeout(settle, IDLE_TIME);
  };
  const placeOf = (target: HTMLElement) =>
    target === room ? 0 : Math.max(0, Math.min(
      document.documentElement.scrollHeight - innerHeight,
      target.getBoundingClientRect().top + scrollY
        - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0) * (target.currentCSSZoom ?? 1)
        - (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0),
    ));

  let flights = 0;
  const land = () => {
    // Bị ngắt giữa cảnh phóng: đưa vị trí cuộn về khớp với thứ đang nhìn thấy
    if (zooming) jump(shown * track);
    flight = zooming = 0;
    before = 0;
    frame ||= requestAnimationFrame(follow);
    rest();
  };

  /** Chạy cảnh phóng tới 0 (căn phòng) hoặc 1 (trong màn hình). */
  const zoom = async (to: number) => {
    // Lùi ra thì bỏ qua đoạn đầu bị nội dung che, để bấm là thấy chuyển động ngay
    const from = to < shown ? Math.min(shown, COVERED) : shown;
    const distance = Math.abs(to - from);
    if (distance < 0.001) return true;
    heading = zooming = to > from ? 1 : -1;
    // Căn phòng đứng yên trên màn hình dù trang cuộn tới đâu, nên chỉ cuộn một lần: vào thì trước khi bay, ra thì sau
    // khi bay xong. Cuộn ở từng khung hình bắt trình duyệt tính lại cả trang.
    jump(track);
    // Đi từ đầu này sang đầu kia thì cảnh phóng đã tự êm ở hai đầu, đi từ giữa chừng thì cần làm êm thêm
    const pace = distance > 0.96 || from === COVERED ? (part: number) => part : soft;
    const finished = await play(ZOOM_TIME * Math.max(0.35, distance), (part) => {
      draw(from + (to - from) * pace(part));
    });
    if (finished) {
      if (to === 0) jump(0);
      zooming = 0;
    }
    return finished;
  };
  /** Đi vào hoặc lùi ra khi người xem cuộn. */
  const travel = async (way: number) => {
    const ticket = (flight = ++flights);
    if (!(await zoom(way > 0 ? 1 : 0)) || flight !== ticket) return;
    if (way > 0) shut();
    land();
  };

  /** Máy quay bay tới một mục, đi qua cảnh phóng nếu cần. */
  const fly = async (target: HTMLElement) => {
    const ticket = (flight = ++flights);
    const glide = async (to: number, time = GLIDE_TIME) => {
      const from = scrollY;
      return Math.abs(to - from) < 2 || play(time, (part) => jump(from + (to - from) * soft(part)));
    };
    if (target === room) {
      const top = isIn() ? 0 : Math.min(scrollY, track);
      if (!(await glide(top, Math.min(LEAVE_TIME, (scrollY - top) / 4))) || flight !== ticket) return;
      open();
      if (!(await zoom(0)) || flight !== ticket) return;
      history.pushState({ place: 'room' }, '', location.pathname + location.search);
    } else {
      if (!(await zoom(1)) || flight !== ticket) return;
      // Đánh dấu để nút Back của trình duyệt đưa về lại căn phòng
      if (!isIn()) {
        history.scrollRestoration = 'manual';
        history.replaceState({ place: 'room' }, '');
      }
      history.pushState({ place: 'in' }, '', `#${target.id}`);
      history.scrollRestoration = 'auto';
      shut();
      if (!(await glide(placeOf(target))) || flight !== ticket) return;
    }
    land();
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  };

  // Người xem chạm vào là trả quyền điều khiển ngay
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const) {
    addEventListener(type, (event) => {
      // Trong cảnh phóng, lăn chuột do steer lo
      if (type === 'wheel' && !isIn()) return;
      if (!flight || (event instanceof KeyboardEvent && ['Shift', 'Control', 'Alt', 'Meta'].includes(event.key))) return;
      land();
    }, { passive: true });
  }

  const cinematic = () => root.classList.contains('zoom');
  document.querySelector('[data-monitor]')?.addEventListener('click', () => {
    const about = document.getElementById('about');
    if (!about) return;
    if (cinematic()) fly(about);
    else about.scrollIntoView();
  });
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const target = link && document.getElementById(link.hash.slice(1));
    // Chỉ dùng máy quay khi đường đi có qua cảnh phóng, còn lại để trình duyệt tự cuộn
    if (!target || target.id === 'main' || !cinematic() || (target !== room && shown === 1)) return;
    event.preventDefault();
    fly(target);
  });

  addEventListener('touchstart', () => { touching = true; }, { passive: true });
  for (const type of ['touchend', 'touchcancel'] as const) {
    addEventListener(type, (event) => {
      touching = event.touches.length > 0;
      rest();
    }, { passive: true });
  }
  // Nút Back và Forward của trình duyệt
  addEventListener('popstate', (event) => {
    if (!cinematic()) return;
    const place = event.state?.place;
    zooming = 0;
    // Giữ một chuyến bay trong lúc đổi chỗ để việc bám theo cuộn không chen vào
    flight = ++flights;
    if (place === 'room' && isIn()) {
      open();
      jump(0);
      draw(0);
    } else if (place === 'in' && !isIn()) {
      draw(1);
      shut();
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
    land();
  });

  measure();
  if (cinematic() && !isIn()) {
    addEventListener('wheel', steer, { passive: false });
    remember('room');
    rest();
  }
  addEventListener('scroll', () => {
    if (flight || isIn()) return;
    if (scrollY !== lastY) heading = Math.sign(scrollY - lastY);
    lastY = scrollY;
    frame ||= requestAnimationFrame(follow);
    rest();
  }, { passive: true });
  // Chữ xuống dòng khác đi (ví dụ phông vừa tải xong) thì tranh đổi cỡ dù khung nhìn vẫn thế
  const resized = new ResizeObserver(measure);
  resized.observe(view);
  resized.observe(scene);
  calm.addEventListener('change', () => {
    root.classList.toggle('zoom', !calm.matches);
    root.classList.remove('in');
    removeEventListener('wheel', steer);
    if (!calm.matches) addEventListener('wheel', steer, { passive: false });
    for (const element of [bar, os]) element.removeAttribute('data-inside');
    bar.removeAttribute('data-moving');
    for (const element of [text, hint, tag, mini]) element.removeAttribute('style');
    measure();
  });

  // Dòng code trên màn hình nhỏ hiện dần, nghỉ một lúc rồi chạy lại. Chỉ chạy khi nhìn thấy căn phòng.
  const lines = [...mini.querySelectorAll<SVGElement>('[data-line]')];
  let onScreen = true;
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    scene.toggleAttribute('data-rest', !onScreen);
  }).observe(view);
  let step = lines.length;
  setInterval(() => {
    if (!onScreen || document.hidden || calm.matches || frame || flight) return;
    step = (step + 1) % (lines.length + 26);
    if (step > lines.length) return;
    lines.forEach((line, i) => { line.style.visibility = i < step ? '' : 'hidden'; });
  }, 420);
}


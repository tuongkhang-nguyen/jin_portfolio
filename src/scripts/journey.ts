import { calm } from './calm';

/** Bản đồ hành trình: mở từng chặng, máy bay bay một lần khi cuộn tới, và phóng to ảnh. */
const FLIGHT_TIME = 2600;
const root = document.documentElement;
const journey = document.querySelector<HTMLElement>('[data-journey]');

if (journey) {
  /* ---------- Mở một chặng, đóng các chặng khác ---------- */
  const stops = [...journey.querySelectorAll<HTMLElement>('[data-stop]')];
  const doors = [...journey.querySelectorAll<HTMLButtonElement>('[data-open-stop]')];
  const open = (id?: string) => {
    for (const stop of stops) {
      const on = stop.dataset.stop === id;
      stop.toggleAttribute('data-open', on);
      const card = document.getElementById(`stop-${stop.dataset.stop}`);
      if (card) card.hidden = !on;
    }
    for (const door of doors) door.setAttribute(door.hasAttribute('aria-pressed') ? 'aria-pressed' : 'aria-expanded', String(door.dataset.openStop === id));
  };
  for (const door of doors) {
    door.addEventListener('click', () => {
      open(door.dataset.openStop);
      // Màn hình hẹp thì thẻ nằm dưới bản đồ, hoặc bị đẩy đi khi thẻ phía trên đóng lại: đưa nó vào tầm mắt
      stops.find((stop) => stop.dataset.stop === door.dataset.openStop)?.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'instant' : 'smooth' });
    });
  }

  /* ---------- Chuyến bay ---------- */
  const map = journey.querySelector<HTMLElement>('[data-map]');
  const route = journey.querySelector<SVGPathElement>('[data-route]');
  const trail = journey.querySelector<SVGPathElement>('[data-trail]');
  const plane = journey.querySelector<SVGGElement>('[data-plane]');
  const draw = (part: number) => {
    // Điện thoại không có bản đồ, ở đó máy bay nằm trên đường dọc và do CSS lo
    if (!map?.offsetWidth || !route || !trail || !plane) return;
    const length = route.getTotalLength();
    const spot = length * part;
    const [from, to] = [route.getPointAtLength(Math.max(0, spot - 1)), route.getPointAtLength(Math.min(length, spot + 1))];
    plane.setAttribute('transform', `translate(${((from.x + to.x) / 2).toFixed(1)} ${((from.y + to.y) / 2).toFixed(1)}) rotate(${((Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI).toFixed(1)})`);
    // Bay tới đâu nét đứt hiện tới đó
    trail.style.strokeDashoffset = String(1 - part);
  };
  const fly = () => {
    journey.toggleAttribute('data-flying', true);
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const part = calm.matches ? 1 : Math.min(1, (now - start) / FLIGHT_TIME);
      draw(0.5 - Math.cos(part * Math.PI) / 2);
      if (part < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (!calm.matches) {
    draw(0);
    let seen = false;
    // Lúc máy quay chưa vào trong màn hình thì cửa sổ này nằm khuất sau căn phòng, chưa ai thấy
    const ready = () => {
      if (!seen || (root.classList.contains('zoom') && !root.classList.contains('in'))) return;
      eye.disconnect();
      door.disconnect();
      fly();
    };
    const eye = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; ready(); }, { threshold: 0.4 });
    const door = new MutationObserver(ready);
    // Danh sách trên điện thoại dài hơn màn hình, nên ở đó canh theo chặng Tokyo
    eye.observe(map?.offsetWidth ? map : stops.find((stop) => stop.dataset.stop === 'tokyo') ?? journey);
    door.observe(root, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- Phóng to ảnh. Phím Esc do <dialog> tự lo ---------- */
  const box = journey.querySelector<HTMLDialogElement>('[data-lightbox]');
  const large = box?.querySelector('img');
  const caption = box?.querySelector('figcaption');
  if (box && large && caption) {
    for (const button of journey.querySelectorAll<HTMLButtonElement>('[data-photo]')) {
      button.addEventListener('click', () => {
        const small = button.querySelector('img');
        if (!small) return;
        large.src = small.src;
        large.alt = small.alt;
        caption.textContent = button.querySelector('span')?.textContent ?? '';
        box.showModal();
      });
    }
    box.querySelector('[data-close]')?.addEventListener('click', () => box.close());
    // Bấm ra ngoài ảnh cũng đóng
    box.addEventListener('click', (event) => { if (event.target === box) box.close(); });
  }
}

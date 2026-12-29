import { calm } from './calm';

/** Các cửa sổ: kéo, thu gọn, xếp lại. Kèm đồng hồ và ô soạn email. */
const windows = [...document.querySelectorAll<HTMLElement>('[data-win]')];
const tidy = document.querySelector<HTMLButtonElement>('[data-tidy]');
// Chỉ kéo được khi có chuột và màn hình rộng, để điện thoại vẫn cuộn bình thường
const roomy = matchMedia('(min-width: 64rem) and (hover: hover) and (pointer: fine)');
const setDrag = () => document.documentElement.classList.toggle('can-drag', roomy.matches);
setDrag();
roomy.addEventListener('change', () => { setDrag(); reset(); });

let top = 1;

function reset() {
  for (const win of windows) {
    win.style.translate = '';
    win.style.zIndex = '';
    win.dataset.x = win.dataset.y = '0';
  }
  if (tidy) tidy.hidden = true;
}
tidy?.addEventListener('click', reset);

for (const win of windows) {
  const bar = win.querySelector<HTMLElement>('.win-bar');
  const toggle = bar?.querySelector('button');
  toggle?.addEventListener('click', () => {
    const closed = win.toggleAttribute('data-closed');
    toggle.setAttribute('aria-expanded', String(!closed));
  });

  bar?.addEventListener('pointerdown', (event) => {
    if (!roomy.matches || event.button !== 0 || (event.target as Element).closest('button')) return;
    const startX = event.clientX - Number(win.dataset.x ?? 0);
    const startY = event.clientY - Number(win.dataset.y ?? 0);
    const box = win.getBoundingClientRect();
    const homeLeft = box.left - Number(win.dataset.x ?? 0);
    win.style.zIndex = String(++top);
    bar.setPointerCapture(event.pointerId);
    win.toggleAttribute('data-dragging', true);
    const reach = innerWidth - 120 - homeLeft;
    // Nội dung được thu nhỏ (--os-zoom), nên đổi quãng đường của chuột sang thước đo bên trong
    const zoom = win.currentCSSZoom ?? 1;

    const move = (e: PointerEvent) => {
      // Luôn chừa lại một phần thanh tiêu đề trong màn hình
      const x = Math.min(reach, Math.max(120 - box.width - homeLeft, e.clientX - startX));
      const y = e.clientY - startY;
      win.dataset.x = String(x);
      win.dataset.y = String(y);
      win.style.translate = `${x / zoom}px ${y / zoom}px`;
      if (tidy) tidy.hidden = false;
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('lostpointercapture', () => {
      bar.removeEventListener('pointermove', move);
      win.removeAttribute('data-dragging');
    }, { once: true });
  });
}

// Bấm menu tới cửa sổ đang thu gọn thì mở nó ra
document.querySelectorAll<HTMLAnchorElement>('.bar a[href^="#"]').forEach((link) =>
  link.addEventListener('click', () => {
    const win = document.querySelector<HTMLElement>(`${link.getAttribute('href')}[data-closed]`);
    win?.querySelector<HTMLButtonElement>('.win-bar button')?.click();
  }),
);

const clock = document.querySelector<HTMLElement>('[data-clock]');
if (clock) {
  const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: clock.dataset.clock });
  const tick = () => { clock.textContent = format.format(new Date()); };
  tick();
  setInterval(tick, 10_000);
}

const form = document.querySelector<HTMLFormElement>('[data-mail]');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const part = (name: string) => encodeURIComponent(String(data.get(name) ?? '').replace(/\r?\n/g, '\r\n'));
  location.href = `mailto:${form.dataset.mail}?subject=${part('subject')}&body=${part('body')}`;
});

const copy = document.querySelector<HTMLButtonElement>('[data-copy]');
const note = document.querySelector('[data-copy-status]');
if (copy) {
  const label = copy.textContent;
  let timer = 0;
  copy.addEventListener('click', async () => {
    let message = copy.dataset.done ?? '';
    try { await navigator.clipboard.writeText(copy.dataset.copy ?? ''); }
    catch { message = copy.dataset.failed ?? ''; }
    copy.textContent = message;
    if (note) note.textContent = message;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      copy.textContent = label;
      if (note) note.textContent = '';
    }, 2500);
  });
}


/* ---------- Xem ảnh dự án ---------- */
const viewer = document.querySelector<HTMLDialogElement>('[data-viewer]');
const large = viewer?.querySelector<HTMLImageElement>('[data-viewer-image]');
/** Bộ ảnh đang mở trong khung lớn, và việc cần làm khi đổi ảnh để khung nhỏ trên trang đi theo. */
let album: { images: HTMLImageElement[]; at: number; follow: (at: number) => void } | undefined;
const enlarge = (at: number) => {
  if (!viewer || !large || !album) return;
  const { images } = album;
  album.at = (at + images.length) % images.length;
  const image = images[album.at];
  large.src = image.src;
  large.alt = image.alt;
  viewer.querySelector('[data-viewer-caption]')!.textContent = image.alt;
  viewer.querySelector('[data-viewer-count]')!.textContent = `${album.at + 1}/${images.length}`;
  large.parentElement!.scrollLeft = 0;
  if (!viewer.open) viewer.showModal();
};
if (viewer) {
  viewer.querySelectorAll<HTMLButtonElement>('[data-viewer-step]').forEach((button) =>
    button.addEventListener('click', () => album && enlarge(album.at + Number(button.dataset.viewerStep))));
  viewer.querySelector('[data-viewer-close]')?.addEventListener('click', () => viewer.close());
  // Bấm ra ngoài ảnh cũng đóng. Phím Esc do <dialog> tự lo.
  viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', (event) => {
    const way = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!way || !album) return;
    event.preventDefault();
    enlarge(album.at + way);
  });
  viewer.addEventListener('close', () => album?.follow(album.at));
}
for (const shots of document.querySelectorAll<HTMLElement>('[data-shots]')) {
  const row = shots.querySelector<HTMLElement>('.shots-row');
  const count = shots.querySelector('[data-count]');
  const caption = shots.querySelector('[data-caption]');
  if (!row || !count) continue;
  const images = [...row.querySelectorAll('img')];
  const groups = [...shots.querySelectorAll<HTMLButtonElement>('[data-from]')];
  const total = images.length;
  const current = () => Math.round(row.scrollLeft / row.clientWidth);
  const show = (next: number) => {
    // Nhảy xa thì chuyển thẳng, khỏi lướt qua cả loạt ảnh ở giữa
    const far = Math.abs(next - current()) > 1;
    row.scrollTo({ left: next * row.clientWidth, behavior: far || calm.matches ? 'instant' : 'smooth' });
  };
  row.addEventListener('scroll', () => {
    const now = current();
    count.textContent = `${now + 1}/${total}`;
    if (caption) caption.textContent = images[now]?.alt ?? '';
    const active = groups.findLast((group) => Number(group.dataset.from) <= now);
    for (const group of groups) group.setAttribute('aria-pressed', String(group === active));
  }, { passive: true });
  shots.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((button) =>
    button.addEventListener('click', () => show((current() + Number(button.dataset.step) + total) % total)),
  );
  for (const group of groups) group.addEventListener('click', () => show(Number(group.dataset.from)));
  const zoom = (at: number) => {
    album = { images, at, follow: (now) => row.scrollTo({ left: now * row.clientWidth, behavior: 'instant' }) };
    enlarge(at);
  };
  shots.querySelector('[data-zoom]')?.addEventListener('click', () => zoom(current()));
  images.forEach((image, i) => image.addEventListener('click', () => zoom(i)));
}

export {};

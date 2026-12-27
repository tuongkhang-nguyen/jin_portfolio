import { calm } from './calm';

/** Bàn phím điều khiển trên bàn và nút sáng tối trên menu. */
const root = document.documentElement;
const press = (selector: string, on: boolean) =>
  document.querySelectorAll(selector).forEach((key) => key.setAttribute('aria-pressed', String(on)));

/* ---------- Ngày, đêm, hoặc theo giờ thật ---------- */
const showLight = () => {
  for (const light of ['day', 'night', 'auto']) press(`[data-light='${light}']`, root.dataset.light === light);
};
document.querySelectorAll<HTMLElement>('[data-light]').forEach((key) =>
  key.addEventListener('click', () => {
    let light = key.dataset.light!;
    if (light === 'toggle') light = root.dataset.theme === 'dark' ? 'day' : 'night';
    // Chỉ nhớ trong lần ghé thăm này, lần sau căn phòng lại theo giờ thật
    try { sessionStorage.setItem('light', light); } catch { /* chế độ riêng tư */ }
    window.paintRoom(light);
    showLight();
  }),
);
showLight();

// Đổi màu là tính lại cả trang, nên chỉ làm khi người xem đang nhìn căn phòng
setInterval(() => { if (!document.hidden && !root.classList.contains('in')) window.paintRoom(); }, 300_000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) window.paintRoom(); });

/* ---------- Hiệu ứng chuyển động ---------- */
const showMotion = () => press('[data-motion]', !calm.matches);
document.querySelector('[data-motion]')?.addEventListener('click', () => calm.choose(!calm.matches));
calm.addEventListener('change', showMotion);
showMotion();

/* ---------- Toàn màn hình ---------- */
const full = document.querySelector<HTMLButtonElement>('[data-full]');
if (full) {
  full.disabled = !document.fullscreenEnabled;
  full.addEventListener('click', () => {
    // Trình duyệt có thể từ chối, khi đó trang giữ nguyên
    (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => {});
  });
  document.addEventListener('fullscreenchange', () => press('[data-full]', !!document.fullscreenElement));
}

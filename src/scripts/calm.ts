/**
 * Người xem có muốn giảm chuyển động không. Mặc định theo cài đặt của máy, bấm phím "Hiệu ứng" thì theo người xem.
 * Base.astro gắn data-calm lên <html> trước khi trang được vẽ, CSS cũng dựa vào đó.
 */
const root = document.documentElement;
const system = matchMedia('(prefers-reduced-motion: reduce)');

class Calm extends EventTarget {
  get matches() {
    return root.hasAttribute('data-calm');
  }
  set(on: boolean) {
    if (on === this.matches) return;
    root.toggleAttribute('data-calm', on);
    this.dispatchEvent(new Event('change'));
  }
  /** Người xem tự chọn: nhớ cho cả những lần sau. */
  choose(on: boolean) {
    try { localStorage.setItem('motion', on ? 'off' : 'on'); } catch { /* chế độ riêng tư */ }
    this.set(on);
  }
}
export const calm = new Calm();

system.addEventListener('change', () => {
  let chosen = null;
  try { chosen = localStorage.getItem('motion'); } catch { /* chế độ riêng tư */ }
  if (!chosen) calm.set(system.matches);
});

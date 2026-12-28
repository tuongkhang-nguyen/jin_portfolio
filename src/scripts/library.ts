/** Tủ sách: lấy sách ra đọc, lật bìa và lọc sách. Phần mở, đóng nằm ở nook.ts. */
import { calm, frames, nook, settled } from './nook';

const dialog = document.querySelector<HTMLDialogElement>('[data-library-room]');

if (dialog) {
  const spines = [...dialog.querySelectorAll<HTMLButtonElement>('[data-spine]')];
  // Cùng thứ tự với sách trên kệ
  const pages = spines.map((spine) => dialog.querySelector<HTMLElement>(`[data-book="${spine.dataset.spine}"]`)!);
  /** Chữ trên bìa là phần vẽ tốn nhất, nên mỗi lần chỉ vẽ vài cuốn. */
  const inGroups = (list: HTMLElement[]) => Array.from({ length: Math.ceil(list.length / 3) }, (_, i) => list.slice(i * 3, i * 3 + 3));
  /** Chữ trên bìa có phông riêng, chỉ tải khi có người mở tủ. Chữ mẫu chỉ gồm chữ có dấu: dấu cách và chữ thường
   * có trong cả bộ chữ Nga, ký hiệu toán, dùng tới là trình duyệt tải luôn những bộ đó. */
  const loadFonts = () => Promise.all(['600 1em "Lora Variable"', '600 1em "Oswald Variable"', '800 1em "Playfair Display Variable"'].map((font) => document.fonts.load(font, 'áủđơư').catch(() => [])));
  const { openIfLinked } = nook({
    name: 'library',
    dialog,
    ready: loadFonts,
    parts: inGroups(spines.filter((spine) => !spine.closest('li')!.hidden)),
    escape: () => {
      if (reading >= 0) putBack();
      else if (search?.value) clearSearch();
      else return false;
      return true;
    },
    closed: () => tidyUp(),
  });

  /* ---------- Lấy sách ra đọc ---------- */
  const reader = dialog.querySelector<HTMLElement>('[data-reader]');
  const shelves = dialog.querySelector<HTMLElement>('[data-case]');
  let reading = -1;
  let busy = false;
  /** Tăng lên mỗi lần đóng tủ, để chuyển động đang dở biết mà dừng. */
  let visit = 0;
  const time = (value: number) => (calm.matches ? 0 : value);
  const smooth = 'cubic-bezier(0.35, 0, 0.2, 1)';

  /** Bìa lật mở hoặc khép lại. Khi khép, cuốn sách trượt về giữa. */
  const flip = (tome: HTMLElement, opening: boolean, duration: number) => {
    const cover = tome.querySelector<HTMLElement>('[data-cover]');
    const shift = getComputedStyle(tome).translate;
    const turns = [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }];
    const slides = [{ translate: '0 0' }, { translate: shift === 'none' ? '0 0' : shift }];
    const options = { duration: time(duration), easing: smooth, fill: 'both' } as const;
    return [cover?.animate(opening ? turns : turns.reverse(), options), tome.animate(opening ? slides : slides.reverse(), options)].filter((item) => !!item);
  };
  /** Sách bay từ kệ ra giữa màn hình, hoặc bay về đúng chỗ cũ. */
  const carry = (tome: HTMLElement, spine: HTMLElement, out: boolean) => {
    const home = spine.getBoundingClientRect();
    const spot = tome.parentElement!.getBoundingClientRect();
    const x = home.left + home.width / 2 - spot.left - spot.width / 2;
    const y = home.top + home.height / 2 - spot.top - spot.height / 2;
    const path = [
      { transform: `translate(${x}px, ${y}px) scale(${home.height / tome.offsetHeight})` },
      { transform: 'translate(0, 0) scale(1)' },
    ];
    return tome.animate(out ? path : path.reverse(), { duration: time(out ? 520 : 420), easing: smooth, fill: 'both' });
  };

  /** Đóng tủ giữa chừng: trả mọi thứ về kệ ngay. */
  function tidyUp() {
    visit++;
    dialog!.getAnimations({ subtree: true }).forEach((item) => item.cancel());
    pages.forEach((page) => { page.hidden = true; });
    spines.forEach((spine) => spine.removeAttribute('data-out'));
    if (reader) reader.hidden = true;
    if (shelves) shelves.inert = false;
    reading = -1;
    busy = false;
    if (search) search.value = '';
    // Lần mở sau lại bắt đầu từ vài cuốn nổi bật
    pick(start);
  }

  const take = async (index: number) => {
    if (busy || !reader || !shelves || reading === index) return;
    busy = true;
    const mine = visit;
    const tome = pages[index];
    const spine = spines[index];
    const first = reading < 0;
    if (!first) {
      // Đang đọc cuốn khác: khép lại, đổi sách tại chỗ
      const old = pages[reading];
      const closing = flip(old, false, 280);
      await settled(closing);
      if (mine !== visit) return;
      old.hidden = true;
      closing.forEach((item) => item.cancel());
      spines[reading].removeAttribute('data-out');
    }
    reading = index;
    reader.hidden = false;
    tome.hidden = false;
    shelves.inert = true;
    const shut = flip(tome, true, 1);
    shut.forEach((item) => { item.pause(); item.currentTime = 0; });
    const moves = first ? [carry(tome, spine, true), reader.animate({ backgroundColor: ['rgb(45 28 17 / 0)', 'rgb(45 28 17 / 0.72)'] }, { duration: time(400) })] : [];
    spine.toggleAttribute('data-out', true);
    await settled(moves);
    if (mine !== visit) return;
    shut.forEach((item) => item.cancel());
    const opening = flip(tome, true, first ? 560 : 420);
    moves.forEach((item) => item.cancel());
    tome.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
    await settled(opening);
    if (mine !== visit) return;
    opening.forEach((item) => item.cancel());
    busy = false;
  };

  const putBack = async () => {
    if (busy || reading < 0 || !reader || !shelves) return;
    busy = true;
    const mine = visit;
    const tome = pages[reading];
    const spine = spines[reading];
    // Lật qua nhiều cuốn rồi thì kệ có thể đã khuất, đưa cuốn này về tầm mắt trước
    spine.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    const closing = flip(tome, false, 320);
    await settled(closing);
    if (mine !== visit) return;
    const moves = [carry(tome, spine, false), reader.animate({ backgroundColor: ['rgb(45 28 17 / 0.72)', 'rgb(45 28 17 / 0)'] }, { duration: time(400), fill: 'both' })];
    await settled(moves);
    if (mine !== visit) return;
    spine.removeAttribute('data-out');
    tome.hidden = true;
    reader.hidden = true;
    [...closing, ...moves].forEach((item) => item.cancel());
    shelves.inert = false;
    reading = -1;
    busy = false;
    spine.focus({ preventScroll: true });
  };
  /** Chỉ đi qua những cuốn đang hiện trên kệ. */
  const shown = () => spines.filter((spine) => !spine.closest('li')?.hidden);
  const beside = (spine: HTMLButtonElement, step: number) => {
    const list = shown();
    return list[(list.indexOf(spine) + step + list.length) % list.length];
  };
  const turnTo = (step: number) => take(spines.indexOf(beside(spines[reading], step)));

  spines.forEach((spine, i) => spine.addEventListener('click', () => take(i)));
  reader?.addEventListener('click', (event) => {
    const target = event.target as Element;
    const step = target.closest<HTMLElement>('[data-turn]')?.dataset.turn;
    if (step) turnTo(Number(step));
    // Bấm nút cất, hoặc bấm ra ngoài cuốn sách
    else if (target.closest('[data-return]') || !target.closest('.tome, .tools')) putBack();
  });
  dialog.addEventListener('keydown', (event) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    if (reading >= 0) {
      event.preventDefault();
      turnTo(step);
    } else {
      const spine = document.activeElement as HTMLButtonElement;
      if (!spines.includes(spine)) return;
      event.preventDefault();
      beside(spine, step).focus();
    }
  });

  /* ---------- Tìm theo tên sách (cả hai ngôn ngữ) hoặc tác giả ---------- */
  const search = dialog.querySelector<HTMLInputElement>('[data-search]');
  const clear = dialog.querySelector<HTMLElement>('[data-clear]');
  const none = dialog.querySelector<HTMLElement>('[data-none]');
  const words = (text: string) => text.normalize('NFC').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  /** Bỏ dấu tiếng Việt: "Bố già" thành "bo gia". */
  const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  const items = [...dialog.querySelectorAll<HTMLElement>('[data-find]')].map((item) => {
    // Tên Việt và tên Anh tách riêng, để không ghép nhầm chữ của hai tên với nhau
    const names = item.dataset.find!.split('|').map((name) => ({ exact: words(name), loose: words(plain(name)) }));
    return { item, names };
  });
  /** Mỗi từ gõ vào phải là phần đầu của một từ trong tên. Gõ có dấu thì ưu tiên đúng dấu, không có cuốn nào mới bỏ dấu. */
  const matches = (query: string) => {
    const starts = (typed: string[], text: string[]) => typed.every((part) => text.some((word) => word.startsWith(part)));
    const exact = words(query);
    const loose = words(plain(query));
    if (!exact.length) return new Set<HTMLElement>();
    const joined = loose.join('');
    let hits = items.filter(({ names }) => names.some((name) => starts(exact, name.exact)));
    if (!hits.length || exact.join() === loose.join()) hits = items.filter(({ names }) => names.some((name) => starts(loose, name.loose) || (joined.length > 4 && name.loose.join('').includes(joined))));
    return new Set(hits.map((book) => book.item));
  };

  /* ---------- Lọc theo thể loại hoặc tác giả ---------- */
  const found = dialog.querySelector<HTMLElement>('[data-found]');
  const genres = [...dialog.querySelectorAll<HTMLElement>('[data-genre]')];
  const writers = [...dialog.querySelectorAll<HTMLElement>('[data-writer]')];

  let picking = 0;
  /** Giấu sách, chữ trên bìa cũng chưa phải dàn trang cho tới lượt nó hiện. */
  const veil = (spine: HTMLElement, on: boolean) => {
    spine.style.visibility = on ? 'hidden' : '';
    (spine.firstElementChild as HTMLElement).style.contentVisibility = on ? 'hidden' : '';
  };
  /** Mới mở tủ thì bày gì: các cuốn nổi bật, hoặc cả tủ nếu không đánh dấu cuốn nào. */
  const start = dialog.querySelector('[data-whole]') ? 'best' : '';
  /** Đang xem gì trước khi gõ tìm, để xóa chữ đi thì quay về. */
  let origin: [string, string] = [start, ''];
  /** genre là số thứ tự thể loại, 'best' là các cuốn nổi bật, để trống là cả tủ. */
  const pick = async (genre: string, writer = '', query = '') => {
    if (busy) return;
    const ticket = ++picking;
    const best = genre === 'best';
    const hits = query ? matches(query) : undefined;
    if (!query) {
      origin = [genre, writer];
      if (search) search.value = '';
    }
    if (clear) clear.hidden = !query;
    const before = new Set(shown());
    shelves?.toggleAttribute('data-few', best);
    dialog.querySelectorAll<HTMLElement>('[data-author]').forEach((item) => {
      item.hidden = hits ? !hits.has(item) : best ? item.dataset.favourite === undefined : (!!genre && item.dataset.shelf !== genre) || (!!writer && item.dataset.author !== writer);
    });
    genres.forEach((button) => button.setAttribute('aria-pressed', String(!query && !writer && button.dataset.genre === genre)));
    writers.forEach((button) => button.setAttribute('aria-pressed', String(!!writer && button.dataset.writer === writer)));
    const count = shown().length;
    if (none) none.hidden = count > 0;
    shelves?.querySelector<HTMLElement>('[data-row]')?.toggleAttribute('hidden', !count);
    if (found) found.textContent = query ? `“${query}”: ${count} ${count === 1 ? found.dataset.one : found.dataset.more}` : writer ? `${writer}: ${count} ${count === 1 ? found.dataset.one : found.dataset.more}` : (best ? found.dataset.best! : found.dataset.hint!);
    dialog.scrollTo({ top: 0, behavior: calm.matches ? 'instant' : 'smooth' });
    // Đang gõ thì không làm mờ kệ, kẻo mỗi chữ lại chớp một lần
    if (!query) shelves?.querySelector('[data-row]')?.animate({ opacity: [0, 1] }, { duration: time(320), easing: 'ease-out' });
    // Sách mới thêm hiện dần từng nhóm, để cả tủ không phải vẽ trong một khung hình
    spines.forEach((spine) => veil(spine, false));
    const added = inGroups(shown().filter((spine) => !before.has(spine)));
    added.flat().forEach((spine) => veil(spine, true));
    for (const group of added) {
      await frames();
      if (ticket !== picking) return;
      group.forEach((spine) => veil(spine, false));
    }
  };
  dialog.querySelector('[data-whole]')?.addEventListener('click', () => {
    pick('');
    // Nút vừa bấm biến mất, đưa con trỏ bàn phím sang bộ lọc
    genres.find((button) => !button.dataset.genre)?.focus({ preventScroll: true });
  });
  genres.forEach((button) => button.addEventListener('click', () => {
    pick(button.dataset.genre!);
    button.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }));
  const clearSearch = () => {
    pick(...origin);
    search?.focus({ preventScroll: true });
  };
  search?.addEventListener('input', () => {
    const query = search.value.trim();
    if (query) pick('', '', query);
    else pick(...origin);
  });
  // Enter: chuyển tới cuốn đầu tiên, trên điện thoại thì bàn phím cũng cất đi
  search?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    shown()[0]?.focus({ preventScroll: true });
  });
  clear?.addEventListener('click', clearSearch);
  // Bấm lại tác giả đang chọn thì hiện lại tất cả
  writers.forEach((button) => button.addEventListener('click', () => pick('', button.getAttribute('aria-pressed') === 'true' ? '' : button.dataset.writer)));

  openIfLinked();
}

export {};

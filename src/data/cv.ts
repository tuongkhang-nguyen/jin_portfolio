import { existsSync } from 'node:fs';
import type { Lang } from './types';

/** Nút tải CV tự hiện khi có file public/cv-vi.pdf hoặc public/cv-en.pdf. Thiếu một bản thì dùng bản kia. */
export const findCv = (lang: Lang) =>
  [lang, lang === 'vi' ? 'en' : 'vi'].map((code) => `cv-${code}.pdf`).find((file) => existsSync(`public/${file}`));

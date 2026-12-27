import { portfolio } from './portfolio';

/**
 * Dữ liệu mẫu là email hoặc link chứa "example.com".
 * Chạy `pnpm dev` thì hiện kèm nhãn "mẫu", khi build thì tự ẩn để không đăng nhầm.
 */
export const isSample = (value: string) => value.includes('example.com');
/** Tủ sách mẫu cũng chỉ hiện khi chạy pnpm dev. */
export const hasLibrary = import.meta.env.DEV || !portfolio.library.sample;

export const canShow = (value?: string): value is string => !!value && (import.meta.env.DEV || !isSample(value));

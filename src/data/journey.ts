import type { Text } from './types';

/**
 * BỐN CHẶNG TRÊN BẢN ĐỒ HÀNH TRÌNH, trong cửa sổ Về tôi.
 *
 * Thêm ảnh: bỏ file vào public/journey/ rồi thêm một dòng vào `photos` của chặng đó, ví dụ:
 *   { src: '/journey/tokyo-1.webp', alt: { en: '…', vi: '…' }, caption: { en: '…', vi: '…' } },
 * - alt: mô tả trong ảnh có gì, cho người dùng trình đọc màn hình.
 * - caption: dòng chữ viết trên ảnh polaroid.
 * Ảnh đầu tiên hiện trước. Tokyo đẹp nhất với 4 đến 6 ảnh, các chặng khác 1 đến 3 ảnh.
 * Chưa có ảnh, hoặc đường dẫn sai, thì chặng đó tự hiện hình vẽ sẵn (StopArt.astro).
 */
export interface Photo { src: string; alt: Text; caption: Text }
export interface Stop {
  id: 'hutech' | 'ivs' | 'tokyo' | 'now';
  period: Text;
  place: Text;
  text: Text;
  photos: Photo[];
}

const home: Text = { en: 'Ho Chi Minh City', vi: 'TP.HCM' };

export const journey: Stop[] = [
  {
    id: 'hutech',
    period: { en: '2020–2024', vi: '2020–2024' },
    place: home,
    text: { en: 'Studied IT at HUTECH', vi: 'Học Công nghệ thông tin tại HUTECH' },
    photos: [],
  },
  {
    id: 'ivs',
    period: { en: '2024', vi: '2024' },
    place: home,
    text: { en: 'From intern to full-time developer at IVS', vi: 'Từ thực tập sinh lên nhân viên chính thức tại IVS' },
    photos: [],
  },
  {
    id: 'tokyo',
    period: { en: 'Apr–Sep 2026', vi: '04–09/2026' },
    place: { en: 'Tokyo', vi: 'Tokyo' },
    text: { en: 'Six months onsite, working directly with the project team', vi: 'Sáu tháng onsite, làm việc trực tiếp với đội dự án' },
    photos: [],
  },
  {
    id: 'now',
    period: { en: 'Now', vi: 'Hiện tại' },
    place: home,
    text: { en: 'Ready for a new role', vi: 'Sẵn sàng cho vai trò mới' },
    photos: [],
  },
];

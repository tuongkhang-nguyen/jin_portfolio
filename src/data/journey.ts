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
    photos: [
      { src: '/journey/hutech.webp', alt: { en: 'On stage receiving a degree at the HUTECH 2024 graduation ceremony', vi: 'Nhận bằng trên sân khấu lễ tốt nghiệp HUTECH 2024' }, caption: { en: 'Graduation day, 2024', vi: 'Lễ tốt nghiệp 2024' } },
    ],
  },
  {
    id: 'ivs',
    period: { en: '2024', vi: '2024' },
    place: home,
    text: { en: 'From intern to full-time developer at IVS', vi: 'Từ thực tập sinh lên nhân viên chính thức tại IVS' },
    photos: [
      { src: '/journey/ivs.webp', alt: { en: 'Individual Systems logo with the words IVS Company Trip 2025', vi: 'Logo Individual Systems với dòng chữ IVS Company Trip 2025' }, caption: { en: 'IVS Company Trip 2025', vi: 'IVS Company Trip 2025' } },
    ],
  },
  {
    id: 'tokyo',
    period: { en: 'Apr–Sep 2026', vi: '04–09/2026' },
    place: { en: 'Tokyo', vi: 'Tokyo' },
    text: { en: 'Six months onsite, working directly with the project team', vi: 'Sáu tháng onsite, làm việc trực tiếp với đội dự án' },
    photos: [
      { src: '/journey/tokyo.webp', alt: { en: 'Group selfie on a Tokyo street lined with bright signs in the evening', vi: 'Ảnh tự chụp cả nhóm trên con phố Tokyo rực biển hiệu buổi tối' }, caption: { en: 'Onsite in Tokyo', vi: 'Onsite ở Tokyo' } },
    ],
  },
  {
    id: 'now',
    period: { en: 'Now', vi: 'Hiện tại' },
    place: home,
    text: { en: 'Ready for a new role', vi: 'Sẵn sàng cho vai trò mới' },
    photos: [
      { src: '/journey/now.webp', alt: { en: 'Leaning on a bridge railing with a camera in hand, under a blue sky', vi: 'Đứng tựa lan can cầu, tay cầm máy ảnh, dưới trời xanh' }, caption: { en: "Ready for what's next", vi: 'Sẵn sàng cho chặng tiếp theo' } },
    ],
  },
];

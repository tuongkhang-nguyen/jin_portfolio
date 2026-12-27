/**
 * Bìa sách: mỗi thể loại một màu trơn, tên sách to hết mức bìa cho phép.
 * Thêm sách mới vào portfolio.ts là có bìa ngay. Quá sáu thể loại thì màu lặp lại từ đầu.
 */
const colors = [
  { cover: '#a52a2a', ink: '#fff4dc' },
  { cover: '#1d5f8a', ink: '#fff4dc' },
  { cover: '#5b3f9e', ink: '#fff4dc' },
  { cover: '#f2bc3d', ink: '#26150b' },
  { cover: '#2b7552', ink: '#fff4dc' },
  { cover: '#e2dccb', ink: '#26150b' },
];

export const genreColor = (genre: number) => colors[genre % colors.length];

/** Bề ngang trung bình một chữ của Oswald, tính theo cỡ chữ. */
const LETTER = 0.49;

/** Cỡ chữ tên sách, theo phần trăm bề ngang bìa: từ dài nhất vừa một dòng, cả tên vừa phần trên của bìa. */
export const titleSize = (title: string) => {
  const longest = Math.max(...title.split(' ').map((word) => word.length));
  return Math.min(27, 82 / (longest * LETTER), Math.sqrt((82 * 74) / (title.length * LETTER * 1.42))).toFixed(1);
};

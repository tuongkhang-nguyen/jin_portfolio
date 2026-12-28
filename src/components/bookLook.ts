/**
 * Bìa sách: mỗi thể loại một màu trơn, tông nhạt, chữ sẫm cho dịu mắt.
 * Thêm sách mới vào portfolio.ts là có bìa ngay. Quá sáu thể loại thì màu lặp lại từ đầu.
 */
const colors = [
  { cover: '#dba898', ink: '#2f1f14' },
  { cover: '#a8c4d2', ink: '#2f1f14' },
  { cover: '#c3b6d8', ink: '#2f1f14' },
  { cover: '#ead29b', ink: '#2f1f14' },
  { cover: '#b2cbaf', ink: '#2f1f14' },
  { cover: '#ece3d0', ink: '#2f1f14' },
];

export const genreColor = (genre: number) => colors[genre % colors.length];

/** Bề ngang trung bình một chữ của Oswald, tính theo cỡ chữ. */
const LETTER = 0.49;

/** Cỡ chữ tên sách, theo phần trăm bề ngang bìa: từ dài nhất vừa một dòng, cả tên vừa phần trên của bìa. */
export const titleSize = (title: string) => {
  const longest = Math.max(...title.split(' ').map((word) => word.length));
  return Math.min(21, 82 / (longest * LETTER), Math.sqrt((82 * 74) / (title.length * LETTER * 1.42))).toFixed(1);
};

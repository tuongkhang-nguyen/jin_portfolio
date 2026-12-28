export type Lang = 'vi' | 'en';

/** Nội dung có hai ngôn ngữ. */
export type Text = Record<Lang, string>;

export interface Portfolio {
  name: string;
  /** Câu chào lớn ở căn phòng. */
  greeting: Text;
  role: Text;
  summary: Text;
  location: Text;
  timeZone: string;
  availability: Text;
  /** Một câu nói bạn làm gì, hiện ngay dưới câu chào. */
  tagline: Text;
  /** Giới thiệu ngắn ở căn phòng, mỗi phần tử là một đoạn. Hai đoạn ngắn là vừa chỗ. */
  pitch: Text[];
  /** Bốn dòng trên màn hình máy tính, là điều nhà tuyển dụng cần biết trước. `value` tối đa 17 ký tự. */
  facts: { label: Text; value: Text }[];
  email: string;
  links: { label: string; url: string }[];
  /** Đồ vật riêng của bạn trong căn phòng. */
  room: {
    /** Ảnh của bạn trong khung để bàn, ví dụ '/toi.jpg' (file nằm ở public/toi.jpg). Bỏ trống thì hiện dấu chân mèo. */
    photo: string;
    /** Hai khung trên kệ sách. Có image thì hiện ảnh, không thì vẽ áo đấu theo tên, số và màu. */
    idols: { name: string; number?: string; colors: [shirt: string, accent: string]; stripes?: boolean; image?: string }[];
    /** Chữ trên hai gáy sách dày trong tủ, nên là thể loại bạn thích nhất. */
    books: Text[];
  };
  /** Tủ sách. sample: true thì chỉ hiện khi chạy pnpm dev. */
  library: {
    sample?: boolean;
    /** Tác giả yêu thích ở kệ dưới. photo là ảnh trong thư mục public, vuông hoặc dọc. Bỏ trống thì hiện chữ cái đầu của tên. late: true là đã mất, ảnh hiện đen trắng. */
    authors: { name: string; photo?: string; late?: boolean }[];
    shelves: {
      name: Text;
      books: {
        title: string | Text;
        author: string;
        year?: number;
        /** Cuốn thích nhất: đứng đầu thể loại của nó. */
        favourite?: boolean;
        /** Giới thiệu ngắn nội dung sách, 2-3 câu, không lộ kết. Hiện ở trang bên trong khi mở sách. */
        note?: Text;
      }[];
    }[];
  };
  about: { paragraphs: Text[]; facts: { value: Text; label: Text }[] };
  /** main: true là kỹ năng dùng trong công việc ở công ty, được tô sáng trong cửa sổ Kỹ năng. */
  skills: { group: Text; items: { name: string; main?: boolean }[] }[];
  /** Cửa sổ Thích nghi: mỗi ý một việc đã làm thật. */
  adapt: { items: { title: Text; text: Text }[]; open: Text };
  /** Cửa sổ Cách tôi làm việc: các bước theo thứ tự. */
  approach: { title: Text; text: Text }[];
  /** Cửa sổ Ngoài giờ làm. */
  /** nook: thêm link mở tủ sách hoặc góc thể thao. */
  offwork: { title: Text; text: Text; nook?: 'library' | 'sports' }[];
  experience: {
    company: Text;
    role: Text;
    /** Định dạng YYYY-MM. */
    start: string;
    /** null nghĩa là đang làm. */
    end: string | null;
    points: Text[];
    tech: string[];
  }[];
  education: { school: Text; degree: Text; period: string }[];
  languages: { name: Text; level: Text }[];
  /** Dự án làm ở công ty. Đặt tên theo nội dung công việc, không ghi tên khách hàng hay mã nội bộ. */
  companyProjects: {
    name: Text;
    /** Định dạng YYYY-MM. Trùng nhau thì chỉ hiện một tháng, end là null nghĩa là đang làm. */
    start: string;
    end: string | null;
    description: Text;
    points: Text[];
    /** Số người trong nhóm. */
    team: number;
    tech: string[];
  }[];
  /** Dự án cá nhân. */
  projects: {
    name: Text;
    description: Text;
    /** Vài điểm nổi bật, mỗi điểm một câu ngắn. */
    points?: Text[];
    /** Điều bạn học được khi làm dự án, một câu. */
    learned?: Text;
    role: Text;
    tech: string[];
    /** Ảnh trong thư mục public, tỉ lệ 16:9. Bỏ trống thì dùng hình vẽ sẵn. */
    images?: { src: string; alt: Text; /** Đặt ở ảnh đầu tiên của mỗi nhóm, tạo thành nút nhảy tới nhóm đó. */ group?: Text }[];
    /** Còn đang phát triển tiếp: hiện nhãn trên thanh tiêu đề. Xong thì xóa dòng này. */
    ongoing?: boolean;
    /** Thẻ rộng cả hàng, cho ảnh chụp cả màn hình máy tính. Dự án đầu tiên và dự án lẻ cặp tự rộng cả hàng. */
    wide?: boolean;
    sketch: 'web' | 'mobile' | 'api' | 'chat' | 'board' | 'classroom' | 'approval';
    demo?: string;
    source?: string;
  }[];
}

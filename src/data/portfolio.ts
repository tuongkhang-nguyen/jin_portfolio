import type { Portfolio } from './types';

/**
 * TOÀN BỘ THÔNG TIN CÁ NHÂN NẰM Ở FILE NÀY.
 * vi: tiếng Việt, en: tiếng Anh.
 * Không ghi tên khách hàng, đối tác hay hệ thống nội bộ của công ty.
 */
export const portfolio: Portfolio = {
  name: 'Khang Nguyen',
  greeting: { en: 'Hi, I’m Khang', vi: 'Chào, tôi là Khang' },
  role: { en: 'Backend / Full-stack Developer', vi: 'Lập trình viên Backend / Full-stack' },
  summary: {
    en: 'Software developer with 2+ years in enterprise Java, building full-stack products with Spring Boot and React. Learns new technology by shipping with it. Open to new roles.',
    vi: 'Lập trình viên hơn 2 năm kinh nghiệm phần mềm doanh nghiệp với Java, tự xây sản phẩm full-stack bằng Spring Boot và React. Học công nghệ mới bằng cách làm ra sản phẩm. Sẵn sàng cho công việc mới.',
  },
  location: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
  timeZone: 'Asia/Ho_Chi_Minh',
  availability: { en: 'Open to new roles', vi: 'Sẵn sàng cho công việc mới' },
  pitch: {
    en: 'I build backend systems and web apps with Java, Spring Boot and React. I enjoy working in a team, learn fast and see things through.',
    vi: 'Tôi xây dựng hệ thống backend và ứng dụng web bằng Java, Spring Boot và React. Tôi thích làm việc cùng đội, học nhanh và làm đến nơi đến chốn.',
  },
  facts: [
    { label: { en: 'Backend', vi: 'Backend' }, value: { en: 'Java, Spring Boot', vi: 'Java, Spring Boot' } },
    { label: { en: 'Full-stack', vi: 'Full-stack' }, value: { en: 'React, PostgreSQL', vi: 'React, PostgreSQL' } },
    { label: { en: 'Experience', vi: 'Kinh nghiệm' }, value: { en: '2+ years', vi: 'Hơn 2 năm' } },
    { label: { en: 'Onsite in Japan', vi: 'Onsite tại Nhật' }, value: { en: '6 months, Tokyo', vi: '6 tháng, Tokyo' } },
  ],
  // MẪU: email và link chứa example.com chỉ hiện khi chạy pnpm dev, bản build tự ẩn. Thay bằng thông tin thật là hiện.
  email: 'tuongkhangit@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/tuongkhang-nguyen' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nguyentuongkhang/' },
  ],

  room: {
    photo: '',
    idols: [
      { name: 'MESSI', number: '10', colors: ['#fff8ea', '#7cc4ea'], stripes: true },
      { name: 'FAKER', colors: ['#1b1626', '#d63d2a'] },
    ],
    books: [{ en: 'Detective', vi: 'Trinh thám' }, { en: 'Novels', vi: 'Tiểu thuyết' }],
  },

  /**
   * Tủ sách, mở bằng cách bấm chồng sách trong phòng.
   * VẪN LÀ SÁCH MẪU, đang được hiện trên trang online trong lúc chờ thay bằng sách thật.
   * Muốn tạm ẩn thì đổi sample thành true, khi đó tủ sách chỉ hiện khi chạy pnpm dev.
   * Chỉ bắt buộc title và author. title có thể viết một chuỗi nếu hai ngôn ngữ dùng chung tên.
   */
  library: {
    sample: false,
    // Ảnh từ Wikimedia Commons, thuộc phạm vi công cộng hoặc CC0. Nguồn từng ảnh ghi trong README.
    authors: [
      { name: 'Arthur Conan Doyle', photo: '/authors/doyle.webp' },
      { name: 'Agatha Christie', photo: '/authors/christie.webp' },
      { name: 'Mario Puzo', photo: '/authors/puzo.webp' },
      { name: 'Haruki Murakami', photo: '/authors/murakami.webp' },
      { name: 'Harper Lee', photo: '/authors/lee.webp' },
      { name: 'Antoine de Saint-Exupéry', photo: '/authors/saint-exupery.webp' },
      { name: 'F. Scott Fitzgerald', photo: '/authors/fitzgerald.webp' },
    ],
    shelves: [
      {
        name: { en: 'Detective', vi: 'Trinh thám' },
        books: [
          {
            title: { en: 'The Hound of the Baskervilles', vi: 'Con chó săn của dòng họ Baskerville' },
            author: 'Arthur Conan Doyle',
            year: 1902,
            favourite: true,
            note: { en: 'Sherlock Holmes looks into a family curse and a giant hound on the Devon moors.', vi: 'Sherlock Holmes điều tra lời nguyền của một dòng họ và con chó khổng lồ trên đồng hoang Devon.' },
          },
          {
            title: { en: 'And Then There Were None', vi: 'Và rồi chẳng còn ai' },
            author: 'Agatha Christie',
            year: 1939,
            note: { en: 'Ten strangers are invited to an island, then start to die one by one.', vi: 'Mười người lạ được mời ra một hòn đảo, rồi lần lượt mất mạng.' },
          },
          {
            title: { en: 'Murder on the Orient Express', vi: 'Án mạng trên chuyến tàu tốc hành Phương Đông' },
            author: 'Agatha Christie',
            year: 1934,
            note: { en: 'A passenger is killed on a train stuck in the snow, and Hercule Poirot questions everyone on board.', vi: 'Một hành khách bị giết trên chuyến tàu kẹt giữa tuyết, và Hercule Poirot phải hỏi từng người trên tàu.' },
          },
          {
            title: { en: 'The Devotion of Suspect X', vi: 'Phía sau nghi can X' },
            author: 'Keigo Higashino',
            year: 2005,
            favourite: true,
            note: { en: 'A maths genius builds an alibi for his neighbour, and an old friend tries to take it apart.', vi: 'Một thiên tài toán học dựng chứng cứ ngoại phạm cho cô hàng xóm, còn người bạn cũ tìm cách tháo gỡ nó.' },
          },
          {
            title: { en: 'Journey Under the Midnight Sun', vi: 'Bạch dạ hành' },
            author: 'Keigo Higashino',
            year: 1999,
            note: { en: 'A murder in Osaka ties a boy and a girl together for nearly twenty years.', vi: 'Một vụ án mạng ở Osaka buộc hai đứa trẻ vào nhau suốt gần hai mươi năm sau.' },
          },
          {
            title: { en: 'The Silence of the Lambs', vi: 'Sự im lặng của bầy cừu' },
            author: 'Thomas Harris',
            year: 1988,
            note: { en: 'An FBI trainee asks an imprisoned killer to help her catch another one.', vi: 'Một học viên FBI tìm đến kẻ sát nhân đang bị giam để bắt một kẻ khác.' },
          },
          { title: { en: 'A Study in Scarlet', vi: 'Chiếc nhẫn tình cờ' }, author: 'Arthur Conan Doyle', year: 1887 },
          { title: { en: 'Death on the Nile', vi: 'Án mạng trên sông Nile' }, author: 'Agatha Christie', year: 1937 },
          { title: { en: 'The Murder of Roger Ackroyd', vi: 'Vụ ám sát ông Roger Ackroyd' }, author: 'Agatha Christie', year: 1926 },
          { title: { en: 'Malice', vi: 'Ác ý' }, author: 'Keigo Higashino', year: 1996 },
          { title: { en: 'The Da Vinci Code', vi: 'Mật mã Da Vinci' }, author: 'Dan Brown', year: 2003 },
          { title: { en: 'The Girl with the Dragon Tattoo', vi: 'Cô gái có hình xăm rồng' }, author: 'Stieg Larsson', year: 2005 },
        ],
      },
      {
        name: { en: 'Novels', vi: 'Tiểu thuyết' },
        books: [
          {
            title: { en: 'The Godfather', vi: 'Bố già' },
            author: 'Mario Puzo',
            year: 1969,
            note: { en: 'The Corleone family fights to keep its power, and its youngest son is drawn into the business.', vi: 'Gia đình Corleone giành giữ quyền lực, và cậu con trai út bị cuốn vào công việc của gia đình.' },
          },
          {
            title: { en: 'The Alchemist', vi: 'Nhà giả kim' },
            author: 'Paulo Coelho',
            year: 1988,
            note: { en: 'A shepherd from Andalusia crosses the desert to find a treasure he saw in a dream.', vi: 'Một cậu chăn cừu xứ Andalusia băng qua sa mạc để tìm kho báu từng thấy trong mơ.' },
          },
          {
            title: { en: 'Norwegian Wood', vi: 'Rừng Na Uy' },
            author: 'Haruki Murakami',
            year: 1987,
            favourite: true,
            note: { en: 'A song takes Toru Watanabe back to his student years in Tokyo.', vi: 'Một bài hát đưa Toru Watanabe trở về những năm sinh viên ở Tokyo.' },
          },
          {
            title: { en: 'To Kill a Mockingbird', vi: 'Giết con chim nhại' },
            author: 'Harper Lee',
            year: 1960,
            note: { en: 'Scout watches her father defend an innocent man in a small Alabama town.', vi: 'Cô bé Scout dõi theo cha mình bào chữa cho một người vô tội ở thị trấn nhỏ vùng Alabama.' },
          },
          {
            title: { en: 'The Little Prince', vi: 'Hoàng tử bé' },
            author: 'Antoine de Saint-Exupéry',
            year: 1943,
            favourite: true,
            note: { en: 'A pilot stranded in the Sahara meets a boy from a very small planet.', vi: 'Một phi công gặp nạn giữa Sahara và gặp cậu bé đến từ một hành tinh tí hon.' },
          },
          {
            title: { en: 'The Great Gatsby', vi: 'Đại gia Gatsby' },
            author: 'F. Scott Fitzgerald',
            year: 1925,
            note: { en: 'Jay Gatsby throws grand parties on Long Island, hoping one woman will come.', vi: 'Jay Gatsby mở những bữa tiệc xa hoa ở Long Island, mong một người phụ nữ sẽ đến.' },
          },
          { title: { en: 'The Old Man and the Sea', vi: 'Ông già và biển cả' }, author: 'Ernest Hemingway', year: 1952 },
          { title: { en: 'Kafka on the Shore', vi: 'Kafka bên bờ biển' }, author: 'Haruki Murakami', year: 2002 },
          { title: { en: 'The Catcher in the Rye', vi: 'Bắt trẻ đồng xanh' }, author: 'J. D. Salinger', year: 1951 },
          { title: { en: 'One Hundred Years of Solitude', vi: 'Trăm năm cô đơn' }, author: 'Gabriel García Márquez', year: 1967 },
        ],
      },
      {
        name: { en: 'Sci-fi & fantasy', vi: 'Viễn tưởng' },
        books: [
          { title: { en: 'Harry Potter and the Philosopher’s Stone', vi: 'Harry Potter và hòn đá phù thủy' }, author: 'J. K. Rowling', year: 1997, favourite: true },
          { title: { en: 'The Hobbit', vi: 'Anh chàng Hobbit' }, author: 'J. R. R. Tolkien', year: 1937 },
          { title: { en: 'Dune', vi: 'Xứ Cát' }, author: 'Frank Herbert', year: 1965 },
          { title: { en: 'The Three-Body Problem', vi: 'Tam thể' }, author: 'Liu Cixin', year: 2008 },
          { title: { en: 'Nineteen Eighty-Four', vi: '1984' }, author: 'George Orwell', year: 1949 },
          { title: { en: 'Twenty Thousand Leagues Under the Sea', vi: 'Hai vạn dặm dưới đáy biển' }, author: 'Jules Verne', year: 1870 },
        ],
      },
      {
        name: { en: 'Vietnamese', vi: 'Văn học Việt' },
        books: [
          { title: 'Số đỏ', author: 'Vũ Trọng Phụng', year: 1936 },
          { title: 'Dế Mèn phiêu lưu ký', author: 'Tô Hoài', year: 1941 },
          { title: 'Chí Phèo', author: 'Nam Cao', year: 1941 },
          { title: 'Nỗi buồn chiến tranh', author: 'Bảo Ninh', year: 1990 },
          { title: 'Mắt biếc', author: 'Nguyễn Nhật Ánh', year: 1990, favourite: true },
          { title: 'Đất rừng phương Nam', author: 'Đoàn Giỏi', year: 1957 },
        ],
      },
    ],
  },

  about: {
    paragraphs: [
      {
        en: 'I’m a software developer in Ho Chi Minh City. For more than two years I have built enterprise software for the Japanese market, mostly with Java and the Intra-mart platform, including six months onsite in Tokyo.',
        vi: 'Tôi là lập trình viên tại TP. Hồ Chí Minh. Hơn hai năm qua tôi làm phần mềm doanh nghiệp cho thị trường Nhật, chủ yếu với Java và nền tảng Intra-mart, trong đó có sáu tháng làm việc tại Tokyo.',
      },
      {
        en: 'Outside work I build products of my own: an online English classroom, a finance bot in Telegram, a platform for office approvals. That is how I learned Spring Boot, React and Cloudflare, and how I practise what surrounds the code: deciding what to build, designing the data, testing and fixing what breaks.',
        vi: 'Ngoài giờ làm, tôi tự xây sản phẩm riêng: lớp học tiếng Anh trực tuyến, bot tài chính trong Telegram, nền tảng duyệt đơn từ văn phòng. Nhờ vậy tôi học được Spring Boot, React, Cloudflare và cả những việc quanh code: chọn làm gì trước, thiết kế dữ liệu, kiểm thử và sửa lỗi.',
      },
      {
        en: 'I’m looking for a team where I can take on more of the product, from the backend to the interface, and keep learning along the way.',
        vi: 'Tôi đang tìm một đội ngũ để được đảm nhận nhiều phần hơn của sản phẩm, từ máy chủ đến giao diện, và tiếp tục học hỏi.',
      },
    ],
    facts: [
      { value: { en: '2+ years', vi: '2+ năm' }, label: { en: 'in enterprise software', vi: 'phần mềm doanh nghiệp' } },
      { value: { en: '6 months', vi: '6 tháng' }, label: { en: 'onsite in Tokyo', vi: 'làm việc tại Tokyo' } },
      { value: { en: '4 projects', vi: '4 dự án' }, label: { en: 'of my own', vi: 'tự xây dựng' } },
    ],
  },

  skills: [
    {
      group: { en: 'Backend', vi: 'Máy chủ' },
      items: [{ name: 'Java', main: true }, { name: 'Spring Boot' }, { name: 'Spring Security' }, { name: 'MyBatis' }, { name: 'REST API' }, { name: 'WebSocket' }],
    },
    {
      group: { en: 'Frontend', vi: 'Giao diện' },
      items: [{ name: 'React' }, { name: 'JavaScript' }, { name: 'TypeScript' }, { name: 'HTML & CSS' }],
    },
    {
      group: { en: 'Data', vi: 'Dữ liệu' },
      items: [{ name: 'SQL' }, { name: 'PostgreSQL' }, { name: 'MySQL' }],
    },
    {
      group: { en: 'Platforms', vi: 'Nền tảng' },
      items: [{ name: 'Intra-mart', main: true }, { name: 'Git', main: true }, { name: 'Cloudflare Workers' }, { name: 'Supabase' }, { name: 'AWS EC2, S3' }],
    },
  ],

  adapt: {
    items: [
      {
        title: { en: 'New technology', vi: 'Công nghệ mới' },
        text: {
          en: 'My day job is Java and Intra-mart. I picked up React, WebSocket and Cloudflare Workers on my own, by building MeYu, Jin and JinFlow with them.',
          vi: 'Công việc chính của tôi là Java và Intra-mart. React, WebSocket và Cloudflare Workers là tôi tự học, bằng cách dùng chúng để xây MeYu, Jin và JinFlow.',
        },
      },
      {
        title: { en: 'New codebases', vi: 'Dự án mới' },
        text: {
          en: 'I have joined 5–6 enterprise projects at IVS, from maintenance and new features to an upgrade from Java 8 to Java 21.',
          vi: 'Tôi đã tham gia 5–6 dự án doanh nghiệp tại IVS, từ bảo trì, làm tính năng mới đến nâng cấp Java 8 lên Java 21.',
        },
      },
      {
        title: { en: 'New teams', vi: 'Môi trường mới' },
        text: {
          en: 'I worked onsite in Tokyo for six months, in a team from several companies, using Japanese design documents.',
          vi: 'Tôi làm việc sáu tháng tại Tokyo, trong nhóm gồm nhiều công ty, với tài liệu thiết kế tiếng Nhật.',
        },
      },
      {
        title: { en: 'New responsibilities', vi: 'Vai trò mới' },
        text: {
          en: 'On FlowTrack, my own project, I also took on testing, project leadership and project management.',
          vi: 'Ở dự án cá nhân FlowTrack, ngoài lập trình tôi còn đảm nhận kiểm thử, dẫn dắt và quản lý dự án.',
        },
      },
    ],
    open: {
      en: 'I’m ready to join as a backend, full-stack or software developer, in any industry, including teams whose stack is new to me.',
      vi: 'Tôi sẵn sàng tham gia ở vị trí backend, full-stack hoặc kỹ sư phần mềm, trong mọi lĩnh vực, kể cả khi nhóm dùng công nghệ tôi chưa từng làm.',
    },
  },

  approach: [
    {
      title: { en: 'Understand the problem', vi: 'Hiểu bài toán' },
      text: {
        en: 'I read the documents and the existing code first, then ask questions until the requirement is clear.',
        vi: 'Tôi đọc tài liệu và code hiện có trước, rồi hỏi cho đến khi yêu cầu thật rõ.',
      },
    },
    {
      title: { en: 'Plan the data and the flow', vi: 'Phác dữ liệu và luồng xử lý' },
      text: {
        en: 'I work out what is stored and what happens at each step before I write code.',
        vi: 'Tôi xác định cần lưu gì và mỗi bước diễn ra thế nào trước khi viết code.',
      },
    },
    {
      title: { en: 'Build in small parts', vi: 'Làm từng phần nhỏ' },
      text: {
        en: 'Each part can be checked on its own, reused and changed later without breaking the rest.',
        vi: 'Mỗi phần kiểm tra được riêng, dùng lại được và sửa sau này mà không làm hỏng phần khác.',
      },
    },
    {
      title: { en: 'Test, then find the real cause', vi: 'Kiểm thử và tìm đúng nguyên nhân' },
      text: {
        en: 'I run unit and integration tests. When something fails, I trace it to the cause before I fix it.',
        vi: 'Tôi chạy kiểm thử đơn vị và tích hợp. Khi có lỗi, tôi truy ra nguyên nhân rồi mới sửa.',
      },
    },
    {
      title: { en: 'Keep improving', vi: 'Tiếp tục cải thiện' },
      text: {
        en: 'Once it works, I automate the steps that repeat and tidy up what slowed me down.',
        vi: 'Khi đã chạy được, tôi tự động hóa các bước lặp lại và dọn những chỗ từng làm mình chậm.',
      },
    },
  ],

  offwork: [
    { title: { en: 'Sport', vi: 'Thể thao' }, text: { en: 'I play and follow chess, boxing, football and badminton regularly, and I’m happy to try others.', vi: 'Tôi chơi và theo dõi thường xuyên cờ vua, boxing, bóng đá và cầu lông, và sẵn sàng thử thêm môn khác.' }, nook: 'sports' },
    { title: { en: 'Football', vi: 'Bóng đá' }, text: { en: 'Messi. His number 10 sits on my shelf at the top of this page.', vi: 'Messi. Áo số 10 của anh nằm trên kệ, ở ngay đầu trang này.' } },
    { title: { en: 'Esports', vi: 'Thể thao điện tử' }, text: { en: 'Faker. He has the frame next to Messi’s.', vi: 'Faker. Áo của anh ở khung bên cạnh Messi.' } },
    { title: { en: 'Books', vi: 'Sách' }, text: { en: 'Detective stories and novels.', vi: 'Truyện trinh thám và tiểu thuyết.' }, nook: 'library' },
    { title: { en: 'On the desk', vi: 'Trên bàn' }, text: { en: 'Trà tắc, Vietnamese iced kumquat tea.', vi: 'Một ly trà tắc nhiều đá.' } },
  ],

  experience: [
    {
      company: { en: 'Individual Systems Vietnam (IVS)', vi: 'Individual Systems Vietnam (IVS)' },
      role: { en: 'Software Developer', vi: 'Lập trình viên phần mềm' },
      start: '2024-06',
      end: null,
      points: [
        {
          en: 'Build and maintain enterprise applications for the Japanese market: screens, business logic and approval workflows.',
          vi: 'Xây dựng và bảo trì ứng dụng doanh nghiệp cho thị trường Nhật: màn hình, logic nghiệp vụ và quy trình phê duyệt.',
        },
        {
          en: 'Took part in upgrading a Java system from Java 8 to Java 21.',
          vi: 'Tham gia nâng cấp một hệ thống Java từ phiên bản 8 lên 21.',
        },
        {
          en: 'Read Japanese design documents, clarify requirements with Japanese stakeholders and trace defects to their root cause.',
          vi: 'Đọc tài liệu thiết kế tiếng Nhật, làm rõ yêu cầu với phía Nhật và truy tìm nguyên nhân gốc của lỗi.',
        },
        {
          en: 'Started as an intern in February 2024 and moved to a full-time role in June 2024.',
          vi: 'Bắt đầu là thực tập sinh từ tháng 2/2024, trở thành nhân viên chính thức từ tháng 6/2024.',
        },
      ],
      tech: ['Java', 'Intra-mart', 'JavaScript'],
    },
    {
      company: { en: 'Tokyo, Japan', vi: 'Tokyo, Nhật Bản' },
      role: { en: 'Onsite Software Developer', vi: 'Lập trình viên onsite' },
      start: '2026-04',
      end: '2026-09',
      points: [
        {
          en: 'Developed screens and application logic for an enterprise workflow system, in a project team from several companies.',
          vi: 'Phát triển màn hình và logic cho một hệ thống quy trình doanh nghiệp, trong nhóm dự án gồm nhiều công ty.',
        },
        {
          en: 'Worked directly with stakeholders on technical questions, testing and defect analysis.',
          vi: 'Trao đổi trực tiếp với các bên về vấn đề kỹ thuật, kiểm thử và phân tích lỗi.',
        },
        {
          en: 'Learned how Japanese enterprise projects are planned, reviewed and delivered.',
          vi: 'Hiểu cách một dự án doanh nghiệp Nhật được lên kế hoạch, rà soát và bàn giao.',
        },
      ],
      tech: ['Intra-mart BloomMaker', 'Logic Designer'],
    },
  ],

  education: [
    {
      school: { en: 'Ho Chi Minh City University of Technology (HUTECH)', vi: 'Đại học Công nghệ TP.HCM (HUTECH)' },
      degree: { en: 'Engineering Degree in Information Technology, GPA 3.4/4.0', vi: 'Kỹ sư Công nghệ thông tin, GPA 3.4/4.0' },
      period: '2020 – 2024',
    },
  ],
  languages: [
    { name: { en: 'English', vi: 'Tiếng Anh' }, level: { en: 'TOEIC 795/990 (August 2024)', vi: 'TOEIC 795/990 (tháng 8/2024)' } },
    { name: { en: 'Japanese', vi: 'Tiếng Nhật' }, level: { en: 'Self-studying at around JLPT N4 level, aiming for N3 in 2027', vi: 'Đang tự học, khoảng trình độ JLPT N4, mục tiêu N3 trong năm 2027' } },
  ],

  /** Dự án công ty: đặt tên theo nội dung công việc, không ghi mã nội bộ hay tên khách hàng. */
  companyProjects: [
    {
      name: { en: 'Judicial and court system, onsite in Tokyo', vi: 'Hệ thống tư pháp và tòa án, onsite tại Tokyo' },
      start: '2026-04',
      end: '2026-09',
      description: { en: 'A judicial and court management system for Japan, built on the Intra-mart low-code platform.', vi: 'Hệ thống quản lý tư pháp và tòa án của Nhật, xây trên nền tảng low-code Intra-mart.' },
      points: [
        { en: 'Built and changed business screens with BloomMaker.', vi: 'Làm mới và chỉnh sửa màn hình nghiệp vụ bằng BloomMaker.' },
        { en: 'Implemented and maintained business logic with Logic Designer.', vi: 'Viết và bảo trì logic nghiệp vụ bằng Logic Designer.' },
        { en: 'Wrote and ran unit and integration tests.', vi: 'Viết và chạy kiểm thử đơn vị, kiểm thử tích hợp.' },
      ],
      team: 11,
      tech: ['Intra-mart', 'BloomMaker', 'Logic Designer', 'JavaScript'],
    },
    {
      name: { en: 'Material management system', vi: 'Hệ thống quản lý vật tư' },
      start: '2025-03',
      end: '2026-03',
      description: { en: 'Development and maintenance of a material management system on Intra-mart.', vi: 'Phát triển và bảo trì hệ thống quản lý vật tư trên Intra-mart.' },
      points: [
        { en: 'Built and changed screens with BloomMaker, and business logic with Logic Designer.', vi: 'Làm và chỉnh sửa màn hình bằng BloomMaker, logic nghiệp vụ bằng Logic Designer.' },
        { en: 'Developed features with JavaScript and the Intra-mart Script Development Model.', vi: 'Phát triển tính năng bằng JavaScript và Script Development Model của Intra-mart.' },
        { en: 'Wrote and ran unit tests, then logged and reported defects.', vi: 'Viết và chạy kiểm thử đơn vị, ghi nhận và báo cáo lỗi.' },
      ],
      team: 3,
      tech: ['Intra-mart', 'Java', 'JavaScript', 'eBuilder'],
    },
    {
      name: { en: 'Invoice generation and printing', vi: 'Tạo và in hóa đơn' },
      start: '2024-12',
      end: '2025-02',
      description: { en: 'Invoice features for a business system, using the SVF reporting tool.', vi: 'Tính năng hóa đơn cho một hệ thống nghiệp vụ, dùng công cụ SVF.' },
      points: [
        { en: 'Integrated SVF into the system.', vi: 'Tích hợp SVF vào hệ thống.' },
        { en: 'Built and changed invoice generation and printing to match business requirements.', vi: 'Làm và chỉnh sửa phần tạo, in hóa đơn theo yêu cầu nghiệp vụ.' },
        { en: 'Wrote and ran unit tests.', vi: 'Viết và chạy kiểm thử đơn vị.' },
      ],
      team: 3,
      tech: ['Java', 'PL/SQL', 'SVF', 'Oracle'],
    },
    {
      name: { en: 'Java 8 to Java 21 upgrade', vi: 'Nâng cấp Java 8 lên Java 21' },
      start: '2024-10',
      end: '2024-12',
      description: { en: 'A Java version upgrade for a healthcare system.', vi: 'Nâng cấp phiên bản Java cho một hệ thống y tế.' },
      points: [
        { en: 'Analysed existing source code and fixed compatibility issues.', vi: 'Phân tích mã nguồn hiện có và sửa các chỗ không tương thích.' },
        { en: 'Wrote and ran unit tests to check that the system still worked correctly after the upgrade.', vi: 'Viết và chạy kiểm thử đơn vị để xác nhận hệ thống vẫn chạy đúng sau khi nâng cấp.' },
      ],
      team: 12,
      tech: ['Java', 'Java Servlet', 'Oracle', 'Eclipse'],
    },
    {
      name: { en: 'Testing for an Oracle upgrade', vi: 'Kiểm thử nâng cấp Oracle' },
      start: '2024-08',
      end: '2024-08',
      description: { en: 'Software testing for a PL/SQL-based system during an Oracle upgrade.', vi: 'Kiểm thử một hệ thống viết bằng PL/SQL trong dự án nâng cấp Oracle.' },
      points: [
        { en: 'Analysed the requirements and the existing PL/SQL logic.', vi: 'Phân tích yêu cầu và logic PL/SQL hiện có.' },
        { en: 'Wrote and ran unit tests to check data accuracy and business logic.', vi: 'Viết và chạy kiểm thử đơn vị để kiểm tra độ chính xác của dữ liệu và logic nghiệp vụ.' },
      ],
      team: 6,
      tech: ['PL/SQL', 'Oracle', 'Oracle SQL Developer'],
    },
  ],

  /** Dự án cá nhân. */
  projects: [
    {
      name: { en: 'MeYu', vi: 'MeYu' },
      description: {
        en: 'An online classroom for teaching English to young children. The teacher prepares words and pictures once, then reuses them across eleven games. It runs alongside Google Meet, and children join from a link, without an account or password.',
        vi: 'Lớp học trực tuyến dạy tiếng Anh cho trẻ nhỏ. Cô chuẩn bị từ và hình một lần, rồi dùng lại cho mười một trò chơi. MeYu chạy song song với Google Meet, bé bấm vào link là học, không cần tài khoản hay mật khẩu.',
      },
      points: [
        {
          en: 'Real-time rooms for up to 6 children: the teacher sees who has answered, and the answer reaches a child’s device only when the teacher shows it.',
          vi: 'Phòng học thời gian thực cho tối đa 6 bé: cô thấy bé nào đã trả lời, đáp án chỉ đến máy của bé khi cô công bố.',
        },
        {
          en: 'Children who lose connection come back to the same question.',
          vi: 'Bé bị mất kết nối vẫn quay lại đúng câu đang làm.',
        },
        { en: 'Imports vocabulary from Excel and pictures from PDF.', vi: 'Nhập từ vựng từ Excel và hình từ PDF.' },
        {
          en: 'In one-to-one lessons, stars are kept for next time, and children spend them on their own character, rooms, garden and pets.',
          vi: 'Ở lớp 1–1, sao được giữ lại qua các buổi, để bé đổi trang phục, mở phòng, trồng vườn và nuôi thú cưng.',
        },
        {
          en: 'While a child is choosing, the teacher sees the same screen live. When the teacher points at an item, it lights up on the child’s device.',
          vi: 'Lúc bé đổi đồ, cô thấy đúng màn hình bé đang xem. Cô chỉ vào món nào, món đó sáng lên trên máy của bé.',
        },
        {
          en: 'More than 260 server tests and 130 interface tests, plus full lessons played in a real browser.',
          vi: 'Hơn 260 bài kiểm thử máy chủ và 130 bài kiểm thử giao diện, cùng các bài chạy trọn buổi học trên trình duyệt thật.',
        },
      ],
      learned: {
        en: 'How to design for children who cannot read instructions yet, and how to keep every browser in a lesson in step.',
        vi: 'Cách thiết kế cho trẻ chưa đọc được hướng dẫn, và cách giữ mọi trình duyệt trong một buổi học khớp nhau.',
      },
      role: { en: 'Personal product, in active development', vi: 'Sản phẩm cá nhân, đang phát triển' },
      tech: ['Java 21', 'Spring Boot 4', 'React 19', 'WebSocket', 'PostgreSQL (Supabase)', 'Docker', 'Render'],
      // Xếp theo hành trình một buổi học. group đặt ở ảnh đầu mỗi nhóm.
      images: [
        { group: { en: 'Menu and courses', vi: 'Menu và giáo trình' }, src: '/projects/meyu/home.webp', alt: { en: 'Home page, with one button to start a lesson', vi: 'Trang chủ, một nút bấm là bắt đầu buổi học' } },
        { src: '/projects/meyu/curriculum.webp', alt: { en: 'A course with four units: Animals, Toys, Food and Weather', vi: 'Giáo trình có bốn chủ đề: Animals, Toys, Food và Weather' } },
        { src: '/projects/meyu/vocabulary.webp', alt: { en: 'The Animals word list, with a picture and meaning for each word', vi: 'Từ vựng chủ đề Animals, mỗi từ có hình và nghĩa' } },
        { src: '/projects/meyu/open-room.webp', alt: { en: 'Opening a room: one-to-one or a group, and who is learning today', vi: 'Mở phòng: chọn lớp 1–1 hoặc nhiều bé, và bé học hôm nay' } },
        { group: { en: 'Teacher’s classroom', vi: 'Phòng học của cô' }, src: '/projects/meyu/teacher-classroom.webp', alt: { en: 'The teacher sees who has answered and decides when to show the answer', vi: 'Cô thấy bé nào đã trả lời và chọn lúc hiện đáp án' } },
        { src: '/projects/meyu/realtime.webp', alt: { en: 'The same question on the teacher’s screen and on a child’s phone', vi: 'Cùng một câu hỏi trên màn hình của cô và điện thoại của bé' } },
        { src: '/projects/meyu/class-summary.webp', alt: { en: 'After the game: correct answers and mixed-up words for each child', vi: 'Cuối trò: số câu đúng và từ còn nhầm của từng bé' } },
        { group: { en: 'Child’s classroom', vi: 'Phòng học của bé' }, src: '/projects/meyu/waiting-room.webp', alt: { en: 'The waiting room, with the child’s own character and the stars saved so far', vi: 'Phòng chờ, có nhân vật của bé và số sao đang để dành' } },
        { src: '/projects/meyu/child-answer.webp', alt: { en: 'The child gets “lion” right and is praised', vi: 'Bé trả lời đúng từ “lion” và được khen' } },
        { src: '/projects/meyu/child-summary.webp', alt: { en: 'The child finishes and collects the stars earned', vi: 'Bé học xong và nhận số sao kiếm được' } },
        { group: { en: 'Games', vi: 'Trò chơi' }, src: '/projects/meyu/game-listen.webp', alt: { en: 'Listen and Touch: hear “duck”, then pick the picture', vi: 'Nghe và chạm hình: nghe từ “duck” rồi chọn hình' } },
        { src: '/projects/meyu/game-find.webp', alt: { en: 'Find the Objects: look for the ball among six toys', vi: 'Tìm đồ vật: tìm quả bóng trong sáu món đồ chơi' } },
        { src: '/projects/meyu/game-letters.webp', alt: { en: 'Missing Letters: find the letter missing from “balloon”', vi: 'Điền chữ còn thiếu: tìm chữ còn trống trong từ “balloon”' } },
        { src: '/projects/meyu/game-mystery.webp', alt: { en: 'Guess the Picture: the picture is uncovered tile by tile', vi: 'Đoán hình bí ẩn: hình được mở dần từng ô' } },
        { src: '/projects/meyu/game-wheel.webp', alt: { en: 'Lucky Wheel: read aloud the word it stops on', vi: 'Vòng quay may mắn: đọc to từ mà vòng quay dừng lại' } },
        { src: '/projects/meyu/race-classic.webp', alt: { en: 'Word Race Classic: right answers move the kart to the finish', vi: 'Word Race Classic: trả lời đúng để đưa xe về đích' } },
        { src: '/projects/meyu/race-adventure.webp', alt: { en: 'Word Race Adventure: drive, collect coins, answer at stations', vi: 'Word Race Adventure: lái xe, gom xu, trả lời ở trạm' } },
        { group: { en: 'New: spending stars', vi: 'Mới: đổi sao' }, src: '/projects/meyu/watch-child.webp', alt: { en: 'The teacher watches the child choose and points at the ball', vi: 'Cô xem bé chọn đồ và chỉ vào quả bóng cho bé' } },
        { src: '/projects/meyu/kid-wardrobe.webp', alt: { en: 'The dressing room: stars become clothes and hairstyles', vi: 'Phòng thay đồ: dùng sao đổi trang phục và kiểu tóc' } },
        { src: '/projects/meyu/kid-bedroom.webp', alt: { en: 'The bedroom: every item is labelled with its English name', vi: 'Phòng ngủ: món đồ nào cũng có tên tiếng Anh' } },
        { src: '/projects/meyu/kid-garden.webp', alt: { en: 'The garden: a lotus pond with a red bridge and a swan', vi: 'Khu vườn: ao sen có cầu đỏ và thiên nga' } },
        { src: '/projects/meyu/kid-pet.webp', alt: { en: 'Pets: warm clothes on, then a visit to the penguin', vi: 'Thú cưng: mặc áo ấm đi thăm chim cánh cụt' } },
      ],
      sketch: 'classroom',
      demo: 'https://example.com/meyu',
      source: 'https://example.com/meyu-source',
    },
    {
      name: { en: 'Jin', vi: 'Jin' },
      description: {
        en: 'A personal finance and notes assistant inside Telegram. Send “45k ăn trưa” (45k for lunch) and Jin records the expense, replies with a receipt and offers Undo.',
        vi: 'Trợ lý tài chính và ghi chú cá nhân ngay trong Telegram. Nhắn “45k ăn trưa” là Jin ghi khoản chi, gửi lại biên nhận kèm nút Hoàn tác.',
      },
      points: [
        {
          en: 'Covers wallets, budgets, savings goals, debts, subscriptions and net worth, and adds daily interest to a wallet.',
          vi: 'Quản lý ví, ngân sách, mục tiêu tiết kiệm, khoản nợ, dịch vụ định kỳ và tài sản ròng, tự cộng lãi hằng ngày cho ví.',
        },
        {
          en: 'A second bot keeps notes: send a line to save it, ask a question to search.',
          vi: 'Bot thứ hai lo ghi nhớ: gửi một câu là lưu, đặt câu hỏi là tìm lại.',
        },
        {
          en: 'One tap hides balances, including those in messages already sent.',
          vi: 'Một nút ẩn số dư, kể cả trong những tin nhắn đã gửi trước đó.',
        },
        {
          en: 'Serverless and low-cost, with rule-based logic on structured data.',
          vi: 'Chạy serverless, chi phí thấp, xử lý theo quy tắc trên dữ liệu có cấu trúc.',
        },
      ],
      learned: {
        en: 'With money, every change must be traceable and reversible, so the data model has to come before the features.',
        vi: 'Với tiền bạc, mọi thay đổi phải truy lại và hoàn tác được, nên mô hình dữ liệu phải đi trước tính năng.',
      },
      role: { en: 'Personal product, release candidate', vi: 'Sản phẩm cá nhân, bản thử nghiệm trước phát hành' },
      tech: ['TypeScript', 'Cloudflare Workers', 'D1', 'Telegram Bot API'],
      // Tin nhắn do bot tạo ra từ dữ liệu giả, dựng lại trong khung chat.
      images: [
        { src: '/projects/jin/expense.webp', alt: { en: 'An expense receipt with hidden balance, and what is left to spend today', vi: 'Biên nhận khoản chi đang ẩn số dư, và số tiền hôm nay còn tiêu được' } },
        { src: '/projects/jin/net-worth.webp', alt: { en: 'Three expenses saved at once with one Undo, and net worth', vi: 'Ba khoản chi lưu một lần, hoàn tác một nút, và tài sản ròng' } },
        { src: '/projects/jin/memory.webp', alt: { en: 'The notes bot: a line is saved, then found again', vi: 'Bot ghi nhớ: lưu một câu rồi tìm lại' } },
      ],
      sketch: 'chat',
      source: 'https://example.com/jin-source',
    },
    {
      name: { en: 'Jin Reader', vi: 'Jin Reader' },
      description: {
        en: 'An ebook reader for Vietnamese novels that runs in the browser and installs like an app. Books, reading progress and notes stay on the device and work offline.',
        vi: 'Ứng dụng đọc truyện chữ từ file epub, chạy trên trình duyệt và cài được như app. Truyện, tiến độ và ghi chú lưu trên máy, không có mạng vẫn đọc được.',
      },
      points: [
        {
          en: 'Reads aloud with a different voice for each character, working out who is speaking from the text.',
          vi: 'Nghe đọc với giọng riêng cho từng nhân vật, tự đoán ai đang nói từ nội dung truyện.',
        },
        {
          en: 'Optional sync between devices through a small server the reader owns.',
          vi: 'Đồng bộ nhiều thiết bị qua máy chủ riêng của người dùng, không bắt buộc.',
        },
        {
          en: 'Scroll or turn pages, with search, bookmarks, highlights and reading statistics.',
          vi: 'Cuộn dọc hoặc lật trang, có tìm kiếm, dấu trang, tô sáng và thống kê đọc.',
        },
      ],
      learned: {
        en: 'How to keep data on the device first, then merge changes made on several devices.',
        vi: 'Cách lưu dữ liệu trên máy trước, rồi gộp thay đổi từ nhiều thiết bị.',
      },
      role: { en: 'Personal product, in active development', vi: 'Sản phẩm cá nhân, đang phát triển' },
      tech: ['Svelte 5', 'TypeScript', 'IndexedDB', 'PWA', 'Cloudflare Workers', 'D1'],
      images: [
        { src: '/projects/jin-reader/library.webp', alt: { en: 'The library, with the last book ready to continue', vi: 'Tủ sách, có sẵn truyện đang đọc dở' } },
        { src: '/projects/jin-reader/listening.webp', alt: { en: 'Reading aloud: the line spoken by Lan is highlighted', vi: 'Nghe đọc: câu nói của Lan được tô sáng' } },
        { src: '/projects/jin-reader/voices.webp', alt: { en: 'Choosing the voice, pitch and speed for a character', vi: 'Chọn giọng, cao độ và tốc độ nói cho nhân vật' } },
        { src: '/projects/jin-reader/settings.webp', alt: { en: 'Adjusting the font, size and spacing', vi: 'Chỉnh phông, cỡ chữ và khoảng cách dòng' } },
      ],
      sketch: 'mobile',
    },
    {
      name: { en: 'FlowTrack', vi: 'FlowTrack' },
      description: {
        en: 'A project and task tracker with a review step built in. Work moves from To do to In progress, In review and Done.',
        vi: 'Ứng dụng quản lý dự án và công việc có sẵn bước duyệt. Việc đi từ Cần làm sang Đang làm, Chờ duyệt rồi Hoàn thành.',
      },
      points: [
        {
          en: 'Project members and roles, blockers, work logs, comments and notifications.',
          vi: 'Có thành viên và vai trò, việc bị chặn, nhật ký giờ làm, bình luận và thông báo.',
        },
      ],
      learned: {
        en: 'How the same piece of work looks to a developer, a tester, a project leader and a project manager.',
        vi: 'Cùng một công việc trông khác nhau thế nào với lập trình viên, tester, trưởng nhóm và quản lý dự án.',
      },
      role: { en: 'Personal project: programming, testing and project management', vi: 'Dự án cá nhân: lập trình, kiểm thử và quản lý dự án' },
      tech: ['React', 'Spring Boot', 'Spring Security', 'MyBatis', 'MySQL'],
      sketch: 'board',
      source: 'https://example.com/flowtrack-source',
    },
    {
      name: { en: 'JinFlow', vi: 'JinFlow' },
      description: {
        en: 'A workflow platform for office requests such as leave and overtime. Each company sets up its own forms and approval steps in the browser.',
        vi: 'Nền tảng quy trình cho đơn từ văn phòng như nghỉ phép, làm thêm giờ. Mỗi công ty tự cấu hình biểu mẫu và các bước duyệt ngay trên trình duyệt.',
      },
      points: [
        {
          en: 'Several approval levels, parallel approvers, delegation and returning a request to an earlier step.',
          vi: 'Duyệt nhiều cấp, nhiều người duyệt cùng lúc, ủy quyền và trả đơn về bước trước.',
        },
        {
          en: 'Leave policies with yearly allowance, seniority, holidays and hourly leave. Requests over the allowance are blocked.',
          vi: 'Chính sách nghỉ có số ngày phép, thâm niên, ngày lễ và nghỉ theo giờ. Đơn vượt số phép sẽ bị chặn.',
        },
        { en: 'Separate company workspaces with roles, departments and an audit log.', vi: 'Không gian riêng cho từng công ty, có vai trò, phòng ban và nhật ký thao tác.' },
      ],
      learned: {
        en: 'How to turn rules that differ between companies into settings, instead of new code for each one.',
        vi: 'Cách biến quy định khác nhau của từng công ty thành cấu hình, thay vì viết code mới cho mỗi nơi.',
      },
      role: { en: 'Personal project, running locally and not deployed yet', vi: 'Dự án cá nhân, đang chạy trên máy, chưa triển khai' },
      tech: ['Java 21', 'Spring Boot', 'Flowable', 'PostgreSQL', 'React', 'TypeScript'],
      images: [
        { src: '/projects/jinflow/detail.webp', alt: { en: 'An overtime request waiting at the first of two approval levels', vi: 'Đơn làm thêm giờ đang chờ duyệt ở cấp 1 trên 2' } },
        { src: '/projects/jinflow/return.webp', alt: { en: 'Returning a request to an earlier approval level, with a reason', vi: 'Trả đơn về một cấp đã duyệt, kèm lý do' } },
        { src: '/projects/jinflow/builder.webp', alt: { en: 'Building a new request form in the browser', vi: 'Tạo loại đơn mới ngay trên trình duyệt' } },
        { src: '/projects/jinflow/policy.webp', alt: { en: 'Leave policy and the days each person has left', vi: 'Chính sách nghỉ và số ngày phép còn lại của từng người' } },
      ],
      sketch: 'approval',
      source: 'https://example.com/jinflow-source',
    },
  ],
};

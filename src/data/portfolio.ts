import type { Portfolio } from './types';

/**
 * TOÀN BỘ THÔNG TIN CÁ NHÂN NẰM Ở FILE NÀY.
 * vi: tiếng Việt, en: tiếng Anh.
 * Không ghi tên khách hàng, đối tác hay hệ thống nội bộ của công ty.
 */
export const portfolio: Portfolio = {
  name: 'Khang Nguyen',
  greeting: { en: 'Hi, I’m Khang.', vi: 'Hi, I’m Khang.' },
  role: { en: 'Software Developer', vi: 'Software Developer' },
  summary: {
    en: 'Software developer with 2+ years in enterprise Java, building full-stack products with Spring Boot and React. Learns new technology by shipping with it. Open to new roles.',
    vi: 'Lập trình viên hơn 2 năm kinh nghiệm phần mềm doanh nghiệp với Java, tự xây sản phẩm full-stack bằng Spring Boot và React. Học công nghệ mới bằng cách làm ra sản phẩm. Sẵn sàng cho công việc mới.',
  },
  location: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
  timeZone: 'Asia/Ho_Chi_Minh',
  availability: { en: 'Open to Opportunities', vi: 'Open to Opportunities' },
  tagline: { en: 'Software Developer building practical digital products.', vi: 'Software Developer building practical digital products.' },
  facts: [
    { value: { en: '2+ years', vi: '2+ năm' }, label: { en: 'of experience', vi: 'kinh nghiệm' } },
    { value: { en: '6 months', vi: '6 tháng' }, label: { en: 'onsite in Tokyo', vi: 'làm việc tại Tokyo' } },
    { value: { en: '5 projects', vi: '5 dự án' }, label: { en: 'of my own', vi: 'tự xây dựng' } },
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
   * Tủ sách, mở bằng cách bấm chồng sách trong phòng. Lấy từ Instagram triple_tea2 và hai video TikTok của sugar_tea02.
   * Chỉ bắt buộc title và author. title viết một chuỗi khi sách không có tên tiếng Anh.
   * favourite: true là những cuốn hiện ra đầu tiên khi mở tủ.
   */
  library: {
    sample: false,
    // late: true là tác giả đã mất, ảnh hiện đen trắng. Tác giả không lộ mặt thì dùng an-mat.svg. Nguồn ảnh ghi trong docs/huong-dan.md.
    authors: [
      { name: 'Keigo Higashino', photo: '/authors/higashino.webp', late: true },
      { name: 'Minato Kanae', photo: '/authors/kanae.webp' },
      { name: 'Tử Kim Trần', photo: '/authors/tu-kim-tran.webp' },
      { name: 'Agatha Christie', photo: '/authors/christie.webp', late: true },
      { name: 'Chan Ho-Kei', photo: '/authors/chan-ho-kei.webp' },
      { name: 'Haruki Murakami', photo: '/authors/murakami.webp' },
      { name: 'Hae Min', photo: '/authors/hae-min.webp' },
    ],
    shelves: [
      {
        name: { en: 'Detective', vi: 'Trinh thám' },
        books: [
          {
            title: { en: 'The Devotion of Suspect X', vi: 'Phía sau nghi can X' },
            author: 'Keigo Higashino',
            year: 2005,
            favourite: true,
            note: { en: 'Single mother Yasuko kills her ex-husband. Ishigami, the maths genius next door, builds her a perfect alibi, until his old friend Yukawa starts looking into it.', vi: 'Người mẹ đơn thân Yasuko lỡ tay giết chồng cũ. Ishigami, thiên tài toán học sống cạnh nhà, dựng nên một chứng cứ ngoại phạm hoàn hảo để bảo vệ cô, cho tới khi người bạn cũ Yukawa vào cuộc.' },
          },
          {
            title: { en: 'Journey Under the Midnight Sun', vi: 'Bạch dạ hành' },
            author: 'Keigo Higashino',
            year: 1999,
            favourite: true,
            note: { en: 'In 1973 a pawnbroker is murdered in Osaka and the case goes cold. For almost twenty years, its shadow follows the victim’s son and the suspect’s daughter.', vi: 'Năm 1973, một chủ tiệm cầm đồ bị sát hại ở Osaka và vụ án đi vào ngõ cụt. Gần hai mươi năm sau đó, bóng tối vẫn bám theo con trai nạn nhân và con gái của nghi phạm.' },
          },
          {
            title: { en: 'Confessions', vi: 'Thú tội' },
            author: 'Minato Kanae',
            year: 2008,
            note: { en: 'In her last lesson, a teacher tells the class that her daughter’s death was no accident, and that the two killers are sitting in the room. Her revenge has already begun.', vi: 'Trong buổi học cuối, cô giáo Moriguchi nói với cả lớp rằng con gái cô không chết vì tai nạn, và hai hung thủ đang ngồi ngay tại đây. Cuộc trả thù của cô đã bắt đầu.' },
          },
          {
            title: { en: 'The Final Six', vi: '6 kẻ nói dối và lá thư buộc tội' },
            author: 'Asakura Akinari',
            year: 2021,
            note: { en: 'Six finalists for a job at a top IT company must vote for the one who gets it. Then envelopes appear, each exposing a secret one of them has been hiding.', vi: 'Sáu ứng viên vào vòng cuối của một công ty IT danh giá và phải tự bầu ra một người được nhận. Rồi những phong bì xuất hiện, mỗi chiếc vạch trần một bí mật của họ.' },
          },
          {
            title: { en: 'The Long Night', vi: 'Đêm trường tăm tối' },
            author: 'Tử Kim Trần',
            year: 2017,
            note: { en: 'A man is caught in a metro station with a body in his suitcase. The case leads back to a prosecutor who spent years seeking justice against powerful people.', vi: 'Một người đàn ông bị bắt ở ga tàu điện ngầm cùng chiếc vali chứa thi thể. Vụ án dẫn ngược về hành trình nhiều năm của một kiểm sát viên đi tìm công lý trước những kẻ có quyền lực.' },
          },
          {
            title: { en: 'The Murder of Roger Ackroyd', vi: 'Vụ ám sát ông Roger Ackroyd' },
            author: 'Agatha Christie',
            year: 1926,
            note: { en: 'Wealthy Roger Ackroyd is stabbed in his study just after receiving a letter that could name a blackmailer. Hercule Poirot, newly retired to the village, goes back to work.', vi: 'Ông Ackroyd giàu có bị đâm chết trong phòng làm việc, ngay sau khi nhận một lá thư hé lộ kẻ tống tiền. Hercule Poirot, vừa về làng nghỉ hưu, đành quay lại với nghề.' },
          },
          {
            title: { en: 'Malice', vi: 'Ác ý' },
            author: 'Keigo Higashino',
            year: 1996,
            favourite: true,
            note: { en: 'A famous novelist is killed at home just before moving abroad. The culprit is found early, but Detective Kaga keeps chasing the harder question: why?', vi: 'Một nhà văn nổi tiếng bị sát hại tại nhà ngay trước ngày ra nước ngoài. Hung thủ lộ diện khá sớm, nhưng thanh tra Kaga vẫn đi tìm câu trả lời khó hơn: vì sao?' },
          },
          {
            title: { en: 'And Then There Were None', vi: 'Và rồi chẳng còn ai' },
            author: 'Agatha Christie',
            year: 1939,
            favourite: true,
            note: { en: 'Ten strangers are invited to a lonely island, and a recorded voice accuses each of them of murder. Then they start to die one by one, just as in an old nursery rhyme.', vi: 'Mười người xa lạ được mời tới một hòn đảo biệt lập, rồi một giọng nói thu sẵn buộc tội từng người đã giết người. Sau đó họ lần lượt chết, đúng theo một bài đồng dao.' },
          },
          {
            title: { en: 'Naoko', vi: 'Bí mật của Naoko' },
            author: 'Keigo Higashino',
            year: 1998,
            note: { en: 'A bus crash takes Heisuke’s wife. His daughter wakes up, but with her mother’s mind inside. The two of them have to learn how to go on as a family.', vi: 'Một vụ tai nạn xe khách cướp đi người vợ của Heisuke. Con gái anh tỉnh lại, nhưng tâm hồn bên trong lại là của vợ. Hai người phải học cách sống tiếp như một gia đình.' },
          },
          {
            title: { en: 'Second Sister', vi: 'Người trong lưới' },
            author: 'Chan Ho-Kei',
            year: 2017,
            note: { en: 'After online abuse drives her sister to suicide, Nga-Yee hires an eccentric hacker called N to find who was behind it. The hunt exposes the dark side of social media in Hong Kong.', vi: 'Sau khi em gái tự tử vì bị bôi nhọ trên mạng, A Di thuê một hacker lập dị tên N để tìm người đứng sau. Cuộc truy tìm phơi bày mặt tối của mạng xã hội ở Hồng Kông.' },
          },
          {
            title: { en: 'Syndrome E', vi: 'Hội chứng E' },
            author: 'Franck Thilliez',
            year: 2010,
            note: { en: 'An old film blinds the man who watches it, just as bodies with opened skulls are dug up. Lucie Henebelle and Franck Sharko follow the trail abroad, to experiments on the human brain.', vi: 'Một cuốn phim cũ khiến người xem bị mù, cùng lúc những thi thể bị mở hộp sọ được tìm thấy. Lucie Henebelle và Franck Sharko lần theo manh mối qua nhiều nước, tới những thí nghiệm trên não người.' },
          },
          {
            title: 'Tên của cô ấy',
            author: 'Vu Lôi',
            note: { en: 'The police work through a case one clue at a time. The closer they get to the truth, the clearer the story of a young love, and of one girl’s name.', vi: 'Các cảnh sát lần theo từng manh mối của một vụ án. Càng gần sự thật, câu chuyện về một mối tình tuổi trẻ và cái tên của một cô gái càng hiện rõ.' },
          },
          {
            title: { en: 'The Locked Door', vi: 'Sau cánh cửa khóa kín' },
            author: 'Freida McFadden',
            year: 2021,
            note: { en: 'Nora is a gifted surgeon who hides the fact that her father is a serial killer. Then her patients start dying, in exactly the way his victims did.', vi: 'Nora là bác sĩ phẫu thuật giỏi và giấu kín việc cha mình là kẻ sát nhân hàng loạt. Rồi bệnh nhân của cô lần lượt bị giết, theo đúng cách ông từng làm.' },
          },
          {
            title: 'Hải Quỳ',
            author: 'Bối Khách Bang',
            note: { en: 'A nine-year-old boy vanishes on the winter solstice, a man hides his father’s death to keep the pension, a landlady is attacked in her sleep. Slowly the three stories meet.', vi: 'Một cậu bé chín tuổi mất tích vào sáng Đông chí, một người đàn ông giấu cái chết của cha để nhận lương hưu, một cô chủ trọ bị hại lúc đang ngủ. Ba câu chuyện dần đan vào nhau.' },
          },
          {
            title: 'Đêm trước Đông chí',
            author: 'Bối Khách Bang',
            note: { en: 'Another mystery set around the winter solstice by the author of Hải Quỳ, where imagination sometimes touches the edge of reality.', vi: 'Một câu chuyện bí ẩn khác quanh đêm Đông chí của tác giả Hải Quỳ, nơi trí tưởng tượng có lúc chạm tới ranh giới của hiện thực.' },
          },
          {
            title: { en: 'Rear Window', vi: 'Cửa sổ sau nhà' },
            author: 'Cornell Woolrich',
            note: { en: 'A collection of suspense stories. In the title story, a man who cannot leave his room watches his neighbours through the window and becomes sure one of them is a murderer.', vi: 'Tuyển tập truyện ngắn hồi hộp. Trong truyện chính, một người đàn ông không thể ra khỏi phòng ngồi quan sát hàng xóm qua cửa sổ, rồi tin rằng mình vừa phát hiện một vụ giết người.' },
          },
          {
            title: 'Tự sát tinh thần',
            author: 'Do Jin Ki',
            note: { en: 'In despair after his wife disappears, Gil finds a strange clinic that offers to kill off the dark part of his mind instead of his body. The real price only shows later.', vi: 'Tuyệt vọng vì vợ mất tích, Gil tìm đến một phòng khám bí ẩn. Ở đó, bác sĩ hứa xóa đi phần tinh thần u ám thay vì để anh kết thúc đời mình. Cái giá thật sự dần lộ ra.' },
          },
          {
            title: 'Tằm tang',
            author: 'Mitsuda Shinzo',
            year: 2007,
            note: { en: 'During the Second World War, headless bodies turn up in a Japanese village ruled by old customs and curses. Is it a vengeful spirit, or someone hiding behind the fear?', vi: 'Thời Thế chiến II, ở một ngôi làng Nhật nặng tục lệ và lời nguyền, những thi thể không đầu lần lượt xuất hiện. Là oán linh, hay có người mượn nỗi sợ để ra tay?' },
          },
          {
            title: 'Người Ếch: Kẻ giết người hàng loạt',
            author: 'Shichiri Nakayama',
            year: 2011,
            note: { en: 'A body hangs from an apartment block with a childish note about a frog. Detectives Kotegawa and Watase race for answers while fear spreads through the city.', vi: 'Một thi thể bị treo trên chung cư, kèm mẩu giấy viết bằng nét chữ và giọng văn trẻ con về một con ếch. Hai thanh tra Kotegawa và Watase chạy đua khi nỗi sợ lan khắp thành phố.' },
          },
          {
            title: { en: 'The Second Shot', vi: 'Phát súng thứ hai' },
            author: 'Anthony Berkeley',
            year: 1930,
            note: { en: 'Guests at a mystery writer’s house stage a pretend murder. The first shot is part of the game, the second really kills. Pinkerton, the main suspect, tells the story.', vi: 'Tại nhà một nhà văn trinh thám, các vị khách diễn một vụ án mạng giả. Phát súng đầu là diễn, phát thứ hai giết người thật. Pinkerton, nghi phạm số một, kể lại mọi chuyện.' },
          },
          {
            title: { en: 'The Silence of the Lambs', vi: 'Sự im lặng của bầy cừu' },
            author: 'Thomas Harris',
            year: 1988,
            note: { en: 'To catch a serial killer, FBI trainee Clarice Starling has to seek advice from Hannibal Lecter, a brilliant psychiatrist and cannibal behind bars.', vi: 'Để bắt một kẻ sát nhân hàng loạt, học viên FBI Clarice Starling phải xin lời khuyên từ Hannibal Lecter, bác sĩ tâm thần ăn thịt người đang bị giam giữ.' },
          },
          {
            title: { en: 'Red Dragon', vi: 'Rồng đỏ' },
            author: 'Thomas Harris',
            year: 1981,
            note: { en: 'A killer murders whole families on nights of the full moon. Former FBI investigator Will Graham returns, and must face the man who nearly killed him: Hannibal Lecter.', vi: 'Một kẻ sát nhân ra tay với cả gia đình vào những đêm trăng tròn. Will Graham, cựu điều tra viên FBI, trở lại và phải gặp người từng suýt giết mình: Hannibal Lecter.' },
          },
          {
            title: { en: 'Goth', vi: 'GOTH: Những kẻ hắc ám' },
            author: 'Otsuichi',
            year: 2002,
            note: { en: 'Two high school students share a strange hobby: murder cases. Story by story, they get closer to the killers than any ordinary person would dare.', vi: 'Hai học sinh trung học có chung sở thích kỳ lạ: tìm hiểu những vụ giết người. Qua từng câu chuyện, họ tiến gần các hung thủ hơn mức một người bình thường dám làm.' },
          },
          {
            title: { en: 'The Murderer Lives at Number 21', vi: 'Kẻ sát nhân ở số nhà 21' },
            author: 'Stanislas-André Steeman',
            year: 1939,
            note: { en: 'In foggy London, a killer calling himself Mr Smith strikes again and again. A clue leads to the boarding house at 21 Russell Square, but which lodger is he?', vi: 'Giữa màn sương London, một kẻ tự xưng Mr Smith liên tiếp giết người. Manh mối dẫn tới nhà trọ số 21 quảng trường Russell, nhưng ai trong số khách trọ là hắn?' },
          },
          {
            title: { en: 'The Couple Next Door', vi: 'Kẻ chủ mưu' },
            author: 'Shari Lapena',
            year: 2016,
            note: { en: 'Anne and Marco go to dinner next door and leave their baby asleep at home. When they return, the cot is empty. The investigation uncovers everyone’s secrets.', vi: 'Anne và Marco sang nhà hàng xóm ăn tối, để con gái nhỏ ngủ ở nhà. Khi họ về, chiếc nôi trống không. Cuộc điều tra lần lượt lật ra bí mật của từng người.' },
          },
        ],
      },
      {
        name: { en: 'Novels', vi: 'Tiểu thuyết' },
        books: [
          {
            title: { en: 'The Godfather', vi: 'Bố già' },
            author: 'Mario Puzo',
            year: 1969,
            favourite: true,
            note: { en: 'The Corleones are a Mafia family in New York after the Second World War. When Don Vito is shot, his youngest son Michael, who wanted no part of it, is drawn into his father’s world.', vi: 'Chuyện gia đình mafia Corleone ở New York sau Thế chiến II. Khi ông trùm Vito bị ám sát hụt, cậu út Michael, người từng muốn đứng ngoài, dần bước vào thế giới của cha.' },
          },
          {
            title: { en: 'The Kite Runner', vi: 'Người đua diều' },
            author: 'Khaled Hosseini',
            year: 2003,
            note: { en: 'Amir and Hassan grow up together in Kabul until the day Amir betrays his friend. Years later he leaves America for Taliban-ruled Afghanistan to make things right.', vi: 'Amir và Hassan lớn lên bên nhau ở Kabul, cho đến ngày Amir phản bội bạn. Nhiều năm sau, từ Mỹ, anh trở về Afghanistan dưới thời Taliban để chuộc lỗi.' },
          },
          {
            title: { en: 'The Old Man and the Sea', vi: 'Ông già và biển cả' },
            author: 'Ernest Hemingway',
            year: 1952,
            note: { en: 'After 84 days without a fish, old Santiago sails far out alone and hooks the biggest marlin of his life. The struggle lasts for days and nights at sea.', vi: 'Sau 84 ngày không bắt được con cá nào, ông lão Santiago một mình ra khơi xa và gặp con cá kiếm lớn nhất đời mình. Cuộc vật lộn kéo dài nhiều ngày đêm giữa biển.' },
          },
          {
            title: { en: 'The Miracles of the Namiya General Store', vi: 'Điều kỳ diệu của tiệm tạp hóa Namiya' },
            author: 'Keigo Higashino',
            year: 2012,
            favourite: true,
            note: { en: 'Three thieves hiding in an abandoned shop receive a letter asking for advice, sent decades earlier. They write back, and separate lives begin to connect.', vi: 'Ba tên trộm trốn trong một tiệm tạp hóa bỏ hoang thì nhận được một lá thư xin lời khuyên, gửi từ nhiều năm trước. Họ viết thư trả lời, và những số phận bắt đầu nối vào nhau.' },
          },
          {
            title: 'Bố con cá gai',
            author: 'Cho Chang-In',
            year: 2000,
            note: { en: 'Ten-year-old Daum is fighting leukaemia, beside a poor father who will give up everything to save him. Like the stickleback, a fish whose males stay to guard their young.', vi: 'Cậu bé Daum mười tuổi chống chọi với bệnh máu trắng, bên cạnh là người bố nghèo sẵn sàng đánh đổi tất cả để con được sống. Như loài cá gai, con đực ở lại chăm con đến cùng.' },
          },
          {
            title: { en: 'Norwegian Wood', vi: 'Rừng Na Uy' },
            author: 'Haruki Murakami',
            year: 1987,
            note: { en: 'A Beatles song takes Toru Watanabe back to Tokyo in the late 1960s: a friend who died, fragile Naoko, lively Midori, and the years he spent learning to love.', vi: 'Nghe lại một bài hát của The Beatles, Toru Watanabe nhớ về Tokyo cuối thập niên 1960: người bạn đã mất, Naoko mong manh, Midori sôi nổi, và những năm tháng học cách yêu.' },
          },
          {
            title: { en: 'My Sweet Orange Tree', vi: 'Cây cam ngọt của tôi' },
            author: 'José Mauro de Vasconcelos',
            year: 1968,
            note: { en: 'Zezé is a poor, mischievous and imaginative boy in Brazil. He befriends a little orange tree and a kind older man, and learns about loss far too early.', vi: 'Zezé là cậu bé nghèo, nghịch ngợm và giàu tưởng tượng ở Brazil. Em làm bạn với một cây cam nhỏ và một người đàn ông tốt bụng, rồi sớm biết thế nào là mất mát.' },
          },
          {
            title: { en: 'The Midnight Library', vi: 'Thư viện nửa đêm' },
            author: 'Matt Haig',
            year: 2020,
            favourite: true,
            note: { en: 'Between life and death there is a library where every book is a life Nora Seed could have lived. She tries them one by one to find out what makes life worth living.', vi: 'Giữa sự sống và cái chết có một thư viện, mỗi cuốn sách là một cuộc đời Nora Seed đã có thể sống. Cô lần lượt thử từng cuộc đời để tìm xem điều gì đáng sống.' },
          },
          {
            title: { en: 'Kane and Abel', vi: 'Hai số phận' },
            author: 'Jeffrey Archer',
            year: 1979,
            favourite: true,
            note: { en: 'Kane is a Boston banker’s son, Abel a penniless Polish boy born on the same day. Both rise to the top in America, and their feud lasts for decades.', vi: 'Kane là con nhà ngân hàng ở Boston, Abel là đứa trẻ nghèo gốc Ba Lan, sinh cùng một ngày. Cả hai đều thành đạt ở Mỹ, và mối thù giữa họ kéo dài hàng chục năm.' },
          },
          {
            title: { en: 'Days at the Morisaki Bookshop', vi: 'Những giấc mơ ở hiệu sách Morisaki' },
            author: 'Satoshi Yagisawa',
            year: 2010,
            note: { en: 'Heartbroken and out of work, Takako moves in above her uncle’s second-hand bookshop in Jimbocho, Tokyo. Among the piles of books, she slowly heals.', vi: 'Thất tình và nghỉ việc, Takako dọn đến căn gác của hiệu sách cũ do người cậu trông coi ở Jimbocho, Tokyo. Giữa những chồng sách, cô dần lành lại.' },
          },
          {
            title: { en: 'The Boy in the Striped Pyjamas', vi: 'Chú bé mang pyjama sọc' },
            author: 'John Boyne',
            year: 2006,
            note: { en: 'Bruno, nine, is the son of a Nazi officer. Through the wire fence near his new home he befriends Shmuel, a boy who always wears striped pyjamas.', vi: 'Bruno, chín tuổi, là con trai một sĩ quan Đức Quốc xã. Qua hàng rào kẽm gai gần nhà mới, cậu kết bạn với Shmuel, cậu bé luôn mặc bộ đồ pyjama sọc.' },
          },
          {
            title: { en: 'Ghost Town', vi: 'Vùng đất quỷ tha ma bắt' },
            author: 'Kevin Chen',
            year: 2019,
            favourite: true,
            note: { en: 'Released from prison in Berlin, Keith Chen returns to his hometown in Taiwan during the Ghost Festival. The living and the dead take turns telling his family’s secrets.', vi: 'Ra tù ở Berlin, Trần Thiên Hoành trở về quê nhà Đài Loan đúng dịp Tết Trung Nguyên. Người sống và người đã khuất thay nhau kể lại những bí mật của gia đình anh.' },
          },
          {
            title: { en: 'To Kill a Mockingbird', vi: 'Giết con chim nhại' },
            author: 'Harper Lee',
            year: 1960,
            note: { en: 'In a small Southern town in the 1930s, lawyer Atticus Finch defends a Black man falsely accused of a crime. The story is told through the eyes of his young daughter, Scout.', vi: 'Ở một thị trấn miền Nam nước Mỹ những năm 1930, luật sư Atticus Finch bào chữa cho một người da đen bị vu oan. Câu chuyện được kể qua đôi mắt cô con gái nhỏ Scout.' },
          },
        ],
      },
      {
        name: { en: 'Life and reflection', vi: 'Sống và suy ngẫm' },
        books: [
          {
            title: { en: 'The Things You Can See Only When You Slow Down', vi: 'Bước chậm lại giữa thế gian vội vã' },
            author: 'Hae Min',
            year: 2012,
            favourite: true,
            note: { en: 'Buddhist monk Haemin Sunim offers short reflections on rest, relationships, love and ambition. When your mind slows down, the world around you does too.', vi: 'Đại đức Hae Min viết những đoạn ngắn về nghỉ ngơi, các mối quan hệ, tình yêu và ước mơ. Khi lòng mình chậm lại, thế giới xung quanh cũng dịu đi.' },
          },
          {
            title: { en: 'What I Talk About When I Talk About Running', vi: 'Tôi nói gì khi nói về chạy bộ' },
            author: 'Haruki Murakami',
            year: 2007,
            note: { en: 'Haruki Murakami’s memoir of daily long-distance running and marathons. Through running, he talks about writing, growing older and endurance.', vi: 'Hồi ký của Haruki Murakami về việc chạy đường dài mỗi ngày và các giải marathon. Ông dùng chuyện chạy để nói về viết văn, tuổi tác và sự bền bỉ.' },
          },
          {
            title: 'Tuổi trẻ đáng giá bao nhiêu?',
            author: 'Rosie Nguyễn',
            year: 2016,
            note: { en: 'Rosie Nguyễn draws on her own years of learning, working and travelling to help young people find what they love and make the most of their twenties.', vi: 'Rosie Nguyễn kể trải nghiệm của mình về việc học, làm và đi, để gợi ý cho người trẻ cách tìm ra điều mình thích và không lãng phí tuổi hai mươi.' },
          },
          {
            title: 'Ổn định hay tự do',
            author: 'Trương Học Vĩ',
            note: { en: 'For young people torn between the safe path and what they really want. It is about finding direction, and the courage to choose your own life.', vi: 'Dành cho người trẻ đang phân vân giữa con đường an toàn và điều mình thật sự muốn. Sách bàn về phương hướng và lòng can đảm để tự chọn cuộc sống của mình.' },
          },
          {
            title: { en: 'Love for Imperfect Things', vi: 'Yêu những điều không hoàn hảo' },
            author: 'Hae Min',
            year: 2016,
            favourite: true,
            note: { en: 'Haemin Sunim writes about accepting yourself and others, flaws included. You do not have to be perfect to deserve love.', vi: 'Đại đức Hae Min viết về việc chấp nhận bản thân và người khác với cả những thiếu sót. Ta không cần hoàn hảo mới xứng đáng được yêu thương.' },
          },
          {
            title: 'Làm sao học hết được nhân sinh?',
            author: 'Pomnyun',
            note: { en: 'Korean Zen master Pomnyun looks at the familiar troubles of life. Happiness and unhappiness, he says, come not from other people but from how we see things.', vi: 'Thiền sư Hàn Quốc Pomnyun bàn về những nỗi khổ quen thuộc trong đời. Theo ông, hạnh phúc hay bất hạnh không do người khác mang tới, mà từ cách ta nhìn mọi việc.' },
          },
          {
            title: { en: 'A Guide to the Good Life', vi: 'Chủ nghĩa khắc kỷ' },
            author: 'William B. Irvine',
            year: 2008,
            note: { en: 'William Irvine brings ancient Roman Stoicism into modern life: focus on what you can control, want less, and keep a tranquil mind.', vi: 'William Irvine đưa triết học Khắc kỷ của La Mã cổ đại vào đời sống ngày nay: tập trung vào điều mình kiểm soát được, bớt ham muốn, và giữ lòng bình thản.' },
          },
          {
            title: 'Trên đường băng',
            author: 'Tony Buổi Sáng',
            year: 2015,
            note: { en: 'Funny, blunt pieces by Tony Buổi Sáng for young people about attitude, study and work. Prepare well, then build up speed for take-off.', vi: 'Những bài viết hài hước, thẳng thắn của Tony Buổi Sáng gửi người trẻ về thái độ sống, việc học và việc làm. Chuẩn bị cho kỹ, rồi chạy đà để cất cánh.' },
          },
          {
            title: { en: 'Man’s Search for Meaning', vi: 'Đi tìm lẽ sống' },
            author: 'Viktor E. Frankl',
            year: 1946,
            note: { en: 'Psychiatrist Viktor Frankl recalls his years in Nazi concentration camps and what they taught him: people who find a meaning can endure almost anything.', vi: 'Bác sĩ tâm thần Viktor Frankl kể lại những năm trong trại tập trung của Đức Quốc xã, và điều ông rút ra: người tìm được ý nghĩa để sống có thể vượt qua gần như mọi nghịch cảnh.' },
          },
          {
            title: 'Đúng việc',
            author: 'Giản Tư Trung',
            note: { en: 'Educator Giản Tư Trung asks what it means to do your job right: as a human being, as a citizen and as a professional, starting with learning to think for yourself.', vi: 'Nhà giáo dục Giản Tư Trung đặt câu hỏi: thế nào là làm đúng việc của mình? Sách đi từ làm người, làm dân đến làm nghề, và vai trò của việc tự khai minh.' },
          },
          {
            title: { en: 'No Death, No Fear', vi: 'Không diệt không sinh đừng sợ hãi' },
            author: 'Thích Nhất Hạnh',
            year: 2002,
            note: { en: 'Zen master Thích Nhất Hạnh looks at death through Buddhist teaching: nothing is truly born or lost, only transformed. Seeing this, we fear less and live in the present.', vi: 'Thiền sư Thích Nhất Hạnh nhìn cái chết qua giáo lý đạo Phật: không có gì thật sự sinh ra hay mất đi, chỉ có sự chuyển hóa. Hiểu vậy, ta bớt sợ và sống trọn hiện tại.' },
          },
          {
            title: 'Nóng giận là bản năng, tĩnh lặng là bản lĩnh',
            author: 'Tống Mặc',
            note: { en: 'Everyone gets angry, but staying calm takes practice. This book suggests ways to master your emotions and respond more gently in daily life.', vi: 'Ai cũng có lúc nổi nóng, nhưng giữ được bình tĩnh thì phải rèn luyện. Sách gợi ý cách làm chủ cảm xúc và cư xử điềm đạm hơn trong đời sống hằng ngày.' },
          },
          {
            title: 'Không tức giận, bạn đã thắng',
            author: 'Hoa Dương',
            note: { en: 'Anger often makes us lose before the argument is over. This book is about understanding your temper and choosing a calmer response.', vi: 'Cơn giận thường khiến ta thua trước cả khi tranh cãi kết thúc. Sách nói về việc hiểu cơn giận của mình và chọn cách phản ứng bình tĩnh hơn.' },
          },
          {
            title: 'Những câu chuyện ngắn',
            author: 'NXB Hồng Đức',
            note: { en: 'A collection of short, easy stories, each leaving one small thing to think about.', vi: 'Tuyển tập những câu chuyện ngắn, dễ đọc, mỗi chuyện để lại một điều nhỏ đáng ngẫm về cuộc sống.' },
          },
          {
            title: 'Đời ngắn đừng ngủ dài',
            author: 'Robin Sharma',
            favourite: true,
            note: { en: 'Short pieces by Robin Sharma, author of The Monk Who Sold His Ferrari, on living with purpose, doing small things well and not letting time slip away.', vi: 'Những bài viết ngắn của Robin Sharma, tác giả Nhà sư bán chiếc Ferrari, nhắc ta sống chủ động, làm tốt từng việc nhỏ và đừng để thời gian trôi phí.' },
          },
          {
            title: { en: 'Good Luck', vi: 'Bí mật của may mắn' },
            author: 'Álex Rovira, Fernando Trías de Bes',
            year: 2004,
            note: { en: 'Two knights search an enchanted forest for a magic four-leaf clover. One waits for luck, the other creates the conditions for it. A short fable.', vi: 'Hai hiệp sĩ cùng đi tìm cây cỏ bốn lá thần kỳ trong khu rừng. Một người chờ vận may, người kia tự tạo ra điều kiện cho nó. Một ngụ ngôn ngắn về may mắn.' },
          },
          {
            title: { en: 'Believe in Yourself', vi: 'Niềm tin mở lối' },
            author: 'Joseph Murphy',
            year: 1955,
            note: { en: 'Joseph Murphy on the power of the subconscious: what we believe about ourselves shapes what we can do. Change starts with belief.', vi: 'Joseph Murphy viết về sức mạnh của tiềm thức: điều ta tin về chính mình ảnh hưởng tới điều ta làm được. Muốn thay đổi, hãy bắt đầu từ niềm tin.' },
          },
          {
            title: 'Con đường đi đến thành công bằng sự tử tế',
            author: 'Inamori Kazuo',
            note: { en: 'Kyocera founder Inamori Kazuo pairs his own business lessons with the ideas of the samurai Saigo Takamori: being a decent person is the base of lasting success.', vi: 'Inamori Kazuo, người sáng lập Kyocera, kết hợp bài học kinh doanh của mình với tư tưởng của samurai Saigo Takamori: làm người tử tế là nền tảng của thành công bền lâu.' },
          },
        ],
      },
      {
        name: { en: 'Psychology and skills', vi: 'Tâm lý và kỹ năng' },
        books: [
          {
            title: 'Không phải sói nhưng cũng đừng là cừu',
            author: 'Lê Bảo Ngọc',
            note: { en: 'You do not need to be a wolf, but do not be a sheep either. Lê Bảo Ngọc writes frankly about reading people and standing up for your own worth.', vi: 'Không cần hung hăng như sói, nhưng cũng đừng hiền tới mức để người khác bắt nạt. Lê Bảo Ngọc viết thẳng thắn về cách hiểu lòng người và giữ giá trị của mình.' },
          },
          {
            title: { en: 'You Are Not So Smart', vi: 'Bạn không thông minh lắm đâu' },
            author: 'David McRaney',
            year: 2011,
            note: { en: 'We think we are rational, but our brains fool us all the time. Each short chapter explains a bias or thinking error that everyone falls for.', vi: 'Ta tin mình sáng suốt, nhưng bộ não thường tự lừa dối. Mỗi chương ngắn của David McRaney giải thích một thiên kiến hay lối nghĩ sai mà ai cũng mắc.' },
          },
          {
            title: { en: 'You Are Now Less Dumb', vi: 'Bạn đỡ ngu ngơ rồi đấy' },
            author: 'David McRaney',
            year: 2013,
            note: { en: 'The follow-up to You Are Not So Smart. David McRaney shows more of the ways we delude ourselves, and how to fall for them less often.', vi: 'Phần tiếp theo của Bạn không thông minh lắm đâu. David McRaney tiếp tục chỉ ra những cách ta tự huyễn hoặc mình, và làm sao để bớt mắc bẫy.' },
          },
          {
            title: 'Tâm lý học hành vi',
            author: 'Chu Kiến Quốc',
            note: { en: 'Why do we do what we do? This book explains familiar everyday behaviour and the psychology behind it, to help us understand ourselves and others.', vi: 'Vì sao ta làm những điều ta vẫn làm? Sách giải thích các hành vi quen thuộc hằng ngày và tâm lý phía sau chúng, để hiểu mình và hiểu người hơn.' },
          },
          {
            title: { en: 'How to Win Friends and Influence People', vi: 'Đắc nhân tâm' },
            author: 'Dale Carnegie',
            year: 1936,
            note: { en: 'Dale Carnegie’s classic on dealing with people: take a real interest, listen, praise sincerely and correct others without hurting them.', vi: 'Cuốn sách kinh điển của Dale Carnegie về giao tiếp: quan tâm thật lòng, biết lắng nghe, khen chân thành và góp ý mà không làm người khác tổn thương.' },
          },
          {
            title: 'Bí quyết kiểm soát cơn giận',
            author: 'Kuranari Hiroshi',
            note: { en: 'A guide to noticing anger early, understanding where it comes from and staying calm, so it does not damage your work and relationships.', vi: 'Hướng dẫn nhận ra cơn giận từ sớm, hiểu nó đến từ đâu và giữ bình tĩnh, để cảm xúc không làm hỏng công việc và các mối quan hệ.' },
          },
          {
            title: { en: 'You Can Have an Amazing Memory', vi: 'Siêu trí nhớ' },
            author: 'Dominic O’Brien',
            year: 2011,
            note: { en: 'Eight-time World Memory Champion Dominic O’Brien shares the techniques he uses to remember numbers, names and lists, with step-by-step exercises.', vi: 'Dominic O’Brien, tám lần vô địch trí nhớ thế giới, chia sẻ các kỹ thuật ông dùng để ghi nhớ con số, tên người và danh sách, kèm bài tập luyện từng bước.' },
          },
          {
            title: { en: 'Atomic Habits', vi: 'Atomic Habits: Thay đổi tí hon, hiệu quả bất ngờ' },
            author: 'James Clear',
            year: 2018,
            note: { en: 'James Clear shows how tiny changes, repeated, add up to big results. His four laws: make a habit obvious, attractive, easy and satisfying.', vi: 'James Clear cho thấy những thay đổi rất nhỏ, lặp lại đều đặn, sẽ cộng dồn thành khác biệt lớn. Bốn quy tắc: làm cho thói quen rõ ràng, hấp dẫn, dễ dàng và thỏa mãn.' },
          },
          {
            title: { en: 'The Power of Habit', vi: 'Sức mạnh của thói quen' },
            author: 'Charles Duhigg',
            year: 2012,
            note: { en: 'Charles Duhigg explains the habit loop: cue, routine, reward. Once you understand it, people, companies and even societies can change.', vi: 'Charles Duhigg giải thích vòng lặp của thói quen: gợi ý, hành động, phần thưởng. Hiểu vòng lặp đó, cá nhân, công ty và cả xã hội đều có thể thay đổi.' },
          },
          {
            title: { en: 'Outliers', vi: 'Những kẻ xuất chúng' },
            author: 'Malcolm Gladwell',
            year: 2008,
            note: { en: 'Why do some people succeed so far beyond others? Malcolm Gladwell looks past talent to birth dates, family, culture and some 10,000 hours of practice.', vi: 'Vì sao có người thành công vượt trội? Malcolm Gladwell nhìn vào thời điểm sinh ra, gia đình, văn hóa và khoảng 10.000 giờ luyện tập, thay vì chỉ tài năng.' },
          },
          {
            title: 'Kỹ năng phát triển bản thân',
            author: 'Kwon Min Chang',
            note: { en: 'Practical advice from Korean author Kwon Min Chang for people who want to know themselves better and improve day by day.', vi: 'Những lời khuyên thực tế của tác giả Hàn Quốc Kwon Min Chang cho người muốn hiểu mình hơn, rèn luyện và tiến bộ từng ngày.' },
          },
        ],
      },
      {
        name: { en: 'History and knowledge', vi: 'Lịch sử và kiến thức' },
        books: [
          {
            title: 'Thần thoại Hy Lạp',
            author: 'Nguyễn Văn Khỏa',
            note: { en: 'Nguyễn Văn Khỏa retells the Greek myths in Vietnamese: the gods of Olympus, heroes such as Heracles, and the Trojan War.', vi: 'Nguyễn Văn Khỏa kể lại thế giới thần thoại Hy Lạp bằng tiếng Việt: các vị thần trên đỉnh Olympus, những người anh hùng như Heracles, và cuộc chiến thành Troy.' },
          },
          {
            title: { en: 'The Story of World War I', vi: 'Đệ nhất thế chiến' },
            author: 'Robert Leckie',
            note: { en: 'Robert Leckie tells the story of the First World War, from the shooting in Sarajevo to the armistice of 1918: the fronts, the new weapons and the people.', vi: 'Robert Leckie thuật lại Thế chiến I từ vụ ám sát ở Sarajevo đến ngày đình chiến năm 1918: các mặt trận, vũ khí mới và những con người trong cuộc chiến.' },
          },
          {
            title: 'Các triều đại Việt Nam',
            author: 'Quỳnh Cư, Đỗ Đức Hùng',
            note: { en: 'Vietnamese history told dynasty by dynasty, from the Hùng kings to the Nguyễn, with the rulers and main events of each era.', vi: 'Lịch sử Việt Nam qua từng triều đại, từ thời Hùng Vương dựng nước đến nhà Nguyễn, với các đời vua và những sự kiện chính của mỗi thời.' },
          },
          {
            title: { en: 'The Art of War', vi: 'Tôn Tử binh pháp' },
            author: 'Tôn Vũ',
            note: { en: 'The ancient Chinese classic on strategy, in 13 chapters: know your enemy and yourself, choose your moment, and win without fighting if you can.', vi: 'Bộ binh pháp cổ của Trung Quốc gồm 13 thiên về chiến lược: biết người biết ta, chọn đúng thời điểm, và thắng mà không cần giao chiến là cách thắng hay nhất.' },
          },
          {
            title: { en: 'Economix', vi: 'Economix' },
            author: 'Michael Goodwin, Dan E. Burr',
            year: 2012,
            note: { en: 'The history of economics as a comic, from Adam Smith to the 2008 crisis. It explains how the economy works, and how it came to be this way.', vi: 'Lịch sử kinh tế học kể bằng truyện tranh, từ Adam Smith đến khủng hoảng 2008. Sách giải thích nền kinh tế vận hành thế nào và vì sao nó thành ra như hôm nay.' },
          },
          {
            title: { en: 'Rich Dad Poor Dad', vi: 'Dạy con làm giàu (Tập 1)' },
            author: 'Robert T. Kiyosaki',
            year: 1997,
            note: { en: 'Robert Kiyosaki compares what two fathers taught him about money: one said to study for a secure job, the other showed him how to make money work for him.', vi: 'Robert Kiyosaki so sánh lời dạy về tiền của hai người cha: một người khuyên học giỏi để có việc ổn định, một người dạy cách để đồng tiền làm việc cho mình.' },
          },
        ],
      },
    ],
  },

  about: {
    line: {
      en: 'I build enterprise software for Japanese clients, and my own products after work.',
      vi: 'Tôi làm phần mềm doanh nghiệp cho khách hàng Nhật, và tự xây sản phẩm riêng ngoài giờ.',
    },
    facts: [
      { value: { en: '2+ years', vi: '2+ năm' }, label: { en: 'in enterprise software', vi: 'phần mềm doanh nghiệp' } },
      { value: { en: '6 months', vi: '6 tháng' }, label: { en: 'onsite in Tokyo', vi: 'làm việc tại Tokyo' } },
      { value: { en: '5 projects', vi: '5 dự án' }, label: { en: 'of my own', vi: 'tự xây dựng' } },
    ],
  },

  /** 12 kỹ năng hiện sẵn trong cửa sổ Kỹ năng. */
  topSkills: [
    {
      group: { en: 'Used at work', vi: 'Dùng trong công việc' },
      items: [{ name: 'Java', icon: 'cup', hint: { en: 'Main programming language', vi: 'Ngôn ngữ lập trình chính' } }, { name: 'JavaScript', icon: 'js', hint: { en: 'Language for web pages', vi: 'Ngôn ngữ làm trang web' } }, { name: 'PL/SQL', icon: 'query', hint: { en: 'Works with stored data', vi: 'Xử lý dữ liệu' } }, { name: 'Oracle', icon: 'database', hint: { en: 'Database', vi: 'Cơ sở dữ liệu' } }, { name: 'Intra-mart', icon: 'flow', hint: { en: 'Japanese business platform', vi: 'Nền tảng doanh nghiệp Nhật' } }, { name: 'Unit & integration testing', icon: 'check', hint: { en: 'Finding bugs before release', vi: 'Tìm lỗi trước khi bàn giao' } }],
    },
    {
      group: { en: 'Used in my own projects', vi: 'Dùng trong dự án cá nhân' },
      items: [{ name: 'Spring Boot', icon: 'leaf', hint: { en: 'Builds the server side', vi: 'Xây phần máy chủ' } }, { name: 'React', icon: 'atom', hint: { en: 'Builds what users see', vi: 'Làm giao diện' } }, { name: 'TypeScript', icon: 'ts', hint: { en: 'JavaScript with fewer errors', vi: 'JavaScript ít lỗi hơn' } }, { name: 'PostgreSQL', icon: 'table', hint: { en: 'Database', vi: 'Cơ sở dữ liệu' } }, { name: 'Docker', icon: 'box', hint: { en: 'Packages apps to run anywhere', vi: 'Đóng gói ứng dụng' } }, { name: 'Cloudflare Workers', icon: 'cloud', hint: { en: 'Runs apps online', vi: 'Chạy ứng dụng trên mạng' } }],
    },
  ],
  /** Danh sách đầy đủ, mở ra khi bấm "Xem tất cả kỹ năng". Lấy từ CV, dự án công ty và thư viện trong mã nguồn các dự án cá nhân. */
  skills: [
    {
      title: { en: 'Programming languages', vi: 'Ngôn ngữ lập trình' },
      about: { en: 'What I write software in.', vi: 'Dùng để viết ra phần mềm.' },
      items: [{ name: 'Java', main: true }, { name: 'JavaScript', main: true }, { name: 'SQL', main: true }, { name: 'PL/SQL', main: true }, { name: 'VBA', main: true }, { name: 'TypeScript' }],
    },
    {
      title: { en: 'Behind the scenes', vi: 'Xử lý phía sau' },
      about: { en: 'What users don’t see: rules, workflows and security.', vi: 'Phần người dùng không thấy: tính toán, quy trình, bảo mật.' },
      items: [{ name: 'Spring Boot' }, { name: 'Spring Security' }, { name: 'Spring Data JPA' }, { name: 'MyBatis' }, { name: 'WebSocket' }, { name: 'Flowable' }, { name: 'Flyway' }, { name: 'Java Servlet', main: true }],
    },
    {
      title: { en: 'Screens', vi: 'Giao diện' },
      about: { en: 'What users see and click.', vi: 'Phần người dùng nhìn thấy và bấm vào.' },
      items: [{ name: 'React' }, { name: 'Vite' }, { name: 'HTML' }, { name: 'CSS' }, { name: 'Tailwind CSS' }, { name: 'React Router' }, { name: 'Svelte' }, { name: 'PWA' }],
    },
    {
      title: { en: 'Data', vi: 'Dữ liệu' },
      about: { en: 'Where information is stored and looked up.', vi: 'Nơi lưu và tra cứu thông tin.' },
      items: [{ name: 'Oracle', main: true }, { name: 'MySQL' }, { name: 'PostgreSQL' }, { name: 'Supabase' }, { name: 'Cloudflare D1' }, { name: 'IndexedDB' }],
    },
    {
      title: { en: 'Business systems', vi: 'Hệ thống doanh nghiệp' },
      about: { en: 'Screens, approval workflows and reports for companies.', vi: 'Màn hình, quy trình phê duyệt và báo cáo cho công ty.' },
      items: [{ name: 'Intra-mart', main: true }, { name: 'BloomMaker', main: true }, { name: 'Logic Designer', main: true }, { name: 'IM-Workflow', main: true }, { name: 'Script Development Model', main: true }, { name: 'eBuilder', main: true }, { name: 'SVF', main: true }, { name: 'JasperReports', main: true }],
    },
    {
      title: { en: 'Everyday tools', vi: 'Công cụ hằng ngày' },
      about: { en: 'For writing code, tracking changes and packaging software.', vi: 'Để viết code, lưu lịch sử thay đổi và đóng gói phần mềm.' },
      items: [{ name: 'Git', main: true }, { name: 'TortoiseSVN', main: true }, { name: 'Eclipse', main: true }, { name: 'Oracle SQL Developer', main: true }, { name: 'Apache Tomcat', main: true }, { name: 'VS Code' }, { name: 'IntelliJ IDEA' }, { name: 'Postman' }, { name: 'Maven' }, { name: 'Gradle' }, { name: 'Docker' }, { name: 'GitHub Actions' }],
    },
    {
      title: { en: 'Testing, connecting, going live', vi: 'Kiểm thử, kết nối, đưa lên mạng' },
      about: { en: 'For finding bugs, linking systems and running products online.', vi: 'Để tìm lỗi, nối các hệ thống và chạy sản phẩm trên mạng.' },
      items: [{ name: 'REST API' }, { name: 'OpenAPI (Swagger)' }, { name: 'i18n' }, { name: 'Unit & integration testing', main: true }, { name: 'JUnit' }, { name: 'Vitest' }, { name: 'Playwright' }, { name: 'Cloudflare Workers' }, { name: 'AWS EC2, S3' }],
    },
  ],

  adapt: {
    lead: { en: 'I don’t choose work by the stack I already know.', vi: 'Tôi không chọn việc theo công nghệ mình đã biết.' },
    open: {
      en: 'Backend, full-stack or software developer, in any industry: I’m ready to join. If your team uses something I have never worked with, I’ll learn it.',
      vi: 'Backend, full-stack hay kỹ sư phần mềm, ở lĩnh vực nào tôi cũng sẵn sàng tham gia. Nhóm dùng công nghệ tôi chưa từng làm thì tôi học.',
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
    { art: 'sports', title: { en: 'Sport', vi: 'Thể thao' }, text: { en: 'Chess, boxing, football and badminton. Happy to try others.', vi: 'Cờ vua, boxing, bóng đá và cầu lông. Sẵn sàng thử thêm môn khác.' }, nook: 'sports' },
    { art: 'football', title: { en: 'Messi', vi: 'Messi' }, text: { en: 'Football', vi: 'Bóng đá' } },
    { art: 'esports', title: { en: 'Faker', vi: 'Faker' }, text: { en: 'Esports', vi: 'Esports' } },
    { art: 'tea', title: { en: 'Trà tắc', vi: 'Trà tắc' }, text: { en: 'Iced kumquat tea', vi: 'Nhiều đá' } },
    { art: 'books', title: { en: 'Books', vi: 'Sách' }, text: { en: 'Detective stories and novels', vi: 'Trinh thám và tiểu thuyết' }, nook: 'library' },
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
      teamwork: [
        { en: 'Worked onsite alongside developers from several other companies.', vi: 'Làm việc onsite, hợp tác cùng lập trình viên của nhiều công ty khác.' },
        { en: 'Reached out early to ask questions, share progress and agree on how to solve issues.', vi: 'Chủ động liên lạc, trao đổi tiến độ và thống nhất cách xử lý vấn đề.' },
        { en: 'Planned my work and coordinated with the other teams to finish it on schedule.', vi: 'Lên kế hoạch công việc và phối hợp với các bên để hoàn thành đúng tiến độ.' },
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
      ongoing: true,
      description: {
        en: 'MeYu helps teachers run online English lessons that young children enjoy. Young children lose focus easily in front of a screen, and preparing every game takes teachers a lot of time. With MeYu, the teacher prepares the material once, sends a link, and the class plays and learns together during a Google Meet call.',
        vi: 'MeYu giúp giáo viên dạy tiếng Anh trực tuyến cho trẻ nhỏ bằng trò chơi. Trẻ dễ mất tập trung khi học qua màn hình, còn cô tốn nhiều thời gian soạn từng trò. Với MeYu, cô chuẩn bị học liệu một lần, gửi link cho bé, rồi cả lớp cùng chơi, cùng học trong lúc gọi Google Meet.',
      },
      points: [
        {
          en: 'Teacher and children see the lesson move together. The teacher follows how each child is doing and chooses when to show the answer.',
          vi: 'Màn hình của cô và bé cập nhật cùng lúc. Cô theo dõi được từng bé và chọn lúc công bố đáp án.',
        },
        {
          en: 'One set of words, pictures and sentences becomes games for listening, reading, speaking and spelling. Words can come from Excel, pictures from PDF.',
          vi: 'Một bộ từ, hình và câu dùng được cho nhiều trò luyện nghe, đọc, nói và đánh vần. Cô có thể nhập từ bằng Excel và lấy hình từ PDF.',
        },
        {
          en: 'Children earn stars in class and spend them on their own character, rooms, garden and pets, picking up the English name of each item along the way.',
          vi: 'Bé tích sao trong lớp để chăm chút nhân vật, căn phòng, khu vườn và thú cưng của mình, vừa chơi vừa học tên tiếng Anh của từng món.',
        },
        {
          en: 'If a child’s connection drops, the lesson reconnects and returns to the current question.',
          vi: 'Bé bị mất mạng giữa chừng thì phòng học tự kết nối lại và đưa bé về đúng câu đang học.',
        },
        {
          en: 'I was responsible for the whole product: interface, server, database, automated tests and deployment.',
          vi: 'Tôi phụ trách toàn bộ sản phẩm: giao diện, máy chủ, cơ sở dữ liệu, kiểm thử tự động và đưa lên mạng.',
        },
      ],
      learned: [
        { en: 'Keeping several screens in step in real time with WebSocket, and reconnecting after a dropped connection.', vi: 'Đồng bộ nhiều màn hình theo thời gian thực bằng WebSocket và tự kết nối lại khi mất mạng.' },
        { en: 'Designing screens for young children: large buttons, pictures and sound instead of written instructions.', vi: 'Thiết kế giao diện cho trẻ nhỏ: nút lớn, dùng hình và âm thanh thay cho chữ hướng dẫn.' },
        { en: 'Deploying with Docker and GitHub Actions, then backing up and restoring data.', vi: 'Triển khai bằng Docker và GitHub Actions, sao lưu và khôi phục dữ liệu.' },
      ],
      role: { en: 'Personal product', vi: 'Sản phẩm cá nhân' },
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
      demo: 'https://meyu-30rx.onrender.com/demo',
      site: 'https://meyu-30rx.onrender.com',
      siteNote: {
        en: 'The demo has sample data, ready to try. The official site needs a teacher code.',
        vi: 'Bản demo có sẵn dữ liệu mẫu để dùng thử. Trang chính thức cần mã giáo viên.',
      },
      source: 'https://github.com/tuongkhang-nguyen/Meyu',
    },
    {
      name: { en: 'Jin', vi: 'Jin' },
      ongoing: true,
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
      learned: [
        { en: 'Building a Telegram bot that runs serverless on Cloudflare Workers.', vi: 'Xây bot Telegram chạy serverless trên Cloudflare Workers.' },
        { en: 'Designing money data so that every change can be traced and undone.', vi: 'Thiết kế dữ liệu tiền bạc để mọi thay đổi đều truy lại và hoàn tác được.' },
        { en: 'Turning everyday Vietnamese messages into structured data with rules.', vi: 'Dùng bộ quy tắc để chuyển tin nhắn tiếng Việt hằng ngày thành dữ liệu có cấu trúc.' },
      ],
      role: { en: 'Personal product, release candidate', vi: 'Sản phẩm cá nhân, bản thử nghiệm trước phát hành' },
      tech: ['TypeScript', 'Cloudflare Workers', 'D1', 'Telegram Bot API'],
      // Tin nhắn do bot tạo ra từ dữ liệu giả, dựng lại trong khung chat.
      images: [
        { src: '/projects/jin/expense.webp', alt: { en: 'An expense receipt with hidden balance, and what is left to spend today', vi: 'Biên nhận khoản chi đang ẩn số dư, và số tiền hôm nay còn tiêu được' } },
        { src: '/projects/jin/net-worth.webp', alt: { en: 'Three expenses saved at once with one Undo, and net worth', vi: 'Ba khoản chi lưu một lần, hoàn tác một nút, và tài sản ròng' } },
        { src: '/projects/jin/memory.webp', alt: { en: 'The notes bot: a line is saved, then found again', vi: 'Bot ghi nhớ: lưu một câu rồi tìm lại' } },
      ],
      sketch: 'chat',
    },
    {
      name: { en: 'Jin Reader', vi: 'Jin Reader' },
      ongoing: true,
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
      learned: [
        { en: 'Building a web app that installs on a device and works offline.', vi: 'Xây ứng dụng web cài được lên máy và dùng được khi không có mạng.' },
        { en: 'Storing data on the device first, then syncing it across several devices.', vi: 'Lưu dữ liệu trên máy trước, rồi đồng bộ giữa nhiều thiết bị.' },
        { en: 'Keeping very long books smooth by rendering only the chapters around the reader.', vi: 'Giữ cho truyện rất dài vẫn mượt bằng cách chỉ dựng các chương quanh chỗ đang đọc.' },
      ],
      role: { en: 'Personal product', vi: 'Sản phẩm cá nhân' },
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
      ongoing: true,
      wide: true,
      description: {
        en: 'A project and task tracker with a review step built in. Work moves from To do to In progress, In review and Done, on a list or a Kanban board.',
        vi: 'Ứng dụng quản lý dự án và công việc có sẵn bước nghiệm thu. Việc đi từ Cần làm sang Đang làm, Chờ nghiệm thu rồi Hoàn thành, xem dạng danh sách hoặc bảng Kanban.',
      },
      points: [
        {
          en: 'Only the chosen reviewer can accept the work or send it back with a comment. A blocked task has to be unblocked before it can be submitted.',
          vi: 'Chỉ người được chỉ định nghiệm thu mới chấp nhận kết quả hoặc trả lại kèm góp ý. Việc đang bị chặn phải gỡ chặn rồi mới gửi nghiệm thu được.',
        },
        {
          en: 'Personal and team timesheets, with charts and a calendar.',
          vi: 'Bảng giờ làm của từng người và của cả nhóm, có biểu đồ và lịch.',
        },
        {
          en: 'Comments with mentions and quotes, live notifications and deadline reminders.',
          vi: 'Bình luận có nhắc tên và trích dẫn, thông báo tức thời và nhắc việc sắp đến hạn.',
        },
        {
          en: 'If two people edit the same task, the later save is stopped instead of overwriting the first.',
          vi: 'Hai người cùng sửa một công việc thì lần lưu sau được chặn lại, không ghi đè lên lần trước.',
        },
        {
          en: 'About 200 automated tests for the server and more than 40 for the interface. Vietnamese and English, light and dark.',
          vi: 'Khoảng 200 bài kiểm thử tự động cho máy chủ và hơn 40 cho giao diện. Có tiếng Việt và tiếng Anh, nền sáng và tối.',
        },
      ],
      learned: [
        { en: 'Checking permissions and work rules on the server, because hiding a button is not enough.', vi: 'Kiểm tra quyền và quy tắc công việc ở máy chủ, vì ẩn một cái nút là chưa đủ.' },
        { en: 'Handling two people editing the same task without losing anyone’s changes.', vi: 'Xử lý khi hai người cùng sửa một công việc mà không làm mất dữ liệu của ai.' },
        { en: 'Sending live notifications with Server-Sent Events.', vi: 'Gửi thông báo tức thời bằng Server-Sent Events.' },
        { en: 'Seeing the same work as a developer, a tester, a team leader and a project manager.', vi: 'Nhìn cùng một công việc từ phía lập trình viên, tester, trưởng nhóm và quản lý dự án.' },
      ],
      role: { en: 'Personal project: programming, testing and project management', vi: 'Dự án cá nhân: lập trình, kiểm thử và quản lý dự án' },
      tech: ['React', 'Java 21', 'Spring Boot', 'Spring Security', 'MyBatis', 'MySQL', 'Server-Sent Events'],
      images: [
        { group: { en: 'Tasks', vi: 'Công việc' }, src: '/projects/flowtrack/board.webp', alt: { en: 'Kanban board: four stages, with a blocked and overdue task marked', vi: 'Bảng Kanban bốn bước, có đánh dấu việc bị chặn và quá hạn' } },
        { src: '/projects/flowtrack/list.webp', alt: { en: 'The same tasks as a list, with filters, priority and progress', vi: 'Cùng các việc đó ở dạng danh sách, có bộ lọc, độ ưu tiên và tiến độ' } },
        { src: '/projects/flowtrack/create.webp', alt: { en: 'New task: description, acceptance criteria, reviewer and dates', vi: 'Tạo công việc: mô tả, tiêu chí hoàn thành, người nghiệm thu và thời hạn' } },
        { group: { en: 'Overview', vi: 'Tổng quan' }, src: '/projects/flowtrack/overview.webp', alt: { en: 'Project overview: progress, hours, workload and what needs attention', vi: 'Tổng quan dự án: tiến độ, giờ làm, phân bổ việc và điều cần chú ý' } },
        { src: '/projects/flowtrack/projects.webp', alt: { en: 'All projects, with your role in each one', vi: 'Danh sách dự án và vai trò của mình trong từng dự án' } },
        { group: { en: 'Details and review', vi: 'Chi tiết và nghiệm thu' }, src: '/projects/flowtrack/detail.webp', alt: { en: 'Task details: the current stage, progress, people and deadline', vi: 'Chi tiết công việc: đang ở bước nào, tiến độ, người phụ trách và thời hạn' } },
        { src: '/projects/flowtrack/review.webp', alt: { en: 'Review form: the result next to the acceptance criteria', vi: 'Phiếu nghiệm thu: kết quả đặt cạnh tiêu chí hoàn thành' } },
        { src: '/projects/flowtrack/comments.webp', alt: { en: 'Discussion on a task, with a mention and a quoted reply', vi: 'Trao đổi trong công việc, có nhắc tên và trích dẫn' } },
        { group: { en: 'Working hours', vi: 'Giờ làm' }, src: '/projects/flowtrack/timesheet-charts.webp', alt: { en: 'Team timesheet: hours by member and by day', vi: 'Giờ làm của nhóm theo từng người và từng ngày' } },
        { src: '/projects/flowtrack/timesheet-calendar.webp', alt: { en: 'The same hours on a monthly calendar', vi: 'Cùng số giờ đó xem trên lịch tháng' } },
        { src: '/projects/flowtrack/my-timesheet.webp', alt: { en: 'Personal timesheet for the month', vi: 'Bảng giờ làm cá nhân trong tháng' } },
        { group: { en: 'Team and account', vi: 'Nhóm và tài khoản' }, src: '/projects/flowtrack/members.webp', alt: { en: 'Project members and their roles', vi: 'Thành viên dự án và vai trò của từng người' } },
        { src: '/projects/flowtrack/history.webp', alt: { en: 'Project history: who changed what, and when', vi: 'Lịch sử dự án: ai đã thay đổi gì, vào lúc nào' } },
        { src: '/projects/flowtrack/notifications.webp', alt: { en: 'Notifications, shown in dark mode', vi: 'Thông báo, chụp ở nền tối' } },
        { src: '/projects/flowtrack/account.webp', alt: { en: 'Account settings', vi: 'Cài đặt tài khoản' } },
        { src: '/projects/flowtrack/login.webp', alt: { en: 'Sign-in page', vi: 'Trang đăng nhập' } },
      ],
      sketch: 'board',
    },
    {
      name: { en: 'JinFlow', vi: 'JinFlow' },
      ongoing: true,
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
      learned: [
        { en: 'Using the Flowable workflow engine for approvals with several levels and parallel approvers.', vi: 'Dùng công cụ quy trình Flowable để duyệt nhiều cấp và nhiều người cùng lúc.' },
        { en: 'Turning rules that differ between companies into settings instead of new code.', vi: 'Biến quy định khác nhau của từng công ty thành cấu hình thay vì viết code mới.' },
        { en: 'Keeping each company’s data, roles and departments separate in one system.', vi: 'Tách riêng dữ liệu, vai trò và phòng ban của từng công ty trong cùng một hệ thống.' },
      ],
      role: { en: 'Personal project, running locally and not deployed yet', vi: 'Dự án cá nhân, đang chạy trên máy, chưa triển khai' },
      tech: ['Java 21', 'Spring Boot', 'Flowable', 'PostgreSQL', 'React', 'TypeScript'],
      images: [
        { src: '/projects/jinflow/detail.webp', alt: { en: 'An overtime request waiting at the first of two approval levels', vi: 'Đơn làm thêm giờ đang chờ duyệt ở cấp 1 trên 2' } },
        { src: '/projects/jinflow/return.webp', alt: { en: 'Returning a request to an earlier approval level, with a reason', vi: 'Trả đơn về một cấp đã duyệt, kèm lý do' } },
        { src: '/projects/jinflow/builder.webp', alt: { en: 'Building a new request form in the browser', vi: 'Tạo loại đơn mới ngay trên trình duyệt' } },
        { src: '/projects/jinflow/policy.webp', alt: { en: 'Leave policy and the days each person has left', vi: 'Chính sách nghỉ và số ngày phép còn lại của từng người' } },
      ],
      sketch: 'approval',
    },
  ],
};

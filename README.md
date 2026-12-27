# Portfolio

Astro 6, Tailwind CSS 4 và TypeScript. Trang tĩnh, song ngữ: `/` là tiếng Anh, `/vi/` là tiếng Việt.

Mở đầu là căn phòng. Khi cuộn, khung hình phóng vào màn hình máy tính rồi thành một hệ điều hành nhỏ, mỗi mục là một cửa sổ kéo và thu gọn được.

## Chạy trên máy

Cần Node từ 22.12 và pnpm.

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # kiểm tra kiểu dữ liệu rồi build ra dist/
pnpm preview   # xem bản build
```

## Thay thông tin của bạn

- [ ] `src/data/portfolio.ts`: toàn bộ thông tin cá nhân, mỗi nội dung có `vi` và `en`.
- [ ] `public/cv-vi.pdf` và `public/cv-en.pdf`: nút "Tải CV" tự hiện khi có file.
- [ ] Dự án chia hai mục trong `portfolio.ts`: `projects` là dự án cá nhân, `companyProjects` là dự án công ty. Dự án công ty không ghi tên khách hàng hay mã nội bộ.
- [ ] Ảnh dự án: bỏ vào `public/projects/` rồi thêm vào `images` của dự án, mỗi ảnh có `src` và `alt` hai ngôn ngữ. Ảnh tỉ lệ 16:9 là vừa khung nhất. Từ hai ảnh trở lên sẽ có nút chuyển ảnh, `alt` hiện làm chú thích. Thêm `group` vào ảnh đầu mỗi nhóm để có nút nhảy tới nhóm đó.
- [ ] Link dự án: điền `demo` và `source` khi dự án đã công khai.
- [ ] Căn phòng, mục `room` trong `portfolio.ts`:
  - `photo`: bỏ ảnh của bạn vào `public/` rồi điền `'/toi.jpg'`. Ảnh dọc tỉ lệ 4:5 là vừa khung nhất.
  - `idols`: hai khung trên kệ sách. Mặc định vẽ áo đấu theo tên, số và màu, thêm `image: '/ten-anh.jpg'` nếu muốn thay bằng ảnh.
  - `books`: hai thể loại trên hai gáy sách dày trong tủ, viết cả hai ngôn ngữ.
- [ ] Tủ sách, mục `library`: đang là sách mẫu nhưng đã được hiện trên trang online (`sample: false`). Mỗi cuốn chỉ cần `title` và `author`, còn `year`, `note` không bắt buộc. Thêm bao nhiêu cuốn hay thể loại cũng được: mỗi thể loại một màu bìa, sách tự xuống hàng. Thêm `favourite: true` cho vài cuốn bạn thích nhất: mới mở tủ chỉ bày những cuốn này (khoảng 6 cuốn là vừa một hàng), bấm "Xem cả tủ sách" mới hiện đủ. Thay sách của bạn vào là xong; muốn tạm ẩn tủ sách thì đổi `sample` thành `true`.
  - `authors`: ảnh tác giả ở kệ dưới, cũng đang là mẫu. Tên phải viết giống `author` của sách thì bấm vào ảnh mới lọc được. Bỏ ảnh dọc 4:5 vào `public/authors/` rồi điền `photo`. Trang công khai nên hãy dùng ảnh được phép dùng lại, ví dụ trên Wikimedia Commons; ảnh ghi CC BY thì phải ghi tên người chụp trên trang.
  - Nguồn ảnh hiện tại (Wikimedia Commons, đã cắt và chuyển đen trắng): Conan Doyle của Walter Benington, Christie của Joop van Bilsen / Anefo (CC0), Puzo của Bernard Gotfryd, Murakami của Ministerio de Cultura y Patrimonio Ecuador, Harper Lee của Truman Capote, Saint-Exupéry và Fitzgerald không rõ người chụp.
- [ ] `email`, `links`, `demo`, `source`: đang là mẫu (chứa `example.com`). Mẫu chỉ hiện khi chạy `pnpm dev`, kèm nhãn "mẫu", còn bản build tự ẩn. Thay bằng thông tin thật là hiện.

## Sửa giao diện

- `src/data/ui.ts`: chữ trên nút và tiêu đề mục.
- `src/styles/global.css`: màu bên trong màn hình (ngày và đêm), nằm ở đầu file.
- `src/layouts/Base.astro`: màu căn phòng theo từng giờ. Trời tối từ 18:00 đến 5:30. Xem thử giờ khác bằng cách thêm `?gio=17.5` vào địa chỉ.
- `src/components/Room.astro` và `Cat.astro`: tranh căn phòng và con mèo. Câu giới thiệu dưới lời chào (`pitch`) và bốn dòng trên màn hình máy tính (`facts`) sửa ở `portfolio.ts`.
- `src/scripts/room.ts`: cảnh phóng vào màn hình, mắt mèo. Vào trong rồi thì cuộn lên không ra lại căn phòng, chỉ ra bằng nút trên menu.
- `src/components/Deck.astro` và `src/scripts/settings.ts`: bàn phím điều khiển trên bàn, sáu phím là sáu cài đặt của trang (ngày, đêm, theo giờ thật, ngôn ngữ, hiệu ứng, toàn màn hình).
- `src/components/Sports.astro`: góc thể thao. Mỗi lúc một môn tràn màn hình, chọn môn bằng dụng cụ trên kệ gỗ. Hình của từng sân nằm ở `src/components/sports`, luật chơi ở tệp cùng tên trong `src/scripts/sports` (`kit.ts` là đồ dùng chung: lò xo, mảnh vụn, mặt mèo; `index.ts` lo đổi sân và vuốt chạm). Thế cờ nằm ở `PUZZLES` trong `chess.ts`, mỗi thế phải có đúng một nước chiếu hết. Bảng quảng cáo quanh sân bóng tự lấy tên các dự án cá nhân.
- `src/scripts/nook.ts`: cảnh máy quay lại gần, mở và đóng, dùng chung cho tủ sách và góc thể thao.
- `src/components/Library.astro` và `src/scripts/library.ts`: tủ sách. Màu của từng thể loại nằm ở `bookLook.ts`.
- `src/scripts/desktop.ts`: kéo, thu gọn cửa sổ, soạn email.
- `src/assets/og-room.png`: nền của ảnh hiện ra khi chia sẻ link. Tên và vị trí được tự ghép vào lúc build.

## Đưa lên Vercel

1. Đẩy thư mục này lên một repo GitHub.
2. Trên vercel.com, chọn Add New > Project và chọn repo. Vercel tự nhận ra Astro.
3. Dùng tên miền riêng thì thêm biến môi trường `SITE_URL`, ví dụ `https://tenban.dev`.

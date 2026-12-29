# Hướng dẫn chạy và cập nhật portfolio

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
- [ ] Ảnh hành trình trong cửa sổ Về tôi: bỏ ảnh vào `public/journey/` rồi thêm vào `photos` của chặng tương ứng trong `src/data/journey.ts`, mỗi ảnh có `src`, `alt` và `caption` hai ngôn ngữ. Ảnh WebP hoặc JPG, cạnh dài khoảng 1600 px, dưới 300 KB. Chặng có một ảnh thì giữ nguyên tỉ lệ, từ hai ảnh trở lên thì thẻ cắt vuông ở giữa; bấm vào thì hiện trọn vẹn. Chặng chưa có ảnh tự hiện hình vẽ.
- [ ] Dự án chia hai mục trong `portfolio.ts`: `projects` là dự án cá nhân, `companyProjects` là dự án công ty. Dự án công ty không ghi tên khách hàng hay mã nội bộ.
- [ ] Ảnh dự án: bỏ vào `public/projects/` rồi thêm vào `images` của dự án, mỗi ảnh có `src` và `alt` hai ngôn ngữ. Ảnh tỉ lệ 16:9 là vừa khung nhất. Từ hai ảnh trở lên sẽ có nút chuyển ảnh, `alt` hiện làm chú thích. Thêm `group` vào ảnh đầu mỗi nhóm để có nút nhảy tới nhóm đó.
- [ ] Dự án còn làm tiếp: để `ongoing: true` thì thanh tiêu đề có nhãn "Đang phát triển". Xong thì xóa dòng đó.
- [ ] Ảnh dự án chụp cả màn hình máy tính: thêm `wide: true` để thẻ rộng cả hàng, chữ trong ảnh mới đọc được.
- [ ] Link dự án: điền `demo` và `source` khi dự án đã công khai.
- [ ] Căn phòng, mục `room` trong `portfolio.ts`:
  - `photo`: bỏ ảnh của bạn vào `public/` rồi điền `'/toi.jpg'`. Ảnh dọc tỉ lệ 4:5 là vừa khung nhất.
  - `idols`: hai khung trên kệ sách. Mặc định vẽ áo đấu theo tên, số và màu, thêm `image: '/ten-anh.jpg'` nếu muốn thay bằng ảnh.
  - `books`: hai thể loại trên hai gáy sách dày trong tủ, viết cả hai ngôn ngữ.
- [x] Tủ sách, mục `library`: sách thật, lấy từ Instagram triple_tea2 và hai video TikTok của sugar_tea02. Mỗi cuốn chỉ cần `title` và `author`, còn `year`, `note` không bắt buộc. `note` là phần giới thiệu ngắn 2-3 câu, hiện khi mở sách. Thêm bao nhiêu cuốn hay thể loại cũng được: mỗi thể loại một màu bìa, sách tự xuống hàng. Thêm `favourite: true` cho vài cuốn bạn thích nhất: mới mở tủ chỉ bày những cuốn này (tới 7 cuốn thì một hàng, nhiều hơn thì tự chia hai hàng), bấm "Xem cả tủ sách" mới hiện đủ. Muốn tạm ẩn tủ sách thì đổi `sample` thành `true`.
  - `authors`: tác giả ở kệ dưới, chưa có ảnh thì hiện chữ cái đầu của tên. Tác giả đã mất thì thêm `late: true`, ảnh tự thành đen trắng. Tên phải viết giống `author` của sách thì bấm vào ảnh mới lọc được. Bỏ ảnh dọc 4:5 vào `public/authors/` rồi điền `photo`. Trang công khai nên hãy dùng ảnh được phép dùng lại, ví dụ trên Wikimedia Commons; ảnh ghi CC BY thì phải ghi tên người chụp trên trang.
  - Ảnh dùng lại tự do (Wikimedia Commons, đã cắt): Christie của Joop van Bilsen / Anefo (CC0), Murakami của Ministerio de Cultura y Patrimonio Ecuador. Tác giả không lộ mặt thì dùng `/authors/an-mat.svg`, hình bóng người tự vẽ.
  - Ảnh còn bản quyền, chỉ dùng cho trang cá nhân, gỡ nếu chủ ảnh yêu cầu: Higashino (The Hollywood Reporter, qua Wikipedia tiếng Anh), Minato Kanae (© Ayako Shumobayashi, trang Hachette), Tử Kim Trần (Bắc Kinh Nhật báo), Chan Ho-Kei (陳嘉元, HK01), Hae Min (© Myeonghak Jang, trang Penguin Random House).
- [ ] `email`, `links`, `demo`, `source`: đang là mẫu (chứa `example.com`). Mẫu chỉ hiện khi chạy `pnpm dev`, kèm nhãn "mẫu", còn bản build tự ẩn. Thay bằng thông tin thật là hiện.

## Sửa giao diện

- `src/data/ui.ts`: chữ trên nút và tiêu đề mục.
- `src/styles/global.css`: màu bên trong màn hình (ngày và đêm), nằm ở đầu file.
- `src/layouts/Base.astro`: màu căn phòng theo từng giờ. Trời tối từ 18:00 đến 5:30. Xem thử giờ khác bằng cách thêm `?gio=17.5` vào địa chỉ.
- `src/components/Room.astro` và `Cat.astro`: tranh căn phòng và con mèo. Câu dưới lời chào (`tagline`) và ba con số trên màn hình máy tính (`facts`) sửa ở `portfolio.ts`.
- `src/scripts/room.ts`: cảnh phóng vào màn hình, mắt mèo. Vào trong rồi thì cuộn lên không ra lại căn phòng, chỉ ra bằng nút trên menu.
- `src/components/Deck.astro` và `src/scripts/settings.ts`: bàn phím điều khiển trên bàn, sáu phím là sáu cài đặt của trang (ngày, đêm, theo giờ thật, ngôn ngữ, hiệu ứng, toàn màn hình).
- `src/components/Sports.astro`: góc thể thao. Mỗi lúc một môn tràn màn hình, chọn môn bằng dụng cụ trên kệ gỗ. Hình của từng sân nằm ở `src/components/sports`, luật chơi ở tệp cùng tên trong `src/scripts/sports` (`kit.ts` là đồ dùng chung: lò xo, mảnh vụn, mặt mèo; `index.ts` lo đổi sân và vuốt chạm). Thế cờ nằm ở `PUZZLES` trong `chess.ts`, mỗi thế phải có đúng một nước chiếu hết. Bảng quảng cáo quanh sân bóng tự lấy tên các dự án cá nhân.
- `src/components/Journey.astro`, `StopArt.astro` và `src/scripts/journey.ts`: bản đồ hành trình, hình vẽ cho chặng chưa có ảnh, máy bay và khung phóng to ảnh.
- `src/components/Skills.astro`: cửa sổ Kỹ năng và các biểu tượng. 12 kỹ năng hiện sẵn (`topSkills`) và bảng đầy đủ mở đè lên trang (`skills`) sửa ở `portfolio.ts`.
- `src/scripts/nook.ts`: cảnh máy quay lại gần, mở và đóng, dùng chung cho tủ sách và góc thể thao.
- `src/components/Library.astro` và `src/scripts/library.ts`: tủ sách. Màu của từng thể loại nằm ở `bookLook.ts`.
- `src/scripts/desktop.ts`: kéo, thu gọn cửa sổ, soạn email.
- `src/assets/og-room.png`: nền của ảnh hiện ra khi chia sẻ link. Tên và vị trí được tự ghép vào lúc build.

## Đưa lên Vercel

1. Đẩy thư mục này lên một repo GitHub.
2. Trên vercel.com, chọn Add New > Project và chọn repo. Vercel tự nhận ra Astro.
3. Dùng tên miền riêng thì thêm biến môi trường `SITE_URL`, ví dụ `https://tenban.dev`.

[vercel.json](../vercel.json) cho trình duyệt nhớ ảnh trong `public/projects`, `public/authors` và `public/journey` một ngày để lần sau mở nhanh. Thay ảnh mà muốn người xem cũ thấy ngay thì đặt tên file mới.

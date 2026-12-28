# MeYu

[Tiếng Việt](#tiếng-việt) · [English](#english) · [Đoạn dán vào portfolio.ts](#đoạn-dán-vào-portfoliots)

---

## Tiếng Việt

**Lớp học tiếng Anh trực tuyến cho trẻ nhỏ. Cô chuẩn bị từ và hình một lần, rồi dùng lại cho mười một trò chơi.**

MeYu chạy song song với Google Meet. Cô mở phòng và gửi link, bé bấm vào là học, không cần tài khoản hay mật khẩu. Cô thấy từng bé đã trả lời chưa và chọn lúc hiện đáp án.

![Cùng một câu hỏi trên màn hình của cô và trên điện thoại của bé](../public/projects/meyu/realtime.webp)

*Cùng một câu hỏi, cùng một lúc: cô thấy hai trong ba bé đã chọn, còn bé trên điện thoại đang chờ cô hiện đáp án.*

| | |
| --- | --- |
| **Vai trò** | Sản phẩm cá nhân, đang phát triển |
| **Người dùng** | Giáo viên dạy tiếng Anh trực tuyến, lớp 1–1 hoặc nhóm tối đa 6 bé |
| **Công nghệ** | Java 21, Spring Boot 4, React 19, WebSocket, PostgreSQL (Supabase), Docker, Render |

### Bài toán

Dạy trẻ nhỏ qua màn hình có ba cái khó: bé chưa đọc được hướng dẫn, cô khó biết bé nào đang theo kịp, và mỗi trò chơi lại phải soạn từ đầu. MeYu gom cả ba vào một phòng học.

### Cô chuẩn bị một lần

Giáo trình chia theo chủ đề, mỗi từ có hình và nghĩa. Cô nhập từ vựng bằng Excel và lấy hình từ tệp PDF.

![Bốn chủ đề Animals, Toys, Food và Weather trong một giáo trình](../public/projects/meyu/curriculum.webp)

![Bảng từ vựng chủ đề Animals, mỗi từ có hình và nghĩa tiếng Việt](../public/projects/meyu/vocabulary.webp)

Khi mở phòng, cô chọn trò và chọn luôn bé sẽ học hôm nay.

![Bước mở phòng với câu hỏi "Bé nào học hôm nay?"](../public/projects/meyu/open-room.webp)

### Trong giờ học

Bé vào phòng bằng nhân vật của mình và thấy số sao đang có.

![Phòng chờ chào bé An, có nhân vật của bé và số sao đang để dành](../public/projects/meyu/waiting-room.webp)

Cô theo dõi từng bé ngay cạnh bảng câu hỏi, tặng thêm sao hoặc tạm dừng để nói.

![Màn hình của cô với câu hỏi, danh sách bé và nút hiện đáp án](../public/projects/meyu/teacher-classroom.webp)

Khi cô hiện đáp án, bé thấy từ, hình và nghĩa cùng nhau, kèm một lời khen nhắc lại đúng từ vừa học.

![Bé trả lời đúng từ "lion" và được khen](../public/projects/meyu/child-answer.webp)

### Mười một trò chơi từ cùng một bộ từ

| Kỹ năng | Trò chơi |
| --- | --- |
| Nghe | Nghe và chạm hình, Tìm đồ vật |
| Đọc | Nhìn hình chọn từ, Đọc nghĩa chọn từ, Đúng/Sai nhanh |
| Đánh vần và đặt câu | Điền chữ còn thiếu, Điền câu |
| Nói | Vòng quay may mắn, Đoán hình bí ẩn |
| Ôn tập qua đua xe | Word Race Classic, Word Race Adventure |

![Đường đua Word Race Adventure, bé lái xe bằng nhân vật của mình](../public/projects/meyu/race-adventure.webp)

*Word Race Adventure: bé lái xe, gom xu và dừng ở trạm để trả lời câu hỏi.*

| Tìm đồ vật | Đoán hình bí ẩn |
| --- | --- |
| ![Bé tìm quả bóng trong sáu món đồ chơi](../public/projects/meyu/game-find.webp) | ![Hình được mở dần từng ô](../public/projects/meyu/game-mystery.webp) |
| **Vòng quay may mắn** | **Điền chữ còn thiếu** |
| ![Vòng quay dừng ở từ "milk"](../public/projects/meyu/game-wheel.webp) | ![Bé tìm chữ còn thiếu trong từ "balloon"](../public/projects/meyu/game-letters.webp) |
| **Nghe và chạm hình** | **Word Race Classic** |
| ![Bé nghe từ "duck" rồi chọn một trong ba hình](../public/projects/meyu/game-listen.webp) | ![Xe ở vạch xuất phát và câu hỏi chọn từ](../public/projects/meyu/race-classic.webp) |

Cuối trò, cô biết từ nào bé còn nhầm để ôn lại. Bé thì nhận lời chúc mừng, không có bảng xếp hạng.

| Tổng kết của cô | Tổng kết của bé |
| --- | --- |
| ![Bảng tổng kết: số câu đúng và từ nhầm của từng bé](../public/projects/meyu/class-summary.webp) | ![Lời chúc mừng cùng số sao và điểm của bé](../public/projects/meyu/child-summary.webp) |

### Không gian của bé

Ở lớp 1–1, sao kiếm được trong giờ học được giữ lại qua các buổi. Bé dùng sao để thay trang phục, mở phòng, trồng vườn và làm bạn với thú cưng. Mỗi món đồ đều mang tên tiếng Anh.

Lúc bé đổi đồ, cô thấy đúng màn hình bé đang xem. Cô chỉ vào món nào, món đó sáng lên trên máy của bé, còn bé vẫn tự bấm.

![Cô xem An chọn đồ trong phòng chơi và chỉ vào quả bóng](../public/projects/meyu/watch-child.webp)

![Phòng ngủ của bé An với giường, đèn, kệ sách và chú mèo](../public/projects/meyu/kid-bedroom.webp)

![Phòng thay đồ có tủ áo, gương và các kiểu tóc để chọn](../public/projects/meyu/kid-wardrobe.webp)

- Hơn 200 lựa chọn ngoại hình, 5 căn phòng và cảnh, 6 góc vườn.
- 6 thú cưng, mỗi con sống ở nơi giống ngoài đời. Đến thăm cánh cụt thì bé tự mặc áo ấm.
- Trả lời sai không bị trừ sao. Không có hộp quà may rủi. Thú cưng không đói hay buồn khi bé nghỉ học.

| Bờ băng của cánh cụt | Ao sen trong vườn |
| --- | --- |
| ![Bé mặc áo ấm đến thăm chim cánh cụt](../public/projects/meyu/kid-pet.webp) | ![Ao sen với cây cầu đỏ, nhà chòi và thiên nga](../public/projects/meyu/kid-garden.webp) |

### Điểm kỹ thuật

- **Mỗi vai trò một góc nhìn.** Máy chủ gửi dữ liệu riêng cho cô và cho bé. Đáp án chỉ đến máy của bé khi cô công bố, nên không thể xem trước bằng công cụ của trình duyệt.
- **Mất mạng vẫn học tiếp.** Trình duyệt tự kết nối lại, tạm chuyển sang hỏi máy chủ định kỳ khi WebSocket gián đoạn, rồi đưa bé về đúng câu đang làm.
- **Không nhận thao tác cũ.** Mỗi lượt chơi có mã riêng. Cú chạm gửi muộn từ câu trước sẽ bị từ chối thay vì tính nhầm.
- **Lưu dữ liệu không làm chậm trò chơi.** Việc ghi sao xuống cơ sở dữ liệu chạy tách khỏi nhịp đường đua, nên cơ sở dữ liệu có chậm thì xe vẫn chạy.
- **Nhẹ trên máy yếu.** Khi giả lập bộ xử lý chậm đi bốn lần, phòng chờ, trò chọn từ và không gian của bé vẫn đạt khoảng 60 hình/giây.
- **Kiểm thử tự động.** Hơn 260 bài cho máy chủ và 130 bài cho giao diện, cùng các bài chạy trọn luồng cô và bé trên trình duyệt thật.

### Điều tôi học được

Cách thiết kế cho trẻ chưa đọc được hướng dẫn, và cách giữ mọi trình duyệt trong một buổi học khớp nhau.

---

## English

**An online English classroom for young children. The teacher prepares words and pictures once, then reuses them across eleven games.**

MeYu runs alongside Google Meet. The teacher opens a room and sends a link, and the child joins with one tap, without an account or password. The teacher sees who has answered and decides when to show the answer.

![The same question on the teacher's screen and on a child's phone](../public/projects/meyu/realtime.webp)

*One question, one moment: the teacher sees that two of three children have answered, while the child on the phone waits for the answer.*

| | |
| --- | --- |
| **Role** | Personal product, in active development |
| **Users** | Online English teachers, one-to-one or in groups of up to 6 children |
| **Built with** | Java 21, Spring Boot 4, React 19, WebSocket, PostgreSQL (Supabase), Docker, Render |

The interface is in Vietnamese, for Vietnamese teachers and children.

### The problem

Teaching young children through a screen is hard in three ways: they cannot read instructions yet, the teacher cannot easily tell who is keeping up, and every game has to be prepared from scratch. MeYu brings all three into one classroom.

### Prepare once

A course is divided into units, and each word has a picture and a meaning. Teachers can import vocabulary from Excel and pictures from PDF files.

![A course with four units: Animals, Toys, Food and Weather](../public/projects/meyu/curriculum.webp)

![The Animals word list, with a picture and Vietnamese meaning for each word](../public/projects/meyu/vocabulary.webp)

When opening a room, the teacher picks the game and the children who are learning today.

![The step where the teacher opens a room and picks today's children](../public/projects/meyu/open-room.webp)

### During the lesson

Children join as their own character and see how many stars they have.

![The waiting room greets An, showing the child's character and saved stars](../public/projects/meyu/waiting-room.webp)

The teacher follows each child right next to the question, and can give extra stars or pause the game to talk.

![The teacher's screen with the question, the children and the button that shows the answer](../public/projects/meyu/teacher-classroom.webp)

When the answer appears, the child sees the word, picture and meaning together, with praise that repeats the word just learned.

![A child gets the word "lion" right and is praised](../public/projects/meyu/child-answer.webp)

### Eleven games from one word list

| Skill | Games |
| --- | --- |
| Listening | Listen and Touch, Find the Objects |
| Reading | Picture to Word, Meaning to Word, True or False |
| Spelling and sentences | Missing Letters, Complete the Sentence |
| Speaking | Lucky Wheel, Guess the Picture |
| Review by racing | Word Race Classic, Word Race Adventure |

![Word Race Adventure, with the child's own character driving the kart](../public/projects/meyu/race-adventure.webp)

*Word Race Adventure: the child drives, collects coins and stops at stations to answer questions.*

| Find the Objects | Guess the Picture |
| --- | --- |
| ![A child looks for the ball among six toys](../public/projects/meyu/game-find.webp) | ![A picture is uncovered tile by tile](../public/projects/meyu/game-mystery.webp) |
| **Lucky Wheel** | **Missing Letters** |
| ![The wheel stops on the word "milk"](../public/projects/meyu/game-wheel.webp) | ![A child looks for the letter missing from "balloon"](../public/projects/meyu/game-letters.webp) |
| **Listen and Touch** | **Word Race Classic** |
| ![A child hears "duck" and picks one of three pictures](../public/projects/meyu/game-listen.webp) | ![A kart at the start line with a word question](../public/projects/meyu/race-classic.webp) |

At the end, the teacher sees which words each child mixed up. The child gets a celebration, and there is no leaderboard.

| Teacher's summary | Child's summary |
| --- | --- |
| ![Correct answers and mixed-up words for each child](../public/projects/meyu/class-summary.webp) | ![A celebration with the child's stars and points](../public/projects/meyu/child-summary.webp) |

### The child's own world

In one-to-one lessons, stars are kept for next time. Children spend them on clothes, rooms, a garden and pets. Every item is labelled with its English name.

While a child is choosing, the teacher sees the same screen live. When the teacher points at an item, it lights up on the child's device, and the child still does the tapping.

![The teacher watches An choose in the playroom and points at the ball](../public/projects/meyu/watch-child.webp)

![An's bedroom with a bed, a lamp, a bookshelf and a cat](../public/projects/meyu/kid-bedroom.webp)

![The dressing room with a wardrobe, a mirror and hairstyles to choose from](../public/projects/meyu/kid-wardrobe.webp)

- More than 200 looks, 5 rooms and scenes, and 6 garden corners.
- 6 pets, each living somewhere true to life. When children visit the penguin, their character puts on warm clothes.
- Wrong answers never take stars away. There are no random prize boxes. Pets do not get hungry or sad when a child misses a lesson.

| The penguin's icy shore | The lotus pond |
| --- | --- |
| ![A child in warm clothes visits the penguin](../public/projects/meyu/kid-pet.webp) | ![A lotus pond with a red bridge, a pavilion and a swan](../public/projects/meyu/kid-garden.webp) |

### Engineering highlights

- **A separate view for each role.** The server sends different data to the teacher and the child. The answer reaches the child's device only when the teacher shows it, so it cannot be found early with browser tools.
- **Lessons survive a lost connection.** The browser reconnects by itself, falls back to polling while the WebSocket is down, and returns the child to the current question.
- **Late actions are rejected.** Every attempt has its own ID, so a tap that arrives late from the previous question is refused instead of being scored by mistake.
- **Saving never slows the game.** Writing stars to the database runs separately from the race loop, so the karts keep moving even when the database is slow.
- **Light on weak devices.** With the processor slowed down four times, the waiting room, the picture-word game and the child's world still ran at about 60 frames per second.
- **Automated tests.** More than 260 server tests and 130 interface tests, plus full teacher-and-child lessons played in a real browser.

### What I learned

How to design for children who cannot read instructions yet, and how to keep every browser in a lesson in step.

---

## Đoạn dán vào portfolio.ts

Dán vào dự án MeYu trong `src/data/portfolio.ts`, ngay trên dòng `sketch: 'classroom'`. Tám ảnh này xếp theo thứ tự của một buổi học.

```ts
      images: [
        { src: '/projects/meyu/realtime.webp', alt: { en: 'The same question on the teacher’s screen and on a child’s phone', vi: 'Cùng một câu hỏi trên màn hình của cô và trên điện thoại của bé' } },
        { src: '/projects/meyu/curriculum.webp', alt: { en: 'A course with four units: Animals, Toys, Food and Weather', vi: 'Giáo trình có bốn chủ đề Animals, Toys, Food và Weather' } },
        { src: '/projects/meyu/waiting-room.webp', alt: { en: 'The waiting room greets a child, showing the child’s character and saved stars', vi: 'Phòng chờ chào bé, có nhân vật của bé và số sao đang để dành' } },
        { src: '/projects/meyu/child-answer.webp', alt: { en: 'A child gets the word “lion” right and is praised', vi: 'Bé trả lời đúng từ “lion” và được khen' } },
        { src: '/projects/meyu/race-adventure.webp', alt: { en: 'A racing game with the child’s own character driving the kart', vi: 'Trò đua xe, bé lái bằng nhân vật của mình' } },
        { src: '/projects/meyu/class-summary.webp', alt: { en: 'The teacher’s summary with correct answers and mixed-up words for each child', vi: 'Tổng kết của cô: số câu đúng và từ nhầm của từng bé' } },
        { src: '/projects/meyu/kid-bedroom.webp', alt: { en: 'A child’s bedroom, decorated with stars earned in class', vi: 'Phòng ngủ của bé, trang trí bằng sao kiếm được trong giờ học' } },
        { src: '/projects/meyu/kid-wardrobe.webp', alt: { en: 'The dressing room where a child changes clothes and hairstyles', vi: 'Phòng thay đồ để bé đổi trang phục và kiểu tóc' } },
      ],
```

Có thể thêm điểm nổi bật này vào `points`:

```ts
        {
          en: 'In one-to-one lessons, stars are kept for next time, and children spend them on their own character, rooms, garden and pets.',
          vi: 'Ở lớp 1–1, sao được giữ lại qua các buổi, để bé đổi trang phục, mở phòng, trồng vườn và nuôi thú cưng.',
        },
```

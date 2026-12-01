# Game Brief: Mê Cung Lập Trình

## In your words
"tôi muôn phát triển game là giải thoát khổi mê cung = C++ trò chơi như sao bến trai hiện thị giao điện trò chơi có 1 nhân vật, có hướng sẽ dúng các loại lệnh lập trình C++ để duy chuyển nhân vật đó thực hiện các thao tác để hoàn thành thử thách có nghĩ là thấy thì người ta phải chơi game bằng nút đi tới đâu làm tới đó mình chơi game bằng lập trình timing thời gian để tấng công nhảy quá chứng ngại, làm cho tôi nhé"

1. Bằng C++: chay như là app trên máy tính
2. Bố cục: bên tai là hiện thị nhân vật , bên phải là edit để code lệnh cho nhân vật dủy chuyển
3. Timing: cả 2 ý trên
4. Tự viết hàm: ko cần chỉ dùng các hàm có sẳn
5. Look: kiểu dungeon pixel
6. Độ khó: ok
7. Ngôn ngữ: tiếng việt
8. Phạm vi: full

After play: có thêm phần gợi ý nhé.
After play: khi tôi code phỉa giống IDE chút là kiểu như vscode á hiện thị các hamf cần rồi tad để duy chuyển.
After play: có hàm check look (có nghĩa là nhìn) nếu trước mặt là j thì trả về tương ứ vd nếu trước là đường thì trả về 1, né là tường thì trả về 2, nếu là quái thì trả về 3,.. kiểu v
After play: phần IDE chưa mược lắm khi mới máy dấu {} hoặc [] thì tự mở đống luôn với chưa đề alt + muỗi tên để duy chuyển line đó nữa
After play: tôi cần thêm 8 cửa nữa với đó khó cáo hơn nhé hết phần hưỡng dân chơi chính thức
After play: có thể nhảy quá đầu quai egg (ko nằm trong phần hướng dẫn).
After play: có chế độ để tôi test full xem như nào
After play: chỗ mầy con smile á cho no đi rồi nó quay đầu về nhé ko có dụ tốc biên như vậy nhé
After play: chỗ int main() j đó ko cần đâu có bỏ nó đi.
After play: thêm âm thanh nền cho game nhé.

**Pitch:** Không bấm phím — bạn viết code C++ để dẫn hiệp sĩ pixel thoát hầm ngục, canh đúng nhịp để nhảy qua bẫy gai và chém quái.

**Genre:** programming puzzle (giải đố lập trình) trong mê cung

**Controls:** Gõ code ở ô soạn bên phải; nút ▶ Chạy, ■ Dừng, ↺ Làm lại, tốc độ ×1/×2/×4. Không phím nào điều khiển nhân vật.

**Question:** Viết code canh nhịp để vượt bẫy và đánh quái có vui hơn giải đố đi đường thông thường không?

**Hooks:** Timing bằng code — bẫy và quái chạy theo nhịp thời gian thực, phải tính số nhịp (`wait(n)`) để `jump()` / `attack()` đúng khoảnh khắc.

**Intent:**

## Look and references
- Look: dungeon pixel nhìn từ trên xuống; tường đá xám-xanh, nền gạch tối, đuốc vàng cam chập chờn; hiệp sĩ pixel thấy rõ hướng mặt; bẫy gai thò/thụt; slime xanh đi tuần; cửa ra phát sáng xanh lam. Ô code nền tối, tô màu cú pháp kiểu C++, dòng đang chạy tô vàng. Every figure drawn, no emoji, no plain circles.
- References: Lightbot (giải bằng chuỗi lệnh), CodeCombat (bố cục nhân vật + ô code) *(inferred (strong))*
- View: 2D · Camera: top-down cố định, cả màn trong một khung

## First minute
Màn 1: hành lang thẳng, gợi ý `moveForward();` — người chơi gõ 3 dòng, bấm Chạy, hiệp sĩ bước tới cửa. Màn 2 có khúc quẹo → `turnRight();`. Màn 3 hành lang dài 8 ô, gợi ý vòng `for`. Lần đầu bẫy gai xuất hiện, đi thẳng là chết; thêm `wait(1);` hoặc `jump();` đúng lúc thì qua — khoảnh khắc hook trả thưởng.

## Challenge
Rắc rối thật ở màn 4 (khoảng phút 3): bẫy gai theo chu kỳ, phải canh nhịp. Từ màn 6 có slime đi tuần, phải `attack()` khi nó ngay trước mặt — chém trượt hay chậm một nhịp là thua. Màn 8 kết hợp tất cả. Thua: làm lại màn, code giữ nguyên, báo dòng gây lỗi. Mỗi màn chấm 3 sao theo số dòng code và số nhịp *(guessed)*.

## Core loop
- Đọc mê cung, quan sát chu kỳ bẫy/quái
- Viết code → Chạy → xem hiệp sĩ làm theo từng dòng
- Chết/kẹt → sửa code chạy lại; tới cửa → qua màn, nhận sao
- Màn mới thêm một lệnh hoặc cơ chế mới

## Goal & fail state
- Thắng: thoát cửa ra cả 8 màn.
- Thua một lần chạy: dẫm gai đang lên, chạm quái, đâm tường, hết code chưa tới cửa, hoặc quá 500 nhịp.

## Features
- [x] Bộ thông dịch kiểu C++: câu lệnh `;`, `for (int i=0;i<n;i++)`, `while`, `if/else`, `!`, `&&`, `||`, biến `int`, chú thích `//`; lỗi cú pháp báo tiếng Việt kèm số dòng
- [x] Hàm có sẵn: `moveForward()`, `turnLeft()`, `turnRight()`, `jump()` (vượt 2 ô qua bẫy), `attack()`, `wait(n)`, cảm biến `isWallAhead()`, `isTrapAhead()`, `isEnemyAhead()`, `atExit()` *(guessed: cảm biến là hàm có sẵn)*
- [x] Thời gian: mỗi lệnh 1 nhịp, 1 nhịp = 400 ms thời gian thực; bẫy và quái chuyển động theo chu kỳ nhịp; đồng hồ ms hiện trên màn hình
- [x] Bố cục: mê cung pixel bên trái, ô code bên phải với tô màu cú pháp và tô sáng dòng đang chạy
- [x] 8 màn hướng dẫn tăng dần, chấm sao, lưu tiến độ trên máy
- [x] 8 màn chơi chính thức khó hơn sau phần hướng dẫn (mê cung có ngõ cụt, nhiều slime, slime cắt ngang, gai nhịp 3 và nhịp 5, xoắn ốc cần look(), gai dưới chân bộ xương, trùm cuối); jump() qua đầu slime được, không qua được bộ xương
- [x] Nút "Mở hết màn (test)": mở cả 16 màn trong phiên chơi để thử, không đổi tiến độ đã lưu (hoặc mở index.html?test=1)
- [x] Slime luôn bò từng ô, mắt nhìn theo hướng sắp đi (thấy nó quay đầu ở cuối đường); bấm Chạy thì xem trước tua nhanh về nhịp 0, Làm lại thì slime bò tiếp, không dịch chuyển tức thời
- [x] Nhạc nền hầm ngục tạo bằng code (Am-F-G-Em, bass chậm, arpeggio nhẹ, tiếng nước nhỏ giọt), nút Nhạc: bật/tắt (nhớ lựa chọn), M tắt hết tiếng; music_volume, music_bpm trong config.js
- [x] Giao diện tiếng Việt
- [x] Gợi ý mỗi màn 3 bậc (ý tưởng, cách viết, lời giải + chép vào khung code); nút Gợi ý nhấp nháy sau 2 lần thua
- [x] Khung code kiểu VS Code: gõ vài chữ hiện danh sách hàm và lệnh kèm mô tả, ↑/↓ chọn, Tab hoặc Enter chèn (for/while/if chèn sẵn khung), Ctrl+Space mở tay; tự đóng ( [ {, gõ đè dấu đóng, Enter giữa {} tách khối, Backspace xoá cả cặp, Alt+↑/↓ dời dòng, Shift+Tab lùi lề, Ctrl+Z hoàn tác
- [x] look(): nhìn ô trước mặt, trả về 1 đường (PATH), 2 tường (WALL), 3 quái (ENEMY), 4 gai (SPIKE), 5 vực (PIT), 6 cửa ra (EXIT); dùng được tên hằng: if (look() == WALL)

## Your systems
- chạy như app trên máy tính · later

## Keep
-

## Avoid
- tự viết hàm (chỉ dùng hàm có sẵn)
- điều khiển nhân vật bằng phím
- int main() trong code mẫu, lời giải và bảng lệnh

## Out of scope
- App C++ native trên máy tính: sau khi chơi thử (/setup-engine); bản này mở file trên máy, không cần mạng
- Trình tạo màn: add it as a feature

## Build order
1. Bản trọn vẹn: thông dịch + mê cung + nhịp + bẫy + quái + 8 màn, từ đầu tới thắng/thua.

---
**Kill condition:** nếu sau 2 lần chỉnh, canh nhịp bằng `wait` vẫn thấy rối thay vì vui.

**Who it's for / what they feel:** người học lập trình — cảm giác "code mình viết chạy đúng".

**Games you love / don't:** Lightbot, CodeCombat *(guessed)*

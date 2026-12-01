// PROTOTYPE - NOT FOR PRODUCTION
// Question: Viết code canh nhịp để vượt bẫy và đánh quái có vui hơn giải đố đi đường thông thường không?
// Date: 2026-12-01
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  tick_ms: { value: 400, min: 100, max: 1000, step: 50 },     // one beat (nhịp) in real time, ms
  max_ticks: { value: 500, min: 50, max: 2000, step: 50 },    // a run longer than this fails
  max_ops: { value: 100000, min: 1000, max: 1000000, step: 1000 }, // work between two actions before "infinite loop"
  wait_max: { value: 50, min: 1, max: 200, step: 1 },         // largest n wait(n) accepts
  jump_height: { value: 0.55, min: 0.2, max: 1, step: 0.05 }, // jump arc height, in tiles
  rewind_ms: { value: 60, min: 10, max: 300, step: 10 },     // one beat of the rewind to beat 0 when Run is pressed, ms
};

// Levels. Layout: '#' wall, 'T' wall with torch, '.' floor, 'S' start, 'E' exit, 'O' pit,
// '^' spike (offset 0), '1'..'3' spike with that offset. A spike is up at beat t when
// (t + offset) % spike.period < spike.up. Enemies: slime walks its path back and forth one
// tile a beat; skel stands still, shield up when (t + off) % period < up.
// par: statements and beats for the 2nd and 3rd star (each solution checked by hand in the brief's slice).
window.LEVELS = [
  { name: 'Bước đầu tiên', dir: 1, par: { stmts: 4, ticks: 4 },
    map: ['##T####', '#S...E#', '#######'],
    desc: 'Đưa hiệp sĩ tới cánh cửa sáng xanh. Mỗi lệnh moveForward(); đi tới 1 ô và tốn 1 nhịp.',
    learn: ['moveForward();'],
    code: '// Đưa hiệp sĩ tới cửa xanh\nmoveForward();\n' },
  { name: 'Khúc quẹo', dir: 1, par: { stmts: 8, ticks: 8 },
    map: ['###T###', '#S..###', '###.###', '###..E#', '#######'],
    desc: 'Hành lang bị gãy khúc. turnLeft(); và turnRight(); xoay nhân vật 90 độ tại chỗ (tốn 1 nhịp).',
    learn: ['turnLeft();', 'turnRight();'],
    code: '// Quẹo bằng turnLeft(); và turnRight();\nmoveForward();\nmoveForward();\n' },
  { name: 'Cầu thang đá', dir: 1, par: { stmts: 5, ticks: 21 },
    map: ['####T####', '#S.######', '##..#####', 'T##..####', '####..###', '#####..##', '######.E#', '#########'],
    desc: 'Cùng một đoạn lặp lại nhiều lần. Dùng vòng for cho gọn: 3 sao cần tối đa 5 lệnh.',
    learn: ['for (int i = 0; i < n; i++) { ... }'],
    code: '// Lặp lại bằng vòng for\nfor (int i = 0; i < 5; i++) {\n    moveForward();\n    \n}\n' },
  { name: 'Bẫy gai', dir: 1, spike: { period: 4, up: 2 }, par: { stmts: 5, ticks: 8 },
    map: ['###T#####', '#S..1..E#', '#########'],
    desc: 'Gai A thò lên 2 nhịp rồi thụt xuống 2 nhịp. Bảng nhịp dưới mê cung: ô đỏ là gai đang lên. Dùng wait(n); để đứng chờ n nhịp.',
    learn: ['wait(n);'],
    code: '// Gai A lên xuống theo nhịp. Xem bảng nhịp\nmoveForward();\nmoveForward();\n' },
  { name: 'Vực thẳm', dir: 1, spike: { period: 4, up: 2 }, par: { stmts: 6, ticks: 6 },
    map: ['####T#####T#', '#S.O..1.O.E#', '############'],
    desc: 'Vực không đi qua được. jump(); nhảy qua 1 ô (vực hoặc gai) và đáp xuống ô thứ 2 phía trước, trong 1 nhịp.',
    learn: ['jump();'],
    code: '// jump(); nhảy qua 1 ô\nmoveForward();\n' },
  { name: 'Slime gác cửa', dir: 1, par: { stmts: 6, ticks: 12 },
    map: ['###T###T###', '#S.......E#', '###########'],
    enemies: [{ type: 'slime', path: [[7, 1], [6, 1], [5, 1]] }],
    desc: 'Slime đi tuần qua lại. Đứng ngoài đường tuần, chờ nó tới ngay trước mặt rồi attack();. Bước vào ô của nó là bị nuốt.',
    learn: ['attack();', 'isEnemyAhead()'],
    code: '// attack(); chém ô phía trước\n// isEnemyAhead() = có quái ngay trước mặt?\nfor (int i = 0; i < 3; i++) moveForward();\n' },
  { name: 'Hành lang cảm biến', dir: 1, spike: { period: 4, up: 2 }, par: { stmts: 6, ticks: 14 },
    map: ['###T####T#', '#S..1.^..#', '########.#', 'T#######3#', '########.#', '########E#', '##########'],
    desc: 'Viết MỘT vòng lặp tự canh nhịp. isSafeAhead() cho biết bước tới ở nhịp sau có an toàn không; isWallAhead() phát hiện tường để quẹo.',
    learn: ['while (...) { }', 'if / else', 'isSafeAhead()', 'isWallAhead()', 'atExit()'],
    code: '// Một vòng lặp tự canh nhịp\nwhile (!atExit()) {\n    \n}\n' },
  { name: 'Thoát khỏi hầm ngục', dir: 1, spike: { period: 4, up: 2 }, par: { stmts: 19, ticks: 23 },
    map: ['###T###', '#S.O..#', '#####3#', 'T####.#', '#####.#', '#####.T', '#####.#', '#E....#', '###T###'],
    enemies: [{ type: 'slime', path: [[5, 6], [5, 5], [5, 4]] },
              { type: 'skel', x: 3, y: 7, period: 4, up: 2, off: 3 }],
    desc: 'Tất cả cùng lúc: vực, gai, slime và bộ xương cầm khiên. Chém bộ xương khi khiên đang hạ; chém vào khiên là bị phản đòn. isShieldUp() cho biết khiên có đang giơ.',
    learn: ['isShieldUp()', 'int main() { ... }'],
    code: 'int main() {\n    // Thoát khỏi hầm ngục!\n    moveForward();\n    \n    return 0;\n}\n' },
];

// Hints per level, revealed one at a time by the Gợi ý button: the idea, the shape, then the full answer.
window.HINTS = [
  ['Cửa cách hiệp sĩ 4 ô về bên phải.', 'Mỗi moveForward(); đi đúng 1 ô. Cần 4 lệnh.',
   'moveForward();\nmoveForward();\nmoveForward();\nmoveForward();\n'],
  ['Đi tới chỗ quẹo, xoay mặt xuống dưới, đi tiếp rồi xoay lại sang phải.', 'turnRight(); xoay theo chiều kim đồng hồ: đang nhìn sang phải thì quay xuống dưới. turnLeft(); thì ngược lại.',
   'moveForward();\nmoveForward();\nturnRight();\nmoveForward();\nmoveForward();\nturnLeft();\nmoveForward();\nmoveForward();\n'],
  ['Mỗi bậc thang là: đi 1 ô, quẹo xuống, đi 1 ô, quẹo lại sang phải.', 'Đặt 4 lệnh của 1 bậc vào trong for (int i = 0; i < 6; i++) { ... }: tới cửa giữa vòng lặp là thắng luôn, nên chỉ cần 5 lệnh.',
   'for (int i = 0; i < 6; i++) {\n    moveForward();\n    turnRight();\n    moveForward();\n    turnLeft();\n}\n'],
  ['Nhìn bảng nhịp: gai A lên ở nhịp 3-4, xuống ở nhịp 5-6. Bước lên gai đúng lúc nó đang xuống.', 'Đi 2 ô (tới nhịp 2), chờ wait(2); để qua nhịp 3-4, rồi đi tiếp ở nhịp 5. Hoặc nhảy qua gai bằng jump();',
   'for (int i = 0; i < 2; i++) moveForward();\nwait(2);\nfor (int i = 0; i < 4; i++) moveForward();\n'],
  ['jump(); bay qua ô ngay trước mặt và đáp ở ô thứ 2. Nhảy qua cả vực lẫn gai.', 'Đứng sát mép vực rồi jump();. Gai và vực thứ hai liền nhau qua 1 ô đất: nhảy 2 lần liên tiếp.',
   'moveForward();\njump();\nmoveForward();\njump();\njump();\nmoveForward();\n'],
  ['Slime đi qua lại giữa 3 ô. Đừng đứng trong đường tuần của nó: dừng ở ô thứ 4.', 'Đi 3 ô, chờ cho tới khi isEnemyAhead() đúng (hoặc wait(3);), rồi attack(); và đi tiếp 5 ô.',
   'for (int i = 0; i < 3; i++) moveForward();\nwait(3);\nattack();\nfor (int i = 0; i < 5; i++) moveForward();\n'],
  ['Trong vòng lặp, mỗi lần chỉ làm 1 việc: gặp tường thì quẹo, an toàn thì đi, còn không thì chờ.', 'Dùng if (isWallAhead()) ... else if (isSafeAhead()) ... else ... bên trong while (!atExit()).',
   'while (!atExit()) {\n    if (isWallAhead()) turnRight();\n    else if (isSafeAhead()) moveForward();\n    else wait(1);\n}\n'],
  ['Từng đoạn một: nhảy qua vực, quẹo xuống, canh gai, chém slime, quẹo trái, chém bộ xương khi khiên hạ.', 'Gai: chờ 2 nhịp trước khi bước. Slime: while (!isEnemyAhead()) wait(1); attack();. Bộ xương: while (isShieldUp()) wait(1); attack();',
   'int main() {\n    moveForward();\n    jump();\n    moveForward();\n    turnRight();\n    wait(2);\n    moveForward();\n    moveForward();\n    while (!isEnemyAhead()) wait(1);\n    attack();\n    for (int i = 0; i < 4; i++) moveForward();\n    turnRight();\n    moveForward();\n    while (isShieldUp()) wait(1);\n    attack();\n    for (int i = 0; i < 3; i++) moveForward();\n    return 0;\n}\n'],
];

// ---- Main part (after the tutorial): levels 9-16, harder. Spike digits '1'..'9' are offsets.
// Slime phase: starts that many beats into its back-and-forth. Each solution below was traced beat by beat.
window.TUTORIAL = 8; // levels 1-8 are the tutorial ("Hướng dẫn"), the rest the main part ("Chính thức")
window.LEVELS.push(
  { name: 'Mê cung tối', dir: 1, spike: { period: 4, up: 2 }, par: { stmts: 19, ticks: 20 },
    map: ['####T####', '#S..#...#', '##.##.#.#', '#...#.#.#', '#^###.#.#', '#...#...#', '###.###.#', '#E......#', '#T#######'],
    desc: 'Mê cung thật: có ngõ cụt. Tìm đường ngắn nhất tới cửa, và canh nhịp gai A trên đường đi.',
    learn: ['Tự tìm đường'], code: '// Tìm đường ra khỏi mê cung\n' },
  { name: 'Hai con slime', dir: 1, par: { stmts: 9, ticks: 16 },
    map: ['####T####T####', '#S..........E#', '##############'],
    enemies: [{ type: 'slime', path: [[4, 1], [5, 1]] }, { type: 'slime', path: [[10, 1], [9, 1], [8, 1]] }],
    desc: 'Hai slime, hai nhịp khác nhau. Chỉ nhìn ô trước mặt là chưa đủ: slime có thể bò vào ô bạn đang đứng. Mới: jump(); nhảy qua đầu được slime (nhưng không qua được bộ xương, nó quá cao); chỗ đáp phải trống ở nhịp sau.',
    learn: ['jump() qua đầu slime', 'Tính trước nhịp của quái'], code: '' },
  { name: 'Ngã tư slime', dir: 1, par: { stmts: 7, ticks: 12 },
    map: ['###T###T###', '###.#.#.###', '###.#.#.###', '#S.......E#', '###.#.#.###', '###.#.#.###', '###########'],
    enemies: [{ type: 'slime', path: [[3, 1], [3, 2], [3, 3], [3, 4], [3, 5]] },
              { type: 'slime', path: [[5, 1], [5, 2], [5, 3], [5, 4], [5, 5]], phase: 2 },
              { type: 'slime', path: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]], phase: 2 }],
    desc: 'Ba slime bò dọc qua hành lang. Băng qua ngã tư khi không có con nào đang tới; đừng đứng chờ ngay giữa ngã tư.',
    learn: ['isSafeAhead() với quái đi ngang'], code: '' },
  { name: 'Nhịp ba', dir: 1, spike: { period: 3, up: 2 }, par: { stmts: 11, ticks: 15 },
    map: ['####T#####', '#S..^21..#', '########.#', 'T#######1#', '########^#', '########O#', '########E#', '##########'],
    desc: 'Gai ở đây lên 2 nhịp, chỉ xuống 1 nhịp. Ba gai liền nhau thành một làn sóng: bước vào đúng nhịp là đi một mạch qua được.',
    learn: ['Canh nhịp 1 trên 3'], code: '' },
  { name: 'Xoắn ốc', dir: 1, par: { stmts: 7, ticks: 36 },
    map: ['####T#####', '#S..O....#', '########.#', '#......#.#', '#.####.#O#', '#O#E...#.#', '#.######.#', '#...O....#', '#####T####'],
    desc: 'Đường xoắn ốc dài với 4 cái vực. Viết từng lệnh thì rất dài; 3 sao cần một vòng lặp chỉ 7 lệnh dùng look().',
    learn: ['look() == WALL / PIT', 'thuật toán chung'], code: '' },
  { name: 'Gai dưới chân xương', dir: 1, spike: { period: 4, up: 2 }, par: { stmts: 11, ticks: 15 },
    map: ['###T####T###', '#S.1..O...E#', '############'],
    enemies: [{ type: 'skel', x: 4, y: 1, period: 4, up: 2, off: 1 }, { type: 'skel', x: 8, y: 1, period: 3, up: 2, off: 0 }],
    desc: 'Muốn chém bộ xương B thì phải đứng trên gai A. Hai nhịp đánh nhau: chọn lúc gai hạ đủ lâu VÀ khiên đang hạ.',
    learn: ['Ghép hai nhịp'], code: '' },
  { name: 'Pháo đài xương', dir: 1, spike: { period: 4, up: 2 }, par: { stmts: 17, ticks: 22 },
    map: ['####T#####', '#S......##', '#######.##', '#######2##', '#######1##', 'T######.##', '###EO...##', '##########'],
    enemies: [{ type: 'slime', path: [[6, 1], [5, 1], [4, 1]] }, { type: 'skel', x: 5, y: 6, period: 4, up: 2, off: 3 }],
    desc: 'Slime gác cổng, hai gai lệch nhịp, bộ xương gác cửa và một cái vực sát cửa ra.',
    learn: ['Tất cả kỹ năng'], code: '' },
  { name: 'Trùm cuối', dir: 1, spike: { period: 5, up: 3 }, par: { stmts: 22, ticks: 27 },
    map: ['#####T#####', '#S.^4...###', '#######.###', '#######O###', '#####...###', '#######.###', 'T######.###', '#E..^...###', '###########'],
    enemies: [{ type: 'slime', path: [[7, 5], [7, 6]] },
              { type: 'skel', x: 5, y: 7, period: 4, up: 2, off: 0 }, { type: 'skel', x: 3, y: 7, period: 3, up: 2, off: 0 }],
    desc: 'Gai nhịp 5 (lên 3, xuống 2), vực, slime, và hai bộ xương khác nhịp; con thứ hai đứng sau một cái gai.',
    learn: ['Thoát hẳn khỏi hầm ngục'], code: 'int main() {\n    \n    return 0;\n}\n' },
);
window.HINTS.push(
  ['Đường ngắn nhất đi xuống bên trái: xuống, sang trái, xuống, sang phải, xuống, sang trái.', 'Gai A lên ở nhịp 8: tới ô ngay trên gai thì wait(2); rồi mới bước.',
   'moveForward();\nturnRight();\nmoveForward();\nmoveForward();\nturnRight();\nmoveForward();\nturnLeft();\nwait(2);\nmoveForward();\nmoveForward();\nturnLeft();\nmoveForward();\nmoveForward();\nturnRight();\nmoveForward();\nmoveForward();\nturnRight();\nmoveForward();\nmoveForward();\n'],
  ['Slime 1 tới ô trước mặt bạn ngay nhịp 2: đi 2 ô rồi chém luôn.', 'Slime 2 đi qua lại 3 ô. Dừng ở ô thứ 7, chờ 3 nhịp cho nó bò tới sát, rồi chém. Đừng bước vào đường tuần của nó.',
   'moveForward();\nmoveForward();\nattack();\nfor (int i = 0; i < 4; i++) moveForward();\nwait(3);\nattack();\nfor (int i = 0; i < 5; i++) moveForward();\n'],
  ['Mỗi slime cắt ngang hành lang theo chu kỳ 8 nhịp. Chỉ bước vào ngã tư khi slime vừa đi khỏi.', 'Chờ 2 nhịp trước ngã tư đầu, đi một mạch qua 2 ngã tư, rồi chờ 2 nhịp trước ngã tư cuối. Hoặc dùng isSafeAhead() trong vòng lặp.',
   'moveForward();\nwait(2);\nfor (int i = 0; i < 4; i++) moveForward();\nwait(2);\nfor (int i = 0; i < 3; i++) moveForward();\n'],
  ['Ba gai đầu tạo thành làn sóng: bước lên gai A ở nhịp 5 thì cả ba đều hạ đúng lúc bạn đi qua.', 'Sau khi quẹo xuống, chờ 1 nhịp, đi qua 2 gai, rồi jump(); qua vực ngay trước cửa (đứng chờ trên gai là chết).',
   'moveForward();\nmoveForward();\nwait(2);\nfor (int i = 0; i < 5; i++) moveForward();\nturnRight();\nmoveForward();\nwait(1);\nmoveForward();\nmoveForward();\njump();\n'],
  ['Xoắn ốc luôn quẹo phải khi gặp tường. Vực thì nhảy, còn lại thì đi.', 'while (!atExit()) { int v = look(); if (v == WALL) ... else if (v == PIT) ... else ... }',
   'while (!atExit()) {\n    int v = look();\n    if (v == WALL) turnRight();\n    else if (v == PIT) jump();\n    else moveForward();\n}\n'],
  ['Gai A hạ 2 nhịp liền nhau ở nhịp 5-6. Bước lên gai ở nhịp 5, chém xương B ở nhịp 6 (khiên B hạ đúng lúc đó).', 'Sau đó đi tiếp, nhảy qua vực, rồi chờ 2 nhịp cho khiên xương C hạ (nó chỉ hạ 1 nhịp trên 3).',
   'moveForward();\nwait(3);\nmoveForward();\nattack();\nmoveForward();\nmoveForward();\njump();\nwait(2);\nattack();\nfor (int i = 0; i < 3; i++) moveForward();\n'],
  ['Đi 2 ô là slime tới trước mặt: chém. Quẹo xuống, chờ 2 nhịp rồi đi một mạch qua 2 gai.', 'Tới trước bộ xương thì while (isShieldUp()) wait(1); attack(); rồi đi 1 ô và nhảy qua vực vào cửa.',
   'moveForward();\nmoveForward();\nattack();\nfor (int i = 0; i < 4; i++) moveForward();\nturnRight();\nmoveForward();\nwait(2);\nfor (int i = 0; i < 4; i++) moveForward();\nturnRight();\nmoveForward();\nwhile (isShieldUp()) wait(1);\nattack();\nmoveForward();\njump();\n'],
  ['Gai đầu: chờ 1 nhịp rồi đi một mạch. Quẹo xuống, nhảy qua vực, slime ở ngay trước mặt: chém.', 'Xương D: while (isShieldUp()) wait(1);. Xương E đứng sau gai C: đứng ở ô của D, chờ 2 nhịp, bước lên gai ở nhịp 23 rồi chém ngay.',
   'int main() {\n    moveForward();\n    wait(1);\n    for (int i = 0; i < 5; i++) moveForward();\n    turnRight();\n    moveForward();\n    jump();\n    attack();\n    for (int i = 0; i < 3; i++) moveForward();\n    turnRight();\n    moveForward();\n    while (isShieldUp()) wait(1);\n    attack();\n    moveForward();\n    wait(2);\n    moveForward();\n    attack();\n    for (int i = 0; i < 3; i++) moveForward();\n    return 0;\n}\n'],
);

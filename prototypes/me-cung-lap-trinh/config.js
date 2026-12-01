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

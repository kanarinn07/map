// マップを文字で書くー2次元の配列でタイルを並べる

const TILE = 40;  // タイル1枚の大きさ(px)

// マップ：1つの文字列が、横1行。"#"はブロック、"."はなにもない
// 横16文字×縦9行(16×40=640、9×40=360)
const map = [
  "................",
  "................",
  "................",
  "................",
  "..........###...",
  "................",
  "....###.......#.",
  "..............#.",
  "################",
];

function update(dt) {
}

function draw() {
    ctx.clearRect(0, 0, canvas.Width, canvas.height);

    // 行(row)を0から、mapの行の数より小さい間、1つずつ増やしてくり返す
    for (let row = 0; row < map.length; row++) {
    // 列(col)を0から、その行の文字の数より小さい間、1つずつ増やしてくり返す
        for (let col = 0; col < map[row].length; col++) {
        // もしrow行目・col列目の文字が"#"ならば
            if (map[row][col] === "#") {
                // x = 列×TILE、y = 行×TILEの場所に、四角を描く
                ctx.fillStyle = "#3b5bdb";
                ctx.fillRect(col * TILE, row * TILE, TILE, TILE);
            }
        }
    }

    ctx.fillStyle = "#e8eeff";
    ctx.font ="14px monospace";
    ctx.fillText("行の数 = " + map.length + "  列の数 = " + map[0].length, 10, 20);
}
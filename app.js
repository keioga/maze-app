const startBtn = document.getElementById("startBtn");
const statusDiv = document.getElementById("status");
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const TEST_TILT = 20;   // テストモードで矢印キーを押したときの傾き（度）
const R = 10;           // 玉の半径
const MOVE = 0.2;       // 傾き1度あたりに動く距離

let tiltX = 0;
let tiltY = 0;
let x = canvas.width / 2;    // 玉の位置（はじめは真ん中）
let y = canvas.height / 2;


// 玉を動かす
function update() {
  x = x + tiltX * MOVE;
  y = y + tiltY * MOVE;

  // 画面の外に出ないようにする
  if (x < R) x = R;
  if (x > canvas.width - R) x = canvas.width - R;
  if (y < R) y = R;
  if (y > canvas.height - R) y = canvas.height - R;
}

// 絵をかく
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.fillStyle = "#e11d48";
  ctx.fill();
}

// くり返し（1秒間に約60回）
function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

function onOrientation(e) {
  if (e.beta === null) return;
  tiltX = e.gamma;
  tiltY = e.beta;
}

startBtn.addEventListener("click", async () => {
  if (typeof DeviceOrientationEvent.requestPermission === "function") {
    const res = await DeviceOrientationEvent.requestPermission();
    if (res !== "granted") {
      statusDiv.textContent = "センサーが使えません（矢印キーで試せます）";
      return;
    }
  }
  window.addEventListener("deviceorientation", onOrientation);
  statusDiv.textContent = "センサー使用中";
});


loop();

const tipsHtml = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    body { font-family: Segoe UI, Tahoma, sans-serif; margin: 0; padding: 16px; color: #1b3950; background: #f7fcff; }
    h1 { margin: 0 0 10px; font-size: 1.25rem; }
    ul { margin: 0; padding-left: 20px; }
    li { margin-bottom: 8px; }
    code { background: #e7f3ff; padding: 2px 6px; border-radius: 6px; }
  </style>
</head>
<body>
  <h1>Windows 12 Tips</h1>
  <ul>
    <li>Open Store, Explorer, and Settings from desktop icons or Start.</li>
    <li>Use Task Manager to view active apps and end tasks.</li>
    <li>Right-click app cards, Start pins, taskbar apps, or desktop icons for quick app actions.</li>
    <li>To pin an app to taskbar: move your cursor over the app, then press <code>Shift</code>.</li>
    <li>To add an app to desktop: right-click the app in Store/Explorer and choose <code>Add to Desktop</code>.</li>
    <li>Right-click empty desktop background to add widgets. Drag widgets by their header and edit them.</li>
    <li>To add a custom background: open <code>Settings > Personalization</code> and use <code>Background Image</code>.</li>
    <li>To change text colors: open <code>Settings > Appearance</code> and adjust <code>Text Color</code>, <code>Taskbar Text Color</code>, and <code>App Text Color</code>.</li>
    <li><strong>Guest</strong> account is read-only: no app downloads, no note saves, and no preference changes.</li>
    <li>Use Explorer search to filter downloaded apps quickly.</li>
  </ul>
</body>
</html>`;

const tipsEmbedUrl = `data:text/html;charset=utf-8,${encodeURIComponent(tipsHtml)}`;

const memoryGameHtml = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    body { font-family: Segoe UI, Tahoma, sans-serif; margin: 0; padding: 14px; background: #f7fbff; color: #1f3f57; }
    h1 { margin: 0 0 10px; font-size: 1.05rem; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .card { border: 1px solid #b8d8ef; border-radius: 8px; background: #fff; padding: 14px 6px; text-align: center; cursor: pointer; user-select: none; font-weight: 700; }
    .card.open { background: #eaf6ff; }
    .meta { margin-top: 10px; font-size: 0.9rem; }
  </style>
</head>
<body>
  <h1>Memory Flip</h1>
  <div class="grid" id="grid"></div>
  <p class="meta" id="meta">Moves: 0</p>
  <script>
    const values = ["A","A","B","B","C","C","D","D","E","E","F","F","G","G","H","H"].sort(() => Math.random() - 0.5);
    const grid = document.getElementById("grid");
    const meta = document.getElementById("meta");
    let opened = [];
    let locked = false;
    let moves = 0;
    values.forEach((value, idx) => {
      const btn = document.createElement("button");
      btn.className = "card";
      btn.textContent = "?";
      btn.addEventListener("click", () => {
        if (locked || btn.classList.contains("matched") || opened.includes(btn)) return;
        btn.classList.add("open");
        btn.textContent = value;
        opened.push(btn);
        if (opened.length === 2) {
          moves++;
          meta.textContent = "Moves: " + moves;
          const [a,b] = opened;
          if (a.textContent === b.textContent) {
            a.classList.add("matched");
            b.classList.add("matched");
            opened = [];
          } else {
            locked = true;
            setTimeout(() => {
              a.classList.remove("open");
              b.classList.remove("open");
              a.textContent = "?";
              b.textContent = "?";
              opened = [];
              locked = false;
            }, 520);
          }
        }
      });
      grid.appendChild(btn);
    });
  </script>
</body>
</html>`;

const clickerGameHtml = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    body { font-family: Segoe UI, Tahoma, sans-serif; margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f7fbff; color: #1f3f57; }
    .box { text-align: center; padding: 18px; }
    h1 { margin: 0 0 10px; font-size: 1.05rem; }
    button { border: none; border-radius: 14px; padding: 20px 24px; font-size: 1.2rem; color: #fff; background: linear-gradient(140deg,#cc63ff,#8447ff); cursor: pointer; }
    p { margin: 10px 0 0; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Tap Rush</h1>
    <button id="tapBtn">Tap</button>
    <p id="score">Score: 0</p>
  </div>
  <script>
    let score = 0;
    const scoreEl = document.getElementById("score");
    document.getElementById("tapBtn").addEventListener("click", () => {
      score++;
      scoreEl.textContent = "Score: " + score;
    });
  </script>
</body>
</html>`;

const puzzleGameHtml = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    body { font-family: Segoe UI, Tahoma, sans-serif; margin: 0; padding: 14px; background: #f7fbff; color: #1f3f57; }
    h1 { margin: 0 0 10px; font-size: 1.05rem; }
    .row { display: flex; gap: 6px; }
    input { flex: 1; border: 1px solid #bdd8eb; border-radius: 8px; padding: 8px; }
    button { border: 1px solid #bdd8eb; border-radius: 8px; padding: 8px 10px; background: #fff; cursor: pointer; }
    p { margin: 10px 0 0; }
  </style>
</head>
<body>
  <h1>Number Guess</h1>
  <div class="row">
    <input id="guess" type="number" min="1" max="100" placeholder="1 - 100" />
    <button id="check">Try</button>
  </div>
  <p id="out">Guess the secret number.</p>
  <script>
    let target = Math.floor(Math.random() * 100) + 1;
    const out = document.getElementById("out");
    document.getElementById("check").addEventListener("click", () => {
      const v = Number(document.getElementById("guess").value);
      if (!v) return;
      if (v === target) {
        out.textContent = "Correct. New number generated.";
        target = Math.floor(Math.random() * 100) + 1;
      } else if (v < target) {
        out.textContent = "Too low.";
      } else {
        out.textContent = "Too high.";
      }
    });
  </script>
</body>
</html>`;

const notepadHtml = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    body { margin: 0; font-family: Segoe UI, Tahoma, sans-serif; background: #f7fbff; color: #1b3a52; }
    .wrap { padding: 12px; }
    h1 { margin: 0 0 8px; font-size: 1rem; }
    textarea {
      width: 100%;
      height: calc(100vh - 90px);
      border: 1px solid #bcd8ee;
      border-radius: 8px;
      padding: 10px;
      resize: none;
      font: 0.95rem/1.4 Consolas, "Courier New", monospace;
      color: #17344c;
      background: #ffffff;
    }
    p { margin: 8px 0 0; font-size: 0.82rem; color: #486a85; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Notepad</h1>
    <textarea placeholder="Start typing..."></textarea>
    <p>Text is local to this app session.</p>
  </div>
</body>
</html>`;

const snakeGameHtml = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    body { font-family: Segoe UI, Tahoma, sans-serif; margin: 0; padding: 12px; background: #0f1a2a; color: #dff4ff; display: grid; justify-items: center; }
    h1 { margin: 0 0 8px; font-size: 1.05rem; }
    #board { background: #091220; border: 1px solid #2f4f6a; border-radius: 10px; outline: none; }
    p { margin: 8px 0 0; font-size: 0.9rem; }
    .controls { margin-top: 10px; display: grid; gap: 6px; justify-items: center; }
    .controls-row { display: flex; gap: 6px; }
    .ctrl { border: 1px solid #44627e; border-radius: 9px; background: #15253a; color: #dff4ff; padding: 6px 10px; cursor: pointer; min-width: 42px; }
  </style>
</head>
<body>
  <h1>Snake</h1>
  <canvas id="board" width="320" height="320" tabindex="0"></canvas>
  <p id="score">Score: 0</p>
  <p>Use arrow keys or WASD (tap board first if needed). Press <strong>R</strong> to restart.</p>
  <div class="controls">
    <button class="ctrl" data-dir="up">Up</button>
    <div class="controls-row">
      <button class="ctrl" data-dir="left">Left</button>
      <button class="ctrl" data-dir="down">Down</button>
      <button class="ctrl" data-dir="right">Right</button>
    </div>
    <button class="ctrl" id="restartBtn">Restart</button>
  </div>
  <script>
    const cvs = document.getElementById("board");
    const ctx = cvs.getContext("2d");
    const scoreEl = document.getElementById("score");
    const size = 16;
    const cells = 20;
    let snake = [{x: 9, y: 9}];
    let dir = {x: 1, y: 0};
    let food = {x: 4, y: 7};
    let score = 0;
    let alive = true;
    function randCell() { return Math.floor(Math.random() * cells); }
    function placeFood() {
      do {
        food = {x: randCell(), y: randCell()};
      } while (snake.some(s => s.x === food.x && s.y === food.y));
    }
    function restartGame() {
      snake = [{x: 9, y: 9}];
      dir = {x: 1, y: 0};
      score = 0;
      alive = true;
      placeFood();
      scoreEl.textContent = "Score: 0";
      ctx.clearRect(0,0,cvs.width,cvs.height);
      drawCell(food.x, food.y, "#ff5f8f");
      snake.forEach((s,i) => drawCell(s.x, s.y, i===0 ? "#88ffd6" : "#4ecda2"));
    }
    function setDir(next) {
      if (next === "up" && dir.y !== 1) dir = {x:0,y:-1};
      if (next === "down" && dir.y !== -1) dir = {x:0,y:1};
      if (next === "left" && dir.x !== 1) dir = {x:-1,y:0};
      if (next === "right" && dir.x !== -1) dir = {x:1,y:0};
    }
    function handleKey(e) {
      const k = String(e.key || "").toLowerCase();
      if (k === "r") {
        restartGame();
        return;
      }
      if (["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(k)) {
        e.preventDefault();
      }
      if (k === "arrowup" || k === "w") setDir("up");
      if (k === "arrowdown" || k === "s") setDir("down");
      if (k === "arrowleft" || k === "a") setDir("left");
      if (k === "arrowright" || k === "d") setDir("right");
    }
    window.addEventListener("keydown", handleKey, { passive: false });
    document.addEventListener("keydown", handleKey, { passive: false });
    cvs.addEventListener("pointerdown", () => cvs.focus());
    for (const btn of document.querySelectorAll(".ctrl[data-dir]")) {
      btn.addEventListener("click", () => {
        setDir(btn.dataset.dir);
        cvs.focus();
      });
    }
    document.getElementById("restartBtn").addEventListener("click", () => {
      restartGame();
      cvs.focus();
    });
    function drawCell(x,y,color) {
      ctx.fillStyle = color;
      ctx.fillRect(x*size+1, y*size+1, size-2, size-2);
    }
    function tick() {
      if (!alive) return;
      const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};
      if (head.x < 0 || head.y < 0 || head.x >= cells || head.y >= cells || snake.some(s => s.x === head.x && s.y === head.y)) {
        alive = false;
        scoreEl.textContent = "Game Over - Score: " + score + " (Press R to Restart)";
        return;
      }
      snake.unshift(head);
      if (head.x === food.x && head.y === food.y) {
        score++;
        scoreEl.textContent = "Score: " + score;
        placeFood();
      } else {
        snake.pop();
      }
      ctx.clearRect(0,0,cvs.width,cvs.height);
      drawCell(food.x, food.y, "#ff5f8f");
      snake.forEach((s,i) => drawCell(s.x, s.y, i===0 ? "#88ffd6" : "#4ecda2"));
    }
    cvs.focus();
    setInterval(tick, 120);
  </script>
</body>
</html>`;

const youtubeLiteHtml = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    :root { color-scheme: dark; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #0b0b0d;
      font-family: "Segoe UI", Tahoma, sans-serif;
      color: #f3f6ff;
    }
    .lite-wrap {
      width: min(100vw, 980px);
      aspect-ratio: 16 / 9;
      border: 1px solid #20242d;
      border-radius: 14px;
      overflow: hidden;
      position: relative;
      background: #000;
      box-shadow: 0 12px 28px rgba(0,0,0,0.38);
    }
    .lite-btn {
      all: unset;
      cursor: pointer;
      width: 100%;
      height: 100%;
      position: relative;
      display: block;
      background: #000;
    }
    .lite-btn img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      opacity: 0.92;
    }
    .overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.42), rgba(0,0,0,0.06));
      display: grid;
      place-items: center;
    }
    .play {
      width: 76px;
      height: 54px;
      border-radius: 14px;
      background: rgba(18, 18, 18, 0.86);
      border: 1px solid rgba(255, 255, 255, 0.24);
      position: relative;
      transition: transform 0.15s ease, background 0.15s ease;
    }
    .play::before {
      content: "";
      position: absolute;
      left: 30px;
      top: 17px;
      border-style: solid;
      border-width: 10px 0 10px 16px;
      border-color: transparent transparent transparent #ffffff;
    }
    .lite-btn:hover .play { transform: scale(1.04); background: rgba(255, 0, 0, 0.86); }
    .title {
      position: absolute;
      left: 14px;
      right: 14px;
      bottom: 10px;
      font-size: 0.92rem;
      color: #f7faff;
      text-shadow: 0 1px 2px rgba(0,0,0,0.9);
    }
    iframe {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
      background: #000;
    }
  </style>
</head>
<body>
  <div class="lite-wrap" id="liteWrap">
    <button class="lite-btn" id="playBtn" aria-label="Open YouTube Home">
      <img src="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1400&q=80" alt="YouTube Home" loading="lazy" />
      <span class="overlay"><span class="play"></span></span>
      <span class="title">YouTube Home (Lite)</span>
    </button>
  </div>
  <script>
    const wrap = document.getElementById("liteWrap");
    const playBtn = document.getElementById("playBtn");
    playBtn.addEventListener("click", () => {
      const frame = document.createElement("iframe");
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.allowFullscreen = true;
      frame.loading = "lazy";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.src = "https://www.youtube.com/?app=desktop";
      wrap.replaceChildren(frame);
    });
  </script>
</body>
</html>`;

const winverHtml = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: "Segoe UI", Tahoma, sans-serif; background: #eef6ff; color: #1a3952; }
    .card { width: min(560px, calc(100vw - 26px)); border: 1px solid #b8d8ef; border-radius: 14px; background: #fff; box-shadow: 0 10px 24px rgba(20,56,86,0.14); overflow: hidden; }
    .head { padding: 10px 14px; font-weight: 700; background: linear-gradient(90deg,#c95eff,#8c49ff); color: #fff; }
    .body { padding: 14px; line-height: 1.5; }
    .logo { display: inline-grid; grid-template-columns: repeat(2, 14px); gap: 3px; margin-right: 8px; vertical-align: middle; }
    .logo span { width: 14px; height: 14px; border-radius: 4px; background: linear-gradient(145deg,#66b8ff,#d16cff); display: block; }
    p { margin: 0 0 10px; }
    .muted { color: #4d6d86; font-size: 0.9rem; }
  </style>
</head>
<body>
  <section class="card">
    <div class="head">About Windows</div>
    <div class="body">
      <p><span class="logo" aria-hidden="true"><span></span><span></span><span></span><span></span></span><strong>Windows 12 Concept Shell</strong></p>
      <p>Version 12.0 (OS Build 12000.420)</p>
      <p class="muted">This is a simulated desktop environment built in HTML, CSS, and JavaScript.</p>
    </div>
  </section>
</body>
</html>`;

const memoryGameEmbedUrl = `data:text/html;charset=utf-8,${encodeURIComponent(memoryGameHtml)}`;
const clickerGameEmbedUrl = `data:text/html;charset=utf-8,${encodeURIComponent(clickerGameHtml)}`;
const puzzleGameEmbedUrl = `data:text/html;charset=utf-8,${encodeURIComponent(puzzleGameHtml)}`;
const notepadEmbedUrl = `data:text/html;charset=utf-8,${encodeURIComponent(notepadHtml)}`;
const snakeGameEmbedUrl = `data:text/html;charset=utf-8,${encodeURIComponent(snakeGameHtml)}`;
const youtubeLiteEmbedUrl = `data:text/html;charset=utf-8,${encodeURIComponent(youtubeLiteHtml)}`;
const winverEmbedUrl = `data:text/html;charset=utf-8,${encodeURIComponent(winverHtml)}`;

const apps = [
  {
    id: "tips",
    icon: "tips",
    name: "Tips",
    description: "Learn desktop shortcuts and controls.",
    size: "24 MB",
    embedUrl: tipsEmbedUrl
  },
  {
    id: "spotify",
    icon: "music",
    name: "Spotify",
    description: "Music and playlist streaming web app.",
    size: "98 MB",
    embedUrl: "https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?utm_source=generator"
  },
  {
    id: "google",
    icon: "google",
    name: "Google",
    description: "Google Search web app.",
    size: "84 MB",
    embedUrl: "https://www.google.com/search?igu=1"
  },
  {
    id: "vimeo",
    icon: "video",
    name: "Vimeo",
    description: "High-quality creator video platform.",
    size: "122 MB",
    embedUrl: "https://player.vimeo.com/video/76979871"
  },
  {
    id: "codepen",
    icon: "code",
    name: "CodePen",
    description: "Frontend playground with embeddable previews.",
    size: "212 MB",
    embedUrl: "https://codepen.io/team/codepen/embed/preview/PNaGbb?default-tab=result"
  },
  {
    id: "notepad",
    icon: "note",
    name: "Notepad",
    description: "Simple text editor for quick notes.",
    size: "12 MB",
    embedUrl: notepadEmbedUrl
  },
  {
    id: "winver",
    icon: "info",
    name: "winver",
    description: "View Windows 12 build information.",
    size: "5 MB",
    embedUrl: winverEmbedUrl
  },
  {
    id: "memory-flip",
    icon: "game",
    name: "Memory Flip",
    description: "Match the cards in the fewest moves.",
    size: "34 MB",
    embedUrl: memoryGameEmbedUrl
  },
  {
    id: "tap-rush",
    icon: "game",
    name: "Tap Rush",
    description: "Simple click challenge for quick scores.",
    size: "19 MB",
    embedUrl: clickerGameEmbedUrl
  },
  {
    id: "number-guess",
    icon: "puzzle",
    name: "Number Guess",
    description: "Guess the secret number from 1 to 100.",
    size: "21 MB",
    embedUrl: puzzleGameEmbedUrl
  },
  {
    id: "snake",
    icon: "game",
    name: "Snake",
    description: "Classic snake arcade game with keyboard controls.",
    size: "18 MB",
    embedUrl: snakeGameEmbedUrl
  }
];

const appsContainer = document.getElementById("apps");
const appCardTemplate = document.getElementById("app-card-template");
const appWindowTemplate = document.getElementById("app-window-template");
const appSearch = document.getElementById("appSearch");
const downloadedSearch = document.getElementById("downloadedSearch");
const downloadedAppsList = document.getElementById("downloadedAppsList");
const notesFilesList = document.getElementById("notesFilesList");
const notesFilesStatus = document.getElementById("notesFilesStatus");
const desktopAppIcons = document.getElementById("desktopAppIcons");
const appContextMenu = document.getElementById("appContextMenu");
const desktopContextMenu = document.getElementById("desktopContextMenu");
const glassyToggle = document.getElementById("glassyToggle");
const glassyStatus = document.getElementById("glassyStatus");
const darkToggle = document.getElementById("darkToggle");
const darkStatus = document.getElementById("darkStatus");
const explorerStatus = document.getElementById("explorerStatus");
const clockEl = document.getElementById("clock");
const taskbarApps = document.getElementById("taskbarApps");
const taskbarPinnedApps = document.getElementById("taskbarPinnedApps");
const startPinnedApps = document.getElementById("startPinnedApps");
const windowLayer = document.getElementById("windowLayer");
const startButton = document.getElementById("startButton");
const startMenu = document.getElementById("startMenu");
const startMenuModern = document.getElementById("startMenuModern");
const startPinnedAppsModern = document.getElementById("startPinnedAppsModern");
const startModernSearch = document.getElementById("startModernSearch");
const powerScreen = document.getElementById("powerScreen");
const powerMessage = document.getElementById("powerMessage");
const powerOnButton = document.getElementById("powerOnButton");
const loadingScreen = document.getElementById("loadingScreen");
const welcomeScreen = document.getElementById("welcomeScreen");
const welcomeTime = document.getElementById("welcomeTime");
const welcomeEnter = document.getElementById("welcomeEnter");
const welcomeHeading = document.getElementById("welcomeHeading");
const welcomeUserName = document.getElementById("welcomeUserName");
const welcomeAccountPicker = document.getElementById("welcomeAccountPicker");
const welcomeAccountList = document.getElementById("welcomeAccountList");
const userNameInput = document.getElementById("userNameInput");
const saveUserName = document.getElementById("saveUserName");
const userNameStatus = document.getElementById("userNameStatus");
const addAccountInput = document.getElementById("addAccountInput");
const addAccountButton = document.getElementById("addAccountButton");
const addAccountStatus = document.getElementById("addAccountStatus");
const accountsList = document.getElementById("accountsList");
const accountsStatus = document.getElementById("accountsStatus");
const logoutButton = document.getElementById("logoutButton");
const animationsToggle = document.getElementById("animationsToggle");
const animationsStatus = document.getElementById("animationsStatus");
const showSecondsToggle = document.getElementById("showSecondsToggle");
const showSecondsStatus = document.getElementById("showSecondsStatus");
const clock24Toggle = document.getElementById("clock24Toggle");
const clock24Status = document.getElementById("clock24Status");
const openStoreAtBootToggle = document.getElementById("openStoreAtBootToggle");
const openStoreAtBootStatus = document.getElementById("openStoreAtBootStatus");
const saveLayout = document.getElementById("saveLayout");
const loadLayout = document.getElementById("loadLayout");
const layoutStatus = document.getElementById("layoutStatus");
const textColorInput = document.getElementById("textColorInput");
const textColorStatus = document.getElementById("textColorStatus");
const taskbarTextColorInput = document.getElementById("taskbarTextColorInput");
const taskbarTextColorStatus = document.getElementById("taskbarTextColorStatus");
const appTextColorInput = document.getElementById("appTextColorInput");
const appTextColorStatus = document.getElementById("appTextColorStatus");
const wallpaperInput = document.getElementById("wallpaperInput");
const clearWallpaper = document.getElementById("clearWallpaper");
const wallpaperStatus = document.getElementById("wallpaperStatus");
const resetPreferences = document.getElementById("resetPreferences");
const resetPreferencesStatus = document.getElementById("resetPreferencesStatus");
const widgetLayer = document.getElementById("widgetLayer");
const taskManagerList = document.getElementById("taskManagerList");
const taskManagerStatus = document.getElementById("taskManagerStatus");
const startWallpaperButtons = document.querySelectorAll(".start-wallpaper-btn");

const zBase = 20;
let zCounter = zBase;
let currentStoreSearch = "";
let currentDownloadedSearch = "";
let contextAppId = null;
let contextSystemWindowId = null;
let hoveredAppId = null;
let widgetCount = 0;
let widgetZCounter = 10;
let showClockSeconds = false;
let use24HourClock = false;
let openStoreOnStartup = true;
let cachedCoords = null;
let currentSettingsCategory = "profile";
let currentStartMenuMode = localStorage.getItem("startMenuMode") || "classic";
let loadingTransitionTimer = null;
const START_MENU_ANIM_MS = 190;
const startMenuHideTimers = new Map();

const wallpaperPresets = {
  default: "",
  aurora:
    "radial-gradient(circle at 14% 10%, #e06aff55, transparent 36%), radial-gradient(circle at 84% 20%, #6f9aff55, transparent 42%), linear-gradient(135deg, #5f2b8d, #2f208e 46%, #1520a0)",
  sunset:
    "radial-gradient(circle at 16% 15%, #ff8f5f66, transparent 35%), radial-gradient(circle at 78% 24%, #ff5fb066, transparent 44%), linear-gradient(140deg, #7a2f6d, #ba4f58 42%, #f08d4d)",
  night:
    "radial-gradient(circle at 18% 12%, #5f74ff44, transparent 33%), radial-gradient(circle at 80% 16%, #8a6dff44, transparent 44%), linear-gradient(140deg, #0a1228, #111d3a 46%, #1b2b4a)",
  gaming:
    "radial-gradient(circle at 14% 18%, #47f3ff26 0%, transparent 28%), " +
    "radial-gradient(circle at 84% 14%, #7f6bff2e 0%, transparent 32%), " +
    "radial-gradient(circle at 78% 78%, #25ff9a1f 0%, transparent 30%), " +
    "linear-gradient(135deg, #0a0d17 0%, #111834 36%, #1c1450 66%, #080b14 100%)"
};

const installedApps = new Set(JSON.parse(localStorage.getItem("installedApps") || "[]"));
const pinnedStart = new Set(JSON.parse(localStorage.getItem("pinnedStartApps") || "[]"));
const pinnedTaskbar = new Set(JSON.parse(localStorage.getItem("pinnedTaskbarApps") || "[]"));
const desktopApps = new Set(JSON.parse(localStorage.getItem("desktopApps") || "[]"));
const pinnedSystemStart = new Set(JSON.parse(localStorage.getItem("pinnedSystemStart") || "[]"));
const pinnedSystemTaskbar = new Set(JSON.parse(localStorage.getItem("pinnedSystemTaskbar") || "[]"));
const hiddenSystemDesktop = new Set(JSON.parse(localStorage.getItem("hiddenSystemDesktop") || "[]"));
const runningWindows = new Map();
const closingTimers = new Map();
const savedNotes = JSON.parse(localStorage.getItem("notepadFiles") || "[]");

const systemWindowIcons = {
  "store-window": "store",
  "explorer-window": "folder",
  "settings-window": "settings",
  "task-manager-window": "task"
};
const systemApps = [
  { id: "store-window", name: "Microsoft Store", icon: "store" },
  { id: "explorer-window", name: "File Explorer", icon: "folder" },
  { id: "settings-window", name: "Settings", icon: "settings" },
  { id: "task-manager-window", name: "Task Manager", icon: "task" }
];
const DEFAULT_USER_NAME = "Windows 12 User";
const GUEST_ACCOUNT_ID = "guest";
const GUEST_ACCOUNT_NAME = "Guest";
const GUEST_BUILTIN_APP_IDS = new Set(["tips", "notepad", "winver"]);
const GUEST_INSTALLABLE_APP_IDS = new Set(["google"]);
const ACCOUNTS_STORAGE_KEY = "windows12AccountsV1";
const ACTIVE_ACCOUNT_STORAGE_KEY = "windows12ActiveAccountId";
let accounts = [];
let activeAccountId = "";
let pendingWelcomeAccountId = "";

function performRestart() {
  if (powerMessage) {
    powerMessage.textContent = "Restarting...";
  }
  if (powerOnButton) {
    powerOnButton.classList.add("hidden");
  }
  if (powerScreen) {
    powerScreen.classList.remove("hidden");
  }
  setTimeout(() => {
    try {
      window.location.reload();
    } catch (_) {
      window.location.href = window.location.href.split("#")[0];
    }
  }, 900);
}

function iconSvg(name) {
  const icons = {
    store: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16l-1 11H5L4 8zm3-3h10l1 3H6l1-3zM9 11v5m6-5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    folder: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h7l2 2h9v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6zm8 3.8-.9-.5a7.8 7.8 0 0 0-.4-1.2l.5-.9-1.9-1.9-.9.5a7.8 7.8 0 0 0-1.2-.4L14.8 6h-2.6l-.4 1.1a7.8 7.8 0 0 0-1.2.4l-.9-.5-1.9 1.9.5.9a7.8 7.8 0 0 0-.4 1.2l-1.1.4v2.6l1.1.4c.1.4.2.8.4 1.2l-.5.9 1.9 1.9.9-.5c.4.2.8.3 1.2.4l.4 1.1h2.6l.4-1.1c.4-.1.8-.2 1.2-.4l.9.5 1.9-1.9-.5-.9c.2-.4.3-.8.4-1.2l1.1-.4v-2.6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14.7A8 8 0 1 1 9.3 5a6.5 6.5 0 1 0 9.7 9.7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    restart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v6h-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    power: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8m5.7-5.7a7 7 0 1 1-11.4 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    task: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 9h8M8 13h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 10v6m0-8h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    tips: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-3.8 10.7c1 .9 1.8 1.8 2 3h3.6c.2-1.2 1-2.1 2-3A6 6 0 0 0 12 3zm-1.5 15.7h3M10.8 21h2.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5v10.5a2.5 2.5 0 1 1-1.8-2.4V7l7-1.5v8a2.5 2.5 0 1 1-1.8-2.4V4.3L15 5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6" width="17" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m10 9.5 5 2.5-5 2.5v-5z" fill="currentColor"/></svg>',
    google: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h5c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.8 2.8-4.2 2.8-7.2z" fill="#4285F4"/><path d="M12 21c2.5 0 4.6-.8 6.2-2.2l-3.2-2.5c-.9.6-1.9 1-3 1-2.3 0-4.2-1.6-4.9-3.7H3.8v2.6A9.4 9.4 0 0 0 12 21z" fill="#34A853"/><path d="M7.1 13.6A5.6 5.6 0 0 1 6.8 12c0-.6.1-1.1.3-1.6V7.8H3.8A9.5 9.5 0 0 0 2.8 12c0 1.5.3 2.8 1 4.1l3.3-2.5z" fill="#FBBC05"/><path d="M12 6.7c1.3 0 2.4.4 3.3 1.3l2.5-2.5A9.3 9.3 0 0 0 12 3a9.4 9.4 0 0 0-8.2 4.8l3.3 2.6c.7-2.1 2.6-3.7 4.9-3.7z" fill="#EA4335"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6" width="13" height="12" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16.5 10 4-2v8l-4-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 5l-4 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h7l4 4v12H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM14 4v4h4M9 12h6M9 15h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    game: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="9" width="16" height="8" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 13h-2m1-1v2m6-1h0m3 0h0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    puzzle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h4a2 2 0 0 1 2 2v2h2a2 2 0 0 1 2 2v4h-2a2 2 0 1 0 0 4h2v2H5v-6h2a2 2 0 1 0 0-4H5V6a2 2 0 0 1 2-2h2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'
  };
  return icons[name] || "";
}

function hydrateStaticIcons() {
  for (const iconEl of document.querySelectorAll(".ui-icon[data-icon]")) {
    iconEl.innerHTML = iconSvg(iconEl.dataset.icon);
  }
}

function on(el, eventName, handler) {
  if (el) {
    el.addEventListener(eventName, handler);
  }
}

function bindAppContextTrigger(el, appId) {
  if (!el) {
    return;
  }
  el.dataset.appId = appId;
  el.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    hideDesktopContextMenu();
    showContextMenu(event.clientX, event.clientY, appId);
  });
  el.addEventListener("mouseenter", () => { hoveredAppId = appId; });
  el.addEventListener("mouseleave", () => { hoveredAppId = null; });
}

function findAppById(appId) {
  return apps.find((app) => app.id === appId);
}

function findSystemAppById(systemId) {
  return systemApps.find((app) => app.id === systemId);
}

function appMatches(app, term) {
  const q = term.trim().toLowerCase();
  if (!q) {
    return true;
  }
  return `${app.name} ${app.description}`.toLowerCase().includes(q);
}

function persistInstalledApps() {
  localStorage.setItem("installedApps", JSON.stringify(Array.from(installedApps)));
}

function persistSavedNotes() {
  localStorage.setItem("notepadFiles", JSON.stringify(savedNotes));
}

function persistPins() {
  localStorage.setItem("pinnedStartApps", JSON.stringify(Array.from(pinnedStart)));
  localStorage.setItem("pinnedTaskbarApps", JSON.stringify(Array.from(pinnedTaskbar)));
  localStorage.setItem("desktopApps", JSON.stringify(Array.from(desktopApps)));
  localStorage.setItem("pinnedSystemStart", JSON.stringify(Array.from(pinnedSystemStart)));
  localStorage.setItem("pinnedSystemTaskbar", JSON.stringify(Array.from(pinnedSystemTaskbar)));
  localStorage.setItem("hiddenSystemDesktop", JSON.stringify(Array.from(hiddenSystemDesktop)));
}

function hideAllStartMenus() {
  hideStartMenu(startMenu);
  hideStartMenu(startMenuModern);
}

function setStartMenuMode(mode) {
  currentStartMenuMode = mode === "modern" ? "modern" : "classic";
  localStorage.setItem("startMenuMode", currentStartMenuMode);
}

function getActiveStartMenu() {
  return currentStartMenuMode === "modern" ? startMenuModern : startMenu;
}

function showStartMenu(menu) {
  if (!menu) {
    return;
  }
  const pending = startMenuHideTimers.get(menu);
  if (pending) {
    clearTimeout(pending);
    startMenuHideTimers.delete(menu);
  }
  menu.classList.remove("hidden", "start-menu-closing");
  menu.classList.add("start-menu-opening");
  menu.addEventListener("animationend", () => {
    menu.classList.remove("start-menu-opening");
  }, { once: true });
}

function hideStartMenu(menu, immediate = false) {
  if (!menu) {
    return;
  }
  const pending = startMenuHideTimers.get(menu);
  if (pending) {
    clearTimeout(pending);
    startMenuHideTimers.delete(menu);
  }
  if (menu.classList.contains("hidden")) {
    menu.classList.remove("start-menu-opening", "start-menu-closing");
    return;
  }
  if (immediate) {
    menu.classList.remove("start-menu-opening", "start-menu-closing");
    menu.classList.add("hidden");
    return;
  }
  menu.classList.remove("start-menu-opening");
  menu.classList.add("start-menu-closing");
  const timer = setTimeout(() => {
    menu.classList.remove("start-menu-closing");
    menu.classList.add("hidden");
    startMenuHideTimers.delete(menu);
  }, START_MENU_ANIM_MS);
  startMenuHideTimers.set(menu, timer);
}

function isGuestAccount() {
  return activeAccountId === GUEST_ACCOUNT_ID;
}

function notifyGuestRestriction(message = "Guest account is read-only.") {
  if (explorerStatus) {
    explorerStatus.textContent = message;
  }
  if (addAccountStatus) {
    addAccountStatus.textContent = message;
  }
  if (notesFilesStatus) {
    notesFilesStatus.textContent = message;
  }
}

function blockGuestWrite(message) {
  if (!isGuestAccount()) {
    return false;
  }
  notifyGuestRestriction(message);
  return true;
}

function isAppInstalledForCurrentAccount(appId) {
  if (!installedApps.has(appId)) {
    return false;
  }
  if (!isGuestAccount()) {
    return true;
  }
  return GUEST_BUILTIN_APP_IDS.has(appId) || GUEST_INSTALLABLE_APP_IDS.has(appId);
}

function canGuestInstallApp(appId) {
  return GUEST_INSTALLABLE_APP_IDS.has(appId);
}

function refreshForAccountChange() {
  for (const appWin of document.querySelectorAll(".app-window")) {
    const appId = appWin.id.replace("app-window-", "");
    if (!isAppInstalledForCurrentAccount(appId)) {
      closeWindowById(appWin.id);
    }
  }
  renderStoreApps();
  renderDownloadedApps();
  renderPinnedStartApps();
  renderPinnedTaskbarApps();
  renderDesktopApps();
}

function getActionLoadingDelayMs() {
  return Math.floor(Math.random() * 2001) + 1200;
}

function showLoadingThen(next, delayMs = getActionLoadingDelayMs()) {
  if (loadingTransitionTimer) {
    clearTimeout(loadingTransitionTimer);
  }
  hideStartMenu(startMenu, true);
  hideStartMenu(startMenuModern, true);
  if (loadingScreen) {
    loadingScreen.classList.remove("hidden");
  }
  document.body.classList.add("loading-active");

  loadingTransitionTimer = setTimeout(() => {
    document.body.classList.remove("loading-active");
    if (loadingScreen) {
      loadingScreen.classList.add("hidden");
    }
    loadingTransitionTimer = null;
    if (typeof next === "function") {
      next();
    }
  }, delayMs);
}

function updateClock() {
  if (clockEl) {
    const now = new Date();
    const timeText = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: showClockSeconds ? "2-digit" : undefined,
      hour12: !use24HourClock
    });
    clockEl.textContent = `${now.toLocaleDateString()} ${timeText}`;
  }
  updateClockWidgets();
}

function updateWelcomeTime() {
  if (welcomeTime) {
    welcomeTime.textContent = new Date().toLocaleString();
  }
}

function normalizeUserName(value) {
  const cleaned = (value || "").trim();
  return cleaned || DEFAULT_USER_NAME;
}

function createAccountId() {
  return `acc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function getActiveAccount() {
  return accounts.find((account) => account.id === activeAccountId) || null;
}

function persistAccounts() {
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  localStorage.setItem(ACTIVE_ACCOUNT_STORAGE_KEY, activeAccountId || "");
  const activeAccount = getActiveAccount();
  localStorage.setItem("windows12UserName", normalizeUserName(activeAccount ? activeAccount.name : DEFAULT_USER_NAME));
}

function setActiveAccount(accountId, shouldPersist = true) {
  const exists = accounts.some((account) => account.id === accountId);
  if (!exists) {
    return;
  }
  activeAccountId = accountId;
  const account = getActiveAccount();
  applyUserName(account ? account.name : DEFAULT_USER_NAME);
  refreshForAccountChange();
  if (shouldPersist) {
    persistAccounts();
  }
}

function applyUserName(name) {
  const safeName = normalizeUserName(name);
  if (welcomeUserName) {
    welcomeUserName.textContent = safeName;
  } else if (welcomeHeading) {
    welcomeHeading.textContent = `Welcome back ${safeName}`;
  }
  if (userNameInput) {
    userNameInput.value = safeName;
  }
  if (userNameStatus) {
    userNameStatus.textContent = `Current user: ${safeName}`;
  }
}

function renderWelcomeAccountPicker() {
  if (!welcomeAccountPicker || !welcomeAccountList || !welcomeEnter) {
    return;
  }
  welcomeAccountList.innerHTML = "";
  const needsChoice = accounts.length >= 2;
  welcomeAccountPicker.classList.toggle("hidden", !needsChoice);
  if (!needsChoice) {
    pendingWelcomeAccountId = accounts[0] ? accounts[0].id : "";
    welcomeEnter.disabled = false;
    return;
  }

  pendingWelcomeAccountId = "";
  welcomeEnter.disabled = true;
  if (welcomeUserName) {
    welcomeUserName.textContent = "Select Account";
  }
  for (const account of accounts) {
    const button = document.createElement("button");
    button.className = "account-choice-btn";
    button.type = "button";
    button.textContent = account.name;
    button.addEventListener("click", () => {
      pendingWelcomeAccountId = account.id;
      for (const btn of welcomeAccountList.querySelectorAll(".account-choice-btn")) {
        btn.classList.remove("active");
      }
      button.classList.add("active");
      welcomeEnter.disabled = false;
      applyUserName(account.name);
    });
    welcomeAccountList.appendChild(button);
  }
}

function renderAccountsSettings() {
  if (!accountsList || !accountsStatus) {
    return;
  }
  accountsList.innerHTML = "";

  for (const account of accounts) {
    const row = document.createElement("div");
    row.className = "account-row";
    const isActive = account.id === activeAccountId;
    row.innerHTML = `
      <strong>${account.name}${isActive ? " (Current)" : ""}${account.id === GUEST_ACCOUNT_ID ? " (Read-only)" : ""}</strong>
      <div class="account-actions">
        ${isActive ? "" : '<button class="account-btn" data-account-action="switch">Switch</button>'}
        ${accounts.length > 1 && account.id !== GUEST_ACCOUNT_ID ? '<button class="account-btn account-btn-danger" data-account-action="remove">Remove</button>' : ""}
      </div>
    `;

    const switchBtn = row.querySelector('[data-account-action="switch"]');
    if (switchBtn) {
      switchBtn.addEventListener("click", () => {
        showLoadingThen(() => {
          setActiveAccount(account.id);
          renderAccountsSettings();
          if (addAccountStatus) {
            addAccountStatus.textContent = `Switched to ${account.name}.`;
          }
        });
      });
    }

    const removeBtn = row.querySelector('[data-account-action="remove"]');
    if (removeBtn) {
      removeBtn.addEventListener("click", () => {
        if (blockGuestWrite("Guest account cannot remove accounts.")) {
          return;
        }
        if (accounts.length <= 1) {
          return;
        }
        if (!window.confirm(`Remove account "${account.name}"?`)) {
          return;
        }
        accounts = accounts.filter((entry) => entry.id !== account.id);
        if (!accounts.some((entry) => entry.id === activeAccountId)) {
          activeAccountId = accounts[0] ? accounts[0].id : "";
          const nowActive = getActiveAccount();
          applyUserName(nowActive ? nowActive.name : DEFAULT_USER_NAME);
        }
        persistAccounts();
        renderAccountsSettings();
        renderWelcomeAccountPicker();
      });
    }

    accountsList.appendChild(row);
  }

  accountsStatus.textContent = `${accounts.length} account${accounts.length === 1 ? "" : "s"} available.`;
  if (logoutButton) {
    logoutButton.disabled = !getActiveAccount();
  }
}

function bootstrapAccounts() {
  const legacyName = normalizeUserName(localStorage.getItem("windows12UserName") || DEFAULT_USER_NAME);
  let parsed = [];
  try {
    parsed = JSON.parse(localStorage.getItem(ACCOUNTS_STORAGE_KEY) || "[]");
  } catch (_) {
    parsed = [];
  }
  if (!Array.isArray(parsed) || parsed.length === 0) {
    parsed = [{ id: createAccountId(), name: legacyName }, { id: GUEST_ACCOUNT_ID, name: GUEST_ACCOUNT_NAME }];
  }
  accounts = parsed
    .map((account) => ({
      id: String(account.id || createAccountId()),
      name: normalizeUserName(account.name)
    }))
    .filter((account) => !!account.id);

  if (!accounts.some((account) => account.id === GUEST_ACCOUNT_ID)) {
    accounts.push({ id: GUEST_ACCOUNT_ID, name: GUEST_ACCOUNT_NAME });
  } else {
    const guest = accounts.find((account) => account.id === GUEST_ACCOUNT_ID);
    if (guest) {
      guest.name = GUEST_ACCOUNT_NAME;
    }
  }

  activeAccountId = localStorage.getItem(ACTIVE_ACCOUNT_STORAGE_KEY) || "";
  if (!accounts.some((account) => account.id === activeAccountId)) {
    activeAccountId = accounts[0].id;
  }

  const active = getActiveAccount();
  applyUserName(active ? active.name : DEFAULT_USER_NAME);
  persistAccounts();
  renderAccountsSettings();
  renderWelcomeAccountPicker();
}

function beginLoginFlow(fromLogout = false) {
  document.body.classList.remove("welcome-dismiss");
  document.body.classList.add("welcome-active");
  if (welcomeScreen) {
    welcomeScreen.classList.remove("hidden");
  }
  if (fromLogout && welcomeTime) {
    welcomeTime.textContent = "Signed out";
  }
  renderWelcomeAccountPicker();
}

function applyGlassyMode(enabled) {
  document.body.classList.toggle("super-glassy", enabled);
  if (glassyStatus) {
    glassyStatus.textContent = enabled ? "Super Glassy Mode is On" : "Super Glassy Mode is Off";
  }
  localStorage.setItem("superGlassyMode", enabled ? "on" : "off");
}

function applyDarkTheme(enabled) {
  document.body.classList.toggle("dark-glass", enabled);
  if (darkStatus) {
    darkStatus.textContent = enabled ? "Dark Glass Theme is On" : "Dark Glass Theme is Off";
  }
  localStorage.setItem("darkGlassTheme", enabled ? "on" : "off");
}

function applyAnimations(enabled) {
  document.body.classList.toggle("animations-off", !enabled);
  if (animationsStatus) {
    animationsStatus.textContent = enabled ? "Animations are On" : "Animations are Off";
  }
  localStorage.setItem("animationsEnabled", enabled ? "on" : "off");
}

function applyShowClockSeconds(enabled) {
  showClockSeconds = enabled;
  if (showSecondsStatus) {
    showSecondsStatus.textContent = enabled ? "Clock seconds are On" : "Clock seconds are Off";
  }
  localStorage.setItem("showClockSeconds", enabled ? "on" : "off");
  updateClock();
}

function apply24HourClock(enabled) {
  use24HourClock = enabled;
  if (clock24Status) {
    clock24Status.textContent = enabled ? "24-hour clock is On" : "24-hour clock is Off";
  }
  localStorage.setItem("use24HourClock", enabled ? "on" : "off");
  updateClock();
}

function applyOpenStoreOnStartup(enabled) {
  openStoreOnStartup = enabled;
  if (openStoreAtBootStatus) {
    openStoreAtBootStatus.textContent = enabled ? "Store opens on startup" : "Store does not open on startup";
  }
  localStorage.setItem("openStoreOnStartup", enabled ? "on" : "off");
}

function normalizeColor(value) {
  const color = (value || "").trim().toLowerCase();
  return /^#[0-9a-f]{6}$/.test(color) ? color : "#ffffff";
}

function applyTextColor(color) {
  const normalized = normalizeColor(color);
  document.body.style.setProperty("--text", normalized);
  document.body.style.setProperty("--ink", "#000000");
  localStorage.setItem("textColor", normalized);
  if (textColorInput) {
    textColorInput.value = normalized;
  }
  if (textColorStatus) {
    textColorStatus.textContent = `Current text color: ${normalized}`;
  }
}

function applyTaskbarTextColor(color) {
  const normalized = normalizeColor(color);
  document.body.style.setProperty("--taskbar-text", normalized);
  localStorage.setItem("taskbarTextColor", normalized);
  if (taskbarTextColorInput) {
    taskbarTextColorInput.value = normalized;
  }
  if (taskbarTextColorStatus) {
    taskbarTextColorStatus.textContent = `Current taskbar text color: ${normalized}`;
  }
}

function applyAppTextColor(color) {
  const normalized = normalizeColor(color);
  document.body.style.setProperty("--app-label-text", normalized);
  localStorage.setItem("appTextColor", normalized);
  if (appTextColorInput) {
    appTextColorInput.value = normalized;
  }
  if (appTextColorStatus) {
    appTextColorStatus.textContent = `Current app text color: ${normalized}`;
  }
}

function applyWallpaperState(state) {
  const mode = state && state.mode ? state.mode : "";
  const value = state && state.value ? state.value : "";

  if (mode === "image" && value) {
    document.body.style.background = "";
    document.body.style.backgroundImage = `url("${value}")`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundAttachment = "fixed";
    localStorage.setItem("wallpaperStateV2", JSON.stringify({ mode: "image", value }));
    if (wallpaperStatus) {
      wallpaperStatus.textContent = "Custom wallpaper applied.";
    }
    return;
  }

  if (mode === "preset" && value && wallpaperPresets[value] !== undefined) {
    if (value === "default") {
      document.body.style.background = "";
      document.body.style.backgroundImage = "";
      document.body.style.backgroundSize = "";
      document.body.style.backgroundPosition = "";
      document.body.style.backgroundRepeat = "";
      document.body.style.backgroundAttachment = "";
      localStorage.removeItem("wallpaperStateV2");
      localStorage.removeItem("customWallpaper");
      if (wallpaperStatus) {
        wallpaperStatus.textContent = "Default wallpaper applied.";
      }
      return;
    }

    document.body.style.backgroundImage = "";
    document.body.style.backgroundSize = "";
    document.body.style.backgroundPosition = "";
    document.body.style.backgroundRepeat = "";
    document.body.style.backgroundAttachment = "";
    document.body.style.background = wallpaperPresets[value];
    localStorage.setItem("wallpaperStateV2", JSON.stringify({ mode: "preset", value }));
    localStorage.removeItem("customWallpaper");
    if (wallpaperStatus) {
      wallpaperStatus.textContent = `Built-in wallpaper: ${value}.`;
    }
    return;
  }

  document.body.style.background = "";
  document.body.style.backgroundImage = "";
  document.body.style.backgroundSize = "";
  document.body.style.backgroundPosition = "";
  document.body.style.backgroundRepeat = "";
  document.body.style.backgroundAttachment = "";
  localStorage.removeItem("wallpaperStateV2");
  localStorage.removeItem("customWallpaper");
  if (wallpaperStatus) {
    wallpaperStatus.textContent = "No custom wallpaper selected.";
  }
}

function applyWallpaper(dataUrl) {
  if (dataUrl) {
    applyWallpaperState({ mode: "image", value: dataUrl });
  } else {
    applyWallpaperState(null);
  }
}

function bringToFront(windowEl) {
  zCounter += 1;
  windowEl.style.zIndex = String(zCounter);
}

function animateTaskbarButton(button) {
  if (!button) {
    return;
  }
  button.classList.remove("taskbar-app-activate");
  void button.offsetWidth;
  button.classList.add("taskbar-app-activate");
}

function showWindow(windowEl) {
  if (!windowEl) {
    return;
  }
  const pendingTimer = closingTimers.get(windowEl.id);
  if (pendingTimer) {
    clearTimeout(pendingTimer);
    closingTimers.delete(windowEl.id);
  }
  windowEl.classList.remove("closing");
  if (windowEl.dataset.appWindow === "true") {
    const iframe = windowEl.querySelector(".app-webview");
    if (iframe && !iframe.src && windowEl.dataset.embedUrl) {
      iframe.src = windowEl.dataset.embedUrl;
    }
  }
  windowEl.classList.remove("hidden");
  bringToFront(windowEl);
  renderTaskManager();
}

function hideWindow(windowEl) {
  if (!windowEl) {
    return;
  }
  const pendingTimer = closingTimers.get(windowEl.id);
  if (pendingTimer) {
    clearTimeout(pendingTimer);
  }

  windowEl.classList.remove("hidden");
  windowEl.classList.add("closing");

  const timer = setTimeout(() => {
    windowEl.classList.remove("closing");
    if (windowEl.dataset.appWindow === "true") {
      const iframe = windowEl.querySelector(".app-webview");
      if (iframe) {
        iframe.src = "";
      }
    }
    windowEl.classList.add("hidden");
    closingTimers.delete(windowEl.id);
    renderTaskManager();
  }, 210);

  closingTimers.set(windowEl.id, timer);
}

function registerTaskbarButton(windowId, title, onClick, icon = "", appId = null, systemWindowId = null) {
  if (runningWindows.has(windowId) || !taskbarApps) {
    return;
  }

  const button = document.createElement("button");
  button.className = "taskbar-app";
  if (icon) {
    button.innerHTML = `<span class="taskbar-icon">${iconSvg(icon)}</span><span>${title}</span>`;
  } else {
    button.textContent = title;
  }
  button.classList.add("taskbar-app-animate-in");
  button.addEventListener("animationend", () => {
    button.classList.remove("taskbar-app-animate-in");
  }, { once: true });
  button.addEventListener("click", () => {
    animateTaskbarButton(button);
    onClick();
  });
  if (appId) {
    bindAppContextTrigger(button, appId);
  }
  if (systemWindowId) {
    button.dataset.systemWindowId = systemWindowId;
    button.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      event.stopPropagation();
      showSystemContextMenu(event.clientX, event.clientY, systemWindowId, title);
    });
  }
  taskbarApps.appendChild(button);
  runningWindows.set(windowId, { button });
  renderTaskManager();
}

function removeTaskbarButton(windowId) {
  const entry = runningWindows.get(windowId);
  if (!entry) {
    return;
  }

  runningWindows.delete(windowId);
  const button = entry.button;
  button.classList.remove("taskbar-app-activate");
  button.classList.remove("taskbar-app-animate-in");
  button.classList.add("taskbar-app-animate-out");
  setTimeout(() => {
    button.remove();
  }, 210);
  renderTaskManager();
}

function getNotepadTextarea() {
  const notepadWindow = document.getElementById("app-window-notepad");
  return notepadWindow ? notepadWindow.querySelector(".notepad-editor") : null;
}

function saveCurrentNotepad() {
  if (blockGuestWrite("Guest account cannot save notepads.")) {
    return;
  }
  const textarea = getNotepadTextarea();
  if (!textarea) {
    return;
  }
  const content = textarea.value || "";
  const suggested = `Note ${savedNotes.length + 1}`;
  const name = (window.prompt("Save note as:", suggested) || "").trim();
  if (!name) {
    return;
  }
  const existing = savedNotes.find((note) => note.name.toLowerCase() === name.toLowerCase());
  const entry = { name, content, updatedAt: Date.now() };
  if (existing) {
    existing.content = content;
    existing.updatedAt = entry.updatedAt;
  } else {
    savedNotes.push(entry);
  }
  persistSavedNotes();
  renderNotesFiles();
}

function loadNotepadByName(name) {
  const note = savedNotes.find((item) => item.name === name);
  if (!note) {
    return;
  }
  ensureInstalledAndOpen("notepad");
  const textarea = getNotepadTextarea();
  if (textarea) {
    textarea.value = note.content || "";
    textarea.focus();
  }
}

function chooseAndLoadNotepad() {
  openSystemWindow("explorer-window");
  if (savedNotes.length === 0) {
    if (notesFilesStatus) {
      notesFilesStatus.textContent = "No saved notes yet. Save a note first.";
    }
    return;
  }
  if (notesFilesStatus) {
    notesFilesStatus.textContent = "Choose a saved note below and click Open.";
  }
  if (notesFilesList) {
    notesFilesList.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function deleteNotepadByName(name) {
  if (blockGuestWrite("Guest account cannot delete notepads.")) {
    return;
  }
  const index = savedNotes.findIndex((item) => item.name === name);
  if (index === -1) {
    return;
  }
  savedNotes.splice(index, 1);
  persistSavedNotes();
  renderNotesFiles();
}

function renderNotesFiles() {
  if (!notesFilesList || !notesFilesStatus) {
    return;
  }
  notesFilesList.innerHTML = "";
  if (savedNotes.length === 0) {
    notesFilesStatus.textContent = "No saved notes yet.";
    return;
  }
  notesFilesStatus.textContent = `${savedNotes.length} saved note${savedNotes.length === 1 ? "" : "s"}.`;
  const sorted = [...savedNotes].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  for (const note of sorted) {
    const row = document.createElement("div");
    row.className = "file-row";
    row.innerHTML = `
      <span>${note.name}.txt</span>
      <div class="file-actions">
        <button class="file-btn" data-file-action="open">Open</button>
        <button class="file-btn file-btn-danger" data-file-action="delete">Delete</button>
      </div>
    `;
    row.querySelector('[data-file-action="open"]').addEventListener("click", () => loadNotepadByName(note.name));
    row.querySelector('[data-file-action="delete"]').addEventListener("click", () => {
      if (window.confirm(`Delete ${note.name}.txt?`)) {
        deleteNotepadByName(note.name);
      }
    });
    notesFilesList.appendChild(row);
  }
}

function openSystemWindow(windowId) {
  const windowEl = document.getElementById(windowId);
  showWindow(windowEl);
  registerTaskbarButton(windowEl.id, windowEl.dataset.title, () => showWindow(windowEl), systemWindowIcons[windowEl.id], null, windowId);
  if (windowId === "task-manager-window") {
    renderTaskManager();
  }
}

function closeWindowById(windowId) {
  const windowEl = document.getElementById(windowId);
  if (!windowEl) {
    return;
  }
  if (document.fullscreenElement === windowEl && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  windowEl.classList.remove("window-maximized");
  hideWindow(windowEl);
  removeTaskbarButton(windowId);
}

function renderTaskManager() {
  if (!taskManagerList || !taskManagerStatus) {
    return;
  }

  const rows = Array.from(runningWindows.keys());
  taskManagerList.innerHTML = "";

  if (rows.length === 0) {
    taskManagerStatus.textContent = "No running apps.";
    return;
  }

  taskManagerStatus.textContent = `${rows.length} app${rows.length === 1 ? "" : "s"} running.`;

  for (const windowId of rows) {
    const windowEl = document.getElementById(windowId);
    if (!windowEl) {
      continue;
    }

    const title = windowEl.dataset.title || windowId;
    const isHidden = windowEl.classList.contains("hidden");
    const row = document.createElement("div");
    row.className = "task-item";
    row.innerHTML = `
      <div class="task-meta">
        <strong>${title}</strong>
        <span class="task-state">${isHidden ? "Background" : "Active"}</span>
      </div>
      <button class="task-end">End Task</button>
    `;
    row.querySelector(".task-end").addEventListener("click", () => closeWindowById(windowId));
    taskManagerList.appendChild(row);
  }
}

function minimizeWindow(windowEl) {
  if (document.fullscreenElement === windowEl && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  windowEl.classList.remove("window-maximized");
  hideWindow(windowEl);
}

function toggleWindowFullscreen(windowEl) {
  if (!windowEl) {
    return;
  }
  if (document.fullscreenElement === windowEl && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  windowEl.classList.toggle("window-maximized");
}

function clearSnapClasses(windowEl) {
  windowEl.classList.remove("snap-left", "snap-right", "snap-top");
}

function applySnapForPosition(windowEl, mouseX, mouseY) {
  const edge = 34;
  clearSnapClasses(windowEl);
  if (mouseY <= edge) {
    windowEl.classList.add("snap-top");
    return;
  }
  if (mouseX <= edge) {
    windowEl.classList.add("snap-left");
    return;
  }
  if (mouseX >= window.innerWidth - edge) {
    windowEl.classList.add("snap-right");
  }
}

function ensureWindowResizer(_windowEl) {
  // Edge resizing is handled directly in makeWindowDraggable via pointer position.
}

function getResizeDirection(windowEl, event) {
  if (
    windowEl.classList.contains("window-maximized") ||
    windowEl.classList.contains("snap-left") ||
    windowEl.classList.contains("snap-right") ||
    windowEl.classList.contains("snap-top")
  ) {
    return "";
  }
  const rect = windowEl.getBoundingClientRect();
  const edge = 10;
  const onLeft = event.clientX - rect.left <= edge;
  const onRight = rect.right - event.clientX <= edge;
  const onTop = event.clientY - rect.top <= edge;
  const onBottom = rect.bottom - event.clientY <= edge;

  if (onTop && onLeft) {
    return "tl";
  }
  if (onTop && onRight) {
    return "tr";
  }
  if (onBottom && onLeft) {
    return "bl";
  }
  if (onBottom && onRight) {
    return "br";
  }
  if (onLeft) {
    return "l";
  }
  if (onRight) {
    return "r";
  }
  if (onTop) {
    return "t";
  }
  if (onBottom) {
    return "b";
  }
  return "";
}

function cursorForResizeDirection(dir) {
  if (dir === "l" || dir === "r") {
    return "ew-resize";
  }
  if (dir === "t" || dir === "b") {
    return "ns-resize";
  }
  if (dir === "tl" || dir === "br") {
    return "nwse-resize";
  }
  if (dir === "tr" || dir === "bl") {
    return "nesw-resize";
  }
  return "";
}

function startWindowResize(windowEl, dir, event) {
  event.preventDefault();
  event.stopPropagation();
  clearSnapClasses(windowEl);
  bringToFront(windowEl);

  const startRect = windowEl.getBoundingClientRect();
  const startX = event.clientX;
  const startY = event.clientY;
  const minW = 360;
  const minH = 220;

  const onMove = (moveEvent) => {
    const deltaX = moveEvent.clientX - startX;
    const deltaY = moveEvent.clientY - startY;
    let nextLeft = startRect.left;
    let nextTop = startRect.top;
    let nextW = startRect.width;
    let nextH = startRect.height;

    if (dir.includes("r")) {
      nextW = Math.max(minW, Math.min(window.innerWidth - nextLeft - 8, startRect.width + deltaX));
    }
    if (dir.includes("l")) {
      const candidate = Math.min(startRect.right - minW, startRect.left + deltaX);
      nextLeft = Math.max(8, candidate);
      nextW = startRect.right - nextLeft;
    }
    if (dir.includes("b")) {
      nextH = Math.max(minH, Math.min(window.innerHeight - nextTop - 80, startRect.height + deltaY));
    }
    if (dir.includes("t")) {
      const candidate = Math.min(startRect.bottom - minH, startRect.top + deltaY);
      nextTop = Math.max(8, candidate);
      nextH = startRect.bottom - nextTop;
    }

    windowEl.style.left = `${nextLeft}px`;
    windowEl.style.top = `${nextTop}px`;
    windowEl.style.width = `${nextW}px`;
    windowEl.style.height = `${nextH}px`;
  };

  const onUp = () => {
    document.removeEventListener("mousemove", onMove);
    document.removeEventListener("mouseup", onUp);
    windowEl.style.cursor = "";
  };

  document.addEventListener("mousemove", onMove);
  document.addEventListener("mouseup", onUp);
}

function makeWindowDraggable(windowEl) {
  const bar = windowEl.querySelector(".window-bar");
  if (!bar) {
    return;
  }

  windowEl.addEventListener("mousemove", (event) => {
    const dir = getResizeDirection(windowEl, event);
    windowEl.style.cursor = cursorForResizeDirection(dir) || "";
  });
  windowEl.addEventListener("mouseleave", () => {
    windowEl.style.cursor = "";
  });
  windowEl.addEventListener("mousedown", (event) => {
    if (event.target.closest("button") || event.target.closest("input") || event.target.closest("iframe")) {
      return;
    }
    const dir = getResizeDirection(windowEl, event);
    if (!dir) {
      return;
    }
    startWindowResize(windowEl, dir, event);
  });

  bar.addEventListener("mousedown", (event) => {
    if (event.target.closest("button") || event.target.closest("input") || windowEl.classList.contains("window-maximized")) {
      return;
    }
    if (getResizeDirection(windowEl, event)) {
      return;
    }

    event.preventDefault();
    bringToFront(windowEl);
    clearSnapClasses(windowEl);

    const startRect = windowEl.getBoundingClientRect();
    const offsetX = event.clientX - startRect.left;
    const offsetY = event.clientY - startRect.top;

    windowEl.style.left = `${startRect.left}px`;
    windowEl.style.top = `${startRect.top}px`;

    const onMove = (moveEvent) => {
      const maxLeft = window.innerWidth - windowEl.offsetWidth - 8;
      const maxTop = window.innerHeight - windowEl.offsetHeight - 72;
      const nextLeft = Math.min(Math.max(8, moveEvent.clientX - offsetX), Math.max(8, maxLeft));
      const nextTop = Math.min(Math.max(8, moveEvent.clientY - offsetY), Math.max(8, maxTop));
      windowEl.style.left = `${nextLeft}px`;
      windowEl.style.top = `${nextTop}px`;
    };

    const onUp = (upEvent) => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      applySnapForPosition(windowEl, upEvent.clientX, upEvent.clientY);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  });

  ensureWindowResizer(windowEl);
}

function installApp(appId) {
  if (isGuestAccount() && !canGuestInstallApp(appId)) {
    notifyGuestRestriction("Guest account can only install Google.");
    return;
  }
  installedApps.add(appId);
  persistInstalledApps();
  renderStoreApps();
  renderDownloadedApps();
}

function uninstallApp(appId) {
  if (blockGuestWrite("Guest account cannot uninstall apps.")) {
    return;
  }
  if (appId === "tips") {
    if (explorerStatus) {
      explorerStatus.textContent = "Tips is a default app and cannot be removed.";
    }
    return;
  }

  installedApps.delete(appId);
  pinnedStart.delete(appId);
  pinnedTaskbar.delete(appId);
  desktopApps.delete(appId);
  persistInstalledApps();
  persistPins();

  const appWindow = document.getElementById(`app-window-${appId}`);
  if (appWindow) {
    hideWindow(appWindow);
    appWindow.remove();
  }
  removeTaskbarButton(`app-window-${appId}`);

  renderStoreApps();
  renderPinnedStartApps();
  renderPinnedTaskbarApps();
  renderDesktopApps();
  renderDownloadedApps();
}

function openAppWindow(app) {
  const windowId = `app-window-${app.id}`;
  let appWindow = document.getElementById(windowId);

  if (!appWindow) {
    const cloned = appWindowTemplate.content.cloneNode(true);
    appWindow = cloned.querySelector(".app-window");
    appWindow.id = windowId;
    appWindow.dataset.title = app.name;
    appWindow.dataset.embedUrl = app.embedUrl;
    appWindow.querySelector(".window-title").textContent = app.name;

    const appBody = appWindow.querySelector(".app-window-body");
    if (app.id === "notepad") {
      appBody.innerHTML = `
        <div class="settings-row" style="margin-bottom:8px;">
          <button class="settings-btn settings-btn-secondary" data-notepad-action="save">Save Notepad</button>
          <button class="settings-btn settings-btn-secondary" data-notepad-action="load">Load Notepad</button>
        </div>
        <textarea class="notepad-editor" style="width:100%;height:54vh;border:1px solid #bfdcf1;border-radius:10px;padding:10px;font:0.95rem/1.4 Consolas, 'Courier New', monospace;color:#17344c;background:#fff;"></textarea>
      `;
      appBody.querySelector('[data-notepad-action="save"]').addEventListener("click", saveCurrentNotepad);
      appBody.querySelector('[data-notepad-action="load"]').addEventListener("click", chooseAndLoadNotepad);
    } else {
      appBody.innerHTML = `
        <iframe
          class="app-webview"
          src="${app.embedUrl}"
          title="${app.name} Web App"
          loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"
        ></iframe>
      `;
    }

    appWindow.querySelector(".app-window-close").addEventListener("click", () => {
      closeWindowById(windowId);
    });
    appWindow.querySelector(".app-window-minimize").addEventListener("click", () => minimizeWindow(appWindow));
    appWindow.querySelector(".app-window-fullscreen").addEventListener("click", () => toggleWindowFullscreen(appWindow));

    appWindow.addEventListener("mousedown", () => bringToFront(appWindow));
    windowLayer.appendChild(appWindow);
    makeWindowDraggable(appWindow);
  }

  showWindow(appWindow);
  registerTaskbarButton(windowId, app.name, () => showWindow(appWindow), app.icon, app.id, null);
}

function ensureInstalledAndOpen(appId) {
  if (!isAppInstalledForCurrentAccount(appId)) {
    if (explorerStatus) {
      explorerStatus.textContent = isGuestAccount()
        ? "This app is not available in Guest account."
        : "App is not installed yet. Install it from Store first.";
    }
    openSystemWindow("store-window");
    return;
  }
  const app = findAppById(appId);
  if (app) {
    openAppWindow(app);
  }
}

function simulateDownload(button, progressWrap, progressBar, status, app) {
  if (isGuestAccount() && !canGuestInstallApp(app.id)) {
    notifyGuestRestriction("Guest account can only install Google.");
    if (status) {
      status.textContent = "Blocked in Guest account.";
    }
    return;
  }
  let progress = 0;
  button.dataset.state = "downloading";
  button.disabled = true;
  button.textContent = "Downloading...";
  progressWrap.classList.remove("hidden");
  status.textContent = "Preparing download";

  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 8;
    progressBar.style.width = `${Math.min(progress, 100)}%`;

    if (progress >= 100) {
      clearInterval(timer);
      installApp(app.id);
      status.textContent = "Installed";
      button.textContent = "Open";
      button.disabled = false;
      button.dataset.state = "installed";
      return;
    }

    status.textContent = `Downloading ${progress}%`;
  }, 300);
}

function renderPinnedStartApps() {
  if (!startPinnedApps && !startPinnedAppsModern) {
    return;
  }

  if (startPinnedApps) {
    startPinnedApps.innerHTML = "";
  }
  if (startPinnedAppsModern) {
    startPinnedAppsModern.innerHTML = "";
  }
  const ids = Array.from(pinnedStart);
  const systemIds = Array.from(pinnedSystemStart);

  if (ids.length === 0 && systemIds.length === 0) {
    if (startPinnedApps) {
      startPinnedApps.innerHTML = '<p class="start-subtitle">No pinned apps yet.</p>';
    }
    if (startPinnedAppsModern) {
      startPinnedAppsModern.innerHTML = '<p class="start-subtitle">No pinned apps yet.</p>';
    }
    return;
  }

  for (const appId of ids) {
    const app = findAppById(appId);
    if (!app || !isAppInstalledForCurrentAccount(app.id)) {
      continue;
    }

    const button = document.createElement("button");
    button.className = "start-pinned-btn";
    button.innerHTML = `<span class="menu-icon">${iconSvg(app.icon)}</span><span>${app.name}</span>`;
    button.addEventListener("click", () => {
      ensureInstalledAndOpen(app.id);
      hideAllStartMenus();
    });
    bindAppContextTrigger(button, app.id);
    if (startPinnedApps) {
      startPinnedApps.appendChild(button);
    }
    if (startPinnedAppsModern) {
      const modernBtn = button.cloneNode(true);
      modernBtn.className = "start-modern-app";
      modernBtn.innerHTML = `<span class="menu-icon">${iconSvg(app.icon)}</span><span>${app.name}</span>`;
      modernBtn.addEventListener("click", () => {
        ensureInstalledAndOpen(app.id);
        hideAllStartMenus();
      });
      bindAppContextTrigger(modernBtn, app.id);
      startPinnedAppsModern.appendChild(modernBtn);
    }
  }

  for (const systemId of systemIds) {
    const sys = findSystemAppById(systemId);
    if (!sys) {
      continue;
    }
    const button = document.createElement("button");
    button.className = "start-pinned-btn";
    button.innerHTML = `<span class="menu-icon">${iconSvg(sys.icon)}</span><span>${sys.name}</span>`;
    button.addEventListener("click", () => {
      openSystemWindow(sys.id);
      hideAllStartMenus();
    });
    button.dataset.systemWindowId = sys.id;
    button.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      event.stopPropagation();
      showSystemContextMenu(event.clientX, event.clientY, sys.id, sys.name);
    });
    if (startPinnedApps) {
      startPinnedApps.appendChild(button);
    }
    if (startPinnedAppsModern) {
      const modernBtn = button.cloneNode(true);
      modernBtn.className = "start-modern-app";
      modernBtn.innerHTML = `<span class="menu-icon">${iconSvg(sys.icon)}</span><span>${sys.name}</span>`;
      modernBtn.dataset.systemWindowId = sys.id;
      modernBtn.addEventListener("click", () => {
        openSystemWindow(sys.id);
        hideAllStartMenus();
      });
      modernBtn.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        event.stopPropagation();
        showSystemContextMenu(event.clientX, event.clientY, sys.id, sys.name);
      });
      startPinnedAppsModern.appendChild(modernBtn);
    }
  }
  filterModernStartApps();
}

function filterModernStartApps() {
  if (!startModernSearch || !startMenuModern) {
    return;
  }
  const term = (startModernSearch.value || "").trim().toLowerCase();
  for (const item of startMenuModern.querySelectorAll(".start-modern-app")) {
    const label = (item.textContent || "").toLowerCase();
    item.classList.toggle("hidden", !!term && !label.includes(term));
  }
}

function renderPinnedTaskbarApps() {
  if (!taskbarPinnedApps) {
    return;
  }

  taskbarPinnedApps.innerHTML = "";

  let index = 0;
  for (const appId of pinnedTaskbar) {
    const app = findAppById(appId);
    if (!app || !isAppInstalledForCurrentAccount(app.id)) {
      continue;
    }

    const button = document.createElement("button");
    button.className = "taskbar-app taskbar-app-pinned";
    button.innerHTML = `<span class="taskbar-icon">${iconSvg(app.icon)}</span><span>${app.name}</span>`;
    button.classList.add("taskbar-app-animate-in");
    button.style.animationDelay = `${Math.min(index * 35, 180)}ms`;
    button.addEventListener("animationend", () => {
      button.classList.remove("taskbar-app-animate-in");
      button.style.animationDelay = "";
    }, { once: true });
    button.addEventListener("click", () => {
      animateTaskbarButton(button);
      ensureInstalledAndOpen(app.id);
    });
    bindAppContextTrigger(button, app.id);
    taskbarPinnedApps.appendChild(button);
    index += 1;
  }

  for (const systemId of pinnedSystemTaskbar) {
    const sys = findSystemAppById(systemId);
    if (!sys) {
      continue;
    }
    const button = document.createElement("button");
    button.className = "taskbar-app taskbar-app-pinned";
    button.innerHTML = `<span class="taskbar-icon">${iconSvg(sys.icon)}</span><span>${sys.name}</span>`;
    button.classList.add("taskbar-app-animate-in");
    button.style.animationDelay = `${Math.min(index * 35, 180)}ms`;
    button.addEventListener("animationend", () => {
      button.classList.remove("taskbar-app-animate-in");
      button.style.animationDelay = "";
    }, { once: true });
    button.addEventListener("click", () => {
      animateTaskbarButton(button);
      openSystemWindow(sys.id);
    });
    button.dataset.systemWindowId = sys.id;
    button.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      event.stopPropagation();
      showSystemContextMenu(event.clientX, event.clientY, sys.id, sys.name);
    });
    taskbarPinnedApps.appendChild(button);
    index += 1;
  }
}

function renderDesktopApps() {
  if (!desktopAppIcons) {
    return;
  }

  desktopAppIcons.innerHTML = "";

  for (const appId of desktopApps) {
    const app = findAppById(appId);
    if (!app || !isAppInstalledForCurrentAccount(app.id)) {
      continue;
    }

    const button = document.createElement("button");
    button.className = "desktop-icon";
    button.innerHTML = `<span class="icon-glyph">${iconSvg(app.icon)}</span><span>${app.name}</span>`;
    button.addEventListener("click", () => ensureInstalledAndOpen(app.id));
    bindAppContextTrigger(button, app.id);
    desktopAppIcons.appendChild(button);
  }

  for (const iconBtn of document.querySelectorAll("[data-open-window]")) {
    const systemId = iconBtn.dataset.openWindow;
    if (hiddenSystemDesktop.has(systemId)) {
      iconBtn.classList.add("hidden");
    } else {
      iconBtn.classList.remove("hidden");
    }
  }
}

function renderDownloadedApps() {
  if (!downloadedAppsList) {
    return;
  }

  downloadedAppsList.innerHTML = "";
  const filtered = apps.filter((app) => isAppInstalledForCurrentAccount(app.id) && appMatches(app, currentDownloadedSearch));

  if (filtered.length === 0) {
    downloadedAppsList.innerHTML = '<p class="muted">No downloaded apps found.</p>';
    return;
  }

  for (const app of filtered) {
    const row = document.createElement("div");
    row.className = "downloaded-app-item";
    row.innerHTML = `<span>${app.name}</span><button class="downloaded-open">Open</button>`;
    row.querySelector(".downloaded-open").addEventListener("click", () => {
      openAppWindow(app);
      if (explorerStatus) {
        explorerStatus.textContent = `Opened ${app.name}.`;
      }
    });
    bindAppContextTrigger(row, app.id);
    downloadedAppsList.appendChild(row);
  }
}

function showContextMenu(x, y, appId) {
  if (!appContextMenu) {
    return;
  }

  const app = findAppById(appId);
  if (!app) {
    return;
  }

  contextAppId = appId;
  contextSystemWindowId = null;
  const isInstalled = isAppInstalledForCurrentAccount(appId);
  const startItem = appContextMenu.querySelector('[data-cm-action="pin-start"]');
  const taskbarItem = appContextMenu.querySelector('[data-cm-action="pin-taskbar"]');
  const desktopItem = appContextMenu.querySelector('[data-cm-action="desktop"]');
  const primaryItem = appContextMenu.querySelector('[data-cm-action="primary"]');
  const uninstallItem = appContextMenu.querySelector('[data-cm-action="uninstall"]');

  startItem.style.display = "";
  taskbarItem.style.display = "";
  desktopItem.style.display = "";
  uninstallItem.style.display = "";
  primaryItem.textContent = isInstalled ? `Open ${app.name}` : `Install ${app.name}`;
  startItem.textContent = pinnedStart.has(appId) ? "Unpin from Start" : "Pin to Start";
  taskbarItem.textContent = pinnedTaskbar.has(appId) ? "Unpin from Taskbar" : "Pin to Taskbar";
  desktopItem.textContent = desktopApps.has(appId) ? "Remove from Desktop" : "Add to Desktop";
  const canUninstall = isInstalled && appId !== "tips";
  uninstallItem.disabled = !canUninstall;
  uninstallItem.style.opacity = canUninstall ? "1" : "0.45";

  appContextMenu.classList.remove("hidden");
  appContextMenu.style.left = `${Math.min(x, window.innerWidth - 206)}px`;
  appContextMenu.style.top = `${Math.min(y, window.innerHeight - 220)}px`;
}

function showSystemContextMenu(x, y, windowId, title) {
  if (!appContextMenu) {
    return;
  }
  contextAppId = null;
  contextSystemWindowId = windowId;

  const startItem = appContextMenu.querySelector('[data-cm-action="pin-start"]');
  const taskbarItem = appContextMenu.querySelector('[data-cm-action="pin-taskbar"]');
  const desktopItem = appContextMenu.querySelector('[data-cm-action="desktop"]');
  const primaryItem = appContextMenu.querySelector('[data-cm-action="primary"]');
  const uninstallItem = appContextMenu.querySelector('[data-cm-action="uninstall"]');

  if (!startItem || !taskbarItem || !desktopItem || !primaryItem || !uninstallItem) {
    return;
  }

  primaryItem.textContent = `Open ${title}`;
  startItem.hidden = false;
  taskbarItem.hidden = false;
  desktopItem.hidden = false;
  uninstallItem.hidden = false;
  startItem.style.display = "block";
  taskbarItem.style.display = "block";
  desktopItem.style.display = "block";
  uninstallItem.style.display = "block";
  startItem.textContent = pinnedSystemStart.has(windowId) ? "Unpin from Start" : "Pin to Start";
  taskbarItem.textContent = pinnedSystemTaskbar.has(windowId) ? "Unpin from Taskbar" : "Pin to Taskbar";
  desktopItem.textContent = hiddenSystemDesktop.has(windowId) ? "Add to Desktop" : "Remove from Desktop";
  uninstallItem.disabled = true;
  uninstallItem.style.opacity = "0.45";

  appContextMenu.classList.remove("hidden");
  appContextMenu.style.left = `${Math.min(x, window.innerWidth - 206)}px`;
  appContextMenu.style.top = `${Math.min(y, window.innerHeight - 220)}px`;
}

function hideContextMenu() {
  if (!appContextMenu) {
    return;
  }
  const startItem = appContextMenu.querySelector('[data-cm-action="pin-start"]');
  const taskbarItem = appContextMenu.querySelector('[data-cm-action="pin-taskbar"]');
  const desktopItem = appContextMenu.querySelector('[data-cm-action="desktop"]');
  const uninstallItem = appContextMenu.querySelector('[data-cm-action="uninstall"]');
  if (startItem) {
    startItem.hidden = false;
    startItem.style.display = "";
  }
  if (taskbarItem) {
    taskbarItem.hidden = false;
    taskbarItem.style.display = "";
  }
  if (desktopItem) {
    desktopItem.hidden = false;
    desktopItem.style.display = "";
  }
  if (uninstallItem) {
    uninstallItem.hidden = false;
    uninstallItem.style.display = "";
  }
  appContextMenu.classList.add("hidden");
  contextAppId = null;
  contextSystemWindowId = null;
}

function showDesktopContextMenu(x, y) {
  if (!desktopContextMenu) {
    return;
  }
  hideContextMenu();
  desktopContextMenu.classList.remove("hidden");
  desktopContextMenu.style.left = `${Math.min(x, window.innerWidth - 206)}px`;
  desktopContextMenu.style.top = `${Math.min(y, window.innerHeight - 160)}px`;
}

function hideDesktopContextMenu() {
  if (!desktopContextMenu) {
    return;
  }
  desktopContextMenu.classList.add("hidden");
}

function nextWidgetPosition() {
  const baseX = 18;
  const baseY = 18;
  const col = widgetCount % 3;
  const row = Math.floor(widgetCount / 3);
  return {
    x: baseX + col * 240,
    y: baseY + row * 140
  };
}

function getLocaleCountryName() {
  const locale = navigator.language || "en-US";
  let region = "";
  try {
    region = new Intl.Locale(locale).region || "";
  } catch (_) {
    const match = locale.match(/-([A-Za-z]{2})$/);
    region = match ? match[1].toUpperCase() : "";
  }
  if (!region) {
    return "your area";
  }
  if (typeof Intl.DisplayNames === "function") {
    try {
      const dn = new Intl.DisplayNames([locale], { type: "region" });
      return dn.of(region) || region;
    } catch (_) {
      return region;
    }
  }
  return region;
}

function weatherCodeText(code) {
  const map = {
    0: "Clear",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Cloudy",
    45: "Fog",
    48: "Rime fog",
    51: "Light drizzle",
    53: "Drizzle",
    55: "Dense drizzle",
    61: "Light rain",
    63: "Rain",
    65: "Heavy rain",
    71: "Light snow",
    73: "Snow",
    75: "Heavy snow",
    80: "Rain showers",
    81: "Rain showers",
    82: "Heavy showers",
    95: "Thunderstorm"
  };
  return map[code] || "Weather";
}

async function ensureCoords(forcePrompt = false) {
  if (cachedCoords && !forcePrompt) {
    return cachedCoords;
  }
  if (!navigator.geolocation) {
    throw new Error("Geolocation is not supported.");
  }
  const position = await new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: 9000,
      maximumAge: forcePrompt ? 0 : 600000
    });
  });
  cachedCoords = {
    lat: position.coords.latitude,
    lon: position.coords.longitude
  };
  return cachedCoords;
}

async function fetchCurrentTemperature(coords) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,weather_code&temperature_unit=celsius`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Weather request failed.");
  }
  const data = await response.json();
  if (!data.current || typeof data.current.temperature_2m !== "number") {
    throw new Error("Temperature data unavailable.");
  }
  return {
    tempC: data.current.temperature_2m,
    weatherCode: data.current.weather_code
  };
}

function bringWidgetToFront(widget) {
  widgetZCounter += 1;
  widget.style.zIndex = String(widgetZCounter);
}

function makeWidgetDraggable(widget) {
  const head = widget.querySelector(".widget-head");
  if (!head || !widgetLayer) {
    return;
  }

  head.addEventListener("mousedown", (event) => {
    if (event.target.closest("button")) {
      return;
    }
    event.preventDefault();
    bringWidgetToFront(widget);

    const startRect = widget.getBoundingClientRect();
    const layerRect = widgetLayer.getBoundingClientRect();
    const offsetX = event.clientX - startRect.left;
    const offsetY = event.clientY - startRect.top;

    const onMove = (moveEvent) => {
      const maxLeft = Math.max(0, layerRect.width - widget.offsetWidth);
      const maxTop = Math.max(0, layerRect.height - widget.offsetHeight);
      const nextLeft = Math.min(Math.max(0, moveEvent.clientX - layerRect.left - offsetX), maxLeft);
      const nextTop = Math.min(Math.max(0, moveEvent.clientY - layerRect.top - offsetY), maxTop);
      widget.style.left = `${nextLeft}px`;
      widget.style.top = `${nextTop}px`;
    };

    const onUp = () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  });
}

function createWidget(title, bodyHtml, type = "note") {
  if (!widgetLayer) {
    return null;
  }

  const pos = nextWidgetPosition();
  widgetCount += 1;
  const widget = document.createElement("article");
  widget.className = `desktop-widget ${type === "clock" ? "clock-widget" : ""}`.trim();
  if (type === "clock") {
    widget.classList.add("widget-dark");
  }
  widget.dataset.widgetType = type;
  widget.style.left = `${pos.x}px`;
  widget.style.top = `${pos.y}px`;
  bringWidgetToFront(widget);
  const includeExtendedActions = type !== "clock";
  widget.innerHTML = `
    <div class="widget-head">
      <h4 class="widget-title">${title}</h4>
      <div class="widget-actions">
        ${includeExtendedActions ? '<button class="widget-btn" data-widget-action="temperature">Set to temperature widget</button>' : ""}
        ${includeExtendedActions ? '<button class="widget-btn" data-widget-action="dark">Dark Widget</button>' : ""}
        ${includeExtendedActions ? '<button class="widget-btn" data-widget-action="edit">Edit</button>' : ""}
        <button class="widget-btn widget-btn-danger" data-widget-action="remove">X</button>
      </div>
    </div>
    <div class="widget-content">${bodyHtml}</div>
  `;

  const temperatureBtn = widget.querySelector('[data-widget-action="temperature"]');
  const darkBtn = widget.querySelector('[data-widget-action="dark"]');
  const editBtn = widget.querySelector('[data-widget-action="edit"]');
  const removeBtn = widget.querySelector('[data-widget-action="remove"]');
  if (temperatureBtn) {
    temperatureBtn.addEventListener("click", () => setWidgetToTemperature(widget));
  }
  if (darkBtn) {
    darkBtn.addEventListener("click", () => widget.classList.toggle("widget-dark"));
  }
  if (editBtn) {
    editBtn.addEventListener("click", () => customizeWidget(widget));
  }
  removeBtn.addEventListener("click", () => widget.remove());
  widget.addEventListener("mousedown", () => bringWidgetToFront(widget));
  makeWidgetDraggable(widget);
  widgetLayer.appendChild(widget);
  return widget;
}

function customizeWidget(widget) {
  const titleEl = widget.querySelector(".widget-title");
  const contentEl = widget.querySelector(".widget-content");
  if (!titleEl || !contentEl) {
    return;
  }

  const nextTitle = window.prompt("Widget title:", titleEl.textContent || "");
  if (nextTitle !== null) {
    titleEl.textContent = (nextTitle || "").trim() || titleEl.textContent;
  }

  if (widget.dataset.widgetType === "clock") {
    const showDate = window.confirm("Show date on this clock widget?");
    const dateEl = widget.querySelector(".clock-widget-date");
    if (dateEl) {
      dateEl.style.display = showDate ? "" : "none";
    }
    return;
  }

  if (widget.dataset.widgetType === "temperature") {
    window.alert("Use 'Set to temperature widget' to refresh this widget's weather.");
    return;
  }

  const currentText = (contentEl.textContent || "").trim();
  const nextText = window.prompt("Widget text:", currentText);
  if (nextText !== null) {
    const p = document.createElement("p");
    p.textContent = (nextText || "").trim() || "Empty widget";
    contentEl.innerHTML = "";
    contentEl.appendChild(p);
  }
}

async function setWidgetToTemperature(widget) {
  const titleEl = widget.querySelector(".widget-title");
  const contentEl = widget.querySelector(".widget-content");
  if (!titleEl || !contentEl) {
    return;
  }

  titleEl.textContent = "Temperature";
  widget.dataset.widgetType = "temperature";
  const country = getLocaleCountryName();
  contentEl.innerHTML = `
    <p class="temp-widget-country">${country}</p>
    <p class="temp-widget-value">Loading...</p>
    <p class="temp-widget-desc">Fetching current weather...</p>
  `;

  const valueEl = contentEl.querySelector(".temp-widget-value");
  const descEl = contentEl.querySelector(".temp-widget-desc");

  try {
    const coords = await ensureCoords(false);
    const weather = await fetchCurrentTemperature(coords);
    if (valueEl) {
      valueEl.textContent = `${Math.round(weather.tempC)}°C`;
    }
    if (descEl) {
      descEl.textContent = weatherCodeText(weather.weatherCode);
    }
    widget.dataset.tempLat = String(coords.lat);
    widget.dataset.tempLon = String(coords.lon);
  } catch (error) {
    if (valueEl) {
      valueEl.textContent = "--";
    }
    if (descEl) {
      descEl.textContent = "Location/weather unavailable (allow location).";
    }
  }
}

function addInfoWidget() {
  createWidget(`Widget ${widgetCount + 1}`, "<p>Quick note: right-click desktop to add more widgets.</p>", "note");
}

function addClockWidget() {
  createWidget("Clock", '<p class="clock-widget-time"></p><p class="clock-widget-date"></p>', "clock");
  updateClockWidgets();
}

function updateClockWidgets() {
  const now = new Date();
  const timeText = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: showClockSeconds ? "2-digit" : undefined,
    hour12: !use24HourClock
  });
  const dateText = now.toLocaleDateString();
  for (const clockWidget of document.querySelectorAll(".clock-widget")) {
    const timeEl = clockWidget.querySelector(".clock-widget-time");
    const dateEl = clockWidget.querySelector(".clock-widget-date");
    if (timeEl) {
      timeEl.textContent = timeText;
    }
    if (dateEl) {
      dateEl.textContent = dateText;
    }
  }
}

function switchSettingsCategory(category) {
  currentSettingsCategory = category;
  for (const button of document.querySelectorAll(".settings-category")) {
    button.classList.toggle("active", button.dataset.settingsCategory === category);
  }
  for (const section of document.querySelectorAll("[data-settings-cat]")) {
    section.classList.toggle("hidden", section.dataset.settingsCat !== category);
  }
}

function serializeWindowState(windowEl) {
  return {
    id: windowEl.id,
    running: runningWindows.has(windowEl.id),
    hidden: windowEl.classList.contains("hidden"),
    maximized: windowEl.classList.contains("window-maximized"),
    snapLeft: windowEl.classList.contains("snap-left"),
    snapRight: windowEl.classList.contains("snap-right"),
    snapTop: windowEl.classList.contains("snap-top"),
    left: windowEl.style.left || "",
    top: windowEl.style.top || "",
    width: windowEl.style.width || "",
    height: windowEl.style.height || ""
  };
}

function applyWindowState(windowEl, state) {
  if (!windowEl || !state) {
    return;
  }
  windowEl.classList.toggle("window-maximized", !!state.maximized);
  windowEl.classList.toggle("snap-left", !!state.snapLeft);
  windowEl.classList.toggle("snap-right", !!state.snapRight);
  windowEl.classList.toggle("snap-top", !!state.snapTop);
  windowEl.style.left = state.left || "";
  windowEl.style.top = state.top || "";
  windowEl.style.width = state.width || "";
  windowEl.style.height = state.height || "";
  windowEl.classList.toggle("hidden", !!state.hidden);
}

function saveLayoutState() {
  const windowStates = [];
  for (const windowEl of document.querySelectorAll(".window")) {
    if (windowEl.id) {
      windowStates.push(serializeWindowState(windowEl));
    }
  }

  const widgetStates = [];
  for (const widget of document.querySelectorAll(".desktop-widget")) {
    const titleEl = widget.querySelector(".widget-title");
    const contentEl = widget.querySelector(".widget-content");
    const dateEl = widget.querySelector(".clock-widget-date");
    widgetStates.push({
      title: titleEl ? titleEl.textContent || "" : "",
      contentHtml: contentEl ? contentEl.innerHTML : "",
      type: widget.dataset.widgetType || "note",
      left: widget.style.left || "",
      top: widget.style.top || "",
      dark: widget.classList.contains("widget-dark"),
      hideClockDate: !!(dateEl && dateEl.style.display === "none")
    });
  }

  localStorage.setItem("layoutStateV1", JSON.stringify({
    windowStates,
    widgetStates,
    startMenuMode: currentStartMenuMode
  }));
  if (layoutStatus) {
    layoutStatus.textContent = "Layout saved.";
  }
}

function resetRunningWindowsState() {
  for (const [windowId, entry] of runningWindows.entries()) {
    entry.button.remove();
    runningWindows.delete(windowId);
  }
}

function recreateAppWindowFromId(windowId) {
  const appId = windowId.replace("app-window-", "");
  const app = findAppById(appId);
  if (!app) {
    return null;
  }
  openAppWindow(app);
  return document.getElementById(windowId);
}

function loadLayoutState() {
  const raw = localStorage.getItem("layoutStateV1");
  if (!raw) {
    if (layoutStatus) {
      layoutStatus.textContent = "No saved layout found.";
    }
    return;
  }

  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (_) {
    if (layoutStatus) {
      layoutStatus.textContent = "Saved layout data is invalid.";
    }
    return;
  }

  resetRunningWindowsState();

  for (const appWin of document.querySelectorAll(".app-window")) {
    appWin.remove();
  }

  for (const windowEl of document.querySelectorAll(".window")) {
    clearSnapClasses(windowEl);
    windowEl.classList.remove("window-maximized");
    if (!windowEl.id.startsWith("app-window-")) {
      windowEl.classList.add("hidden");
    }
  }

  for (const state of parsed.windowStates || []) {
    let target = document.getElementById(state.id);
    if (!target && state.id.startsWith("app-window-")) {
      target = recreateAppWindowFromId(state.id);
    }
    if (!target) {
      continue;
    }
    applyWindowState(target, state);
    if (state.running) {
      const icon = systemWindowIcons[target.id] || "";
      const appId = target.id.startsWith("app-window-") ? target.id.replace("app-window-", "") : null;
      registerTaskbarButton(target.id, target.dataset.title || target.id, () => showWindow(target), icon, appId, appId ? null : target.id);
    }
  }

  if (widgetLayer) {
    widgetLayer.innerHTML = "";
  }
  widgetCount = 0;
  widgetZCounter = 10;

  for (const widgetState of parsed.widgetStates || []) {
    const widget = createWidget(widgetState.title || "Widget", widgetState.contentHtml || "<p>Empty widget</p>", widgetState.type || "note");
    if (!widget) {
      continue;
    }
    widget.style.left = widgetState.left || "";
    widget.style.top = widgetState.top || "";
    widget.classList.toggle("widget-dark", !!widgetState.dark);
    if (widgetState.hideClockDate) {
      const dateEl = widget.querySelector(".clock-widget-date");
      if (dateEl) {
        dateEl.style.display = "none";
      }
    }
  }

  if (parsed.startMenuMode) {
    setStartMenuMode(parsed.startMenuMode);
  }
  hideAllStartMenus();
  updateClockWidgets();
  renderTaskManager();
  if (layoutStatus) {
    layoutStatus.textContent = "Layout loaded.";
  }
}

function handleContextAction(action) {
  if (contextSystemWindowId) {
    if (action === "primary") {
      openSystemWindow(contextSystemWindowId);
    }
    if (action === "pin-start") {
      if (blockGuestWrite("Guest account cannot change pins.")) {
        hideContextMenu();
        return;
      }
      if (pinnedSystemStart.has(contextSystemWindowId)) {
        pinnedSystemStart.delete(contextSystemWindowId);
      } else {
        pinnedSystemStart.add(contextSystemWindowId);
      }
      persistPins();
      renderPinnedStartApps();
    }
    if (action === "pin-taskbar") {
      if (blockGuestWrite("Guest account cannot change pins.")) {
        hideContextMenu();
        return;
      }
      if (pinnedSystemTaskbar.has(contextSystemWindowId)) {
        pinnedSystemTaskbar.delete(contextSystemWindowId);
      } else {
        pinnedSystemTaskbar.add(contextSystemWindowId);
      }
      persistPins();
      renderPinnedTaskbarApps();
    }
    if (action === "desktop") {
      if (blockGuestWrite("Guest account cannot edit desktop shortcuts.")) {
        hideContextMenu();
        return;
      }
      if (hiddenSystemDesktop.has(contextSystemWindowId)) {
        hiddenSystemDesktop.delete(contextSystemWindowId);
      } else {
        hiddenSystemDesktop.add(contextSystemWindowId);
      }
      persistPins();
      renderDesktopApps();
    }
    hideContextMenu();
    return;
  }

  if (!contextAppId) {
    return;
  }

  const app = findAppById(contextAppId);
  if (!app) {
    return;
  }

  if (action === "primary") {
    if (!isAppInstalledForCurrentAccount(app.id) && isGuestAccount() && !canGuestInstallApp(app.id)) {
      notifyGuestRestriction("Guest account can only install Google.");
      hideContextMenu();
      return;
    }
    if (isAppInstalledForCurrentAccount(app.id)) {
      openAppWindow(app);
    } else {
      installApp(app.id);
    }
  }

  if (action === "pin-start") {
    if (blockGuestWrite("Guest account cannot change pins.")) {
      hideContextMenu();
      return;
    }
    if (pinnedStart.has(app.id)) {
      pinnedStart.delete(app.id);
    } else {
      pinnedStart.add(app.id);
    }
    persistPins();
  }

  if (action === "pin-taskbar") {
    if (blockGuestWrite("Guest account cannot change pins.")) {
      hideContextMenu();
      return;
    }
    if (pinnedTaskbar.has(app.id)) {
      pinnedTaskbar.delete(app.id);
    } else {
      pinnedTaskbar.add(app.id);
    }
    persistPins();
  }

  if (action === "desktop") {
    if (blockGuestWrite("Guest account cannot edit desktop shortcuts.")) {
      hideContextMenu();
      return;
    }
    if (desktopApps.has(app.id)) {
      desktopApps.delete(app.id);
    } else {
      desktopApps.add(app.id);
    }
    persistPins();
  }

  if (action === "uninstall" && isAppInstalledForCurrentAccount(app.id)) {
    if (blockGuestWrite("Guest account cannot uninstall apps.")) {
      hideContextMenu();
      return;
    }
    uninstallApp(app.id);
  }

  renderStoreApps();
  renderPinnedStartApps();
  renderPinnedTaskbarApps();
  renderDesktopApps();
  renderDownloadedApps();
  hideContextMenu();
}

function renderStoreApps() {
  if (!appsContainer || !appCardTemplate) {
    return;
  }

  appsContainer.innerHTML = "";

  for (const app of apps) {
    if (!appMatches(app, currentStoreSearch)) {
      continue;
    }

    const card = appCardTemplate.content.cloneNode(true);
    const root = card.querySelector(".app-card");
    const icon = card.querySelector(".app-icon");
    const name = card.querySelector(".app-name");
    const description = card.querySelector(".app-description");
    const size = card.querySelector(".app-size");
    const button = card.querySelector(".download-btn");
    const progressWrap = card.querySelector(".progress-wrap");
    const progressBar = card.querySelector(".progress-bar");
    const status = card.querySelector(".status");

    icon.innerHTML = iconSvg(app.icon);
    name.textContent = app.name;
    description.textContent = app.description;
    size.textContent = app.size;

    const alreadyInstalled = isAppInstalledForCurrentAccount(app.id);
    if (alreadyInstalled) {
      button.dataset.state = "installed";
      button.textContent = "Open";
      status.textContent = "Installed";
      progressWrap.classList.remove("hidden");
      progressBar.style.width = "100%";
    } else {
      button.dataset.state = "ready";
      button.textContent = "Download";
      status.textContent = "";
      progressWrap.classList.add("hidden");
      progressBar.style.width = "0";
    }

    button.addEventListener("click", () => {
      if (button.dataset.state === "ready") {
        simulateDownload(button, progressWrap, progressBar, status, app);
        return;
      }
      openAppWindow(app);
    });

    bindAppContextTrigger(root, app.id);

    appsContainer.appendChild(card);
  }
}

for (const iconBtn of document.querySelectorAll("[data-open-window]")) {
  iconBtn.dataset.systemWindowId = iconBtn.dataset.openWindow;
  iconBtn.addEventListener("click", () => openSystemWindow(iconBtn.dataset.openWindow));
  iconBtn.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const windowId = iconBtn.dataset.openWindow;
    const title = iconBtn.textContent.trim();
    showSystemContextMenu(event.clientX, event.clientY, windowId, title);
  });
}

for (const closeBtn of document.querySelectorAll("[data-close-window]")) {
  closeBtn.addEventListener("click", () => {
    closeWindowById(closeBtn.dataset.closeWindow);
  });
}

for (const minimizeBtn of document.querySelectorAll("[data-minimize-window]")) {
  minimizeBtn.addEventListener("click", () => {
    const windowEl = document.getElementById(minimizeBtn.dataset.minimizeWindow);
    minimizeWindow(windowEl);
  });
}

for (const fullscreenBtn of document.querySelectorAll("[data-fullscreen-window]")) {
  fullscreenBtn.addEventListener("click", () => {
    const windowEl = document.getElementById(fullscreenBtn.dataset.fullscreenWindow);
    toggleWindowFullscreen(windowEl);
  });
}

for (const systemWindow of document.querySelectorAll(".window")) {
  systemWindow.addEventListener("mousedown", () => bringToFront(systemWindow));
  makeWindowDraggable(systemWindow);
}

on(startButton, "click", (event) => {
  event.stopPropagation();
  const activeMenu = getActiveStartMenu();
  if (activeMenu) {
    const isVisible = !activeMenu.classList.contains("hidden") && !activeMenu.classList.contains("start-menu-closing");
    if (isVisible) {
      hideStartMenu(activeMenu);
      return;
    }
    hideStartMenu(startMenu, true);
    hideStartMenu(startMenuModern, true);
    showStartMenu(activeMenu);
  }
});

for (const startActionButton of document.querySelectorAll("[data-start-action]")) {
  startActionButton.addEventListener("click", () => {
    const action = startActionButton.dataset.startAction;

    if (action === "open-store") {
      openSystemWindow("store-window");
    }
    if (action === "open-explorer") {
      openSystemWindow("explorer-window");
    }
    if (action === "open-settings") {
      openSystemWindow("settings-window");
    }
    if (action === "open-task-manager") {
      openSystemWindow("task-manager-window");
    }
    if (action === "open-winver") {
      ensureInstalledAndOpen("winver");
    }
    if (action === "toggle-glassy") {
      if (blockGuestWrite("Guest account cannot change appearance settings.")) {
        hideAllStartMenus();
        return;
      }
      if (glassyToggle) {
        glassyToggle.checked = !glassyToggle.checked;
        applyGlassyMode(glassyToggle.checked);
      }
    }
    if (action === "toggle-dark") {
      if (blockGuestWrite("Guest account cannot change appearance settings.")) {
        hideAllStartMenus();
        return;
      }
      if (darkToggle) {
        darkToggle.checked = !darkToggle.checked;
        applyDarkTheme(darkToggle.checked);
      }
    }
    if (action === "restart") {
      performRestart();
    }
    if (action === "shutdown") {
      if (!window.confirm("Shut down now?")) {
        return;
      }
      if (powerMessage) {
        powerMessage.textContent = "Shutting down...";
      }
      if (powerOnButton) {
        powerOnButton.classList.remove("hidden");
      }
      if (powerScreen) {
        powerScreen.classList.remove("hidden");
      }
    }

    hideAllStartMenus();
  });
}

for (const modeButton of document.querySelectorAll("[data-start-menu-mode]")) {
  modeButton.addEventListener("click", () => {
    setStartMenuMode(modeButton.dataset.startMenuMode || "classic");
    hideStartMenu(startMenu, true);
    hideStartMenu(startMenuModern, true);
    const activeMenu = getActiveStartMenu();
    if (activeMenu) {
      showStartMenu(activeMenu);
    }
  });
}

on(powerOnButton, "click", () => {
  if (powerScreen) {
    powerScreen.classList.add("hidden");
  }
});

on(welcomeEnter, "click", () => {
  if (accounts.length >= 2 && !pendingWelcomeAccountId) {
    return;
  }
  if (accounts.length >= 2 && pendingWelcomeAccountId) {
    setActiveAccount(pendingWelcomeAccountId);
  }
  document.body.classList.add("welcome-dismiss");
  setTimeout(() => {
    document.body.classList.remove("welcome-active");
    if (welcomeScreen) {
      welcomeScreen.classList.add("hidden");
    }
  }, 420);
});

if (appContextMenu) {
  for (const item of appContextMenu.querySelectorAll("[data-cm-action]")) {
    item.addEventListener("click", () => handleContextAction(item.dataset.cmAction));
  }
}

if (desktopContextMenu) {
  for (const item of desktopContextMenu.querySelectorAll("[data-dm-action]")) {
    item.addEventListener("click", () => {
      if (item.dataset.dmAction === "add-widget") {
        if (blockGuestWrite("Guest account cannot add widgets.")) {
          hideDesktopContextMenu();
          return;
        }
        addInfoWidget();
      }
      if (item.dataset.dmAction === "add-clock-widget") {
        if (blockGuestWrite("Guest account cannot add widgets.")) {
          hideDesktopContextMenu();
          return;
        }
        addClockWidget();
      }
      hideDesktopContextMenu();
    });
  }
}

document.addEventListener("click", (event) => {
  const clickedStartButton = event.target === startButton || (startButton && startButton.contains(event.target));
  const inClassic = startMenu && startMenu.contains(event.target);
  const inModern = startMenuModern && startMenuModern.contains(event.target);
  if (!clickedStartButton && !inClassic && !inModern) {
    hideAllStartMenus();
  }

  if (appContextMenu && !appContextMenu.contains(event.target)) {
    hideContextMenu();
  }
  if (desktopContextMenu && !desktopContextMenu.contains(event.target)) {
    hideDesktopContextMenu();
  }
});

document.addEventListener("contextmenu", (event) => {
  const appTarget = event.target.closest("[data-app-id]");
  if (appTarget) {
    return;
  }
  const systemTarget = event.target.closest("[data-system-window-id]");
  if (systemTarget) {
    return;
  }

  hideContextMenu();

  const isDesktopBackground =
    event.target.closest(".desktop-shell") &&
    !event.target.closest(".window") &&
    !event.target.closest(".taskbar") &&
    !event.target.closest(".start-menu") &&
    !event.target.closest(".start-menu-modern") &&
    !event.target.closest(".context-menu") &&
    !event.target.closest(".desktop-icon") &&
    !event.target.closest(".desktop-widget");

  if (isDesktopBackground) {
    event.preventDefault();
    showDesktopContextMenu(event.clientX, event.clientY);
    return;
  }

  hideDesktopContextMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Shift" || event.repeat || !hoveredAppId) {
    return;
  }

  if (blockGuestWrite("Guest account cannot change taskbar pins.")) {
    return;
  }

  if (!isAppInstalledForCurrentAccount(hoveredAppId)) {
    if (explorerStatus) {
      explorerStatus.textContent = "Install the app first, then hover and press Shift to pin it.";
    }
    return;
  }

  if (!pinnedTaskbar.has(hoveredAppId)) {
    pinnedTaskbar.add(hoveredAppId);
    persistPins();
    renderPinnedTaskbarApps();
    const app = findAppById(hoveredAppId);
    if (app && explorerStatus) {
      explorerStatus.textContent = `${app.name} pinned to taskbar (Shift).`;
    }
  }
});

on(appSearch, "input", () => {
  currentStoreSearch = appSearch.value || "";
  renderStoreApps();
});

on(downloadedSearch, "input", () => {
  currentDownloadedSearch = downloadedSearch.value || "";
  renderDownloadedApps();
});

on(startModernSearch, "input", () => {
  filterModernStartApps();
});

on(saveUserName, "click", () => {
  if (blockGuestWrite("Guest account cannot rename profiles.")) {
    return;
  }
  const chosen = normalizeUserName(userNameInput ? userNameInput.value : "");
  const activeAccount = getActiveAccount();
  if (activeAccount) {
    activeAccount.name = chosen;
  } else {
    accounts = [{ id: createAccountId(), name: chosen }];
    activeAccountId = accounts[0].id;
  }
  applyUserName(chosen);
  persistAccounts();
  renderAccountsSettings();
  renderWelcomeAccountPicker();
  if (addAccountStatus) {
    addAccountStatus.textContent = "Account name updated.";
  }
});

on(userNameInput, "keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    saveUserName.click();
  }
});

on(addAccountButton, "click", () => {
  if (blockGuestWrite("Guest account cannot add accounts.")) {
    return;
  }
  const name = normalizeUserName(addAccountInput ? addAccountInput.value : "");
  const duplicate = accounts.some((account) => account.name.toLowerCase() === name.toLowerCase());
  if (duplicate) {
    if (addAccountStatus) {
      addAccountStatus.textContent = "That account name already exists.";
    }
    return;
  }
  const newAccount = { id: createAccountId(), name };
  accounts.push(newAccount);
  setActiveAccount(newAccount.id, false);
  persistAccounts();
  renderAccountsSettings();
  renderWelcomeAccountPicker();
  if (addAccountInput) {
    addAccountInput.value = "";
  }
  if (addAccountStatus) {
    addAccountStatus.textContent = `${name} added and set as current account.`;
  }
});

on(addAccountInput, "keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    if (addAccountButton) {
      addAccountButton.click();
    }
  }
});

on(logoutButton, "click", () => {
  showLoadingThen(() => {
    beginLoginFlow(true);
  });
});

on(saveLayout, "click", () => {
  if (blockGuestWrite("Guest account cannot save layouts.")) {
    return;
  }
  saveLayoutState();
});
on(loadLayout, "click", () => loadLayoutState());

for (const categoryButton of document.querySelectorAll(".settings-category")) {
  categoryButton.addEventListener("click", () => {
    switchSettingsCategory(categoryButton.dataset.settingsCategory);
  });
}

on(showSecondsToggle, "change", (event) => {
  if (blockGuestWrite("Guest account cannot change system settings.")) {
    event.target.checked = showClockSeconds;
    return;
  }
  applyShowClockSeconds(event.target.checked);
});
on(clock24Toggle, "change", (event) => {
  if (blockGuestWrite("Guest account cannot change system settings.")) {
    event.target.checked = use24HourClock;
    return;
  }
  apply24HourClock(event.target.checked);
});
on(openStoreAtBootToggle, "change", (event) => {
  if (blockGuestWrite("Guest account cannot change system settings.")) {
    event.target.checked = openStoreOnStartup;
    return;
  }
  applyOpenStoreOnStartup(event.target.checked);
});
on(textColorInput, "input", (event) => {
  if (blockGuestWrite("Guest account cannot change appearance settings.")) {
    event.target.value = normalizeColor(localStorage.getItem("textColor") || "#ffffff");
    return;
  }
  applyTextColor(event.target.value);
});
on(taskbarTextColorInput, "input", (event) => {
  if (blockGuestWrite("Guest account cannot change appearance settings.")) {
    event.target.value = normalizeColor(localStorage.getItem("taskbarTextColor") || "#ffffff");
    return;
  }
  applyTaskbarTextColor(event.target.value);
});
on(appTextColorInput, "input", (event) => {
  if (blockGuestWrite("Guest account cannot change appearance settings.")) {
    event.target.value = normalizeColor(localStorage.getItem("appTextColor") || "#ffffff");
    return;
  }
  applyAppTextColor(event.target.value);
});
on(wallpaperInput, "change", () => {
  if (blockGuestWrite("Guest account cannot change wallpaper.")) {
    if (wallpaperInput) {
      wallpaperInput.value = "";
    }
    return;
  }
  const file = wallpaperInput.files && wallpaperInput.files[0];
  if (!file) {
    return;
  }
  if (!file.type.startsWith("image/")) {
    if (wallpaperStatus) {
      wallpaperStatus.textContent = "Please select an image file.";
    }
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    applyWallpaper(String(reader.result || ""));
  };
  reader.onerror = () => {
    if (wallpaperStatus) {
      wallpaperStatus.textContent = "Could not read selected image.";
    }
  };
  reader.readAsDataURL(file);
});
on(clearWallpaper, "click", () => {
  if (blockGuestWrite("Guest account cannot change wallpaper.")) {
    return;
  }
  applyWallpaper("");
  if (wallpaperInput) {
    wallpaperInput.value = "";
  }
});
for (const wallpaperBtn of startWallpaperButtons) {
  wallpaperBtn.addEventListener("click", () => {
    if (blockGuestWrite("Guest account cannot change wallpaper.")) {
      return;
    }
    applyWallpaperState({ mode: "preset", value: wallpaperBtn.dataset.wallpaperPreset || "default" });
  });
}
on(resetPreferences, "click", () => {
  if (blockGuestWrite("Guest account cannot reset preferences.")) {
    return;
  }
  localStorage.removeItem("windows12UserName");
  localStorage.removeItem(ACCOUNTS_STORAGE_KEY);
  localStorage.removeItem(ACTIVE_ACCOUNT_STORAGE_KEY);
  localStorage.removeItem("superGlassyMode");
  localStorage.removeItem("darkGlassTheme");
  localStorage.removeItem("animationsEnabled");
  localStorage.removeItem("showClockSeconds");
  localStorage.removeItem("use24HourClock");
  localStorage.removeItem("openStoreOnStartup");
  localStorage.removeItem("textColor");
  localStorage.removeItem("taskbarTextColor");
  localStorage.removeItem("appTextColor");
  localStorage.removeItem("customWallpaper");
  localStorage.removeItem("wallpaperStateV2");

  const defaultName = DEFAULT_USER_NAME;
  const defaultGlassy = true;
  const defaultDark = false;
  const defaultAnimations = true;
  const defaultShowSeconds = false;
  const default24Hour = false;
  const defaultOpenStore = false;
  const defaultTextColor = "#ffffff";
  const defaultTaskbarTextColor = "#ffffff";
  const defaultAppTextColor = "#ffffff";

  if (userNameInput) {
    userNameInput.value = defaultName;
  }
  if (glassyToggle) {
    glassyToggle.checked = defaultGlassy;
  }
  if (darkToggle) {
    darkToggle.checked = defaultDark;
  }
  if (animationsToggle) {
    animationsToggle.checked = defaultAnimations;
  }
  if (showSecondsToggle) {
    showSecondsToggle.checked = defaultShowSeconds;
  }
  if (clock24Toggle) {
    clock24Toggle.checked = default24Hour;
  }
  if (openStoreAtBootToggle) {
    openStoreAtBootToggle.checked = defaultOpenStore;
  }
  if (textColorInput) {
    textColorInput.value = defaultTextColor;
  }
  if (taskbarTextColorInput) {
    taskbarTextColorInput.value = defaultTaskbarTextColor;
  }
  if (appTextColorInput) {
    appTextColorInput.value = defaultAppTextColor;
  }

  accounts = [{ id: createAccountId(), name: defaultName }, { id: GUEST_ACCOUNT_ID, name: GUEST_ACCOUNT_NAME }];
  activeAccountId = accounts[0].id;
  pendingWelcomeAccountId = "";
  applyUserName(defaultName);
  persistAccounts();
  renderAccountsSettings();
  renderWelcomeAccountPicker();
  applyGlassyMode(defaultGlassy);
  applyDarkTheme(defaultDark);
  applyAnimations(defaultAnimations);
  applyShowClockSeconds(defaultShowSeconds);
  apply24HourClock(default24Hour);
  applyOpenStoreOnStartup(defaultOpenStore);
  applyTextColor(defaultTextColor);
  applyTaskbarTextColor(defaultTaskbarTextColor);
  applyAppTextColor(defaultAppTextColor);
  applyWallpaper("");

  if (resetPreferencesStatus) {
    resetPreferencesStatus.textContent = "Preferences reset to defaults.";
  }
});

const storedGlassyMode = localStorage.getItem("superGlassyMode");
const savedGlassyMode = storedGlassyMode === null ? true : storedGlassyMode === "on";
const savedDarkTheme = localStorage.getItem("darkGlassTheme") === "on";
const savedAnimationsEnabled = localStorage.getItem("animationsEnabled") !== "off";
const savedShowClockSeconds = localStorage.getItem("showClockSeconds") === "on";
const savedUse24HourClock = localStorage.getItem("use24HourClock") === "on";
const storedOpenStoreOnStartup = localStorage.getItem("openStoreOnStartup");
const savedOpenStoreOnStartup = storedOpenStoreOnStartup === null ? false : storedOpenStoreOnStartup === "on";
const savedTextColor = localStorage.getItem("textColor") || "#ffffff";
const savedTaskbarTextColor = localStorage.getItem("taskbarTextColor") || "#ffffff";
const savedAppTextColor = localStorage.getItem("appTextColor") || "#ffffff";
if (glassyToggle) {
  glassyToggle.checked = savedGlassyMode;
}
if (darkToggle) {
  darkToggle.checked = savedDarkTheme;
}
if (animationsToggle) {
  animationsToggle.checked = savedAnimationsEnabled;
}
if (showSecondsToggle) {
  showSecondsToggle.checked = savedShowClockSeconds;
}
if (clock24Toggle) {
  clock24Toggle.checked = savedUse24HourClock;
}
if (openStoreAtBootToggle) {
  openStoreAtBootToggle.checked = savedOpenStoreOnStartup;
}
if (textColorInput) {
  textColorInput.value = normalizeColor(savedTextColor);
}
if (taskbarTextColorInput) {
  taskbarTextColorInput.value = normalizeColor(savedTaskbarTextColor);
}
if (appTextColorInput) {
  appTextColorInput.value = normalizeColor(savedAppTextColor);
}
applyGlassyMode(savedGlassyMode);
applyDarkTheme(savedDarkTheme);
applyAnimations(savedAnimationsEnabled);
bootstrapAccounts();
applyShowClockSeconds(savedShowClockSeconds);
apply24HourClock(savedUse24HourClock);
applyOpenStoreOnStartup(savedOpenStoreOnStartup);
applyTextColor(savedTextColor);
applyTaskbarTextColor(savedTaskbarTextColor);
applyAppTextColor(savedAppTextColor);
const savedWallpaperV2 = localStorage.getItem("wallpaperStateV2");
if (savedWallpaperV2) {
  try {
    applyWallpaperState(JSON.parse(savedWallpaperV2));
  } catch (_) {
    applyWallpaper(localStorage.getItem("customWallpaper") || "");
  }
} else {
  applyWallpaper(localStorage.getItem("customWallpaper") || "");
}
switchSettingsCategory(currentSettingsCategory);
on(glassyToggle, "change", (event) => {
  if (blockGuestWrite("Guest account cannot change appearance settings.")) {
    event.target.checked = document.body.classList.contains("super-glassy");
    return;
  }
  applyGlassyMode(event.target.checked);
});
on(darkToggle, "change", (event) => {
  if (blockGuestWrite("Guest account cannot change appearance settings.")) {
    event.target.checked = document.body.classList.contains("dark-glass");
    return;
  }
  applyDarkTheme(event.target.checked);
});
on(animationsToggle, "change", (event) => {
  if (blockGuestWrite("Guest account cannot change appearance settings.")) {
    event.target.checked = !document.body.classList.contains("animations-off");
    return;
  }
  applyAnimations(event.target.checked);
});

if (!installedApps.has("tips")) {
  installedApps.add("tips");
}
if (!pinnedStart.has("tips")) {
  pinnedStart.add("tips");
}
if (!desktopApps.has("tips")) {
  desktopApps.add("tips");
}
if (!installedApps.has("notepad")) {
  installedApps.add("notepad");
}
if (!pinnedStart.has("notepad")) {
  pinnedStart.add("notepad");
}
if (!desktopApps.has("notepad")) {
  desktopApps.add("notepad");
}
if (!installedApps.has("winver")) {
  installedApps.add("winver");
}
if (!pinnedStart.has("winver")) {
  pinnedStart.add("winver");
}
if (!installedApps.has("google")) {
  installedApps.add("google");
}
if (!pinnedStart.has("google")) {
  pinnedStart.add("google");
}
persistInstalledApps();
persistPins();
setStartMenuMode(currentStartMenuMode);

hydrateStaticIcons();
renderPinnedStartApps();
renderPinnedTaskbarApps();
renderDesktopApps();
renderNotesFiles();
renderDownloadedApps();
renderStoreApps();

updateClock();
updateWelcomeTime();
setInterval(updateClock, 1000);
setInterval(updateWelcomeTime, 1000);

const bootDelayMs = Math.floor(Math.random() * 7001) + 3000;
setTimeout(() => {
  document.body.classList.remove("loading-active");
  if (loadingScreen) {
    loadingScreen.classList.add("hidden");
  }
  renderWelcomeAccountPicker();
}, bootDelayMs);

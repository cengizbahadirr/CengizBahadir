/* =========================================================
   BURAYI DÜZENLE: kendi bilgilerin, görünüşün ve projelerin
   ========================================================= */
const PROFILE = {
  name: "Cengiz Bahadır Kaya",
  role: "yazılım geliştirici",
  github: "https://github.com/cengizbahadirr",
  linkedin: "https://www.linkedin.com/in/cengizbahadirkaya",
};

// Karakteri kendine benzet: renkleri değiştir
const AVATAR = {
  skin: "#eecbb0",       // ten rengi
  hair: "#4a3527",       // saç & sakal rengi (hafif kumral)
  shirt: "#26262b",      // sweatshirt (siyah kapüşonlu)
  shirtDark: "#141417",  // kapüşon / manşetler
  pants: "#2f4a7a",      // pantolon
  shoes: "#f4f4f4",      // ayakkabı
  glasses: false,        // gözlük takıyorsan true yap
};

const PROJECTS = [
  {
    title: "Lojistik Yönetim Sistemi",
    file: "lys.exe",
    subtitle: "Web · Rota Optimizasyonu",
    year: "",
    emoji: "🚚",
    image: "", // örn: "img/lys.png" (boşsa emoji gösterilir)
    c1: "#ff4fa3",
    c2: "#ffb547",
    description:
      "Tehlikeli madde taşımacılığında risk tabanlı rota optimizasyonu için web tabanlı bir lojistik yönetim sistemi. Akıllı rota planlama ve güzergah sapma alarmı gibi özellikler içeriyor; arayüz ve veritabanı tasarımına katkı sağladım.",
    tags: ["PHP", "MariaDB", "Leaflet.js"],
    demo: "", // canlı link varsa buraya
    code: "", // GitHub repo linki varsa buraya
  },
  {
    title: "Enflasyon Takip",
    file: "enflasyon.exe",
    subtitle: "Web Uygulaması",
    year: "",
    emoji: "📈",
    image: "",
    c1: "#5ff3ff",
    c2: "#5b8cff",
    description:
      "Enflasyon verilerini görselleştiren bir web uygulaması. Vercel üzerinden canlıya aldım.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    demo: "",
    code: "",
  },
  {
    title: "Sync Wallet",
    file: "sync_wallet.exe",
    subtitle: "Kişisel Finans ve Ortak Gider Uygulaması",
    year: "",
    emoji: "💸",
    image: "",
    c1: "#c084fc",
    c2: "#fde047",
    description:
      "Firebase Authentication ve Cloud Firestore ile çalışan bir mobil finans uygulaması. Provider ile state management, StreamBuilder ile gerçek zamanlı senkronizasyon ve otomatik borç/bakiye hesaplama modülleri.",
    tags: ["Flutter", "Dart", "Firebase"],
    demo: "",
    code: "https://github.com/cengizbahadirr",
  },
  {
    title: "CenKen",
    file: "cenken.app",
    subtitle: "iOS Sayı Bulmacası",
    year: "",
    emoji: "🧮",
    icon: "assets/img/cenken-icon.png",
    video: "assets/video/cenken.mp4",
    poster: "assets/video/cenken.jpg",
    appstore: "https://apps.apple.com/tr/app/cenken/id6837734171?l=tr",
    c1: "#e8a33a",
    c2: "#6f9f78",
    description:
      "SwiftUI ile geliştirdiğim KenKen (Calcudoku) tarzı bir sayı bulmacası. N×N ızgarada her rakam her satır ve sütunda yalnızca bir kez kullanılır; kafeslerdeki işlemi ve hedef sayıyı tutturman gerekir. Kolay, Orta ve Zor seviyeler sırayla açılır; ipucu ve not modu var. Her bulmacanın tek bir çözümü var ve tahmin etmeden, mantıkla çözülebiliyor.",
    tags: ["Swift", "SwiftUI", "iOS"],
    demo: "",
    code: "",
  },
  {
    title: "Cosin",
    file: "cosin.app",
    subtitle: "Ders, Ödev ve Soru Takibi",
    year: "",
    emoji: "📚",
    icon: "assets/img/cosin-icon.png",
    video: "assets/video/cosin.mp4",
    poster: "assets/video/cosin.jpg",
    appstore: "https://apps.apple.com/tr/app/cosin-ders-takibi/id6839733342?l=tr",
    c1: "#2f7de1",
    c2: "#7cc4ff",
    description:
      "Öğretmenler, öğrenciler ve veliler için Flutter ile geliştirdiğim ders takip uygulaması. Öğretmen, öğrencilerini WhatsApp'tan gönderilen kodla ekliyor; haftalık ve aylık takvim, saat değişikliği talepleri, dosyalı ödevler, soru-cevap ve hatırlatmalar tek yerde. Öğrenci ve veliler kodla katılıyor. Firebase altyapılı ve reklamsız; iOS ve Android'de.",
    tags: ["Flutter", "Dart", "Firebase"],
    demo: "",
    code: "",
  },
];

/* ========================================================= */

const $ = (s) => document.querySelector(s);
const room = $("#room");
const screen = $("#screen");
const bios = $("#bios");
const win = $("#win");
const tower = $("#tower");
const trayDisc = $("#trayDisc");
const casesEl = $("#cases");
const kid = $("#kid");
const kidSvg = kid.querySelector(".kid-svg");
const upper = kid.querySelector(".upper");
const armN = kid.querySelector(".armN");
const shoulderPt = kid.querySelector(".shoulder-pt");
const bubble = $("#bubble");
const heldDisc = kid.querySelector(".held circle");
const backBtn = $("#backBtn");
const soundBtn = $("#soundBtn");

let current = null; // takılı CD
let busy = false;
let zoomed = false;
let bootToken = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* ---------- Profil & avatar ---------- */
$("#githubMug").href = PROFILE.github;
$("#linkedinMug").href = PROFILE.linkedin;
document.title = `${PROFILE.name} · Odama Hoş Geldin`;
kid.style.setProperty("--skin", AVATAR.skin);
kid.style.setProperty("--hair", AVATAR.hair);
kid.style.setProperty("--shirt", AVATAR.shirt);
kid.style.setProperty("--shirt-dark", AVATAR.shirtDark);
kid.style.setProperty("--pants", AVATAR.pants);
kid.style.setProperty("--shoes", AVATAR.shoes);
kid.classList.toggle("with-glasses", !!AVATAR.glasses);

/* ---------- CD kutuları ---------- */
PROJECTS.forEach((p, i) => {
  const b = document.createElement("button");
  b.className = "cd-case";
  b.style.setProperty("--c1", p.c1);
  b.style.setProperty("--c2", p.c2);
  b.setAttribute("aria-label", `${p.title} projesini aç`);
  b.title = p.title;
  b.innerHTML = `
    <div class="disc"></div>
    <div class="cover">
      <span class="num">CD 0${i + 1}</span>
      <span class="emoji">${p.icon ? `<img src="${esc(p.icon)}" alt="">` : p.emoji}</span>
      <span class="t">${esc(p.title)}</span>
    </div>`;
  b.addEventListener("click", () => insert(i));
  casesEl.appendChild(b);
});
const caseEls = [...casesEl.children];

/* ---------- Ses (Web Audio, dosya gerekmez) ---------- */
let audio = null;
let soundOn = true;
const ac = () => (audio ??= new (window.AudioContext || window.webkitAudioContext)());
function beep(freq = 440, dur = 0.08, type = "square", vol = 0.04, slideTo) {
  if (!soundOn) return;
  const a = ac(), o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, a.currentTime);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, a.currentTime + dur);
  g.gain.setValueAtTime(vol, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
  o.connect(g).connect(a.destination);
  o.start();
  o.stop(a.currentTime + dur);
}
function noise(dur = 0.4, vol = 0.03, hp = 1200) {
  if (!soundOn) return;
  const a = ac();
  const buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
  f.type = "highpass"; f.frequency.value = hp;
  s.buffer = buf;
  g.gain.setValueAtTime(vol, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
  s.connect(f).connect(g).connect(a.destination);
  s.start();
}
const traySound = () => { beep(90, 0.35, "sawtooth", 0.025, 70); noise(0.35, 0.012, 300); };
const spinSound = () => beep(200, 1.2, "triangle", 0.03, 900);
const stepSound = () => beep(110 + Math.random() * 30, 0.04, "triangle", 0.05);
const popSound = () => beep(700, 0.07, "sine", 0.05, 1200);
soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  soundBtn.setAttribute("aria-pressed", soundOn);
  if (soundOn) beep(880, 0.06);
});
document.querySelectorAll(".mug").forEach((m) =>
  m.addEventListener("mouseenter", () => beep(1500, 0.05, "sine", 0.03, 2200))
);

/* ---------- Ekran paraziti ---------- */
const cv = $("#static"), cx = cv.getContext("2d");
const img = cx.createImageData(cv.width, cv.height);
let noiseRaf = null;
function drawNoise() {
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = Math.random() * 255;
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = 255;
  }
  cx.putImageData(img, 0, 0);
  noiseRaf = requestAnimationFrame(drawNoise);
}
async function staticBurst(ms) {
  screen.classList.add("noise");
  if (!noiseRaf) drawNoise();
  noise(ms / 1000, 0.03);
  await sleep(ms);
  screen.classList.remove("noise");
  cancelAnimationFrame(noiseRaf);
  noiseRaf = null;
}

/* ---------- Saat ---------- */
function tick() {
  const d = new Date();
  $("#clock").textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
tick();
setInterval(tick, 15000);

/* ---------- Ekran pencereleri ---------- */
function openWindow(title, body, task) {
  win.innerHTML = `
    <div class="win-title"><span>${title}</span><span class="btns"><i>_</i><i>□</i><i>×</i></span></div>
    <div class="win-body">${body}</div>`;
  win.style.animation = "none";
  void win.offsetWidth;
  win.style.animation = "";
  $("#taskName").textContent = task;
}
function showWelcome() {
  openWindow(
    "👋 merhaba.txt",
    `<p>Merhaba, ben</p>
     <p class="hello-name">${esc(PROFILE.name)}</p>
     <p class="hello-role">&gt; ${esc(PROFILE.role)}</p>
     <p>Odama hoş geldin! Yanımdaki raftan bir CD seç, bilgisayara takayım.</p>
     <p>GitHub ve LinkedIn? Masadaki kahve kupalarıma bak ☕</p>
     <span class="hint">[ CD BEKLENİYOR... ]</span>`,
    "merhaba.txt"
  );
}
function showLoading(i) {
  const p = PROJECTS[i];
  openWindow(
    "💿 CD-ROM (D:)",
    `<div class="loading">
       <div class="cd-spin disc" style="--c1:${p.c1}"></div>
       <p>${esc(p.file.toUpperCase())} okunuyor...</p>
       <div class="bar"><i></i></div>
     </div>`,
    "CD-ROM (D:)"
  );
}
function showProject(i) {
  const p = PROJECTS[i];
  const hero = p.video
    ? `<video playsinline preload="metadata" poster="${esc(p.poster || "")}" src="${esc(p.video)}"></video>
       <button class="vid-play" type="button" aria-label="Videoyu oynat">▶</button>
       <button class="vid-full" type="button" aria-label="Tam ekran">⛶</button>
       <span class="vid-bar"><i></i></span>`
    : p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)} ekran görüntüsü">` : `<span>${p.emoji}</span>`;
  const heroBox = `<div class="proj-hero${p.video ? " has-video" : ""}" style="--c1:${p.c1};--c2:${p.c2}">${hero}</div>`;
  openWindow(
    `💾 ${esc(p.file)}`,
    `${p.video ? `<div class="proj-split">${heroBox}<div class="proj-info">` : heroBox}
     <div class="proj-head"><p class="proj-title">${p.icon ? `<img class="app-icon" src="${esc(p.icon)}" alt="">` : ""}${esc(p.title)}</p>${p.appstore ? `<a class="appstore" href="${esc(p.appstore)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.27-1.6 2.78-.41 6.9 1.15 9.15.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.67zM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.01.61-2.67 1.37-.58.67-1.09 1.76-.95 2.8 1.01.08 2.05-.52 2.68-1.28z"/></svg><span><small>App Store'dan</small>İndir</span></a>` : ""}</div>
     <p class="proj-sub">${esc(p.subtitle)}${p.year ? " · " + esc(p.year) : ""}</p>
     <p>${esc(p.description)}</p>
     <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
     <div class="actions">
       ${p.demo ? `<a class="primary" href="${esc(p.demo)}" target="_blank" rel="noopener">▶ DEMO</a>` : ""}
       ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">&lt;/&gt; KOD</a>` : ""}
     </div>${p.video ? "</div></div>" : ""}`,
    p.file
  );
  win.querySelector(".win-body").classList.toggle("split", !!p.video);
  if (p.video) wireVideo(win.querySelector(".proj-hero"));
}

/* Proje tanıtım videosu: tıkla oynat / duraklat, tam ekran */
function wireVideo(hero) {
  const v = hero.querySelector("video");
  const bar = hero.querySelector(".vid-bar i");
  const toggle = (e) => { e.stopPropagation(); v.paused ? v.play() : v.pause(); };
  v.addEventListener("click", toggle);
  hero.querySelector(".vid-play").addEventListener("click", toggle);
  v.addEventListener("play", () => hero.classList.add("playing"));
  v.addEventListener("pause", () => hero.classList.remove("playing"));
  v.addEventListener("ended", () => hero.classList.remove("playing"));
  v.addEventListener("timeupdate", () => { bar.style.width = (v.currentTime / v.duration) * 100 + "%"; });
  hero.querySelector(".vid-full").addEventListener("click", (e) => {
    e.stopPropagation();
    if (v.requestFullscreen) v.requestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    v.play();
  });
}

/* =========================================================
   KARAKTER
   ========================================================= */
let bubbleTimer = null;
function say(text, ms = 2200) {
  clearTimeout(bubbleTimer);
  bubble.textContent = text;
  bubble.classList.add("show");
  if (ms) bubbleTimer = setTimeout(() => bubble.classList.remove("show"), ms);
}

const roomRect = () => room.getBoundingClientRect();
const LEAN = -16; // uzanırken gövdenin geriye eğilme açısı

async function reachTo(rect) {
  kid.classList.remove("typing");
  kid.classList.add("look-back");
  upper.style.transform = `rotate(${LEAN}deg)`;
  await sleep(300);
  const sp = shoulderPt.getBoundingClientRect();
  const sx = sp.left + sp.width / 2, sy = sp.top + sp.height / 2;
  const vx = rect.left + rect.width / 2 - sx;
  const vy = rect.top + rect.height / 2 - sy;
  const deg = (Math.atan2(-vx, vy) * 180) / Math.PI;
  const unit = kidSvg.getBoundingClientRect().width / 160;
  const stretch = Math.max(1, Math.min(1.6, Math.hypot(vx, vy) / (62 * unit)));
  armN.style.transform = `rotate(${deg - LEAN}deg) scaleY(${stretch})`;
  await sleep(420);
}
async function retract() {
  armN.style.transform = "";
  upper.style.transform = "";
  await sleep(320);
}
function backToWork() {
  kid.classList.remove("look-back");
  kid.classList.add("typing");
}

/* ---------- CD uçuşu (genel) ---------- */
function fly(from, to, color, dur = 420, arc = 30) {
  const s = from.width;
  const cx0 = from.left + from.width / 2, cy0 = from.top + from.height / 2;
  const d = document.createElement("div");
  d.className = "disc flying-disc";
  d.style.cssText = `left:${cx0 - s / 2}px;top:${cy0 - s / 2}px;width:${s}px;height:${s}px;--c1:${color}`;
  document.body.appendChild(d);
  const tx = to.left + to.width / 2 - cx0;
  const ty = to.top + to.height / 2 - cy0;
  const sy0 = from.height / s, sx1 = to.width / s, sy1 = to.height / s;
  const a = d.animate(
    [
      { transform: `translate(0px, 0px) scale(1, ${sy0}) rotate(0deg)` },
      { transform: `translate(${tx * 0.5}px, ${ty * 0.5 - arc}px) scale(${(1 + sx1) / 2}, ${(sy0 + sy1) / 2}) rotate(-200deg)` },
      { transform: `translate(${tx}px, ${ty}px) scale(${sx1}, ${sy1}) rotate(-400deg)` },
    ],
    { duration: dur, easing: "ease-in-out", fill: "forwards" }
  );
  return a.finished.then(() => d.remove());
}
function caseDiscRect(i) {
  const r = caseEls[i].getBoundingClientRect();
  const inset = r.width * 0.06;
  return { left: r.left + inset, top: r.top + inset, width: r.width - 2 * inset, height: r.height - 2 * inset };
}
const handRect = () => heldDisc.getBoundingClientRect();

async function openTray() { traySound(); tower.classList.add("open"); await sleep(480); }
async function closeTray() { traySound(); tower.classList.remove("open"); await sleep(480); }

/* ---------- Adımlar (masadan kalkmadan) ---------- */
async function grabFromCase(i) {
  const p = PROJECTS[i];
  await reachTo(caseEls[i].getBoundingClientRect());
  kid.style.setProperty("--held", p.c1);
  const from = caseDiscRect(i);
  caseEls[i].classList.add("empty");
  popSound();
  await fly(from, handRect(), p.c1, 380, 20);
  kid.classList.add("holding");
  await retract();
}
async function putInTower(i) {
  await openTray();
  await reachTo(trayDisc.getBoundingClientRect());
  kid.classList.remove("holding");
  await fly(handRect(), trayDisc.getBoundingClientRect(), PROJECTS[i].c1, 360, 10);
  trayDisc.style.setProperty("--c1", PROJECTS[i].c1);
  tower.classList.add("has-disc");
  beep(160, 0.06, "square", 0.05);
  await retract();
  backToWork();
  await closeTray();
}
async function takeFromTower(i) {
  await openTray();
  await reachTo(trayDisc.getBoundingClientRect());
  kid.style.setProperty("--held", PROJECTS[i].c1);
  tower.classList.remove("has-disc");
  await fly(trayDisc.getBoundingClientRect(), handRect(), PROJECTS[i].c1, 360, 10);
  kid.classList.add("holding");
  await retract();
  closeTray();
}
async function returnToCase(i) {
  await reachTo(caseEls[i].getBoundingClientRect());
  kid.classList.remove("holding");
  await fly(handRect(), caseDiscRect(i), PROJECTS[i].c1, 380, 20);
  caseEls[i].classList.remove("empty", "active");
  popSound();
  await retract();
}

/* ---------- Yakınlaşma ---------- */
function zoomIn() {
  if (zoomed || busy) return;
  const r = roomRect();
  const s = screen.getBoundingClientRect();
  const scale = Math.min((r.width * 0.9) / s.width, (r.height * 0.86) / s.height, 4);
  const cxp = s.left + s.width / 2 - r.left;
  const cyp = s.top + s.height / 2 - r.top;
  room.style.transform = `translate(${r.width / 2 - cxp * scale}px, ${r.height / 2 - cyp * scale}px) scale(${scale})`;
  room.classList.add("zoomed");
  zoomed = true;
  backBtn.hidden = false;
  beep(400, 0.25, "sine", 0.03, 900);
}
async function zoomOut() {
  if (!zoomed) return;
  room.style.transform = "";
  room.classList.remove("zoomed");
  zoomed = false;
  backBtn.hidden = true;
  beep(900, 0.25, "sine", 0.03, 400);
  await sleep(1000);
}
backBtn.addEventListener("click", () => zoomOut());
screen.addEventListener("click", (e) => {
  if (!zoomed && !busy && screen.classList.contains("on")) { e.stopPropagation(); zoomIn(); }
});
$("#viewport").addEventListener("click", (e) => {
  if (zoomed && !e.target.closest(".screen")) zoomOut();
});
window.addEventListener("resize", () => { if (zoomed) zoomOut(); });

/* ---------- Tak / Çıkar ---------- */
const goLines = ["Hmm, iyi seçim!", "Şu CD'yi alayım...", "Tamamdır 👀"];

async function insert(i) {
  if (busy) { say("Bir saniye, elim dolu 😅", 1400); return; }
  if (current === i) { zoomIn(); return; }
  busy = true;
  await faceDesk();
  finishBoot();
  await zoomOut();
  caseEls.forEach((c) => c.classList.remove("active"));

  if (current !== null) {
    const old = current;
    say("Önce eskisini çıkarayım...");
    await takeFromTower(old);
    current = null;
    showWelcome();
    await returnToCase(old);
  }
  say(pick(goLines));
  caseEls[i].classList.add("active");
  await grabFromCase(i);
  say("Takıyorum! 💿", 1500);
  await putInTower(i);

  current = i;
  tower.classList.add("reading");
  showLoading(i);
  spinSound();
  await sleep(1600);
  await staticBurst(180);
  showProject(i);
  tower.classList.remove("reading");
  busy = false;
  await sleep(500);
  if (!busy) zoomIn();
}

async function eject() {
  if (current === null || busy) return;
  busy = true;
  await faceDesk();
  await zoomOut();
  const old = current;
  say("Tamam, kaldırıyorum.");
  await takeFromTower(old);
  current = null;
  showWelcome();
  await returnToCase(old);
  backToWork();
  say("Başka bir CD seç!", 2000);
  busy = false;
}

$("#ejectBtn").addEventListener("click", (e) => { e.stopPropagation(); eject(); });
document.addEventListener("keydown", (e) => {
  if (cvOpen) { if (e.key === "Escape") closeCV(); return; }
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= PROJECTS.length) insert(n - 1);
  if (e.key.toLowerCase() === "e") eject();
  if (e.key === "Escape") { if (cvOpen) closeCV(); else zoomOut(); }
});

/* Tıklayınca sandalyesiyle birlikte döner: hep aynı yöne, tam tur */
const kidCard = kid.querySelector(".kid-card");
const TURN_MS = 900;
let kidTurn = 0;
let turning = false;
async function turnKid() {
  turning = true;
  kidTurn += 180;
  kidCard.style.transform = `rotateY(${kidTurn}deg)`;
  kid.classList.toggle("facing", kidTurn % 360 !== 0);
  await sleep(TURN_MS);
  turning = false;
}
async function faceDesk() {
  while (turning) await sleep(50);
  if (kid.classList.contains("facing")) {
    bubble.classList.remove("show");
    await turnKid();
  }
}
kid.addEventListener("click", async (e) => {
  e.stopPropagation();
  if (busy || turning) return;
  const toMe = !kid.classList.contains("facing");
  if (!toMe) bubble.classList.remove("show");
  await turnKid();
  if (toMe && kid.classList.contains("facing")) say("Merhaba, ben Cengiz Bahadır!", 2200);
});

/* ---------- Pencere: perde & ay/güneş ---------- */
const scene = document.getElementById("scene");
document.querySelectorAll(".curtain").forEach((c) =>
  c.addEventListener("click", (e) => {
    e.stopPropagation();
    scene.classList.toggle("curtains-closed");
    noise(0.35, 0.03);
  })
);
document.getElementById("moon").addEventListener("click", (e) => {
  e.stopPropagation();
  const day = scene.classList.toggle("day");
  beep(day ? 520 : 780, 0.3, "sine", 0.03, day ? 880 : 420);
});

/* ---------- Lambader: aç / kapat ---------- */
document.querySelector(".lamp-hit").addEventListener("click", (e) => {
  e.stopPropagation();
  const off = scene.classList.toggle("lamp-off");
  beep(off ? 1800 : 2200, 0.03, "square", 0.04);
});

/* ---------- Masanın gözü & CV ---------- */
const drawer = $("#cvDrawer");
const cvPaper = $("#cvPaper");
const cvOverlay = $("#cvOverlay");
const cvSheet = $("#cvSheet");
let cvOpen = false;

$("#drawerFront").addEventListener("click", (e) => {
  e.stopPropagation();
  const open = drawer.classList.toggle("open");
  beep(open ? 140 : 110, 0.25, "triangle", 0.04, open ? 90 : 160);
  noise(0.22, 0.012, 400);
});

function paperToSheet() {
  const from = cvPaper.getBoundingClientRect();
  const to = cvSheet.getBoundingClientRect();
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
}
function openCV() {
  if (cvOpen) return;
  cvOpen = true;
  cvOverlay.hidden = false;
  cvSheet.scrollTop = 0;
  void cvOverlay.offsetWidth;
  cvOverlay.classList.add("show");
  cvSheet.animate([{ transform: paperToSheet(), opacity: 0.4 }, { transform: "none", opacity: 1 }], {
    duration: 600, easing: "cubic-bezier(.2,.8,.2,1)",
  });
  beep(500, 0.2, "sine", 0.03, 1000);
}
async function closeCV() {
  if (!cvOpen) return;
  cvOpen = false;
  cvOverlay.classList.remove("show");
  await cvSheet.animate([{ transform: "none", opacity: 1 }, { transform: paperToSheet(), opacity: 0.3 }], {
    duration: 450, easing: "cubic-bezier(.6,0,.8,.2)",
  }).finished;
  cvOverlay.hidden = true;
}
cvPaper.addEventListener("click", (e) => { e.stopPropagation(); openCV(); });

/* Çekmecedeki kâğıt: gerçek CV'nin küçültülmüş kopyası */
(function buildCvPreview() {
  const wrap = cvPaper.querySelector(".cv-mini-wrap");
  const mini = cvSheet.cloneNode(true);
  mini.classList.add("cv-mini");
  mini.removeAttribute("id");
  mini.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  mini.querySelectorAll(".cv-close, button").forEach((el) => el.remove());
  mini.querySelectorAll("a").forEach((a) => a.setAttribute("tabindex", "-1"));
  wrap.appendChild(mini);
  const fit = () => { mini.style.transform = `scale(${cvPaper.clientWidth / 780})`; };
  fit();
  new ResizeObserver(fit).observe(cvPaper);
})();
$("#cvClose").addEventListener("click", () => closeCV());
cvOverlay.addEventListener("click", (e) => { if (e.target === cvOverlay) closeCV(); });

/* ---------- Açılış ---------- */
function finishBoot() {
  if (bios.classList.contains("hidden")) return;
  bootToken++;
  bios.classList.add("hidden");
  screen.classList.remove("off");
  screen.classList.add("on");
  $("#monLed").classList.add("on");
  showWelcome();
}

async function boot() {
  const token = ++bootToken;
  await sleep(600);
  if (token !== bootToken) return;
  $("#monLed").classList.add("on");
  screen.classList.remove("off");
  screen.classList.add("on", "powering");
  const lines = [
    `<span class="hl">BIOS v1.0</span>`,
    `Bellek testi: 640K ............ OK`,
    `Klavye ........................ OK`,
    `CD-ROM sürücüsü (D:) .......... BULUNDU`,
    `Kahve seviyesi ................ %100`,
    ``,
    `Sistem yükleniyor...`,
  ];
  bios.innerHTML = "";
  for (const l of lines) {
    if (token !== bootToken) return;
    bios.insertAdjacentHTML("beforeend", `<p>${l || "&nbsp;"}</p>`);
    beep(1000 + Math.random() * 600, 0.02, "square", 0.015);
    await sleep(230);
  }
  await sleep(400);
  if (token !== bootToken) return;
  finishBoot();
  if (!busy) say(`Selam, ben ${PROFILE.name.split(" ")[0]}! 👋 Yanımdaki raftan bir CD seç, takayım.`, 4500);
}
boot();

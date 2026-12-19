/* =========================================================
   UN UNIVERSO PARA TI — navegación y animaciones
   ========================================================= */
const PASSWORD = "0110";

const screens = {
  intro: document.getElementById("introScreen"),
  password: document.getElementById("passwordScreen"),
  home: document.getElementById("homeScreen"),
  galaxy: document.getElementById("galaxyScreen"),
  music: document.getElementById("musicScreen"),
  letter: document.getElementById("letterScreen")
};

function showView(viewName) {
  Object.values(screens).forEach(screen => screen.classList.remove("active"));
  const target = screens[viewName] || screens.home;
  target.classList.add("active");

  // Cada sección empieza desde arriba.
  if (viewName === "galaxy" && window.initGalaxy) window.initGalaxy();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.view));
});

document.getElementById("passwordForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("passwordInput");
  const error = document.getElementById("passwordError");
  if (input.value === PASSWORD) {
    error.textContent = "";
    input.value = "";
    showView("intro");
  } else {
    error.textContent = "Esa no es la clave. Inténtalo otra vez.";
    input.value = "";
    input.focus();
  }
});

// Estrellas de fondo: puntos suaves que parpadean.
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
function resizeStars() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(180, Math.floor(innerWidth / 5)) }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.5 + .25,
    alpha: Math.random() * .65 + .2,
    speed: Math.random() * .012 + .003,
    phase: Math.random() * Math.PI * 2
  }));
}
function drawStars(time = 0) {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  stars.forEach(star => {
    const pulse = .45 + Math.sin(time * star.speed + star.phase) * .35;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(220,240,255,${Math.max(.08, pulse * star.alpha)})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
window.addEventListener("resize", resizeStars);
resizeStars();
requestAnimationFrame(drawStars);

// Corazón hecho de pequeños puntos luminosos.
const heart = document.querySelector(".heart-stars");
if (heart) {
  for (let i = 0; i < 48; i++) {
    const dot = document.createElement("i");
    const angle = Math.random() * Math.PI * 2;
    const radius = 25 + Math.random() * 48;
    dot.style.cssText = `
      position:absolute; left:${50 + Math.cos(angle) * radius * 1.2}%;
      top:${50 + Math.sin(angle) * radius * .85}%;
      width:${2 + Math.random() * 3}px; height:${2 + Math.random() * 3}px;
      border-radius:50%; background:${i % 3 === 0 ? "#ff9aac" : "#eaf8ff"};
      box-shadow:0 0 8px #fff; opacity:${.45 + Math.random() * .55};
    `;
    heart.appendChild(dot);
  }
}

// Reproductor de archivos de audio locales (MP3).
// Coloca los archivos en /songs con estos nombres exactos.
const songs = [
  { title: "Perfecta — Miranda!", file: "songs/perfecta.mp3" },
  { title: "Lo que siento — Cuco", file: "songs/lo-que-siento.mp3" },
  { title: "Te esperaré — Julio Jaramillo", file: "songs/te-esperare.mp3" }
];
const localAudio = document.getElementById("localAudio");
const audioMessage = document.getElementById("audioMessage");
const songRows = document.querySelectorAll(".song-row");

songRows.forEach(row => {
  row.addEventListener("click", async () => {
    const song = songs[Number(row.dataset.song)];
    if (!song) return;
    songRows.forEach(item => {
      item.classList.remove("playing");
      const icon = item.querySelector(".song-play");
      if (icon) icon.textContent = "▶";
    });
    row.classList.add("playing");
    document.getElementById("nowPlaying").textContent = song.title;
    localAudio.pause();
    localAudio.src = song.file;
    localAudio.load();
    audioMessage.textContent = `Reproduciendo: ${song.title}`;
    const icon = row.querySelector(".song-play");
    if (icon) icon.textContent = "♫";
    try {
      await localAudio.play();
    } catch (error) {
      audioMessage.textContent = `No se pudo iniciar. Comprueba que exista el archivo: ${song.file}`;
    }
  });
});

localAudio.addEventListener("error", () => {
  const current = songs.find(song => localAudio.currentSrc.endsWith(song.file));
  if (current) audioMessage.textContent = `No se encontró ${current.file}. Coloca tu MP3 en la carpeta songs con ese nombre.`;
});
localAudio.addEventListener("play", () => {
  document.getElementById("musicScreen").classList.add("music-playing");
});
localAudio.addEventListener("pause", () => {
  if (localAudio.ended || localAudio.paused) document.getElementById("musicScreen").classList.remove("music-playing");
});
localAudio.addEventListener("ended", () => {
  document.getElementById("musicScreen").classList.remove("music-playing");
  songRows.forEach(row => {
    row.classList.remove("playing");
    const icon = row.querySelector(".song-play");
    if (icon) icon.textContent = "▶";
  });
});

// Sobre que se abre.
document.getElementById("envelope").addEventListener("click", () => {
  document.getElementById("envelope").classList.add("gone");
  document.querySelector(".letter-paper").classList.add("show");
});

// ---- v3: ambiente animado ----
(function () {
  const colors = ["#ff5575", "#ff9aac", "#4aa8e8", "#a9e4ff", "#36c89a", "#9af0ce"];
  const pick = () => colors[Math.floor(Math.random() * colors.length)];
  // Corazones y estrellitas que suben por toda la pantalla.
  for (let i = 0; i < 14; i++) {
    const f = document.createElement("i");
    f.className = "bg-fx floaty";
    f.textContent = i % 3 ? "♥" : "✦";
    f.style.cssText = `left:${Math.random() * 100}%;font-size:${10 + Math.random() * 14}px;color:${pick()};opacity:.5;animation-duration:${10 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s`;
    document.body.appendChild(f);
  }
  // Estrellas fugaces.
  setInterval(() => {
    const s = document.createElement("i");
    s.className = "bg-fx shoot";
    s.style.cssText = `left:${Math.random() * 60}%;top:${Math.random() * 40}%`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1500);
  }, 2600);
  // La carta aparece párrafo por párrafo al abrir el sobre.
  document.getElementById("envelope").addEventListener("click", () => {
    document.querySelectorAll(".letter-body p").forEach((p, i) => setTimeout(() => p.classList.add("in"), 500 + i * 1200));
  });
  // El casete gira mientras suena una canción.
  document.querySelectorAll(".song-row").forEach(r => r.addEventListener("click", () => document.getElementById("musicScreen").classList.add("music-playing")));
})();

// ---- v4: galaxia en 3D, sobre con pétalos, anillo de fotos ----
(function () {
  const gc = document.getElementById("galaxyCanvas"), g = gc.getContext("2d"), stage = gc.parentElement, cap = stage.querySelector(".galaxy-caption");
  const cols = ["255,85,117", "74,168,232", "54,200,154", "255,154,172", "169,228,255", "154,240,206"];
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : 1 - Math.pow(1 - x, 3);
  ["Te adoro", "Eres preciosa", "Mi amor", "Siempre juntos", "Me encantas", "Eres mi todo", "My Love", "Mi vida"].forEach((w, i) => {
    const s = document.createElement("span"); s.className = "galaxy-word"; s.textContent = w; s.style.color = `rgb(${cols[i % 6]})`; s.style.position = "absolute"; stage.appendChild(s);
  });
  let W = 0, H = 0, P = [], HP = [], items = [], t0 = 0;
  window.initGalaxy = function () {
    const r = stage.getBoundingClientRect(); if (!r.width) return;
    const d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; gc.width = W * d; gc.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    t0 = performance.now();
    P = Array.from({ length: 1800 }, (_, i) => { const t = Math.random() ** .6; return { a: t * 7 + (i % 3) * 2.094 + (Math.random() - .5) * .6, rad: t * Math.min(W * .46, H * .8), y: (Math.random() - .5) * 10 * (1 - t), s: Math.random() * 1.4 + .3, c: cols[Math.random() * 6 | 0] }; });
    HP = Array.from({ length: 520 }, () => { const t = Math.random() * 6.283, k = 1 + (Math.random() - .5) * .1; return { x: 16 * Math.sin(t) ** 3 * k, y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k, sx: (Math.random() - .5) * W, sy: (Math.random() - .5) * H, p: Math.random() * 6.28, s: Math.random() * 1.6 + .4, c: Math.random() < .5 ? "255,120,150" : "255,255,255" }; });
    items = [...stage.querySelectorAll(".orbit-photo,.galaxy-word")].map((el, i, a) => ({ el, a: i / a.length * 6.283, r: .4 + (i % 4) * .18, h: .1 + (i % 3) * .1, v: .00016 + (i % 3) * .00005 }));
  };
  function draw(t) {
    requestAnimationFrame(draw); if (!W) return;
    const e = t - t0, tilt = .04 + .3 * ease(e / 3800), cx = W / 2, cy = H * .7, R = Math.min(W * .46, H * .8);
    g.clearRect(0, 0, W, H);
    P.forEach(p => { const a = p.a + t * .00014 * (1.5 - p.rad / R); g.fillStyle = `rgba(${p.c},${.3 + .55 * Math.sin(t * .002 + p.a) ** 2})`; g.fillRect(cx + Math.cos(a) * p.rad, cy + Math.sin(a) * p.rad * tilt + p.y, p.s, p.s); });
    const gl = g.createRadialGradient(cx, cy, 0, cx, cy, 70); gl.addColorStop(0, "rgba(255,255,255,1)"); gl.addColorStop(.25, "rgba(169,228,255,.55)"); gl.addColorStop(1, "transparent");
    g.save(); g.translate(cx, cy); g.scale(2.4, 1); g.translate(-cx, -cy); g.fillStyle = gl; g.fillRect(cx - 80, cy - 80, 160, 160); g.restore();
    const hk = ease((e - 1800) / 2600), sc = Math.min(W, H) / 60 * (1 + Math.sin(t * .003) * .03 * hk), hy = H * .34;
    HP.forEach(p => { g.fillStyle = `rgba(${p.c},${(.15 + .8 * hk) * (.6 + .4 * Math.sin(t * .004 + p.p))})`; g.beginPath(); g.arc(cx + p.sx * (1 - hk) + p.x * sc * hk, hy + p.sy * (1 - hk) + p.y * sc * hk, p.s, 0, 6.283); g.fill(); });
    cap.style.opacity = hk;
    const op = ease((e - 1200) / 1500);
    items.forEach(o => { const a = o.a + t * o.v, z = Math.sin(a), s = el => el.style; const st = s(o.el);
      st.left = cx + Math.cos(a) * o.r * R + "px"; st.top = cy + z * o.r * R * tilt * 1.6 - o.h * H * (.4 + tilt) + "px";
      st.transform = `translate(-50%,-50%) scale(${.7 + .3 * z})`; st.opacity = op * (.55 + .45 * z); st.zIndex = z > 0 ? 2 : 0; });
  }
  requestAnimationFrame(draw); window.addEventListener("resize", window.initGalaxy);
})();

// Sobre que explota en pétalos de colores y llena la pantalla.
(function () {
  const btn = document.getElementById("introEnv"), bc = document.getElementById("burst"), b = bc.getContext("2d");
  const pc = ["#ff5575", "#ff9aac", "#4aa8e8", "#a9e4ff", "#36c89a", "#9af0ce", "#e83a5c"];
  btn.addEventListener("click", () => {
    btn.classList.add("opened");
    setTimeout(() => {
      bc.width = innerWidth; bc.height = innerHeight; b.clearRect(0, 0, bc.width, bc.height); bc.classList.add("on");
      const ps = Array.from({ length: 340 }, () => { const a = Math.random() * 6.283, v = 2 + Math.random() * 9; return { x: innerWidth / 2, y: innerHeight / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6.283, vr: (Math.random() - .5) * .2, s: 6 + Math.random() * 8, c: pc[Math.random() * 7 | 0] }; });
      const st = performance.now(); let gone = false;
      (function f(t) {
        const e = t - st;
        ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vx *= .985; p.vy *= .985; p.r += p.vr; p.s *= 1.012; b.fillStyle = p.c; b.globalAlpha = .92; b.beginPath(); b.ellipse(p.x, p.y, p.s, p.s * .55, p.r, 0, 6.283); b.fill(); });
        if (e > 1900 && !gone) { gone = true; showView("home"); bc.classList.remove("on"); btn.classList.remove("opened"); }
        if (e < 3400) requestAnimationFrame(f);
      })(st);
    }, 650);
  });
  // Chispas que siguen tu dedo o el mouse.
  addEventListener("pointermove", e => {
    if (Math.random() < .5) return;
    const s = document.createElement("i"), c = pc[Math.random() * 7 | 0];
    s.className = "bg-fx spark"; s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${c};box-shadow:0 0 9px ${c}`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 900);
  });
})();

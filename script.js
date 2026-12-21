/* ================================================================
   МУЗЫКА: Jingle Bells (Web Audio API)
================================================================ */
let audioCtx = null;
let musicStarted = false;
let musicTimer = null;

const NOTES = {
  E4: 329.63, D4: 293.66, C4: 261.63, G4: 392.00,
  F4: 349.23, A4: 440.00, B4: 493.88, G3: 196.00,
  C5: 523.25, D5: 587.33, E5: 659.25
};

const melody = [
  ['E4',1],['E4',1],['E4',2],
  ['E4',1],['E4',1],['E4',2],
  ['E4',1],['G4',1],['C4',1.5],['D4',0.5],
  ['E4',4],
  ['F4',1],['F4',1],['F4',1.5],['F4',0.5],
  ['F4',1],['E4',1],['E4',1],['E4',0.5],['E4',0.5],
  ['E4',1],['D4',1],['D4',1],['E4',1],
  ['D4',2],['G4',2],
  ['E4',1],['E4',1],['E4',2],
  ['E4',1],['E4',1],['E4',2],
  ['E4',1],['G4',1],['C4',1.5],['D4',0.5],
  ['E4',4],
  ['F4',1],['F4',1],['F4',1.5],['F4',0.5],
  ['F4',1],['E4',1],['E4',1],['E4',0.5],['E4',0.5],
  ['G4',1],['G4',1],['F4',1],['D4',1],
  ['C4',4]
];

const BEAT = 0.35;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playNote(freq, duration, startTime) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.92);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration);
}

function playMelody() {
  if (!audioCtx) return;
  let t = audioCtx.currentTime + 0.1;
  let total = 0;
  melody.forEach(function(pair) {
    const note = pair[0], dur = pair[1];
    const freq = NOTES[note];
    if (freq) playNote(freq, dur * BEAT, t);
    t += dur * BEAT;
    total += dur * BEAT;
  });
  if (musicTimer) clearTimeout(musicTimer);
  musicTimer = setTimeout(playMelody, (total + 2) * 1000);
}

function startMusic() {
  if (musicStarted) return;
  musicStarted = true;
  initAudio();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  playMelody();
  const status = document.getElementById('musicStatus');
  if (status) status.textContent = 'Jingle Bells 🎵';
}

/* На телефонах — первое касание/клик/клавиша */
document.addEventListener('click', startMusic, { once: true });
document.addEventListener('touchstart', startMusic, { once: true, passive: true });
document.addEventListener('keydown', startMusic, { once: true });

/* ================================================================
   САЛЮТ
================================================================ */
function makeFirework(x, y, count) {
  if (x === undefined) x = window.innerWidth / 2;
  if (y === undefined) y = window.innerHeight / 2;
  if (count === undefined) count = 40;

  const colors = ['#ff3b3b','#ffd93b','#3bff6e','#3bd4ff','#b53bff','#ff3ba8','#fff'];
  const isMobile = window.innerWidth < 600;
  const maxDist = isMobile ? 110 : 180;
  const particleSize = isMobile ? 4 : 6;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'firework';
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.background = color;
    p.style.boxShadow = '0 0 10px ' + color + ', 0 0 20px ' + color;
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    p.style.width = particleSize + 'px';
    p.style.height = particleSize + 'px';
    document.body.appendChild(p);

    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * maxDist + 30;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;

    const anim = p.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(0.3)', opacity: 0 }
    ], { duration: 800 + Math.random() * 400, easing: 'ease-out' });

    anim.onfinish = function() { p.remove(); };
  }
}

/* ================================================================
   🎆 САЛЮТ ПРИ ЗАПУСКЕ — стартует СРАЗУ
================================================================ */
function launchStartFireworks() {
  // 1. Мгновенный залп по центру
  makeFirework(window.innerWidth / 2, window.innerHeight * 0.35, 55);

  // 2. Серия залпов
  const points = [
    [0.25, 0.35, 150],
    [0.75, 0.30, 400],
    [0.50, 0.55, 700],
    [0.20, 0.65, 1000],
    [0.80, 0.60, 1300]
  ];
  points.forEach(function(pt) {
    setTimeout(function() {
      makeFirework(window.innerWidth * pt[0], window.innerHeight * pt[1], 45);
    }, pt[2]);
  });

  // 3. Финальный залп
  setTimeout(function() {
    makeFirework(window.innerWidth * 0.35, window.innerHeight * 0.4, 60);
    makeFirework(window.innerWidth * 0.65, window.innerHeight * 0.4, 60);
    makeFirework(window.innerWidth * 0.50, window.innerHeight * 0.25, 70);
  }, 1600);

  // 4. Одиночные по бокам
  setTimeout(function() {
    makeFirework(window.innerWidth * 0.15, window.innerHeight * 0.25, 40);
    makeFirework(window.innerWidth * 0.85, window.innerHeight * 0.25, 40);
  }, 2600);
}

// 🚀 Запуск сразу
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', launchStartFireworks);
} else {
  launchStartFireworks();
}

/* ================================================================
   СНЕГ на canvas
================================================================ */
const canvas = document.getElementById('snow');
const ctx = canvas ? canvas.getContext('2d') : null;
const flakes = [];

function resize() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const isMobile = window.innerWidth < 600;
const flakeCount = isMobile ? 70 : 140;  // меньше снежинок на телефоне

if (canvas) {
  for (let i = 0; i < flakeCount; i++) {
    flakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 1,
      s: Math.random() * 1.2 + 0.3,
      drift: Math.random() * 0.5 - 0.25
    });
  }
}

function drawSnow() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.shadowColor = '#fff';
  ctx.shadowBlur = 4;
  flakes.forEach(function(f) {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
    f.y += f.s;
    f.x += f.drift;
    if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
    if (f.x < 0) f.x = canvas.width;
    if (f.x > canvas.width) f.x = 0;
  });
  requestAnimationFrame(drawSnow);
}
drawSnow();

/* ================================================================
   ЗВЁЗДЫ
================================================================ */
const starCount = window.innerWidth < 600 ? 30 : 60;
for (let i = 0; i < starCount; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const size = Math.random() * 2 + 1;
  s.style.width = size + 'px';
  s.style.height = size + 'px';
  s.style.left = Math.random() * 100 + 'vw';
  s.style.top = Math.random() * 100 + 'vh';
  s.style.animationDelay = Math.random() * 3 + 's';
  document.body.appendChild(s);
}

/* ================================================================
   ФОРМА ЖЕЛАНИЙ (localStorage)
================================================================ */
const WISH_KEY = 'newyear_wishes_v1';
let wishes = [];

function loadWishes() {
  try {
    const raw = localStorage.getItem(WISH_KEY);
    wishes = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(wishes)) wishes = [];
  } catch (e) {
    wishes = [];
  }
}

function saveWishes() {
  try {
    localStorage.setItem(WISH_KEY, JSON.stringify(wishes));
  } catch (e) {}
}

function renderWishes() {
  const list = document.getElementById('wishList');
  if (!list) return;
  list.innerHTML = '';

  if (wishes.length === 0) {
    const li = document.createElement('li');
    li.style.opacity = '.5';
    li.style.borderLeftColor = '#888';
    li.textContent = 'Пока ничего не загадано ✨';
    list.appendChild(li);
    return;
  }

  wishes.forEach(function(w, i) {
    const text = typeof w === 'string' ? w : (w.text || '');
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.className = 'wish-text';
    span.textContent = text;
    li.appendChild(span);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '🗑';
    btn.title = 'Удалить';
    btn.addEventListener('click', function() {
      wishes.splice(i, 1);
      saveWishes();
      renderWishes();
    });
    li.appendChild(btn);
    list.appendChild(li);
  });
}

/* ================================================================
   МОДАЛКА ЖЕЛАНИЙ
================================================================ */
const wishModal  = document.getElementById('wishModal');
const treeBtn    = document.getElementById('treeBtn');
const wishClose  = document.getElementById('wishClose');
const wishForm   = document.getElementById('wishForm');
const wishInput  = document.getElementById('wishInput');
const wishClear  = document.getElementById('wishClear');

function openWishModal() {
  if (!wishModal) return;
  wishModal.classList.add('open');
  renderWishes();
  // На мобильных не автофокусим, чтобы клавиатура не выскакивала сама
  if (window.innerWidth >= 600) {
    setTimeout(function() {
      if (wishInput) wishInput.focus();
    }, 350);
  }
  makeFirework(window.innerWidth / 2, window.innerHeight * 0.3, 40);
}

function closeWishModal() {
  if (!wishModal) return;
  wishModal.classList.remove('open');
  if (wishInput) wishInput.blur();
}

if (treeBtn) {
  treeBtn.addEventListener('click', function() {
    if (wishModal.classList.contains('open')) {
      closeWishModal();
    } else {
      openWishModal();
    }
  });
}

if (wishClose) {
  wishClose.addEventListener('click', closeWishModal);
}

if (wishModal) {
  wishModal.addEventListener('click', function(e) {
    if (e.target === wishModal) closeWishModal();
  });
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && wishModal && wishModal.classList.contains('open')) {
    closeWishModal();
  }
});

if (wishForm) {
  wishForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const text = (wishInput.value || '').trim();
    if (!text) return;
    wishes.push({ text: text, date: Date.now() });
    saveWishes();
    renderWishes();
    wishInput.value = '';
    wishInput.blur();  // на мобильных прячем клавиатуру
    makeFirework(window.innerWidth / 2, window.innerHeight * 0.35, 50);
  });
}

if (wishClear) {
  wishClear.addEventListener('click', function() {
    if (wishes.length === 0) return;
    if (confirm('Удалить все желания?')) {
      wishes = [];
      saveWishes();
      renderWishes();
    }
  });
}

/* ================================================================
   КНОПКИ
================================================================ */
const btnFirework = document.getElementById('btnFirework');
if (btnFirework) {
  btnFirework.addEventListener('click', function() {
    makeFirework(
      window.innerWidth * (0.3 + Math.random() * 0.4),
      window.innerHeight * (0.25 + Math.random() * 0.3),
      60
    );
  });
}

const jokes = [
  "Снеговик говорит: «Я не толстый, я в зимней шубе!» ❄️",
  "Почему ёлка не мёрзнет? Потому что она в гирлянде! 💡",
  "Что сказал снеговик, когда растаял? «Я вернусь зимой!» 🔄",
  "Снеговик: «У меня всё стабильно — каждый год одно и то же!» 😄",
  "Почему Дед Мороз не работает летом? У него отпуск — 6 месяцев! 🎅",
  "Что говорит ёлка, когда её украшают? «Ещё немного блеска!» ✨",
  "Какой любимый вид спорта у Деда Мороза? Фигурное катание на коньках! ⛸️",
  "Что сказал снеговик, когда его спросили о планах? «Заморожу всё!» 🥶"
];

const btnJoke = document.getElementById('btnJoke');
const snowmanBtn = document.getElementById('snowmanBtn');
const jokeEl = document.getElementById('joke');

function tellJoke() {
  if (!jokeEl) return;
  const j = jokes[Math.floor(Math.random() * jokes.length)];
  jokeEl.textContent = j;
  makeFirework(window.innerWidth / 2, window.innerHeight * 0.3, 50);
}

if (btnJoke) btnJoke.addEventListener('click', tellJoke);
if (snowmanBtn) snowmanBtn.addEventListener('click', tellJoke);

/* ================================================================
   КЛИК/ТАП ПО ФОНУ — салют
================================================================ */
document.addEventListener('click', function(e) {
  if (e.target.tagName === 'BUTTON') return;
  if (e.target.tagName === 'INPUT') return;
  if (e.target.closest('.wish-card')) return;
  if (e.target.classList.contains('snowman')) return;
  if (e.target.closest('.tree-btn')) return;
  makeFirework(e.clientX, e.clientY, 25);
});

/* ================================================================
   ИНИЦИАЛИЗАЦИЯ
================================================================ */
loadWishes();
renderWishes();
// ═══ DATA ═══
const sweetMessages = [
  { emoji:'🌸', title:'Dunyodagi Eng Yaxshi Ona', text:"Sizning mehr-muhabbatingiz menga kuch beradi. Sizni sevaman, onajonim!" },
  { emoji:'🌺', title:'Mening Quyoshim', text:"Siz mening hayotimdagi quyoshsiz — har doim yorug'lik sochib turasiz." },
  { emoji:'💐', title:"Bag'ri Keng Onam", text:"Sizning bag'ringiz dunyodagi eng iliq joy. U yerda men har doim xavfsiz his qilaman." },
  { emoji:'🍀', title:'Baxtim Manbai', text:'Sizning kulishingiz mening kun tirgagimdir. Kulib yuring, onajonim!' },
  { emoji:'🌹', title:"Dunyoning Go'zali", text:"Dunyodagi eng go'zal inson — mening onam! Sizni juda-juda sevaman." },
  { emoji:'⭐', title:'Mening Yulduzim', text:"Osmondagi ming yulduzdan ham Siz mening ko'zimda porloqroqsiz." },
  { emoji:'🎀', title:'Mehr Timsoli', text:"Sizning mehr-oqibatingiz meni har doim to'g'ri yo'lda saqlaydi. Rahmat, onam!" },
  { emoji:'🦋', title:'Ilhomim', text:'Har bir muvaffaqiyatim ortida Sizning duo va mehringiz bor. Minnnatdorman!' },
];

const letters = [
  "Azizim onam,\n\nSizning ovozingizni eshitganda ko'nglim to'ladi. Siz uchun dunyodagi hamma narsadan ham ko'proq minnatdorman. 💕",
  "Onajonim,\n\nSiz mening hayotimdagi eng ulug' insonsan. Sizning suyunchingiz mening baxtimdir. 🌸",
  "Mening mehribon onam,\n\nSizning qo'lingizdan pishgan ovqat — dunyodagi eng mazali ovqat. Sizni sevaman! 🍲💖",
  "Qadrdoni onam,\n\nQiyin kunlarimda yoningimda bo'lganingiz uchun juda minnatdorman. Siz mening kuchim! 💪❤️",
  "Muazzam onam,\n\nSizning kulishingizni ko'rsam, barcha qayg'um uchar ketadi. Doim kulib yuring! 😊🌺",
  "Onajonim, bilasizmi?\n\nSiz dunyodagi eng baxtli bolaning onasisiz — chunki o'sha bola menman! 🌟💝",
];

const poems = [
  `Onajonim, Siz mening yorug'ligim,
Qorongu kechada oydinligim.
Har bir kulfatda ko'mak qo'lingiz,
Duoda doim mening ismim.

Sizni sevaman — so'zlar oz,
Qalbim to'la — ichim kengvoz.
Rahmat, onam, rahmat sizga,
Baxt yo'ldoshi — umrim sizga.`,

  `Onam qo'li — ipak narmi,
Silab-siypab ko'tardi zarni.
Yig'lasam deb ko'rmadi zinhor,
Kulganim — uning baxtiyorlik sori.

Onam ko'zi — ochar bahori,
Mehr bilan to'la har nigori.
Dunyoda bitta — onam faqat,
Ko'nglim to'la sevgi va shukron.`,

  `Bolaligim — onam qo'ynida,
Ertak tinglardim kechqurunda.
Hozir katta bo'lsam ham men,
Onam qo'li — eng iliq uyda.

Onajonim, uzr so'raymen,
Bilmay ozor bergan damlarim.
Lekin bilsangiz, sevgim katta —
To'lib-toshib turgan qalblarim.`,
];

// ═══ FLOATING HEARTS ═══
const heartsBg = document.getElementById('hearts-bg');
const heartEmojis = ['💖','💕','🌸','💗','💝','✨','🌺','💞'];
function createBgHeart() {
  const h = document.createElement('div');
  h.className = 'bg-heart';
  h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
  h.style.animationDuration = (8 + Math.random() * 12) + 's';
  h.style.animationDelay = Math.random() * 5 + 's';
  heartsBg.appendChild(h);
  setTimeout(() => h.remove(), 20000);
}
setInterval(createBgHeart, 500);

// ═══ SWEET CARDS ═══
const grid = document.getElementById('cards-container');
sweetMessages.forEach(msg => {
  const c = document.createElement('div');
  c.className = 'card';
  c.innerHTML = `<span class="card-emoji">${msg.emoji}</span><h3>${msg.title}</h3><p>${msg.text}</p>`;
  grid.appendChild(c);
});

// ═══ SPARKLE on click ═══
document.addEventListener('click', e => {
  const sparkleEmojis = ['✨','💖','🌸','⭐','💕'];
  const s = document.createElement('div');
  s.className = 'sparkle';
  s.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
  s.style.left = (e.clientX - 15) + 'px';
  s.style.top  = (e.clientY - 15) + 'px';
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 900);
});

// ═══ ENVELOPE ═══
let envelopeOpen = false;
let currentLetterIdx = 0;

function showLetter() {
  document.getElementById('letter-text').textContent = letters[currentLetterIdx];
}
showLetter();

function toggleEnvelope() {
  envelopeOpen = !envelopeOpen;
  document.getElementById('envelope').classList.toggle('open', envelopeOpen);
  if (envelopeOpen) launchConfetti(30);
}
function nextLetter(e) {
  e.stopPropagation();
  currentLetterIdx = (currentLetterIdx + 1) % letters.length;
  showLetter();
  launchConfetti(15);
}

// ═══ CONFETTI ═══
const confettiColors = ['#ff6b9d','#ffd700','#c77dff','#ff4d7a','#a0e7e5','#ffa500'];
function launchConfetti(count = 50) {
  const container = document.getElementById('confetti-container');
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    p.style.width  = (6 + Math.random() * 8) + 'px';
    p.style.height = (6 + Math.random() * 8) + 'px';
    p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    p.style.animationDuration = (1.5 + Math.random() * 2) + 's';
    p.style.animationDelay   = Math.random() * 0.5 + 's';
    container.appendChild(p);
    setTimeout(() => p.remove(), 4000);
  }
}

// ═══ GAME ═══
let score = 0;
let gameRunning = false;
let gameTimer = null;
let spawnInterval = null;
const gameItems = ['💖','💕','🌸','⭐','🎀','🌺','💝','🍀'];
const badItems  = ['💔'];

function startGame() {
  score = 0; gameRunning = true;
  document.getElementById('score').textContent = 0;
  document.getElementById('game-msg').textContent = '';
  document.getElementById('game-btn').textContent = "⏳ O'yin ketmoqda...";
  document.getElementById('game-btn').disabled = true;
  document.getElementById('game-area').innerHTML = '';
  spawnInterval = setInterval(spawnItem, 700);
  gameTimer = setTimeout(endGame, 20000);
}

function spawnItem() {
  if (!gameRunning) return;
  const area = document.getElementById('game-area');
  const isBad = Math.random() < 0.15;
  const item = document.createElement('div');
  item.className = 'falling-item';
  item.textContent = isBad ? badItems[0] : gameItems[Math.floor(Math.random() * gameItems.length)];
  item.style.left = (5 + Math.random() * 85) + '%';
  const duration = 2 + Math.random() * 2;
  item.style.animationDuration = duration + 's';
  item.dataset.bad = isBad ? '1' : '0';
  item.addEventListener('click', () => catchItem(item));
  area.appendChild(item);
  setTimeout(() => item.remove(), duration * 1000);
}

function catchItem(item) {
  if (!gameRunning) return;
  if (item.dataset.bad === '1') {
    score = Math.max(0, score - 2);
    showGameMsg('💔 Voy! -2 ball');
  } else {
    score += 1;
    launchConfetti(5);
    showGameMsg('+1 ball! 💖');
  }
  document.getElementById('score').textContent = score;
  item.remove();
}

function showGameMsg(msg) {
  const el = document.getElementById('game-msg');
  el.textContent = msg;
  setTimeout(() => { if(el.textContent === msg) el.textContent = ''; }, 1000);
}

function endGame() {
  gameRunning = false;
  clearInterval(spawnInterval);
  document.getElementById('game-area').innerHTML = '';
  const btn = document.getElementById('game-btn');
  btn.textContent = "🔄 Qayta O'ynash";
  btn.disabled = false;
  launchConfetti(80);
  let msg = '';
  if (score >= 20)      msg = `🏆 Ajoyib! ${score} ball! Onam ham xursand! 💖`;
  else if (score >= 10) msg = `🌸 Yaxshi! ${score} ball! Onam faxr qiladi! 🌺`;
  else                  msg = `💪 Davom eting! ${score} ball. Yana urining!`;
  document.getElementById('game-msg').textContent = msg;
}

// ═══ POEM ═══
let currentPoem = 0;
function renderPoem() {
  const el = document.getElementById('poem-text');
  el.style.opacity = 0;
  setTimeout(() => {
    el.textContent = poems[currentPoem];
    el.style.transition = 'opacity 0.6s';
    el.style.opacity = 1;
  }, 300);
}
function nextPoem() {
  currentPoem = (currentPoem + 1) % poems.length;
  renderPoem();
  launchConfetti(20);
}
renderPoem();

// ═══ CONFETTI ON LOAD ═══
window.addEventListener('load', () => {
  setTimeout(() => launchConfetti(60), 500);
});
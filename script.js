/* =========================================================
   Interactive Multi-Stage Birthday Card for S
   ========================================================= */

// ---------- state ----------
let stage = 0;
const MAX_STAGE = 5;

// ---------- element refs ----------
const card       = document.getElementById('card');
const titleEl    = document.getElementById('title');
const subtitleEl = document.getElementById('subtitle');
const messageEl  = document.getElementById('message');
const btn        = document.getElementById('continueBtn');
const musicBtn   = document.getElementById('musicBtn');

// ---------- button labels per stage ----------
const BTN_LABELS = [
  'Open Card',
  "There's more…",
  'Keep going!',
  'One more surprise…',
  'A Final surprise!',
  'Press for the finale ✨'
];

// ---------- messages per stage ----------
const MESSAGES = [
  `I made this just for you.\nPress the button when you're ready. 💌`,
  `Happy Birthday, Simi! 🎂\nToday the whole world gets a little brighter,\nbecause it's the day you were born.`,
  `You're one of the most special people in my life.\nEvery laugh, every conversation ;\nI treasure all of it. 💕`,
  `You make ordinary days feel like celebrations.\nSo today, the celebration is all yours.\nFifteen looks beautiful on you. ✨`,
  `I wish you joy that never fades,\ndreams that keep growing,\nand a year full of moments\nthat make your heart smile. 🌸`
];

// ---------- the poem ----------
const POEM = [
  `On this day, the world was gifted`,
  `a soul as bright as morning light,`,
  `a heart so warm, so kind, so gentle,`,
  `it makes the darkest evenings bright.`,
  ``,
  `Fifteen candles, fifteen wishes,`,
  `fifteen years of becoming you,`,
  `every year a little more magic,`,
  `every year a little more true.`,
  ``,
  `I've watched you laugh, I've seen you shine,`,
  `I've felt the calm inside your storm.`,
  `You are the poem I never wrote,`,
  `the reason my heart feels warm.`,
  ``,
  `You are the song the stars keep singing,`,
  `the spark the night sky can't contain.`,
  `You are the gentle, golden morning`,
  `that turns my gray skies into rain,`,
  `the kind of rain that makes things grow,`,
  `the kind that washes worries clear.`,
  `Simi, you are my favorite season,`,
  `my favorite person, year on year.`,
  ``,
  `So celebrate, my dearest Simi,`,
  `let joy spill over, wild and free.`,
  `Today is yours — the cake, the laughter,`,
  `the wishes, and the mystery`,
  `of all the beautiful years ahead`,
  `that wait to meet the girl you'll be.`,
  `And I'll be cheering, always, softly —`,
  `so proud of you, so glad you're you.`,
  `Happy fifteenth birthday, Simi.`,
  `The world is better because of you. 💖`
];

const SECRET_POEM = [
  `Simi, when the days stretch wide between us,`,
  `I miss your laugh, your stories, your light.`,
  `I wish I had you here beside me,`,
  `to make an ordinary evening bright.`,
  ``,
  `The little things keep bringing you to mind:`,
  `a favorite song, a joke you'd understand,`,
  `a pretty sky I'd want to show you,`,
  `or a story I'd rather tell firsthand.`,
  ``,
  `I love the way you make a moment brighter,`,
  `how being you can make the ordinary shine.`,
  `I love your kindness and your laughter,`,
  `and how your lovely heart is so uniquely you.`,
  ``,
  `Even when our days are full and busy,`,
  `you still find your way into my thoughts each day,`,
  `and make a home within my heart`,
  `in your own gentle, unmistakable way.`,
  ``,
  `I dream of all the dates still waiting for us:`,
  `slow walks with nowhere much to be,`,
  `sharing snacks and trading silly stories,`,
  `making little moments, just you and me.`,
  ``,
  `I hope for afternoons of new adventures,`,
  `and finding places we have never seen,`,
  `for favorite songs on the way back home,`,
  `and laughing over everything between.`,
  ``,
  `I hope for sunset skies beside you,`,
  `for cozy talks that wander into night,`,
  `for simple plans that turn to memories,`,
  `and days together that just feel right.`,
  ``,
  `There's so much future left for us to discover,`,
  `so many little plans I hope we'll make.`,
  `Each date a new page in our story,`,
  `each shared smile a memory to take.`,
  ``,
  `And when I miss you, I remind myself`,
  `that more hellos are waiting down the road;`,
  `more time to listen, laugh, and be together,`,
  `more happy moments for our hearts to hold.`,
  ``,
  `Until then, I hope you feel my care`,
  `in every kind thought sent your way.`,
  `I miss you, love you, and feel lucky`,
  `to know you more with every day.`,
  ``,
  `Until our next hello, please know this is true:`,
  `I'm cheering for you in all you do.`,
  `I'm saving room for all those future dates,`,
  `and all the lovely moments still to come with you.`,
  ``,
  `No matter how many miles or moments pass,`,
  `you'll always be someone I hold dear.`,
  `I miss you, I love you, and I'm grateful you're you —`,
  `today, tomorrow, and every day you're near. 💖`
];

// ---------- final message ----------
const FINAL_MESSAGE = `Happy 15th Birthday, Simi! 🎉\nYou deserve every bit of happiness today and always.\nI'm so glad you were born. 💕`;

/* =========================================================
   AMBIENT EFFECTS
   ========================================================= */

// --- stars ---
function spawnStars(count = 80) {
  const box = document.getElementById('stars');
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.left = Math.random() * 100 + 'vw';
    s.style.top  = Math.random() * 100 + 'vh';
    s.style.animationDelay = (Math.random() * 3) + 's';
    s.style.animationDuration = (2 + Math.random() * 3) + 's';
    box.appendChild(s);
  }
}

// --- floating hearts ---
const HEART_EMOJIS = ['💕', '💖', '💗', '🌸', '💘', '✨'];
let heartTimer = null;

function startHearts(interval = 900) {
  if (heartTimer) return;
  heartTimer = setInterval(() => {
    const h = document.createElement('div');
    h.className = 'float-heart';
    h.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = (16 + Math.random() * 20) + 'px';
    h.style.animationDuration = (6 + Math.random() * 5) + 's';
    document.getElementById('hearts').appendChild(h);
    setTimeout(() => h.remove(), 12000);
  }, interval);
}

function stopHearts() {
  clearInterval(heartTimer);
  heartTimer = null;
}

// --- confetti ---
const CONFETTI_COLORS = ['#ff4d88', '#ffd166', '#7b2ff7', '#ffb3d1', '#fff7fb', '#ff8c42'];

function burstConfetti(count = 60) {
  const box = document.getElementById('confetti');
  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    c.style.width  = (6 + Math.random() * 8) + 'px';
    c.style.height = (10 + Math.random() * 10) + 'px';
    c.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
    c.style.animationDelay = (Math.random() * 0.5) + 's';
    c.style.transform = `rotate(${Math.random() * 360}deg)`;
    box.appendChild(c);
    setTimeout(() => c.remove(), 6000);
  }
}

// --- fireworks ---
function fireworkAt(x, y) {
  const box = document.getElementById('fireworks');
  const colors = CONFETTI_COLORS;

  const base = document.createElement('div');
  base.className = 'firework';
  base.style.left = x + 'px';
  base.style.top  = y + 'px';
  base.style.background = 'transparent';
  box.appendChild(base);
  setTimeout(() => base.remove(), 1200);

  const particles = 22;
  for (let i = 0; i < particles; i++) {
    const p = document.createElement('div');
    p.className = 'firework';
    const angle = (Math.PI * 2 * i) / particles;
    const dist  = 60 + Math.random() * 60;
    p.style.left = x + 'px';
    p.style.top  = y + 'px';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    p.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    p.style.boxShadow = `0 0 8px ${p.style.background}`;
    box.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  }
}

function randomFirework() {
  fireworkAt(
    window.innerWidth * (0.15 + Math.random() * 0.7),
    window.innerHeight * (0.1 + Math.random() * 0.5)
  );
}

// --- balloons ---
const BALLOONS = ['🎈', '🎈', '🎈', '💜', '💖', '🩷'];

function spawnBalloon() {
  const b = document.createElement('div');
  b.className = 'balloon';
  b.textContent = BALLOONS[Math.floor(Math.random() * BALLOONS.length)];
  b.style.left = Math.random() * 90 + 'vw';
  b.style.animationDuration = (5 + Math.random() * 4) + 's';
  document.getElementById('confetti').appendChild(b);
  setTimeout(() => b.remove(), 10000);
}

// --- screen flash ---
function flashScreen() {
  const f = document.createElement('div');
  f.className = 'flash';
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 700);
}

/* =========================================================
   TEXT HELPERS
   ========================================================= */

let messageTimeout = null;

function setMessage(text, isPoem = false) {
  clearTimeout(messageTimeout);
  messageEl.classList.add('fade');
  messageTimeout = setTimeout(() => {
    if (isPoem) {
      messageEl.classList.add('poem');
      messageEl.innerHTML = '';
      text.forEach((line, i) => {
        const span = document.createElement('span');
        span.className = 'line';
        span.textContent = line || '\u00A0';
        span.style.animationDelay = (i * 0.08) + 's';
        messageEl.appendChild(span);
      });
    } else {
      messageEl.classList.remove('poem');
      messageEl.textContent = text;
    }
    messageEl.classList.remove('fade');
  }, 450);
}

function popCard() {
  card.classList.remove('pop');
  void card.offsetWidth;
  card.classList.add('pop');
}

card.addEventListener('animationend', (event) => {
  if (event.animationName === 'cardIn') card.classList.add('entered');
});

/* =========================================================
   STAGE PROGRESSION
   ========================================================= */

function runStage(n) {
  document.body.className = `stage-${Math.min(n, 5)}`;
  popCard();

  switch (n) {
    case 0:
      break;

    case 1:
      setMessage(MESSAGES[1]);
      startHearts(1100);
      burstConfetti(40);
      break;

    case 2:
      setMessage(MESSAGES[2]);
      startHearts(800);
      burstConfetti(70);
      randomFirework();
      break;

    case 3:
      setMessage(MESSAGES[3]);
      startHearts(650);
      burstConfetti(90);
      setTimeout(randomFirework, 300);
      setTimeout(randomFirework, 800);
      break;

    case 4:
      setMessage(MESSAGES[4]);
      startHearts(500);
      burstConfetti(110);
      for (let i = 0; i < 6; i++) setTimeout(spawnBalloon, i * 250);
      setTimeout(randomFirework, 200);
      setTimeout(randomFirework, 700);
      setTimeout(randomFirework, 1200);
      break;

    case 5:
      flashScreen();
      setMessage(POEM, true);
      startHearts(400);
      burstConfetti(160);
      for (let i = 0; i < 10; i++) setTimeout(spawnBalloon, i * 200);
      for (let i = 0; i < 8; i++) setTimeout(randomFirework, i * 220);
      break;
  }

  btn.textContent = BTN_LABELS[Math.min(n, BTN_LABELS.length - 1)];
}

/* =========================================================
   FINALE
   ========================================================= */

function runFinale() {
  document.body.className = 'stage-5';
  titleEl.classList.add('final-title');
  titleEl.textContent = 'Happy 15th Birthday, Simi! 🎉';
  subtitleEl.textContent = 'With all my heart';
  setMessage(FINAL_MESSAGE);

  flashScreen();

  let cycles = 0;
  const celebration = setInterval(() => {
    burstConfetti(80);
    spawnBalloon();
    if (Math.random() > 0.4) randomFirework();
    cycles++;
    if (cycles > 14) clearInterval(celebration);
  }, 700);

  for (let i = 0; i < 12; i++) setTimeout(randomFirework, i * 150);
  startHearts(350);

  btn.textContent = 'Play again 💫';
  btn.onclick = () => location.reload();
  btn.classList.add('pulse');
}

/* =========================================================
   SECRET NAME UNLOCK
   ========================================================= */

let secretUnlocked = false;
let typedName = '';

function unlockSecretPoem() {
  secretUnlocked = true;
  document.body.className = 'stage-5';
  titleEl.classList.add('final-title');
  titleEl.textContent = 'For you, always 💖';
  subtitleEl.textContent = 'A little secret, just for you';
  setMessage(SECRET_POEM, true);
  btn.classList.remove('pulse');
  btn.textContent = 'Back to the birthday card';
  flashScreen();
  burstConfetti(100);
  for (let i = 0; i < 4; i++) setTimeout(randomFirework, i * 250);
  startHearts(500);
}

document.addEventListener('keydown', (event) => {
  if (event.target instanceof HTMLElement &&
      (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName))) {
    return;
  }

  if (!/^[a-z]$/i.test(event.key)) {
    typedName = '';
    return;
  }

  typedName = (typedName + event.key.toUpperCase()).slice(-4);
  if (typedName === 'SIMI' && !secretUnlocked) unlockSecretPoem();
});

/* =========================================================
   BUTTON HANDLER
   ========================================================= */

btn.addEventListener('click', () => {
  if (secretUnlocked) {
    location.reload();
    return;
  }

  if (stage < MAX_STAGE) {
    stage++;
    runStage(stage);

    if (stage === MAX_STAGE) {
      btn.classList.add('pulse');
      btn.textContent = 'Read the poem… then press for the finale';
      const readTime = POEM.length * 350 + 4000;
      setTimeout(() => {
        btn.textContent = 'Press for the finale ✨';
      }, readTime);
    }
  } else {
    runFinale();
  }
});

/* =========================================================
   MUSIC (optional, off by default — generated with WebAudio)
   ========================================================= */

let audioCtx = null;
let musicOn = false;
let musicTimer = null;

function playChime(freq, when, dur = 0.9) {
  const osc  = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.12, when + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start(when);
  osc.stop(when + dur + 0.05);
}

function musicLoop() {
  const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.00, 698.46];
  const now = audioCtx.currentTime;
  notes.forEach((f, i) => playChime(f, now + i * 0.45));
  musicTimer = setTimeout(musicLoop, notes.length * 450);
}

musicBtn.addEventListener('click', () => {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  musicOn = !musicOn;
  if (musicOn) {
    musicBtn.textContent = '🔊 Music';
    musicLoop();
  } else {
    musicBtn.textContent = '🔇 Music';
    clearTimeout(musicTimer);
    musicTimer = null;
  }
});

/* =========================================================
   INIT
   ========================================================= */

spawnStars(90);
startHearts(1600);

if (window.matchMedia('(pointer: fine)').matches) {
  card.addEventListener('pointermove', (event) => {
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty('--tilt-x', `${x * 4}deg`);
    card.style.setProperty('--tilt-y', `${y * -4}deg`);
  });

  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  });
}
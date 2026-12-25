const DATA = {
  animals: [
    { id: 'lion', emoji: '🦁', ar: 'أسد', en: 'Lion', soundAr: 'زئير الأسد', soundEn: 'Roar!', freq: [160, 130, 110] },
    { id: 'cat', emoji: '🐱', ar: 'قطة', en: 'Cat', soundAr: 'مياو', soundEn: 'Meow!', freq: [520, 680, 480] },
    { id: 'dog', emoji: '🐶', ar: 'كلب', en: 'Dog', soundAr: 'هاو هاو', soundEn: 'Woof!', freq: [260, 220, 260] },
    { id: 'cow', emoji: '🐮', ar: 'بقرة', en: 'Cow', soundAr: 'موو', soundEn: 'Moo!', freq: [150, 145, 140] },
    { id: 'duck', emoji: '🦆', ar: 'بطة', en: 'Duck', soundAr: 'كواك كواك', soundEn: 'Quack!', freq: [420, 390, 420] },
    { id: 'sheep', emoji: '🐑', ar: 'خروف', en: 'Sheep', soundAr: 'ماء ماء', soundEn: 'Baa!', freq: [310, 330, 290] },
    { id: 'elephant', emoji: '🐘', ar: 'فيل', en: 'Elephant', soundAr: 'صوت الفيل', soundEn: 'Pawoo!', freq: [220, 340, 460] },
    { id: 'frog', emoji: '🐸', ar: 'ضفدع', en: 'Frog', soundAr: 'نقيق', soundEn: 'Ribbit!', freq: [340, 480] },
  ],
  colors: [
    { id: 'red', hex: '#EF4444', ar: 'أحمر', en: 'Red' },
    { id: 'blue', hex: '#3B82F6', ar: 'أزرق', en: 'Blue' },
    { id: 'yellow', hex: '#FACC15', ar: 'أصفر', en: 'Yellow' },
    { id: 'green', hex: '#22C55E', ar: 'أخضر', en: 'Green' },
    { id: 'orange', hex: '#F97316', ar: 'برتقالي', en: 'Orange' },
    { id: 'purple', hex: '#A855F7', ar: 'بنفسجي', en: 'Purple' },
  ],
  numbers: [
    { id: '1', num: 1, arNum: '١', ar: 'واحد', en: 'One', icon: '🍎' },
    { id: '2', num: 2, arNum: '٢', ar: 'اثنان', en: 'Two', icon: '🌟' },
    { id: '3', num: 3, arNum: '٣', ar: 'ثلاثة', en: 'Three', icon: '🎈' },
    { id: '4', num: 4, arNum: '٤', ar: 'أربعة', en: 'Four', icon: '🦋' },
    { id: '5', num: 5, arNum: '٥', ar: 'خمسة', en: 'Five', icon: '🍓' },
    { id: '6', num: 6, arNum: '٦', ar: 'ستة', en: 'Six', icon: '🐟' },
    { id: '7', num: 7, arNum: '٧', ar: 'سبعة', en: 'Seven', icon: '🌼' },
    { id: '8', num: 8, arNum: '٨', ar: 'ثمانية', en: 'Eight', icon: '🍇' },
    { id: '9', num: 9, arNum: '٩', ar: 'تسعة', en: 'Nine', icon: '🐝' },
    { id: '10', num: 10, arNum: '١٠', ar: 'عشرة', en: 'Ten', icon: '🚀' },
  ],
  lettersAr: [
    { id: 'alef', char: 'أ', word: 'أسد', emoji: '🦁' },
    { id: 'baa', char: 'ب', word: 'بطة', emoji: '🦆' },
    { id: 'taa', char: 'ت', word: 'تفاح', emoji: '🍎' },
    { id: 'jeem', char: 'ج', word: 'جمل', emoji: '🐪' },
    { id: 'haa', char: 'ح', word: 'حصان', emoji: '🐴' },
    { id: 'seen', char: 'س', word: 'سمكة', emoji: '🐟' },
    { id: 'faa', char: 'ف', word: 'فيل', emoji: '🐘' },
    { id: 'qaf', char: 'ق', word: 'قطة', emoji: '🐱' },
  ],
  lettersEn: [
    { id: 'A', char: 'A', word: 'Apple', emoji: '🍎' },
    { id: 'B', char: 'B', word: 'Ball', emoji: '⚽' },
    { id: 'C', char: 'C', word: 'Cat', emoji: '🐱' },
    { id: 'D', char: 'D', word: 'Dog', emoji: '🐶' },
    { id: 'E', char: 'E', word: 'Elephant', emoji: '🐘' },
    { id: 'F', char: 'F', word: 'Fish', emoji: '🐟' },
    { id: 'L', char: 'L', word: 'Lion', emoji: '🦁' },
    { id: 'S', char: 'S', word: 'Sun', emoji: '☀️' },
  ],
};

let lang = 'ar';
let soundEnabled = true;
let stars = Number(localStorage.getItem('kids_stars') || '0');
let currentMode = null;
let quizActive = false;
let quizTarget = null;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playNotes(freqs = [523, 659], duration = 0.14) {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;

  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = f;
    const start = ctx.currentTime + idx * (duration * 0.85);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  });
}

function speak(text) {
  if (!soundEnabled || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
    utter.rate = 0.9;
    utter.pitch = 1.1;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech errors on unsupported browsers
  }
}

function addStar(amount = 1) {
  stars += amount;
  localStorage.setItem('kids_stars', String(stars));
  document.getElementById('starCount').textContent = stars;
  const jar = document.getElementById('starJar');
  jar.classList.remove('pop');
  void jar.offsetWidth;
  jar.classList.add('pop');
}

function launchConfetti() {
  const layer = document.getElementById('confettiLayer');
  const symbols = ['⭐', '🌟', '🎉', '✨', '🎈'];
  for (let i = 0; i < 14; i++) {
    const el = document.createElement('span');
    el.className = 'confetti-piece';
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${8 + Math.random() * 84}%`;
    el.style.top = `${10 + Math.random() * 25}%`;
    el.style.animationDelay = `${Math.random() * 0.2}s`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }
}

function getItemsForMode(mode) {
  if (mode === 'letters') {
    return lang === 'ar' ? DATA.lettersAr : DATA.lettersEn;
  }
  return DATA[mode] || [];
}

function updateLanguageUI() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langToggleBtn').textContent = lang === 'ar' ? 'EN' : 'عربي';
  document.getElementById('backHomeLabel').textContent = lang === 'ar' ? 'الرئيسية' : 'Home';
  document.getElementById('homeTitle').textContent = lang === 'ar' ? 'مرحباً يا بطل! 🌟' : 'Hello, Explorer! 🌟';
  document.getElementById('homeSubtitle').textContent =
    lang === 'ar' ? 'اختر لعبة لنبدأ المرح والتعلم' : 'Pick a game to play and learn!';
  document.getElementById('quizBtnLabel').textContent = lang === 'ar' ? 'تحدي النجوم' : 'Star Quiz';

  document.querySelectorAll('[data-ar]').forEach((el) => {
    el.textContent = el.dataset[lang];
  });

  if (currentMode) {
    renderPlayScreen();
  }
}

function openMode(mode) {
  currentMode = mode;
  quizActive = false;
  document.getElementById('quizToggleBtn').classList.remove('active');
  document.getElementById('quizBanner').classList.add('hidden');

  document.getElementById('screen-home').classList.remove('active');
  document.getElementById('screen-play').classList.add('active');
  document.getElementById('backHomeBtn').classList.remove('hidden');

  playNotes([523, 659], 0.1);
  renderPlayScreen();
}

function goHome() {
  currentMode = null;
  quizActive = false;
  document.getElementById('screen-play').classList.remove('active');
  document.getElementById('screen-home').classList.add('active');
  document.getElementById('backHomeBtn').classList.add('hidden');
  playNotes([440, 392], 0.09);
}

function renderPlayScreen() {
  const titles = {
    animals: { ar: 'الحيوانات 🦁', en: 'Animals 🦁' },
    colors: { ar: 'الألوان 🎨', en: 'Colors 🎨' },
    numbers: { ar: 'الأرقام 🔢', en: 'Numbers 🔢' },
    letters: { ar: 'الحروف 🔤', en: 'Letters 🔤' },
  };
  document.getElementById('playTitle').textContent = titles[currentMode][lang];

  const items = getItemsForMode(currentMode);
  const grid = document.getElementById('cardsGrid');

  grid.innerHTML = items
    .map((item) => {
      if (currentMode === 'animals') {
        return `
          <button class="play-card" data-item-id="${item.id}">
            <span class="play-visual">${item.emoji}</span>
            <span class="play-label">${item[lang]}</span>
            <span class="play-sub">${lang === 'ar' ? item.soundAr : item.soundEn}</span>
          </button>`;
      }
      if (currentMode === 'colors') {
        return `
          <button class="play-card" data-item-id="${item.id}">
            <span class="color-swatch" style="background:${item.hex}"></span>
            <span class="play-label">${item[lang]}</span>
          </button>`;
      }
      if (currentMode === 'numbers') {
        const displayNum = lang === 'ar' ? item.arNum : item.num;
        return `
          <button class="play-card" data-item-id="${item.id}">
            <span class="play-big-char">${displayNum}</span>
            <span class="count-dots">${item.icon.repeat(item.num)}</span>
            <span class="play-label">${item[lang]}</span>
          </button>`;
      }
      // letters
      return `
        <button class="play-card" data-item-id="${item.id}">
          <span class="play-big-char">${item.char}</span>
          <span class="play-visual" style="font-size:34px">${item.emoji}</span>
          <span class="play-label">${item.word}</span>
        </button>`;
    })
    .join('');

  grid.querySelectorAll('.play-card').forEach((card) => {
    card.addEventListener('click', () => handleCardTap(card.dataset.itemId, card));
  });

  if (quizActive) {
    pickNextQuizTarget();
  }
}

function getItemSpeechText(item) {
  if (currentMode === 'animals') return lang === 'ar' ? `${item.ar}، ${item.soundAr}` : `${item.en}, ${item.soundEn}`;
  if (currentMode === 'colors') return item[lang];
  if (currentMode === 'numbers') return item[lang];
  return `${item.char}، ${item.word}`;
}

function getItemShortName(item) {
  if (currentMode === 'letters') return `${item.char} (${item.word})`;
  return item[lang];
}

function pickNextQuizTarget() {
  const items = getItemsForMode(currentMode);
  quizTarget = items[Math.floor(Math.random() * items.length)];
  const promptText =
    lang === 'ar'
      ? `أين ${getItemShortName(quizTarget)}؟`
      : `Where is ${getItemShortName(quizTarget)}?`;
  document.getElementById('quizPrompt').textContent = promptText;
  speak(promptText);
}

function handleCardTap(itemId, cardEl) {
  const items = getItemsForMode(currentMode);
  const item = items.find((i) => i.id === itemId);
  if (!item) return;

  if (quizActive && quizTarget) {
    if (item.id === quizTarget.id) {
      cardEl.classList.add('celebrate');
      playNotes([523, 659, 784, 1046], 0.11);
      launchConfetti();
      addStar(1);
      speak(lang === 'ar' ? 'أحسنت يا بطل!' : 'Great job!');
      setTimeout(() => {
        cardEl.classList.remove('celebrate');
        if (quizActive) pickNextQuizTarget();
      }, 900);
    } else {
      cardEl.classList.add('shake');
      playNotes([220, 180], 0.12);
      setTimeout(() => cardEl.classList.remove('shake'), 380);
    }
    return;
  }

  // Free Explore Mode
  cardEl.classList.remove('celebrate');
  void cardEl.offsetWidth;
  cardEl.classList.add('celebrate');
  if (item.freq) playNotes(item.freq, 0.13);
  else playNotes([523, 659], 0.1);
  speak(getItemSpeechText(item));
  addStar(1);
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('starCount').textContent = stars;

  document.querySelectorAll('.cat-card').forEach((btn) => {
    btn.addEventListener('click', () => openMode(btn.dataset.mode));
  });

  document.getElementById('backHomeBtn').addEventListener('click', goHome);

  document.getElementById('langToggleBtn').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    updateLanguageUI();
  });

  document.getElementById('soundToggleBtn').addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    document.getElementById('soundToggleBtn').textContent = soundEnabled ? '🔊' : '🔇';
  });

  document.getElementById('quizToggleBtn').addEventListener('click', () => {
    quizActive = !quizActive;
    document.getElementById('quizToggleBtn').classList.toggle('active', quizActive);
    document.getElementById('quizBanner').classList.toggle('hidden', !quizActive);
    if (quizActive) pickNextQuizTarget();
  });

  document.getElementById('repeatQuizBtn').addEventListener('click', () => {
    if (quizTarget) speak(document.getElementById('quizPrompt').textContent);
  });

  updateLanguageUI();
});

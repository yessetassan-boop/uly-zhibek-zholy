const slides = [...document.querySelectorAll('.slide')];

/* ---------- Бүйірдегі нүктелер ---------- */
const dotsNav = document.getElementById('dots');
slides.forEach((s) => {
  const a = document.createElement('a');
  a.href = '#' + s.id;
  a.dataset.label = s.dataset.title;
  a.setAttribute('aria-label', s.dataset.title);
  dotsNav.appendChild(a);
});
const dots = [...dotsNav.children];
const menuLinks = [...document.querySelectorAll('.menu a')];

/* ---------- Ағымдағы слайд ---------- */
let current = 0;
const slideObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    current = slides.indexOf(e.target);
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    menuLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { threshold: 0.5 });
slides.forEach((s) => slideObserver.observe(s));

/* ---------- Пайда болу анимациясы ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    e.target.querySelectorAll('[data-count]').forEach(countUp);
    revealObserver.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ---------- Сандарды санау ---------- */
function countUp(el) {
  const target = +el.dataset.count;
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const start = performance.now();
  const dur = 1600;
  const fmt = (n) => n.toLocaleString('ru-RU').replace(/ /g, ' ');
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = prefix + fmt(Math.round(target * eased)) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

/* ---------- Прогресс жолағы ---------- */
const bar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
}, { passive: true });

/* ---------- Пернетақта және кликер ---------- */
function go(i) {
  const idx = Math.max(0, Math.min(slides.length - 1, i));
  slides[idx].scrollIntoView({ behavior: 'smooth' });
}
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input, textarea, button, summary')) {
    if (!['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp'].includes(e.key)) return;
  }
  if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); go(current + 1); }
  else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(current - 1); }
  else if (e.key === 'Home') { e.preventDefault(); go(0); }
  else if (e.key === 'End') { e.preventDefault(); go(slides.length - 1); }
  else if (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'а') { toggleFullscreen(); }
});

/* ---------- Толық экран ---------- */
function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
}
document.getElementById('fullscreen').addEventListener('click', toggleFullscreen);

/* ---------- Сынақ ---------- */
const questions = [
  { q: '«Жібек жолы» терминін кім ұсынды?', a: ['Фердинанд фон Рихтгофен', 'Марко Поло', 'Чжан Цянь', 'Әл-Фараби'], c: 0 },
  { q: 'Атлах (Талас) шайқасы қай жылы болды?', a: ['1219 ж.', '751 ж.', '568 ж.', '1498 ж.'], c: 1 },
  { q: 'Қожа Ахмет Ясауи кесенесі қай қалада орналасқан?', a: ['Тараз', 'Отырар', 'Түркістан', 'Сауран'], c: 2 },
  { q: '2014 жылы ЮНЕСКО тізіміне Қазақстаннан неше нысан енді?', a: ['3', '5', '12', '8'], c: 3 },
  { q: 'Әл-Фараби қай өңірде дүниеге келген?', a: ['Отырар (Фараб)', 'Самарқанд', 'Бағдат', 'Сығанақ'], c: 0 },
];
let qi = 0, score = 0;
const qText = document.getElementById('q-text');
const qAnswers = document.getElementById('q-answers');
const qNext = document.getElementById('q-next');
const qCount = document.getElementById('q-count');
const qScore = document.getElementById('q-score');

function renderQuestion() {
  const item = questions[qi];
  qCount.textContent = `${qi + 1} / ${questions.length}`;
  qScore.textContent = `Ұпай: ${score}`;
  qText.textContent = item.q;
  qAnswers.innerHTML = '';
  qNext.hidden = true;
  item.a.forEach((text, i) => {
    const b = document.createElement('button');
    b.className = 'answer';
    b.textContent = text;
    b.addEventListener('click', () => choose(i, b));
    qAnswers.appendChild(b);
  });
}

function choose(i, btn) {
  const item = questions[qi];
  const all = [...qAnswers.children];
  all.forEach((b) => (b.disabled = true));
  all[item.c].classList.add('correct');
  if (i === item.c) score++;
  else btn.classList.add('wrong');
  qScore.textContent = `Ұпай: ${score}`;
  qNext.textContent = qi === questions.length - 1 ? 'Нәтижені көру →' : 'Келесі сұрақ →';
  qNext.hidden = false;
}

qNext.addEventListener('click', () => {
  qi++;
  if (qi < questions.length) return renderQuestion();
  const msg = score === questions.length ? 'Керемет! Сіз — нағыз тарихшысыз!'
    : score >= 3 ? 'Жақсы нәтиже!' : 'Тағы бір рет көріңіз!';
  document.getElementById('quiz-box').innerHTML = `
    <div class="quiz-result">
      <p class="kicker">Нәтиже</p>
      <div class="score">${score} / ${questions.length}</div>
      <h3>${msg}</h3>
      <button class="btn small" id="q-restart">Қайта бастау ↻</button>
    </div>`;
  document.getElementById('q-restart').addEventListener('click', () => location.reload());
});

renderQuestion();

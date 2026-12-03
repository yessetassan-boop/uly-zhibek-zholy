(() => {
  'use strict';

  /* ===== Алтын түсті SVG белгішелер ===== */
  const P = (d) =>
    `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

  const ICONS = {
    camel: P('<path d="M8 50 V38 C8 32 12 30 16 30 C18 24 22 22 26 26 C28 20 33 20 35 26 C38 30 42 30 44 28 L46 20 C46 16 50 14 53 16 L56 19 L52 21 L52 30 C52 36 48 38 46 38 V50"/><path d="M14 38 V50 M40 38 V50"/>'),
    road: P('<path d="M22 58 L30 6 M42 58 L34 6"/><path d="M32 14 V20 M32 28 V34 M32 42 V50"/>'),
    sword: P('<path d="M44 8 L56 8 L56 20 L26 50"/><path d="M14 38 L26 50"/><path d="M18 46 L10 54 M14 50 L10 54"/>'),
    crown: P('<path d="M10 46 L8 18 L22 30 L32 12 L42 30 L56 18 L54 46 Z"/><path d="M10 54 H54"/>'),
    book: P('<path d="M32 16 C24 10 14 10 8 12 V52 C14 50 24 50 32 56 C40 50 50 50 56 52 V12 C50 10 40 10 32 16 Z"/><path d="M32 16 V56"/>'),
    coin: P('<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="15"/><path d="M28 26 H36 M28 32 H36 M28 38 H36"/>'),
    scroll: P('<path d="M16 10 H48 C52 10 54 14 50 16 V50 C50 54 46 56 42 56 H14 C10 56 8 50 14 48 V16 C14 12 14 10 16 10 Z"/><path d="M22 22 H42 M22 30 H42 M22 38 H36"/>'),
    city: P('<path d="M6 56 H58"/><path d="M12 56 V30 H22 V56 M42 56 V30 H52 V56"/><path d="M22 40 H42 V56"/><path d="M26 40 C26 28 38 28 38 40"/><path d="M12 30 L17 22 L22 30 M42 30 L47 22 L52 30"/>'),
    dome: P('<path d="M10 56 H54"/><path d="M14 56 V34 H50 V56"/><path d="M18 34 C18 14 46 14 46 34"/><path d="M32 16 V8"/><path d="M27 56 V44 C27 38 37 38 37 44 V56"/>'),
    tower: P('<path d="M20 56 L24 14 H40 L44 56 Z"/><path d="M22 34 H42 M23 24 H41"/><path d="M24 14 L32 6 L40 14"/>'),
    silk: P('<path d="M8 18 C20 10 30 26 42 18 C48 14 52 14 56 16"/><path d="M8 30 C20 22 30 38 42 30 C48 26 52 26 56 28"/><path d="M8 42 C20 34 30 50 42 42 C48 38 52 38 56 40"/>'),
    spice: P('<path d="M10 40 H54 C54 50 44 56 32 56 C20 56 10 50 10 40 Z"/><path d="M16 40 C18 30 26 26 32 26 C38 26 46 30 48 40"/><path d="M28 18 L30 12 M36 18 L38 10 M22 20 L20 14"/>'),
    vase: P('<path d="M24 8 H40 M26 8 V16 C16 22 14 34 18 44 C20 50 26 56 32 56 C38 56 44 50 46 44 C50 34 48 22 38 16 V8"/><path d="M20 32 H44 M22 42 H42"/>'),
    paper: P('<path d="M14 8 H40 L50 18 V56 H14 Z"/><path d="M40 8 V18 H50"/><path d="M20 28 H44 M20 36 H44 M20 44 H36"/>'),
    horse: P('<path d="M14 56 L18 36 C14 30 16 22 22 20 L30 8 L34 16 C44 16 52 22 52 34 L48 56"/><path d="M26 20 L24 30 M36 36 L36 56"/>'),
    tea: P('<path d="M10 24 H46 V38 C46 48 38 54 28 54 C18 54 10 48 10 38 Z"/><path d="M46 28 C56 28 56 40 46 40"/><path d="M20 16 C18 12 22 10 20 6 M30 16 C28 12 32 10 30 6"/>'),
    faith: P('<path d="M32 6 V58"/><path d="M14 22 C14 12 50 12 50 22 C50 30 14 34 14 44 C14 54 50 54 50 44"/>'),
    star: P('<path d="M32 6 L38 24 L56 24 L42 36 L48 54 L32 42 L16 54 L22 36 L8 24 L26 24 Z"/>'),
    gear: P('<circle cx="32" cy="32" r="9"/><path d="M32 6 V14 M32 50 V58 M6 32 H14 M50 32 H58 M14 14 L20 20 M44 44 L50 50 M14 50 L20 44 M44 20 L50 14"/><circle cx="32" cy="32" r="18"/>'),
    people: P('<circle cx="22" cy="20" r="7"/><circle cx="44" cy="20" r="7"/><path d="M8 54 C8 40 14 32 22 32 C30 32 36 40 36 54"/><path d="M30 34 C34 32 38 32 44 32 C52 32 58 40 58 54"/>'),
    shield: P('<path d="M32 6 L54 14 V30 C54 44 44 54 32 58 C20 54 10 44 10 30 V14 Z"/><path d="M32 18 V46 M20 30 H44"/>'),
    map: P('<path d="M6 14 L22 8 L42 14 L58 8 V50 L42 56 L22 50 L6 56 Z"/><path d="M22 8 V50 M42 14 V56"/>'),
    shovel: P('<path d="M44 8 L56 20"/><path d="M50 14 L28 36"/><path d="M22 30 L34 42 L24 52 C20 56 12 56 10 54 C8 52 8 44 12 40 Z"/>'),
    globe: P('<circle cx="32" cy="32" r="24"/><path d="M8 32 H56 M32 8 C24 18 24 46 32 56 M32 8 C40 18 40 46 32 56"/>'),
    scale: P('<path d="M32 8 V56 M20 56 H44 M12 18 H52"/><path d="M12 18 L6 36 H18 Z M52 18 L46 36 H58 Z"/>'),
    fort: P('<path d="M6 56 H58"/><path d="M10 56 V22 H20 V56 M44 56 V22 H54 V56"/><path d="M20 34 H44 V56"/><path d="M10 22 V16 H14 V22 M16 22 V16 H20 V22 M44 22 V16 H48 V22 M50 22 V16 H54 V22"/><path d="M27 56 V46 C27 41 37 41 37 46 V56"/>')
  };

  const icon = (name) => ICONS[name] || ICONS.star;
  const PAGE = window.PAGE || {};

  /* ===== Кезеңдер (ашылмалы карточкалар) ===== */
  const timeline = document.getElementById('timeline');
  if (timeline && PAGE.periods) {
    PAGE.periods.forEach((p, i) => {
      const card = document.createElement('article');
      card.className = 'period-card';
      card.innerHTML = `
        <button class="period-toggle" type="button" aria-expanded="false">
          <span class="period-num">${String(i + 1).padStart(2, '0')}</span>
          <span class="period-copy">
            <strong>${p.title}</strong>
            <small>${p.date}</small>
            <span>${p.short}</span>
          </span>
          <span class="period-icon">${icon(p.icon)}</span>
          <span class="period-chevron">⌄</span>
        </button>
        <div class="period-detail">${p.detail}</div>`;
      const btn = card.querySelector('.period-toggle');
      btn.addEventListener('click', () => {
        const open = card.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
      });
      timeline.appendChild(card);
    });
  }

  /* ===== Қалқымалы терезе ===== */
  const modal = document.getElementById('topicModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  let galleryIndex = 0;
  let galleryItems = [];

  function renderModalGallery() {
    const wrap = modalContent.querySelector('.modal-gallery');
    if (!wrap || !galleryItems.length) return;
    const item = galleryItems[galleryIndex];
    wrap.querySelector('img').src = item.img;
    wrap.querySelector('img').alt = item.caption;
    wrap.querySelector('.gallery-caption').textContent = item.caption;
    wrap.querySelectorAll('.gallery-dot').forEach((d, i) => d.classList.toggle('active', i === galleryIndex));
  }

  function openTopic(t) {
    galleryItems = t.gallery || [];
    galleryIndex = 0;
    modalTitle.textContent = t.title;
    const many = galleryItems.length > 1;
    modalContent.innerHTML = `
      <div class="modal-gallery">
        <div class="gallery-image-wrap">
          <img src="" alt="">
          ${many ? '<button class="gallery-arrow gallery-prev" type="button" aria-label="Алдыңғы">‹</button><button class="gallery-arrow gallery-next" type="button" aria-label="Келесі">›</button>' : ''}
        </div>
        <p class="gallery-caption"></p>
        ${many ? `<div class="gallery-dots">${galleryItems.map(() => '<button class="gallery-dot" type="button"></button>').join('')}</div>` : ''}
      </div>
      <div class="modal-text">${t.html}</div>`;
    const step = (d) => { galleryIndex = (galleryIndex + d + galleryItems.length) % galleryItems.length; renderModalGallery(); };
    modalContent.querySelector('.gallery-prev')?.addEventListener('click', () => step(-1));
    modalContent.querySelector('.gallery-next')?.addEventListener('click', () => step(1));
    modalContent.querySelectorAll('.gallery-dot').forEach((d, i) => d.addEventListener('click', () => { galleryIndex = i; renderModalGallery(); }));
    renderModalGallery();
    modal.classList.add('show');
    modal.querySelector('.modal-close').focus();
  }

  function closeModal() { modal.classList.remove('show'); }

  if (modal) {
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  }

  /* ===== Зерттеу мәзірі ===== */
  const topicList = document.getElementById('topicList');
  if (topicList && PAGE.topics) {
    PAGE.topics.forEach((t) => {
      const b = document.createElement('button');
      b.className = 'topic-button';
      b.type = 'button';
      b.innerHTML = `
        <span class="topic-icon">${icon(t.icon)}</span>
        <span class="topic-label"><strong>${t.title}</strong><small>${t.small}</small></span>
        <span class="topic-arrow">›</span>`;
      b.addEventListener('click', () => openTopic(t));
      topicList.appendChild(b);
    });
  }

  /* ===== Жәдігерлер галереясы ===== */
  const artifacts = PAGE.artifacts || [];
  const aImg = document.getElementById('artifactImage');
  const aName = document.getElementById('artifactName');
  const aDesc = document.getElementById('artifactDescription');
  const aCounter = document.getElementById('artifactCounter');
  const aDots = document.getElementById('artifactDots');
  let ai = 0;

  function renderArtifact() {
    const a = artifacts[ai];
    aImg.style.opacity = 0;
    setTimeout(() => {
      aImg.src = a.img;
      aImg.alt = a.name;
      aImg.style.opacity = 1;
    }, 150);
    aName.textContent = a.name;
    aDesc.textContent = a.desc;
    aCounter.textContent = `${String(ai + 1).padStart(2, '0')} / ${String(artifacts.length).padStart(2, '0')}`;
    [...aDots.children].forEach((d, i) => d.classList.toggle('active', i === ai));
  }

  if (aImg && artifacts.length) {
    artifacts.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'artifact-dot';
      d.type = 'button';
      d.setAttribute('aria-label', `${i + 1}-сурет`);
      d.addEventListener('click', () => { ai = i; renderArtifact(); });
      aDots.appendChild(d);
    });
    document.querySelector('.artifact-prev').addEventListener('click', () => { ai = (ai - 1 + artifacts.length) % artifacts.length; renderArtifact(); });
    document.querySelector('.artifact-next').addEventListener('click', () => { ai = (ai + 1) % artifacts.length; renderArtifact(); });
    renderArtifact();
  }

  /* ===== Пернетақта ===== */
  document.addEventListener('keydown', (e) => {
    if (modal?.classList.contains('show')) {
      if (e.key === 'Escape') closeModal();
      if (galleryItems.length > 1 && e.key === 'ArrowRight') { galleryIndex = (galleryIndex + 1) % galleryItems.length; renderModalGallery(); }
      if (galleryItems.length > 1 && e.key === 'ArrowLeft') { galleryIndex = (galleryIndex - 1 + galleryItems.length) % galleryItems.length; renderModalGallery(); }
    }
  });
})();

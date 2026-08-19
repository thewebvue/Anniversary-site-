const overlay = document.querySelector('[data-letter-overlay]');
const envelope = document.querySelector('.envelope-wrap');
const lightbox = document.querySelector('[data-lightbox-view]');
const lightboxImage = document.querySelector('[data-lightbox-image]');
const lightboxCaption = document.querySelector('[data-lightbox-caption]');
const lightboxPrev = document.querySelector('[data-lightbox-prev]');
const lightboxNext = document.querySelector('[data-lightbox-next]');
const heartButton = document.querySelector('[data-heart-button]');
const particleLayer = document.querySelector('.falling-particle-layer');
const cursorGlow = document.querySelector('.cursor-glow');

function openLetter() {
  if (!envelope || !overlay) return;

  envelope.classList.add('is-open');
  overlay.classList.add('is-visible');
  overlay.setAttribute('aria-hidden', 'false');
}

function closeLetter(keepEnvelopeOpen = false) {
  if (!overlay) return;

  overlay.classList.remove('is-visible');
  overlay.setAttribute('aria-hidden', 'true');
  if (!keepEnvelopeOpen && envelope) window.setTimeout(() => envelope.classList.remove('is-open'), 350);
}

function enterMemories() {
  closeLetter(true);
  const memories = document.querySelector('#memories');
  if (memories) {
    window.setTimeout(() => memories.scrollIntoView({ behavior: 'smooth' }), 240);
  }
}

let activeGallery = [];
let activeGalleryIndex = 0;
let activeGalleryTitle = '';

function openPhoto(trigger) {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;

  const galleryData = trigger.dataset.gallery ? JSON.parse(trigger.dataset.gallery) : [trigger.dataset.full];
  const img = trigger.querySelector('img');

  activeGallery = galleryData;
  activeGalleryIndex = 0;
  activeGalleryTitle = trigger.dataset.caption || 'Our story';

  lightboxImage.src = galleryData[0];
  lightboxImage.alt = img ? img.alt : '';
  lightboxCaption.textContent = `${activeGalleryTitle} • ${activeGalleryIndex + 1}/${galleryData.length}`;

  lightbox.classList.add('is-visible');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closePhoto() {
  if (!lightbox || !lightboxImage) return;

  lightbox.classList.remove('is-visible');
  lightbox.setAttribute('aria-hidden', 'true');
  window.setTimeout(() => { lightboxImage.src = ''; activeGallery = []; activeGalleryIndex = 0; }, 300);
}

function goLightbox(direction) {
  if (!activeGallery.length || !lightboxImage || !lightboxCaption) return;

  activeGalleryIndex = (activeGalleryIndex + direction + activeGallery.length) % activeGallery.length;
  lightboxImage.src = activeGallery[activeGalleryIndex];
  lightboxCaption.textContent = `${activeGalleryTitle} • ${activeGalleryIndex + 1}/${activeGallery.length}`;
}

function setupFallingParticles() {
  if (!particleLayer) return;

  const isMobile = window.innerWidth <= 560;
  const classes = ['leaf-particle', 'petal-particle', 'feather-particle', 'spark-particle'];
  const particleCount = isMobile ? 12 : 28;

  if (isMobile) {
    particleLayer.style.opacity = '0.8';
  }

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement('span');
    const type = classes[i % classes.length];
    const size = 10 + Math.round(Math.random() * 14);

    particle.className = `falling-particle ${type}`;
    particle.style.setProperty('--size', `${isMobile ? size * 0.85 : size}px`);
    particle.style.setProperty('--height', `${(isMobile ? size * 0.85 : size) * 0.82}px`);
    particle.style.setProperty('--opacity', `${(isMobile ? 0.45 : 0.55) + Math.random() * (isMobile ? 0.22 : 0.42)}`);
    particle.style.setProperty('--duration', `${isMobile ? 7 + Math.random() * 4 : 4 + Math.random() * 4.2}s`);
    particle.style.setProperty('--delay', `${-2 - Math.random() * 4}s`);
    particle.style.setProperty('--sway-duration', `${isMobile ? 4 + Math.random() * 4 : 2 + Math.random() * 4}s`);
    particle.style.setProperty('--start-rotate', `${-40 + Math.random() * 80}deg`);
    particle.style.setProperty('--end-rotate', `${-60 + Math.random() * 120}deg`);
    particle.style.setProperty('--drift', `${-120 + Math.random() * 240}px`);
    particle.style.left = `${Math.random() * 100}%`;

    particleLayer.appendChild(particle);
  }
}

function setupCursorGlow() {
  if (!cursorGlow) return;
  if (window.innerWidth <= 700) {
    cursorGlow.style.display = 'none';
    return;
  }

  window.addEventListener('mousemove', (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

function setupScrollReveal() {
  const revealTargets = document.querySelectorAll('.memory-entry, .chapter-card, .romance-card, .media-section, .video-wrapper');

  revealTargets.forEach((target) => {
    target.classList.add('scroll-reveal');
  });

  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach((target) => target.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.14 });

  revealTargets.forEach((target) => observer.observe(target));
}

let heartClickCount = 0;
const heartHelp = document.querySelector('[data-heart-help]');

if (heartButton) {
  heartButton.addEventListener('click', () => {
    heartClickCount += 1;
    heartButton.classList.add('is-pressed');

    if (heartHelp) {
      heartHelp.textContent = 'click three time\'s';
      heartHelp.classList.remove('is-hidden');
    }

    if (heartClickCount < 3) {
      heartButton.setAttribute('aria-label', `Love burst ${heartClickCount}/3`);
      return;
    }

    heartButton.classList.add('heart-burst');
    heartButton.setAttribute('aria-label', 'Love burst unlocked');
    const heartIcon = heartButton.querySelector('.heart-icon');
    if (heartIcon) heartIcon.textContent = '✧';

    if (heartHelp) {
      heartHelp.textContent = 'the little universe opened';
      heartHelp.classList.add('is-hidden');
    }

    const burstGallery = ['memory-coast.svg', 'memory-paris.svg', 'memory-road.svg'];

    activeGallery = burstGallery;
    activeGalleryIndex = 0;
    activeGalleryTitle = 'The little universe of us';

    if (lightboxImage) lightboxImage.src = burstGallery[0];
    if (lightboxImage) lightboxImage.alt = 'A little universe of us';
    if (lightboxCaption) lightboxCaption.textContent = `${activeGalleryTitle} • ${activeGalleryIndex + 1}/${burstGallery.length}`;
    if (lightbox) {
      lightbox.classList.add('is-visible');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    window.setTimeout(() => {
      heartButton.classList.remove('heart-burst');
      if (heartHelp) {
        heartHelp.textContent = 'click three time\'s';
        heartHelp.classList.remove('is-hidden');
      }
    }, 900);

    heartClickCount = 0;
  });
}

document.querySelectorAll('[data-open-letter]').forEach((trigger) => trigger.addEventListener('click', openLetter));
const closeLetterButton = document.querySelector('[data-close-letter]');
if (closeLetterButton) closeLetterButton.addEventListener('click', () => closeLetter());
const enterMemoriesButton = document.querySelector('[data-enter-memories]');
if (enterMemoriesButton) enterMemoriesButton.addEventListener('click', enterMemories);
if (overlay) overlay.addEventListener('click', (event) => { if (event.target === overlay) closeLetter(); });
document.querySelectorAll('[data-lightbox]').forEach((trigger) => trigger.addEventListener('click', () => openPhoto(trigger)));
const closeLightboxButton = document.querySelector('[data-close-lightbox]');
if (closeLightboxButton) closeLightboxButton.addEventListener('click', closePhoto);
if (lightboxPrev) lightboxPrev.addEventListener('click', (event) => { event.stopPropagation(); goLightbox(-1); });
if (lightboxNext) lightboxNext.addEventListener('click', (event) => { event.stopPropagation(); goLightbox(1); });
if (lightbox) lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closePhoto(); });
const noteToggle = document.querySelector('[data-note-toggle]');
if (noteToggle) noteToggle.addEventListener('click', (event) => {
  const button = event.currentTarget;
  const note = document.querySelector('[data-hidden-note]');
  if (!note) return;

  const isVisible = note.classList.toggle('is-visible');
  button.setAttribute('aria-expanded', String(isVisible));
  const sign = button.querySelector('span');
  if (sign) sign.textContent = isVisible ? '−' : '+';
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (lightbox && lightbox.classList.contains('is-visible')) closePhoto();
    else if (overlay && overlay.classList.contains('is-visible')) closeLetter();
  } else if (event.key === 'ArrowLeft' && lightbox && lightbox.classList.contains('is-visible')) {
    goLightbox(-1);
  } else if (event.key === 'ArrowRight' && lightbox && lightbox.classList.contains('is-visible')) {
    goLightbox(1);
  }
});

// Vinyl Player Logic
const audioElement = document.getElementById('audio-element');
const playPauseBtn = document.getElementById('play-pause-btn');
const playIcon = document.getElementById('play-icon');
const vinylRecord = document.getElementById('vinyl-record');
const seekSlider = document.getElementById('seek-slider');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

if (playPauseBtn && audioElement) {
  playPauseBtn.addEventListener('click', () => {
    if (audioElement.paused) {
      audioElement.play();
      if (playIcon) playIcon.textContent = '❚❚';
      if (vinylRecord) vinylRecord.classList.add('is-playing');
    } else {
      audioElement.pause();
      if (playIcon) playIcon.textContent = '▶';
      if (vinylRecord) vinylRecord.classList.remove('is-playing');
    }
  });
}

audioElement && audioElement.addEventListener('loadedmetadata', () => {
  if (durationEl) durationEl.textContent = formatTime(audioElement.duration);
  if (seekSlider) seekSlider.max = audioElement.duration;
});

audioElement && audioElement.addEventListener('timeupdate', () => {
  if (seekSlider) seekSlider.value = audioElement.currentTime;
  if (currentTimeEl) currentTimeEl.textContent = formatTime(audioElement.currentTime);
});

if (seekSlider && audioElement) {
  seekSlider.addEventListener('input', () => {
    audioElement.currentTime = seekSlider.value;
  });
}

audioElement && audioElement.addEventListener('ended', () => {
  if (playIcon) playIcon.textContent = '▶';
  if (vinylRecord) vinylRecord.classList.remove('is-playing');
});

// --- Category Filtering Logic ---
const filterButtons = document.querySelectorAll('[data-filter]');
const memoryEntries = document.querySelectorAll('.memory-entry');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const selectedCategory = btn.dataset.filter;

    memoryEntries.forEach((entry) => {
      const entryCategory = entry.dataset.category;
      if (selectedCategory === 'all' || entryCategory === selectedCategory) {
        entry.classList.remove('hide');
      } else {
        entry.classList.add('hide');
      }
    });
  });
});

setupFallingParticles();
setupCursorGlow();
setupScrollReveal();



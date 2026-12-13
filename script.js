const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Menü öffnen' : 'Menü schliessen');
    mainNav.classList.toggle('open', !isOpen);
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Menü öffnen');
      mainNav.classList.remove('open');
    });
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Filter the real gallery contributions.
const archiveFilters = document.querySelectorAll('.archive-filter');
const archiveCards = document.querySelectorAll('.archive-card');
const archiveResults = document.querySelector('#archive-results');

if (archiveFilters.length && archiveCards.length) {
  const total = archiveCards.length;
  const updateResults = (count) => {
    if (archiveResults) archiveResults.textContent = `${count} ${count === 1 ? 'Beitrag' : 'Beiträge'}`;
  };

  archiveFilters.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter || 'all';
      let visible = 0;

      archiveFilters.forEach((filter) => {
        filter.setAttribute('aria-pressed', String(filter === button));
      });

      archiveCards.forEach((card) => {
        const matches = selected === 'all' || card.dataset.category === selected;
        card.hidden = !matches;
        if (matches) visible += 1;
      });

      updateResults(visible);
    });
  });

  updateResults(total);
}

// Accessible image lightbox. Videos remain playable directly in their cards.
const lightbox = document.querySelector('#archive-lightbox');
const lightboxImage = lightbox?.querySelector('img');
const lightboxCaption = lightbox?.querySelector('figcaption');
const lightboxClose = lightbox?.querySelector('.lightbox-close');
let lastFocusedElement = null;

function closeLightbox() {
  if (!lightbox || !lightbox.open) return;
  lightbox.close();
  if (lastFocusedElement) lastFocusedElement.focus();
}

if (lightbox && lightboxImage && lightboxCaption) {
  document.querySelectorAll('[data-full]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      lastFocusedElement = trigger;
      lightboxImage.src = trigger.dataset.full;
      lightboxImage.alt = trigger.querySelector('img')?.alt || trigger.dataset.caption || 'Galeriebild';
      lightboxCaption.textContent = trigger.dataset.caption || '';
      lightbox.showModal();
      lightboxClose?.focus();
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox.addEventListener('close', () => {
    lightboxImage.removeAttribute('src');
  });
}

// The chameleon occasionally peeks in from a random side, unless reduced motion is preferred.
const chameleonPeek = document.querySelector('.chameleon-peek');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (chameleonPeek && !prefersReducedMotion) {
  let previousSide = null;
  let peekTimer;
  let hideTimer;
  const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const scheduleNextPeek = (delay = randomBetween(16000, 26000)) => {
    window.clearTimeout(peekTimer);
    peekTimer = window.setTimeout(showChameleon, delay);
  };

  function showChameleon() {
    const side = previousSide ? (previousSide === 'left' ? 'right' : 'left') : (Math.random() < 0.5 ? 'left' : 'right');
    previousSide = side;
    chameleonPeek.classList.add('reset-position');
    chameleonPeek.classList.remove('is-peeking', 'from-left', 'from-right');
    chameleonPeek.classList.add(`from-${side}`);

    const mascotHeight = chameleonPeek.getBoundingClientRect().height || 170;
    const minTop = Math.min(90, Math.max(24, window.innerHeight * 0.16));
    const maxTop = Math.max(minTop, window.innerHeight - mascotHeight - 28);
    chameleonPeek.style.top = `${randomBetween(minTop, maxTop)}px`;

    void chameleonPeek.offsetWidth;
    window.requestAnimationFrame(() => {
      chameleonPeek.classList.remove('reset-position');
      window.requestAnimationFrame(() => chameleonPeek.classList.add('is-peeking'));
    });

    hideTimer = window.setTimeout(() => {
      chameleonPeek.classList.remove('is-peeking');
      scheduleNextPeek(randomBetween(16000, 26000));
    }, randomBetween(3200, 4600));
  }

  scheduleNextPeek(randomBetween(9000, 14000));
  window.addEventListener('pagehide', () => {
    window.clearTimeout(peekTimer);
    window.clearTimeout(hideTimer);
  }, { once: true });
}


// Muted looping previews behave like lightweight GIFs. Only videos near the viewport play.
const previewVideos = [...document.querySelectorAll('.archive-video-preview')];
let activePreviewVideo = null;

function playPreview(video) {
  if (!video) return;
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  const result = video.play();
  if (result && typeof result.catch === 'function') result.catch(() => {});
}

if ('IntersectionObserver' in window) {
  const previewObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting && !video.closest('.archive-card')?.hidden && !video.paused) return;
      if (entry.isIntersecting && !video.closest('.archive-card')?.hidden) playPreview(video);
      else video.pause();
    });
  }, { threshold: 0.15, rootMargin: '120px 0px' });
  previewVideos.forEach((video) => previewObserver.observe(video));
} else {
  previewVideos.forEach(playPreview);
}

// A click explicitly enables audio and opens the video in a full-viewport player.
const videoDialog = document.querySelector('#video-lightbox');
const videoPlayer = document.querySelector('#video-lightbox-player');
const videoDialogTitle = document.querySelector('#video-lightbox-title');
const videoDialogClose = videoDialog?.querySelector('.video-lightbox-close');

function closeVideoDialog() {
  if (!videoDialog?.open) return;
  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  videoDialog.close();
}

document.querySelectorAll('.archive-video-button').forEach((button) => {
  button.addEventListener('click', () => {
    if (!videoDialog || !videoPlayer) return;
    activePreviewVideo = button.querySelector('.archive-video-preview');
    activePreviewVideo?.pause();

    videoPlayer.src = button.dataset.video;
    videoPlayer.muted = false;
    videoPlayer.defaultMuted = false;
    videoPlayer.volume = 1;
    videoPlayer.controls = true;
    videoDialogTitle.textContent = button.dataset.videoTitle || 'Smart Talk Video';
    videoDialog.showModal();

    // The dialog itself becomes the fullscreen surface; the CSS modal remains full-viewport as fallback.
    if (typeof videoDialog.requestFullscreen === 'function') {
      const fullscreenRequest = videoDialog.requestFullscreen();
      if (fullscreenRequest && typeof fullscreenRequest.catch === 'function') fullscreenRequest.catch(() => {});
    }
    const playback = videoPlayer.play();
    if (playback && typeof playback.catch === 'function') playback.catch(() => {});
  });
});

videoDialogClose?.addEventListener('click', closeVideoDialog);
videoDialog?.addEventListener('click', (event) => {
  if (event.target === videoDialog) closeVideoDialog();
});
videoDialog?.addEventListener('close', () => {
  videoPlayer?.pause();
  if (videoPlayer) {
    videoPlayer.removeAttribute('src');
    videoPlayer.load();
  }
  if (activePreviewVideo) {
    activePreviewVideo.muted = true;
    activePreviewVideo.defaultMuted = true;
    const rect = activePreviewVideo.getBoundingClientRect();
    const onScreen = rect.bottom > 0 && rect.top < window.innerHeight && !activePreviewVideo.closest('.archive-card')?.hidden;
    if (onScreen) playPreview(activePreviewVideo);
    activePreviewVideo = null;
  }
});

document.addEventListener('fullscreenchange', () => {
  // If the visitor exits fullscreen with Esc, close the video dialog as well.
  if (videoDialog?.open && !document.fullscreenElement) videoDialog.close();
});

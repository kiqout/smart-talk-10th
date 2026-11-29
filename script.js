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

const copyButton = document.querySelector('#copy-checklist');
const copyFeedback = document.querySelector('#copy-feedback');
const checklistText = [
  'Mein Beitrag für 10 Jahre Smart Talk',
  'Foto meines Chamäleons',
  'Name',
  'Seit wann ich die Smart Talk Schule besuche',
  'Optional: kurzer Text, Geschichte, Hobby, Dank oder Portraitfoto'
].join('\n');

if (copyButton && copyFeedback) {
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(checklistText);
      copyFeedback.textContent = 'Checkliste wurde kopiert.';
    } catch (error) {
      const temporaryArea = document.createElement('textarea');
      temporaryArea.value = checklistText;
      temporaryArea.setAttribute('readonly', '');
      temporaryArea.style.position = 'absolute';
      temporaryArea.style.left = '-9999px';
      document.body.appendChild(temporaryArea);
      temporaryArea.select();
      const copied = document.execCommand('copy');
      temporaryArea.remove();
      copyFeedback.textContent = copied ? 'Checkliste wurde kopiert.' : 'Kopieren nicht möglich – bitte die Angaben manuell übernehmen.';
    }
  });
}

// The chameleon occasionally peeks in from a random side, then quietly hides again.
const chameleonPeek = document.querySelector('.chameleon-peek');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (chameleonPeek && !prefersReducedMotion) {
  let previousSide = null;
  let peekTimer;
  let hideTimer;

  const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const scheduleNextPeek = (delay = randomBetween(14000, 24000)) => {
    window.clearTimeout(peekTimer);
    peekTimer = window.setTimeout(showChameleon, delay);
  };

  function showChameleon() {
    // Avoid repeating the same side twice in a row so it feels less predictable.
    const side = previousSide
      ? (previousSide === 'left' ? 'right' : 'left')
      : (Math.random() < 0.5 ? 'left' : 'right');
    previousSide = side;

    // Snap to the new hidden edge without animating across the whole screen.
    chameleonPeek.classList.add('reset-position');
    chameleonPeek.classList.remove('is-peeking', 'from-left', 'from-right');
    chameleonPeek.classList.add(`from-${side}`);

    // Change its height slightly on each visit, while keeping it inside the viewport.
    const mascotHeight = chameleonPeek.getBoundingClientRect().height || 170;
    const minTop = Math.min(90, Math.max(24, window.innerHeight * 0.16));
    const maxTop = Math.max(minTop, window.innerHeight - mascotHeight - 28);
    chameleonPeek.style.top = `${randomBetween(minTop, maxTop)}px`;

    // Re-enable transitions only after the off-screen starting position is applied.
    void chameleonPeek.offsetWidth;
    window.requestAnimationFrame(() => {
      chameleonPeek.classList.remove('reset-position');
      window.requestAnimationFrame(() => chameleonPeek.classList.add('is-peeking'));
    });

    // Let it look around for a moment before slowly slipping away.
    hideTimer = window.setTimeout(() => {
      chameleonPeek.classList.remove('is-peeking');
      scheduleNextPeek(randomBetween(14000, 24000));
    }, randomBetween(3200, 4700));
  }

  // The first appearance is delayed too, so the page does not feel busy on load.
  scheduleNextPeek(randomBetween(7000, 12000));

  window.addEventListener('pagehide', () => {
    window.clearTimeout(peekTimer);
    window.clearTimeout(hideTimer);
  }, { once: true });
}

// Gallery filters are used on the creative gifts prototype page.
const galleryFilters = document.querySelectorAll('.gallery-filter');
const galleryCards = document.querySelectorAll('.gallery-card');

if (galleryFilters.length && galleryCards.length) {
  galleryFilters.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.dataset.filter || 'all';

      galleryFilters.forEach((filterButton) => {
        filterButton.setAttribute('aria-pressed', String(filterButton === button));
      });

      galleryCards.forEach((card) => {
        const matches = selectedFilter === 'all' || card.dataset.category === selectedFilter;
        card.hidden = !matches;
      });
    });
  });
}

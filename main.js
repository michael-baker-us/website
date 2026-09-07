// Content and anchor navigation remain available without JavaScript.
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const nav = document.querySelector('.nav');
const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const sections = sectionLinks.map(link => document.getElementById(link.hash.slice(1)));

function updateNavigation() {
  const offset = nav.getBoundingClientRect().height + 22;
  document.documentElement.style.setProperty('--nav-offset', `${offset}px`);
  let activeIndex = -1;
  sections.forEach((section, index) => {
    if (section && section.getBoundingClientRect().top <= offset + 2) activeIndex = index;
  });
  if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
    activeIndex = sections.length - 1;
  }
  sectionLinks.forEach((link, index) => {
    if (index === activeIndex) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

if (nav) {
  let scheduled = false;
  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      updateNavigation();
      scheduled = false;
    });
  };
  addEventListener('scroll', scheduleUpdate, { passive: true });
  addEventListener('resize', scheduleUpdate);
  updateNavigation();
}

const copyButton = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
if (copyButton && copyStatus && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      copyStatus.textContent = 'Email copied.';
    } catch {
      copyStatus.textContent = 'Couldn’t copy. Select the email address above to copy it manually.';
    }
  });
}

// Keep a readable static tagline when motion is reduced or JavaScript is absent.
const typed = document.getElementById('typed');
const tickerToggle = document.getElementById('toggle-ticker');
if (typed && tickerToggle) {
  const lines = [
    'fixing the pipeline nobody owns',
    'landing the migration everyone avoids',
    'deleting toil, one internal tool at a time',
  ];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let line = 0;
  let character = lines[0].length;
  let deleting = true;
  let paused = false;
  let timer;

  function tick() {
    if (paused || motion.matches || document.hidden) return;
    character += deleting ? -1 : 1;
    typed.textContent = lines[line].slice(0, character);
    let delay = deleting ? 24 : 55;
    if (character === 0) {
      line = (line + 1) % lines.length;
      deleting = false;
      delay = 350;
    } else if (character === lines[line].length) {
      deleting = true;
      delay = 2800;
    }
    timer = setTimeout(tick, delay);
  }

  function syncTicker() {
    clearTimeout(timer);
    tickerToggle.hidden = motion.matches;
    tickerToggle.textContent = paused ? 'Resume animation' : 'Pause animation';
    tickerToggle.setAttribute('aria-pressed', String(paused));
    if (motion.matches) {
      line = 0;
      character = lines[0].length;
      deleting = true;
      typed.textContent = lines[0];
    } else if (!paused && !document.hidden) {
      timer = setTimeout(tick, 2800);
    }
  }

  tickerToggle.addEventListener('click', () => {
    paused = !paused;
    syncTicker();
  });
  motion.addEventListener('change', syncTicker);
  document.addEventListener('visibilitychange', syncTicker);
  syncTicker();
}

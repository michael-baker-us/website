const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const theme = document.querySelector('#night');
function setNight(enabled) {
  document.documentElement.classList.toggle('night',enabled);
  theme.setAttribute('aria-pressed',String(enabled));
  theme.title = enabled ? 'Switch to day' : 'Switch to night';
  window.drawBoston?.();
}
theme.hidden = false;
try { setNight(localStorage.getItem('boston-night') === 'true'); } catch {}
theme.addEventListener('click', () => {
  const enabled = !document.documentElement.classList.contains('night');
  setNight(enabled);
  try { localStorage.setItem('boston-night', String(enabled)); } catch {}
});

const bostonTime = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York'
});
function tick() {
  document.querySelector('#clock').textContent = bostonTime.format(new Date());
}
if (document.querySelector('#clock')) {
  tick();
  setInterval(tick, 10000);
}

const links = [...document.querySelectorAll('nav a[href^="#"]')];
function markSection() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  // On tall screens, several final sections can share the last scroll position.
  const destination = links.find(link => link.hash === location.hash &&
    document.querySelector(link.hash).getBoundingClientRect().top >= 0);
  const active = bottom ? (destination || links.at(-1)) : links.findLast(link =>
    document.querySelector(link.hash).getBoundingClientRect().top <= document.querySelector('header').offsetHeight + 18
  );
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll',markSection,{ passive: true });
addEventListener('resize',markSection);
addEventListener('hashchange',markSection);
markSection();

const copy = document.querySelector('#copy');
if (copy && navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.previousElementSibling.href.slice(7));
      copy.nextElementSibling.textContent = 'Email copied.';
    } catch {
      copy.nextElementSibling.textContent = 'Select the address to copy it.';
    }
  });
}

// Use the real links as the source of the quick navigation menu.
const jump = document.querySelector('#jump');
const dialog = document.querySelector('dialog');
const search = document.querySelector('#search');
const results = document.querySelector('#results');
const empty = document.querySelector('#empty');
const destinations = document.querySelectorAll('.card a, .list a, nav a, .resume, .bottom a, .resume-actions a, .resume-links a');
const entries = Array.from(destinations, link => {
  const name = link.getAttribute('aria-label') || (link.querySelector('b') || link).textContent;
  const text = (name + ' ' + (link.closest('article') || link).textContent).toLowerCase();
  return { name: name.replace(/[↗↑]/g,'').trim(), text, href: link.getAttribute('href') };
});
function filterLinks() {
  const query = search.value.toLowerCase().trim();
  results.replaceChildren();
  for (const entry of entries) {
    if (!entry.text.includes(query)) continue;
    const item = document.createElement('a');
    item.href = entry.href;
    item.textContent = entry.name;
    results.append(item);
  }
  empty.hidden = results.childElementCount > 0;
}
function openMenu() {
  search.value = '';
  filterLinks();
  dialog.showModal();
}
if (dialog.showModal) {
  jump.hidden = false;
  if (!navigator.platform.startsWith('Mac')) jump.querySelector('kbd').textContent = 'Ctrl K';
  jump.addEventListener('click',openMenu);
  document.addEventListener('keydown',event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) dialog.close();
      else openMenu();
    }
  });
  search.addEventListener('input',filterLinks);
  results.addEventListener('click',event => {
    if (event.target.closest('a')) dialog.close();
  });
  dialog.addEventListener('keydown',event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
      return;
    }
    if (event.target === search && event.key === 'Enter') {
      event.preventDefault();
      results.firstElementChild?.click();
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const down = event.key === 'ArrowDown';
      const next = down ? event.target.nextElementSibling : event.target.previousElementSibling;
      if (event.target.parentElement === results) (next || search).focus();
      else (down ? results.firstElementChild : results.lastElementChild)?.focus();
    }
  });
}

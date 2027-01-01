const primary = document.querySelector('#primary');
const menu = document.querySelector('#menu');
const utilities = document.querySelector('.utilities');
const compact = matchMedia('(max-width: 820px)');
const contents = document.querySelector('.contents');
const currentLabel = contents?.querySelector('.current-label');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}
function arrangeHeader() {
  setMenu(false);
  // Keep keyboard order in sync with the visible controls.
  if (compact.matches) menu.before(utilities);
  else primary.after(utilities);
  if (contents) contents.open = !compact.matches;
}
if (contents) {
  // On small screens the section list opens over the timeline.
  contents.addEventListener('click', event => {
    if (compact.matches && event.target.closest('a')) contents.open = false;
  });
  contents.addEventListener('keydown', event => {
    if (compact.matches && event.key === 'Escape') {
      contents.open = false;
      contents.querySelector('summary').focus();
    }
  });
  contents.addEventListener('toggle', () => {
    if (compact.matches && contents.open &&
        contents.querySelector('nav').getBoundingClientRect().bottom > innerHeight) {
      contents.scrollIntoView({block: 'start'});
    }
  });
}
menu.hidden = false;
arrangeHeader();
compact.addEventListener('change', arrangeHeader);
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
function dismissMenu(event) {
  if (compact.matches && contents?.open && !contents.contains(event.target)) contents.open = false;
  if (!menu.contains(event.target) && !primary.contains(event.target)) setMenu(false);
}
document.addEventListener('focusin', dismissMenu);
document.addEventListener('pointerdown', dismissMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
primary.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});

// Native fragment links handle scrolling, deep links and browser history.
const localLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = localLinks.map(link => ({
  link,
  section: document.getElementById(link.hash.slice(1))
}));
const page = primary.querySelector('[href="#top"]');
const contact = primary.querySelector('[href="#contact"]');

// Space the stops back from the footer so About never lands before Work on tall screens.
const endSections = [...document.querySelectorAll('#projects, #work, #about, .history .role, .history .qualification')].reverse();
function spaceFinalLinks() {
  const header = document.querySelector('header').offsetHeight;
  const footerTop = document.querySelector('footer').getBoundingClientRect().top;
  endSections.forEach((section, index) => {
    const remaining = footerTop - section.getBoundingClientRect().top;
    const margin = innerHeight - remaining - header - 12 + index * 120;
    section.style.scrollMarginTop = margin > 0 ? 'max(var(--section-offset, 0px), ' + margin + 'px)' : '';
  });
}
spaceFinalLinks();
new ResizeObserver(spaceFinalLinks).observe(document.body);
addEventListener('resize', spaceFinalLinks);

function markSection() {
  const header = primary.closest('header').offsetHeight;
  const offset = header + 20 +
    (contents && compact.matches ? contents.offsetHeight + 6 : 0);
  const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1;
  const target = document.getElementById(location.hash.slice(1));
  // Only retain the fragment at the bottom if it can't reach its own scroll stop.
  const selected = atEnd && target &&
    target.getBoundingClientRect().top >= header + 11 + parseFloat(getComputedStyle(target).scrollMarginTop)
    ? sections.find(({section}) => section !== document.body && section.contains(target))
    : null;
  const current = selected?.link || (atEnd ? contact : sections.findLast(({section}) => {
    const threshold = section.style.scrollMarginTop
      ? header + 20 + parseFloat(getComputedStyle(section).scrollMarginTop)
      : offset;
    // WebKit can restore a history entry one sticky header above its anchor.
    return section.getBoundingClientRect().top <= threshold + (section === target ? header : 0);
  })?.link);
  if (currentLabel) {
    const text = contents.contains(current) ? current.textContent : '';
    if (currentLabel.textContent !== text) currentLabel.textContent = text;
  }
  for (const link of localLinks) {
    const active = link === current || (link === page && !primary.contains(current));
    if (active && !link.hasAttribute('aria-current')) {
      link.setAttribute('aria-current', link === page ? 'page' : 'location');
    } else if (!active && link.hasAttribute('aria-current')) {
      link.removeAttribute('aria-current');
    }
  }
}
addEventListener('scroll', markSection, {passive: true});
addEventListener('resize', markSection);
addEventListener('hashchange', markSection);
// Use the final responsive layout for a fresh fragment, never a history restore.
addEventListener('pagereveal', () => {
  if (location.hash && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    spaceFinalLinks();
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }
}, { once: true });
// Keep navigation and the live sky out of the animation, even on a fast reversal.
addEventListener('pagereveal', event => {
  markSection();
  if (!event.viewTransition || document.documentElement.classList.contains('paused')) return;

  const content = scrollY < 1
    ? document.querySelector('.intro')
    : document.querySelector(':target')?.closest('main > .block, footer');
  content?.animate([
    { opacity: .88, transform: 'translateY(4px)' },
    { opacity: 1, transform: 'none' }
  ], { duration: 180, easing: 'ease-out' });
});
addEventListener('pageshow', () => {
  setMenu(false);
  markSection();
  requestAnimationFrame(() => document.documentElement.classList.add('ready'));
});
addEventListener('pagehide', () => document.documentElement.classList.remove('ready'));
document.addEventListener('toggle', markSection, true);
markSection();

const copy = document.querySelector('#copy');
if (copy && navigator.clipboard?.writeText) {
  copy.hidden = false;
  let clearFeedback;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.previousElementSibling.href.slice(7));
      copy.nextElementSibling.textContent = 'Email copied.';
    } catch {
      copy.nextElementSibling.textContent = 'Select the address to copy it.';
    }
    clearTimeout(clearFeedback);
    clearFeedback = setTimeout(() => { copy.nextElementSibling.textContent = ''; }, 2500);
  });
}

// Both pages expose the same search destinations, even when opened from disk.
const jump = document.querySelector('#jump');
const dialog = document.querySelector('dialog');
const search = document.querySelector('#search');
const results = document.querySelector('#results');
const matches = document.querySelector('#matches');
const home = contents ? 'index.html' : '';
const resume = contents ? '' : 'resume.html';
const entries = [
  ...Array.from(primary.querySelectorAll('a'), link =>
    [link.textContent.trim(), link.getAttribute('href'), 'Site']),
  ['Postie', home+'#postie', 'Project', 'API HTTP client YAML'],
  ['Lightkeeper', home+'#lightkeeper', 'Project', 'macOS menu bar app CLI local development Git changes ports processes server schedules'],
  ['Snowshift', home+'#snowshift', 'Project', 'Three.js Blender tech demo WebGPU rendering simulation art styles downhill skiing snowboard snowmobile mountains'],
  ['Gridlock', home+'#gridlock', 'Project', 'traffic strategy game Godot World Tour map rush hour Golden Gate Bridge San Francisco Market Corner'],
  ['Pixel Lab', home+'#pixel-lab', 'Project', 'pixel-lab Phaser TypeScript pixel art 2D game sandbox mechanics combat movement riding gliding fishing sailing horse horseback gallop paddock horseshoe lake island'],
  ['Download resume', 'Michael-Baker-Resume.pdf', 'PDF'],
  ['Career path', resume+'#experience', 'Resume', 'LSEG Acadia jobs history'],
  ['Engineering Delivery Manager', resume+'#delivery', 'Resume', 'Acadia applications risk workflow agreements data GitLab CI/CD shared UI library LSEG Workspace components layouts workflows app shells Post Trade Solutions React TypeScript unit test coverage core infrastructure Identity Server custom identity provider IdP authentication Event Bus messaging microservices Client Admin configuration organizations users permissions security SBOM vulnerability migrations'],
  ['AI-assisted development', resume+'#ai-development', 'Resume', 'acadia-context GitHub Copilot extension LSEG Model Context Protocol MCP server Jira repositories services dependencies deployments agent skills'],
  ['Cadence UI library', resume+'#cadence', 'Resume', 'Acadia shared layouts workflows LSEG Workspace components React TypeScript'],
  ['Merlin and production support', resume+'#merlin', 'Resume', 'B3 Monitor JVM MongoDB logging service health DB Explorer database access approvals permissions time-limited API debugging troubleshooting'],
  ['Technical Product Manager', resume+'#product', 'Resume', 'Technical Product Manager II TPM offshore engineering teams development capacity Post Trade Solutions PTS roadmap monitoring Merlin Jira Acadia LSEG acquisition'],
  ['QA Manager', resume+'#qa-manager', 'Resume', 'quality assurance technical leadership system integrations testing automation AcadiaSoft Quaternion acquisition risk suite IM Risk Generator IMRG Pricer initial margin releases'],
  ['Intern to Senior QA Analyst', resume+'#qa-analyst', 'Resume', 'quality assurance AcadiaSoft TriOptima Postman API testing test automation release management core infrastructure custom identity provider IdP workflow agreements risk data'],
  ['Technical skills', resume+'#technologies', 'Resume', 'technologies tools stack GitLab CI/CD GitHub Actions Jenkins JFrog Artifactory SonarQube Trivy Semgrep AWS Docker Kubernetes Terraform Ansible Prometheus Elasticsearch Kibana Python Bash SQL TypeScript JavaScript React MongoDB Postman AI GitHub Copilot Claude Code OpenAI Codex'],
  ['Education', resume+'#education', 'Resume', 'degree economics Bridgewater State University'],
  ['Try Postie', 'https://michael-baker-us.github.io/postie/', 'Demo'],
  ['Lightkeeper quick start', 'https://github.com/michael-baker-us/lightkeeper#quick-start', 'Guide'],
  ['Try Snowshift', 'https://michael-baker-us.github.io/snowshift/', 'Demo'],
  ['Play Gridlock', 'https://michael-baker-us.github.io/gridlock/', 'Game'],
  ['Play Pixel Lab', 'https://michael-baker-us.github.io/pixel-lab/', 'Game'],
  ...Array.from(document.querySelectorAll('.bottom a[href^="https:"]'), link =>
    [link.textContent.replace(' ↗',''), link.href, 'Profile'])
];
function filterLinks() {
  const words = search.value.toLowerCase().trim().split(/\s+/);
  results.replaceChildren();
  for (const [name, href, category, keywords = ''] of entries) {
    const text = [name, category, keywords].join(' ').toLowerCase();
    if (!words.every(word => text.includes(word))) continue;
    const item = document.createElement('a');
    item.href = href;
    item.textContent = name;
    if (category === 'PDF') item.download = href;
    const label = document.createElement('small');
    label.textContent = category;
    item.append(label);
    results.append(item);
  }
  const count = results.childElementCount;
  const empty = 'No matches. Try a project, role, or section.';
  matches.textContent = count ? count + (count === 1 ? ' result' : ' results') : empty;
  if (!count) {
    const message = document.createElement('p');
    message.textContent = empty;
    results.append(message);
  }
  results.scrollTop = 0;
}
function openMenu() {
  if (menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
  search.value = '';
  filterLinks();
  dialog.showModal();
}
if (dialog.showModal) {
  jump.hidden = false;
  jump.addEventListener('click',openMenu);
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.isComposing || event.repeat) return;
    const slash = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey;
    const toggle = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
    if (!slash && !toggle) return;
    if (slash && (dialog.open || event.target.isContentEditable ||
        event.target.closest('input, textarea, select, [role="textbox"]'))) return;
    event.preventDefault();
    if (dialog.open) dialog.close();
    else openMenu();
  });
  search.addEventListener('input',filterLinks);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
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
      results.querySelector('a')?.click();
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

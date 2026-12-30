// Boston's position is fixed. Using UTC for the sun avoids DST and visitor time zone offsets.
// Solar approximation: https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF
function bostonLight(now) {
  const year = now.getUTCFullYear();
  const start = Date.UTC(year, 0, 1);
  const angle = 2 * Math.PI * (now - start - 43200000) / (Date.UTC(year + 1, 0, 1) - start);
  const { sin, cos } = Math;
  const correction = 229.18 * (.000075 + .001868*cos(angle) - .032077*sin(angle)
    - .014615*cos(2*angle) - .040849*sin(2*angle));
  const declination = .006918 - .399912*cos(angle) + .070257*sin(angle)
    - .006758*cos(2*angle) + .000907*sin(2*angle) - .002697*cos(3*angle) + .00148*sin(3*angle);
  const radians = Math.PI / 180;
  const latitude = 42.36 * radians;
  // A summer sunset in Boston can fall on the next UTC date.
  const minutes = (now.getUTCHours()*60 + now.getUTCMinutes() - 4*71.06 + correction + 1440) % 1440;
  const hourAngle = (minutes/4 - 180) * radians;
  const elevation = Math.asin(sin(latitude)*sin(declination)
    + cos(latitude)*cos(declination)*cos(hourAngle)) / radians;
  if (elevation < -5) return 'night';
  const setting = minutes >= 720; // After solar noon
  if (elevation < 3) return setting ? 'sunset' : 'sunrise';
  return setting && elevation < 10 ? 'golden' : 'day';
}

const bostonMonth = new Intl.DateTimeFormat('en-US', { month: 'numeric', timeZone: 'America/New_York' });
const bostonTime = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York'
});
const clock = document.querySelector('#clock');
const nightToggle = document.querySelector('#night');
const themedImages = document.querySelectorAll('img[data-night-src]');
const lighting = document.querySelector('#lighting');
const season = document.querySelector('#season');
let chosenLight = '';
let temporaryDay = '';
let chosenSeason = '';
const follow = document.querySelector('#follow');
const root = document.documentElement;
const skies = {
  sunrise: { sky: '#c6cdfc', horizon: '#ffb686', cloud: '#fff2e6', shade: '#ea9c9c', water: '#928ecb', glow: '#ffe3ba', tint: '#f675732b' },
  day:     { sky: '#d5eeff', horizon: '#fff4d7', cloud: '#ffffff', shade: '#c1dfef', water: '#69bfdf', glow: '#ffdc82' },
  golden:  { sky: '#a9d7f9', horizon: '#ffbc58', cloud: '#fff5ce', shade: '#edac73', water: '#69adc8', glow: '#ffe38e', tint: '#ff9b2833' },
  sunset:  { sky: '#d0b0eb', horizon: '#ff9558', cloud: '#ffdfac', shade: '#e98283', water: '#8877b1', glow: '#ffc16d', tint: '#c8455d47' },
  night:   { sky: '#101e40', horizon: '#463e72', cloud: '#565f92', shade: '#43497c', water: '#1e427a', glow: '#ffdc82' }
};

// Use a midday boundary so both sides of midnight share a Boston night.
function nightKey(now) {
  return 'day@' + new Date(now - 17 * 3600000).toISOString().slice(0, 10);
}

function updateBoston() {
  const now = new Date();
  const month = Number(bostonMonth.format(now));
  const liveSeason = ['winter', 'spring', 'summer', 'autumn'][Math.floor(month % 12 / 3)];
  const liveLight = bostonLight(now);
  if (temporaryDay && (liveLight !== 'night' || temporaryDay !== nightKey(now))) {
    try {
      if (localStorage.getItem('boston-light') === temporaryDay) localStorage.setItem('boston-light', '');
    } catch {}
    temporaryDay = chosenLight = '';
    if (lighting) lighting.value = '';
  }
  if (clock) clock.textContent = bostonTime.format(now);
  if (lighting) {
    lighting.querySelector('[value="day"]').textContent = temporaryDay ? 'Day until sunrise' : 'Day';
    for (const [select, live] of [[lighting, liveLight], [season, liveSeason]]) {
      const label = select.querySelector('[value="' + live + '"]').textContent;
      select.options[0].textContent = 'Auto · ' + label;
    }
    follow.disabled = !chosenLight && !chosenSeason;
    follow.textContent = follow.disabled ? 'Following Boston time and season' : 'Follow Boston time and season';
  }

  const light = chosenLight || liveLight;
  const currentSeason = chosenSeason || liveSeason;
  if (light === root.dataset.light && currentSeason === root.dataset.season) return;
  root.dataset.light = light;
  root.dataset.season = currentSeason;
  root.classList.toggle('night', light === 'night');
  for (const image of themedImages) {
    image.srcset = light === 'night' ? image.dataset.nightSrc : '';
  }
  if (nightToggle) {
    nightToggle.setAttribute('aria-pressed', light === 'night');
    nightToggle.title = light === 'night' ? 'Switch to light mode' : 'Switch to dark mode';
  }
  document.querySelector('link[rel="icon"]').href = light === 'night' ? 'favicon-night.svg?v=mb' : 'favicon.svg?v=mb';
  root.style.setProperty('--zenith', skies[light].sky);
  root.style.setProperty('--horizon', skies[light].horizon);
  window.drawBoston?.();
}

function saveScene() {
  chosenLight = lighting.value;
  chosenSeason = season.value;
  updateBoston();
  try {
    localStorage.setItem('boston-light', temporaryDay || lighting.value);
    localStorage.setItem('boston-season', season.value);
  } catch {}
}

function loadScene() {
  try {
    const previous = localStorage.getItem('boston-night');
    const saved = localStorage.getItem('boston-light');
    temporaryDay = saved?.startsWith('day@') ? saved : '';
    if (temporaryDay) chosenLight = 'day';
    else if (saved !== null) chosenLight = Object.hasOwn(skies, saved) ? saved : '';
    else if (previous !== null) chosenLight = previous === 'true' ? 'night' : 'day';
    chosenSeason = localStorage.getItem('boston-season') || '';
  } catch {}
  if (lighting) {
    lighting.value = chosenLight;
    season.value = chosenSeason;
    chosenSeason = season.value;
  }
  updateBoston();
}

if (lighting) {
  lighting.addEventListener('change', () => {
    temporaryDay = '';
    saveScene();
  });
  season.addEventListener('change', saveScene);
  follow.addEventListener('click', () => {
    temporaryDay = '';
    lighting.value = season.value = '';
    saveScene();
    document.querySelector('#appearance').hidePopover();
  });
  nightToggle.addEventListener('click', () => {
    const target = root.dataset.light === 'night' ? 'day' : 'night';
    const now = new Date();
    const autoMode = bostonLight(now) === 'night' ? 'night' : 'day';
    lighting.value = target === autoMode ? '' : target;
    temporaryDay = lighting.value === 'day' ? nightKey(now) : '';
    saveScene();
  });
  nightToggle.hidden = false;
  document.querySelector('#settings').hidden = false;
}
loadScene();
addEventListener('pageshow', event => {
  if (event.persisted) loadScene();
});
function nextMinute() {
  setTimeout(() => {
    updateBoston();
    nextMinute();
  }, 60000 - Date.now() % 60000);
}
nextMinute();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateBoston();
});

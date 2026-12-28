// Draw the Charles River on a low-resolution pixel grid. The mobile view
// frames the Back Bay portion of the scene below the introduction.
const canvas = document.querySelector('#boston');
const ctx = canvas.getContext('2d');
const mobile = matchMedia('(max-width: 760px)');

const still = matchMedia('(prefers-reduced-motion: reduce)');
const motion = document.querySelector('#motion');
const sailButton = document.querySelector('#sail');
let burstStart = -Infinity;
let paused = false;
try { paused = localStorage.getItem('boston-paused') === 'true'; } catch {}
let render = () => {};
let visible = false;
let studioVisible = false;
let timer;
let time = 0;

// Preserve the phase of clouds, birds and seasonal particles through navigation.
function resumeScene() {
  try { time = Number(sessionStorage.getItem('boston-time')) || 0; } catch {}
}
resumeScene();
addEventListener('pagehide', () => {
  try { sessionStorage.setItem('boston-time', String(time)); } catch {}
});
addEventListener('pageshow', event => {
  if (!event.persisted) return;
  resumeScene();
  loadSail();
  try { paused = localStorage.getItem('boston-paused') === 'true'; } catch {}
  burstStart = -Infinity;
  syncMotion();
  drawBoston();
});

function syncMotion() {
  clearInterval(timer);
  motion.hidden = still.matches;
  motion.title = paused ? 'Play animations' : 'Pause animations';
  motion.setAttribute('aria-label', motion.title);
  document.documentElement.classList.toggle('paused', paused);
  if ((visible || studioVisible) && !document.hidden && !still.matches && !paused) {
    timer = setInterval(() => {
      time += .125;
      if (visible) render();
      if (studioVisible) drawSteam(time);
    }, 125);
  }
}

function drawBoston() {
  const narrow = mobile.matches;
  // WebKit can run the first draw before the responsive CSS is applied.
  // ResizeObserver will retry once the skyline has its final dimensions.
  const padding = parseFloat(getComputedStyle(document.querySelector('.intro')).paddingBottom);
  if (!canvas.clientWidth || !canvas.clientHeight || !padding) return;
  const { light: phase, season } = root.dataset;
  const night = phase === 'night';
  const palette = skies[phase];
  const twilight = phase === 'sunrise' || phase === 'sunset';
  const litWindows = night ? 4 : twilight ? 2 : 0;
  const color = (day, dusk) => night ? dusk : day;
  // Fit the landmarks with square pixels. Extra space reveals more shoreline
  // on wide screens or more sky above the towers on taller screens.
  const scale = narrow
    ? Math.min(canvas.clientWidth / 246, padding / 183)
    : Math.min(canvas.clientWidth / 480, canvas.clientHeight / 190);
  const width = Math.round(canvas.clientWidth / scale);
  const height = Math.round(canvas.clientHeight / scale);
  // Center the original 480-pixel scene, or its rightmost 246 pixels on mobile.
  const left = (narrow ? 357 : 240) - Math.floor(width / 2);
  const right = left + width;
  const top = 190 - height;
  canvas.width = width;
  canvas.height = height;
  ctx.translate(-left, -top);

  // Repeatable details keep the same buildings in both lighting conditions.
  let seed = 129;
  function random(max) {
    seed = seed * 16807 % 2147483647;
    return Math.floor(seed / 2147483647 * max);
  }
  const rect = pixels(ctx);
  function line(x, y, endX, endY, ink) {
    const length = Math.max(Math.abs(x-endX), Math.abs(y-endY));
    for (let i = 0; i <= length; i++) {
      rect(x + i*(endX-x)/length, y + i*(endY-y)/length, 1, 1, ink);
    }
  }
  function disc(x, y, r, ink) {
    for (let i = -r; i <= r; i++) {
      const span = Math.round(Math.sqrt(r*r - i*i));
      rect(x-span, y+i, span*2+1, 1, ink);
    }
  }

  const white = color('#fffefa', '#95aee4');
  const dark = color('#294575', '#101c3c');
  const light = palette.glow;
  const sunX = 308;
  const sunY = twilight ? 82 : phase === 'golden' ? 69 : narrow ? 58 : 46 + Math.round(top/2);
  disc(sunX, sunY, 20, twilight ? '#ffca89' : color('#fff1bb','#ffffff13'));
  disc(sunX, sunY, 17, twilight ? '#fff2ac' : color('#ffcf64','#fff7d3'));
  if (night) {
    disc(sunX+6, sunY-6, 3, '#f5e4b8');
    disc(sunX-7, sunY+7, 2, '#f5e4b8');
    const skyTop = narrow ? 34 : top;
    const starCount = (right - 270) * (105 - skyTop) / 260;
    for(let i = 0; i < starCount; i++) {
      const x = random(right - 270)+270, y = skyTop + random(105 - skyTop);
      if (Math.hypot(sunX-x, sunY-y) < 24) continue;
      rect(x,y,1,1,white);
      if (i%9 === 0) {
        rect(x-1,y,3,1,white);
        rect(x,y-1,1,3,white);
      }
    }
    for (let x = -4; x > left; x -= 3) rect(x,random(110),1,1,white);
  }
  // Cache the sky and city separately so gulls can pass behind the towers.
  function snapshot() {
    const layer = document.createElement('canvas');
    layer.width = width;
    layer.height = height;
    layer.getContext('2d').drawImage(canvas, 0, 0);
    return layer;
  }
  const sky = snapshot();
  function cloud(x, y, size) {
    const { shade, cloud: fill } = palette;
    rect(x,y,size,2,shade);
    rect(x+5,y+2,size-13,1,shade);
    rect(x+2,y-2,size-5,2,fill);
    for (let i = 6; i < size-9; i+=5) {
      const h = 3 + random(5) + Math.floor(Math.sin(i/size*Math.PI)*size*.13);
      rect(x+i,y-h,8,h-1,fill);
      rect(x+i+2,y-h-2,4,2,fill);
    }
    rect(x+size+3,y,6,1,fill);
    rect(x-6,y+3,10,1,fill);
  }
  function drawClouds(t) {
    seed = 88;
    const drift = 12 * Math.sin(t / 14);
    cloud(273 + drift, twilight ? 60 : sunY+14, 37);
    cloud(402 + drift * 1.5, narrow ? 61 : 30 + top/2, 55);
    cloud(445 + drift, 86, 43);
    cloud(245 + drift * .7, 96, 32);
    if (!narrow) {
      cloud(-30 + drift, 30 + top, 49);
      cloud(211 + drift, 23 + top, 33);
      cloud(-6 + drift, 146, 47);
    }
    for (let x = 530; x < right + 24; x += 108) cloud(x + drift, 43 + random(42), 35 + random(28));
    for (let x = -116; x > left - 80; x -= 115) cloud(x + drift, 25 + random(64), 39 + random(24));
  }
  seed = 88;
  ctx.clearRect(left,top,width,height);

  // The distant shore and layers of apartment blocks.
  const waterline = 160;
  for (let x = left; x < right;) {
    const h = 4 + random(x < 237 ? 9 : 24);
    const w = 6+random(10);
    rect(x,waterline-h,w,h,color('#adcddf','#333e6b'));
    rect(x+2,waterline-h-2,3,3,color('#adcddf','#333e6b'));
    x+=w;
  }
  const palettes = [
    ['#98c2dc','#6d97be','#5582aa','#d1e8f0'],
    ['#f6c698','#ce856f','#855068','#fff0bf'],
    ['#f6e6c6','#cfac96','#91647a','#fff8df'],
    ['#7ba6c9','#4b729e','#335785','#b4d8e8'],
    ['#b48377','#895464','#5a4562','#fac199']
  ];
  function building(x,y,w,type,step=4) {
    const [face,side,glass,trim] = night
      ? ['#344575','#222e58','#172649','#6575a2']
      : palettes[type];
    const edge = Math.floor(w*.65);
    rect(x,y,w,waterline-y,side);
    rect(x,y,edge,waterline-y,face);
    rect(x,y,w,1,season === 'winter' ? white : trim);
    rect(x+2,y-2,Math.floor(w/3),2,side);
    if (w>15) rect(x+w-5,y-4,2,4,glass);
    for (let j=y+3; j<154; j+=step) {
      for (let i=2; i<w-1; i+=3) {
        const n=random(10);
        rect(x+i,j,2,step-2,n<litWindows ? light : n===5 ? trim : glass);
      }
    }
  }
  // Restart the seed for each layer so extra buildings don't change the landmarks.
  seed = 129;
  for (let x=237; x<right; x+=11) building(x,106+random(30),14+random(10),0);
  seed = 237;
  building(271,97,19,2);
  building(288,86,30,3,3);
  building(323,89,18,0);
  building(378,75,19,2);
  building(391,88,22,0);
  building(448,75,25,3);

  // Prudential tower, observation deck and mast.
  const steel = color('#42658a','#45517a');
  const limestone = color('#ffe3b7','#6677a3');
  rect(364,25,1,26,steel);
  rect(363,34,3,15,steel);
  rect(364,24,1,2,'#ff6343');
  rect(356,43,1,6,steel);
  rect(371,41,1,8,steel);
  rect(354,47,19,5,steel);
  rect(350,51,27,95,limestone);
  rect(368,51,9,95,color('#a37870','#384872'));
  rect(351,53,25,5,dark);
  rect(352,55,14,1,white);
  for (let i=352; i<377; i+=3) {
    rect(i,60,2,73,steel);
    for(let j=61; j<133; j+=3) {
      const n=random(9);
      rect(i,j,2,1,n<litWindows ? light : n<5 ? dark : color('#8aabbd','#45598a'));
    }
  }

  // Slanted glass planes of the Hancock tower.
  for(let i=0; i<37; i++) {
    const roof = 59 + Math.round(Math.abs(i-12)*.36);
    const tint = i<12 ? color('#3873a5','#19244c') : color('#76b9df','#2c4273');
    rect(409+i,roof,1,85,tint);
    for(let j=roof+2; j<141; j++) {
      const glow = (i+j)%44<9;
      if (j%4===0 || i%4===0) {
        rect(409+i,j,1,1,night ? '#192949' : i<12 ? '#34638c' : '#5995be');
      } else if (night ? random(70)===1 : glow) {
        rect(409+i,j,1,1,night ? light : '#ffffff44');
      }
    }
    rect(409+i,roof,1,1,white);
  }

  building(248,125,22,3);
  building(265,119,17,1);
  building(278,110,23,0);
  building(303,107,18,2);
  building(316,117,20,4);
  building(365,110,23,3);
  building(384,123,24,1);
  building(401,99,16,2);
  building(422,119,24,3);
  building(441,104,24,1);
  building(460,96,23,2);

  // Lower buildings flank the central towers and leave the intro in open sky.
  seed = 482;
  for (let x = 482; x < right; x += 18) {
    building(x, 85 + random(40), 19 + random(8), random(5));
  }
  seed = 22;
  for (let x = -22; x > left - 24; x -= 16) {
    building(x, 107 + random(32), 17 + random(6), random(5));
  }

  // Steeple and the row of brick houses by the Esplanade.
  seed = 332;
  building(332,105,13,2);
  rect(331,103,15,3,dark);
  for(let i=0; i<7; i++) rect(332+i,100-i*4,13-i*2,4,color('#387573','#243153'));
  rect(338,71,1,6,dark);
  disc(338,112,4,dark);
  disc(338,112,3,light);
  rect(338,110,1,3,dark);
  rect(338,112,2,1,dark);
  for(let x=223; x<right; x+=14) {
    const y = (x<265 ? 142 : 132)+random(8);
    building(x,y,15,random(2) ? 4 : 1,5);
    rect(x-1,y,16,2,dark);
  }
  // Tint the architecture without painting over the transparent sky.
  if (palette.tint) {
    ctx.globalCompositeOperation = 'source-atop';
    rect(left,0,width,160,palette.tint);
    ctx.globalCompositeOperation = 'source-over';
  }
  const trees = night ? {
    spring: ['#132442','#284465','#467294','#875b85','#efafd3'],
    summer: ['#122340','#1e3855','#335177'],
    autumn: ['#291f40','#7c414b','#e29b50','#923e49','#ce6e42'],
    winter: ['#102343','#304978','#58719c','#647daa','#a0b6df']
  }[season] : {
    spring: ['#337a68','#83be6d','#cce395','#f292ab','#ffe1df'],
    summer: ['#237074','#499b7b','#97c775'],
    autumn: ['#723e44','#d25c34','#ffb743','#bd4237','#ff8742'],
    winter: ['#284960','#51849a','#96c4df','#c9e8fb','#ffffff']
  }[season];
  for(let x=left; x<right+5; x+=3) {
    const r = random(x<230 ? 3 : 6)+3;
    const accent = trees.length > 3 && Math.sin(x*.3) > -.25;
    disc(x,157-r/2,r,trees[0]);
    disc(x-1,155-r/2,r-2,trees[accent ? 3 : 1]);
    rect(x-2,155-r,3,1,trees[accent ? 4 : 2]);
    if (season === 'winter') rect(x-2,153-r,r,2,trees[4]);
  }
  rect(left,158,width,2,dark);
  for(let x=left; x<right; x+=8) rect(x,158,4,1,night ? light : '#f5ce9f');

  // River with broken reflections sampled from the city above.
  rect(left,160,width,30,palette.water);
  const shore = ctx.getImageData(0,height-60,width,30).data;
  for(let i=0; i<width*880/480; i++) {
    const x=random(width), y=random(30);
    const index=((29-y)*width+x)*4;
    const [r,g,b]=shore.subarray(index,index+3);
    rect(x+left,160+y,random(9)+1,1,'rgba('+r+','+g+','+b+','+(.54-y/72)+')');
  }
  for(let i=0; i<width/2; i++) {
    const x=left+random(width), y=random(29);
    rect(x,161+y,1+random(8),1,random(2) ? '#ffffff66' : '#0c55ab44');
  }
  if (palette.tint) {
    for (let i=0; i<110; i++) {
      rect(sunX+random(82)-42,160+random(30),3+random(11),1,i%2 ? '#ff916eab' : '#ffdda885');
    }
  }
  for(let i=0; i<32; i++) rect(sunX+random(30)-16,160+random(30),2+random(7),1,light);
  sail(rect, night, 81, 171, 17);
  sail(rect, night, 393, 173, 22);
  const city = snapshot();
  // Keep falling snow, petals and leaves clear of the introduction.
  const snow = season === 'winter';
  const particles = [];
  if (season !== 'summer') {
    for (const [start, end] of [[left, 0], [264, right]]) {
      for (let x = start; x < end; x += snow ? 3 : 14) {
        particles.push({x: x + random(5), y: random(150), speed: 3+random(6)});
      }
    }
  }
  const gulls = [[0,57],[8,50],[15,55]];
  const boatHeight = narrow ? 19 : 28;
  sailButton.hidden = false;
  sailButton.style.width = (26 / width * 100) + '%';
  sailButton.style.height = ((boatHeight + 7) / height * 100) + '%';
  sailButton.style.top = ((height - 10 - boatHeight/2) / height * 100) + '%';
  render = () => {
    const t = still.matches ? 0 : time;
    ctx.clearRect(left,top,width,height);
    ctx.drawImage(sky,left,top);
    // An occasional meteor passes behind the clouds and the city.
    const meteor = (t+23) % 31;
    if (night && meteor < 1.5) {
      const x = 458 - meteor*54;
      const y = (narrow ? 31 : 6) + meteor*26;
      for (let i=0; i<11; i++) {
        ctx.globalAlpha = (1-i/11)*Math.sin(meteor*Math.PI/1.5);
        rect(x+2*i,y-i,2,1,'#fff9de');
      }
      ctx.globalAlpha = 1;
    }
    drawClouds(t);
    if (!night) {
      for (const [offset, altitude] of gulls) {
        const x = 268 + ((57 + offset + t*6) % (right - 268 + 114));
        const y = altitude + 3*Math.sin(t/2 + offset);
        const wing = Math.round(Math.cos(t*4 + offset));
        line(x-2,y-wing,x,y+1,dark);
        line(x,y+1,x+2,y-wing,dark);
      }
    }
    ctx.drawImage(city,left,top);
    if (night) {
      for (let i=0; i<12; i++) {
        if (Math.sin(t*.36 + i*2) > .45) rect(352+3*(i%8),61+3*(i*7%15),2,1,light);
      }
    }
    if (t % 4 < .75) {
      rect(363,23,3,4,'#ff654833');
      rect(364,24,1,2,'#ffcc79');
    }
    for (const {x,y,speed} of particles) {
      const flutter = Math.sin(t + x);
      const px = x + flutter * (snow ? 3 : 9);
      const py = snow ? (y+t*speed)%154 + 6 : (y+t*speed)%88 + 72;
      if (snow) {
        if (speed > 6) {
          rect(px,py+1,2,1,'#799dd659');
          rect(px,py-1,1,2,'#fff');
        }
        rect(px,py,speed > 6 ? 2 : 1,1,'#ffffffdc');
      } else {
        rect(px,py,2,1,trees[3]);
        rect(px+Math.round(flutter),py+1,2,1,trees[4]);
      }
    }
    if (season === 'summer' && (night || phase === 'sunset' || phase === 'golden')) {
      for (let i=0; i<width/18; i++) {
        const glow = Math.sin(t*(1+i%4*.23)+i*3.7);
        if (glow <= 0) continue;
        const x = left + i*18 + Math.sin(t+i)*2;
        const y = 152 - i%6 + Math.cos(t*.7+i)*2;
        ctx.globalAlpha = glow;
        rect(x-1,y-1,3,3,'#ffe15259');
        rect(x,y,1,1,'#ffff97');
      }
      ctx.globalAlpha = 1;
    }
    const progress = still.matches ? 0 : Math.max(0, Math.min(1, scrollY / canvas.clientHeight));
    const x = narrow ? 270+progress*88 : 218+progress*132;
    sail(rect, night, Math.round(x), Math.round(179+Math.sin(t*1.4)), boatHeight, true);
    sailButton.style.left = ((x - left) / width * 100) + '%';

    const age = t - burstStart;
    if (age < 1.5 && !still.matches && !paused) {
      const launch = Math.min(1, age/.5);
      // Burst in open sky, clear of the skyline and the introduction.
      const bx = x + ((narrow ? 271 : 277)-x)*launch;
      const by = 175 - boatHeight + (45 - (175 - boatHeight))*launch;
      if (launch < 1) {
        rect(bx,by,2,5,light);
        rect(bx,by+6,1,2,'#ff7543');
      } else {
        const elapsed = age - .5;
        const radius = 25 * Math.sqrt(elapsed);
        ctx.globalAlpha = 1 - elapsed*elapsed;
        for (let i=0; i<16; i++) {
          const angle = Math.PI*i/8;
          const r = i%2 ? radius : radius*.7;
          rect(bx+Math.cos(angle)*r,by+Math.sin(angle)*r+13*elapsed*elapsed,
            2,2,i%2 ? sails[sailIndex].day : '#fff5a0');
        }
        ctx.globalAlpha = 1;
      }
    }
  };
  render();
  drawStudio(canvas, night, 246 - left);
  drawCrane(still.matches || paused);
  drawHarbor(night, still.matches || paused);
}

sailButton.addEventListener('click', () => {
  sailIndex = (sailIndex + 1) % sails.length;
  try { localStorage.setItem('boston-sail', String(sailIndex)); } catch {}
  document.querySelector('#sail-status').textContent = sails[sailIndex].name + ' sail selected.';
  if (!paused && !still.matches) burstStart = time;
  render();
  drawHarbor(root.classList.contains('night'), still.matches || paused);
});

motion.addEventListener('click', () => {
  burstStart = -Infinity;
  paused = !paused;
  syncMotion();
  drawCrane(paused);
  drawHarbor(root.classList.contains('night'), paused);
  try { localStorage.setItem('boston-paused', String(paused)); } catch {}
});
still.addEventListener('change', () => {
  burstStart = -Infinity;
  syncMotion();
  drawBoston();
});
document.addEventListener('visibilitychange', syncMotion);
const sceneObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.target === canvas) visible = entry.isIntersecting;
    if (entry.target === studio) studioVisible = entry.isIntersecting;
  }
  syncMotion();
});
sceneObserver.observe(canvas);
if (studio) sceneObserver.observe(studio);
syncMotion();
drawBoston();
new ResizeObserver(drawBoston).observe(canvas);
const footer = document.querySelector('footer');
function updateScrollScenes() {
  if (still.matches || paused) return;
  if (visible) render();
  drawCrane(false);
  if (scrollY + innerHeight >= footer.offsetTop) drawHarbor(root.classList.contains('night'), false);
}
updateScrollScenes();
addEventListener('pagereveal', updateScrollScenes);
addEventListener('scroll', updateScrollScenes, { passive: true });
addEventListener('resize', updateScrollScenes);

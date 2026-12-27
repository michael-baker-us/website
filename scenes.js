function sail(rect, night, x, y, h) {
  const color = (day, dusk) => night ? dusk : day;
  const white = color('#fffefa', '#95aee4');
  const dark = color('#294575', '#101c3c');
  rect(x-9,y+3,22,1,white);
  rect(x-8,y,18,2,dark);
  rect(x-6,y+2,13,1,dark);
  rect(x,y-h,1,h,dark);
  for(let i=0; i<h-4; i++) {
    const w=Math.floor(i*.4);
    rect(x+1,y-h+2+i,w,1,color('#fffefa','#bdceee'));
    rect(x-w,y-h+2+i,w,1,color('#ffd192','#899fd7'));
  }
  rect(x+1,y-h,4,2,'#ff7049');
}

const harbor = document.querySelector('#harbor');
const studio = document.querySelector('#studio');

function pixels(context) {
  return (x, y, w, h, ink) => {
    context.fillStyle = ink;
    context.fillRect(Math.round(x), Math.round(y), w, h);
  };
}

// The last stretch of the scroll brings the boat alongside the pier.
function drawHarbor(night, stationary) {
  const context = harbor.getContext('2d');
  const rect = pixels(context);
  const progress = stationary ? 1 : Math.min(1, Math.max(0,
    (innerHeight - harbor.parentElement.getBoundingClientRect().top) / harbor.parentElement.offsetHeight));
  const ink = night ? '#536594' : '#294575';
  const stone = night ? '#909dc2' : '#fff8e2';
  const water = night ? '#21467b' : '#69bfdf';
  const red = night ? '#b04553' : '#e8533b';
  context.clearRect(0, 0, 124, 48);
  rect(4,36,113,4,water);
  rect(0,38,124,3,water);
  rect(10,41,103,2,water);
  rect(34,43,66,2,water);
  for (let i=0; i<24; i++) {
    rect(12+i*27%98,37+i%6,2+i%6,1,i%2 ? '#ffffff73' : '#21559266');
  }
  for (let i=0; i<4; i++) rect(91-i*2,37+i*2,3+i%3,1,'#ffda81');
  for (const [x,y] of [[22,12],[30,8],[36,13]]) {
    rect(x,y,2,1,ink);
    rect(x+2,y+1,1,1,ink);
    rect(x+3,y,2,1,ink);
  }
  // Granite shore, lantern room and striped tower.
  rect(79,33,37,4,ink);
  rect(84,30,26,5,night ? '#3a527e' : '#548b85');
  rect(82,32,30,2,night ? '#648392' : '#96bc70');
  for (let i=0; i<4; i++) {
    rect(92-i,12+i*5,8+i*2,5,i%2 ? red : stone);
    rect(98+i,12+i*5,2+i,5,'#40154438');
  }
  rect(94,26,3,6,ink);
  rect(94,16,2,3,ink);
  rect(90,10,12,2,ink);
  rect(92,5,8,5,ink);
  rect(93,6,6,4,'#ffbe4f');
  rect(95,6,2,4,'#fff8ba');
  if (night) {
    rect(83,6,26,4,'#ffd36522');
    rect(88,4,16,8,'#ffbd4026');
  }
  rect(91,4,10,2,red);
  rect(93,2,6,2,red);
  rect(95,0,2,2,ink);
  for (const x of [68,76,84]) rect(x,30,2,9,ink);
  rect(67,32,21,2,night ? '#ab7367' : '#b86f48');
  rect(67,34,21,1,ink);
  sail(rect, night, 12+Math.round(44*progress),36,23);
}

function drawStudio(skyline, night) {
  if (!studio) return;
  const context = studio.getContext('2d');
  const rect = pixels(context);
  const ink = '#132540';
  const rim = night ? '#42507d' : '#5b6484';
  const walnut = night ? '#4c3756' : '#995a51';
  const oak = night ? '#965665' : '#e1905c';
  const sun = night ? '#f29664' : '#ffcc83';
  const shadow = '#10193655';

  // Frame the same skyline in the apartment window.
  rect(0,0,160,90,night ? '#302d55' : '#f8c592');
  rect(0,0,160,7,shadow);
  rect(48,0,108,62,shadow);
  rect(44,0,108,60,walnut);
  const sky = context.createLinearGradient(0,0,0,56);
  sky.addColorStop(0,night ? '#101e40' : '#94d7fc');
  sky.addColorStop(1,night ? '#463e72' : '#fff4d7');
  rect(47,0,102,56,sky);
  context.imageSmoothingEnabled = false;
  context.drawImage(skyline,skyline.width-234,skyline.height-170,234,150,47,0,102,56);
  for (const x of [47,88,133,148]) {
    rect(x,0,2,56,walnut);
    rect(x,0,1,56,oak);
  }
  rect(42,55,112,2,oak);
  rect(42,57,112,3,walnut);
  // Books and a trailing plant.
  rect(0,20,37,5,shadow);
  rect(0,18,39,2,oak);
  rect(0,20,39,2,walnut);
  const books = ['#4170ac','#f07645','#fff0c3','#538783','#324771'];
  books.forEach((color,i) => {
    rect(19+3*i,8+i%3,3,10-i%3,color);
    rect(19+3*i,15,2,1,sun);
  });
  function plant(x,y) {
    rect(x-4,y,9,7,walnut);
    rect(x-4,y,6,6,oak);
    rect(x-5,y,11,2,sun);
    for (const [dx,dy] of [[-6,-5],[5,-7],[1,-11],[-3,-8],[2,-5]]) {
      rect(x+Math.trunc(dx/2),y+dy+2,2,-dy-2,'#23615e');
      rect(x+dx-2,y+dy,5,4,'#1f7169');
      rect(x+dx-1,y+dy-1,3,2,night ? '#439388' : '#8fc659');
    }
  }
  plant(10,11);
  // Desk and two displays.
  rect(0,65,160,25,oak);
  rect(0,66,160,1,sun);
  rect(0,79,160,11,walnut);
  rect(0,82,160,8,ink);
  for (const x of [27,86]) {
    rect(x+20,59,6,10,ink);
    rect(x+13,69,20,2,shadow);
    rect(x+14,68,18,2,rim);
    rect(x,32,46,30,ink);
    rect(x+1,31,44,1,rim);
    rect(x+2,34,42,25,x===27 ? '#213453' : '#479c87');
  }
  rect(29,34,42,3,rim);
  for (let i=0; i<3; i++) rect(30+2*i,35,1,1,books[i+1]);
  rect(32,38,1,21,rim);
  const syntax = ['#d8adff','#5dd8f3','#ffbf72','#a5dd87'];
  [14,6,12,7,13,4,11,15,6,9].forEach((w,i) => {
    const x = 35 + i%4 * 2;
    rect(x,39+i*2,w,1,syntax[i%4]);
    rect(x+w+1,39+i*2,4,1,syntax[(i+1)%4]);
  });
  for (const x of [98,116]) rect(x,34,6,25,'#39465e');
  for (const y of [40,51]) rect(88,y,42,6,'#39465e');
  for (let i=0; i<10; i++) rect(89+i*4,43,2,1,'#ffe7b8');
  for (const [x,y] of [[91,36],[108,47],[124,37],[112,36],[122,48]]) {
    rect(x,y,4,3,'#236e68');
    rect(x,y-1,3,2,'#91cc7d');
  }
  rect(93,41,4,2,'#ffe057');
  rect(106,44,4,2,'#fe7962');
  rect(119,36,2,3,'#fff3dd');
  rect(113,52,4,2,'#50c8ff');
  rect(60,71,41,5,ink);
  for (let i=0; i<13; i++) rect(61+3*i,72,2,2,rim);
  plant(145,62);
  rect(15,73,14,2,shadow);
  rect(23,65,5,6,'#fff6dc');
  rect(24,66,3,3,oak);
  rect(15,64,10,9,'#fee2ae');
  rect(15,64,7,8,'#fff6dc');
  rect(16,64,8,1,walnut);

  // Back view of the developer, headphones and chair.
  rect(65,53,15,12,'#bc674b');
  rect(60,40,24,16,'#482d33');
  rect(63,37,18,22,'#482d33');
  rect(65,35,13,3,'#482d33');
  for (const x of [60,64,69,75,79]) rect(x,40-x%5,3,4,'#633838');
  rect(64,34,16,2,ink);
  rect(66,34,12,1,rim);
  for (const x of [58,82]) {
    rect(x+2,38,2,12,ink);
    rect(x+2-(x===82 ? 2 : -2),36,2,3,ink);
    rect(x,46,5,10,ink);
    rect(x+1,47,3,7,'#f26339');
    rect(x+1,48,1,5,sun);
  }
  rect(54,65,37,25,'#234487');
  rect(60,61,25,10,'#4277cb');
  rect(64,64,17,3,'#3460ae');
  for (let i=0; i<5; i++) {
    rect(53-i*2,67+i*2,7,15,'#3460ae');
    rect(85+i*2,67+i*2,7,13-i,'#4277cb');
  }
  rect(97,74,10,4,'#ec9965');
  rect(54,72,36,18,ink);
  rect(57,70,30,3,ink);
  rect(58,71,28,1,rim);
  rect(57,74,30,16,'#263657');
  rect(61,76,22,2,'#344670');
}

// Touch screens get one pass when each project first comes into view.
if (matchMedia('(hover: none)').matches) {
  const arrivals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < .45) continue;
      entry.target.classList.add('arrived');
      arrivals.unobserve(entry.target);
    }
  }, { threshold: .45 });
  document.querySelectorAll('.card').forEach(card => arrivals.observe(card));
}

'use strict';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pair = (zh, en) => [zh, en];
const small = (tag, value, className) => {
  const node = element(tag, value);
  node.className = className;
  return node;
};
function animateIn(node) {
  if (!reducedMotion.matches && node.animate) {
    node.animate([{ opacity: .5, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
      { duration: 260, easing: 'cubic-bezier(.16,.75,.25,1)' });
  }
}

const skillSlugs = ['aigc','graphic-design','procreate','touchdesigner','luma-ai','meshlab'];
const skillCovers=['aigc-soundscape.jpg','moon-visual.webp','buddha-study.jpg','manchu-cover.jpg','manchu-luma.jpg','manchu-4.2.jpg'];
function enableSkillWheel() {
  const list = byId('tools');
  const viewport = list.parentElement;
  for (const [index,term] of list.querySelectorAll('dt').entries()) {
    const row = document.createElement('div');
    row.className = 'skill-row';
    const [name,label] = skills[index];
    const slug = skillSlugs[index];
    const cover = new Image();
    cover.alt='';cover.src='assets/'+skillCovers[index];cover.draggable=false;
    const identity=document.createElement('span');
    identity.append(...term.childNodes);
    term.append(cover,identity);
    const action = link(label,'#/work/'+slug);
    action.id = 'skill-entry-'+slug;
    action.setAttribute('aria-label',[name,label].flat().join(' / '));
    action.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      queued = 0;
      autoMovement?.finish();
      const order = Array.from(list.querySelectorAll('.skill-row:not([aria-hidden]) a'),a=>a.id);
      history.replaceState({skillOrder:order},'','#'+action.id);
      history.pushState({fromSkill:slug},'',action.hash);
      renderSkillRoute();
    });
    term.nextElementSibling.replaceChildren(action);
    row.append(term,term.nextElementSibling);
    list.append(row);
  }
  if (list.childElementCount < 2) return;

  let sliding = false;
  let queued = 0;
  let autoMovement = null;
  let visible = false;
  const desktop = matchMedia('(min-width:901px) and (hover:hover) and (pointer:fine)');
  const section = byId('skills');
  function syncAuto() {
    const allowed = desktop.matches && visible && !document.hidden && !reducedMotion.matches
      && !section.matches(':hover,:focus-within') && !document.querySelector('dialog[open]')
      && !document.body.classList.contains('viewing-skill');
    if (autoMovement && autoMovement.playState !== 'finished') {
      if (!desktop.matches || reducedMotion.matches) autoMovement.finish();
      else if (allowed) autoMovement.play();
      else autoMovement.pause();
    } else if (allowed && !sliding && list.animate) step(1,true);
  }
  function step(direction,automatic = false) {
    if (sliding) {
      queued = direction;
      if (!automatic) autoMovement?.finish();
      return;
    }
    const forward = direction > 0;
    const edge = forward ? list.firstElementChild : list.lastElementChild;
    const height = edge.getBoundingClientRect().height;
    if (forward) list.append(edge);
    else list.prepend(edge);
    if (reducedMotion.matches || !list.animate || !height) return;

    // The outgoing row remains visible at the clipped edge until the wrap finishes.
    const outgoing = edge.cloneNode(true);
    outgoing.querySelector('[id]')?.removeAttribute('id');
    const outgoingLink = outgoing.querySelector('a');
    outgoingLink.tabIndex = -1;
    outgoingLink.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      edge.querySelector('a').click();
    });
    outgoing.setAttribute('aria-hidden','true');
    outgoing.style.height = height+'px';
    outgoing.style.top = forward ? -height+'px' : '100%';
    list.append(outgoing);
    sliding = true;
    const movement = list.animate([
      {transform:'translateY('+direction*height+'px)'},
      {transform:'translateY(0)'}
    ],automatic ? {duration:7000,easing:'linear'} : {duration:220,easing:'cubic-bezier(.22,.7,.22,1)'});
    if (automatic) autoMovement = movement;
    function finish() {
      outgoing.remove();
      sliding = false;
      autoMovement = null;
      const next = queued;
      queued = 0;
      if (next) step(next);
      else syncAuto();
    }
    movement.finished.then(finish,finish);
  }

  let accumulated = 0;
  let lastWheel = 0;
  viewport.addEventListener('wheel',event => {
    if (!desktop.matches) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1);
    if (event.timeStamp-lastWheel > 180 || Math.sign(delta) !== Math.sign(accumulated)) accumulated = 0;
    lastWheel = event.timeStamp;
    accumulated += delta;
    if (Math.abs(accumulated) >= 32) {
      step(Math.sign(accumulated));
      accumulated = 0;
    }
  },{passive:false});
  viewport.addEventListener('keydown',event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    viewport.focus({preventScroll:true});
    step(event.key === 'ArrowDown' ? 1 : -1);
  });
  for (const button of byId('skills').querySelectorAll('[data-skill-step]')) {
    button.addEventListener('click',() => step(Number(button.dataset.skillStep)));
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncAuto(); }).observe(viewport);
  for (const type of ['pointerenter','pointerleave','focusin','focusout']) {
    section.addEventListener(type,() => queueMicrotask(syncAuto));
  }
  for (const preference of [desktop,reducedMotion]) preference.addEventListener('change',syncAuto);
  document.addEventListener('visibilitychange',syncAuto);
  const overlays = new MutationObserver(syncAuto);
  for (const dialog of document.querySelectorAll('dialog')) overlays.observe(dialog,{attributes:true,attributeFilter:['open']});
}
enableSkillWheel();

const email = contact.find(item => item.href.startsWith('mailto:'));
const latestRole = byId('roles').querySelector('details');
const duties = latestRole.querySelectorAll('li');
duties[0].id = 'brand-work';
duties[1].id = 'aigc-work';
byId('undergrad').children[1].id = 'drawing-work';
byId('undergrad').children[2].id = 'particle-work';

function openLinkedDuty() {
  const id = location.hash.slice(1);
  if (!['brand-work','aigc-work','drawing-work','particle-work'].includes(id)) return;
  byId(id).closest('details').open = true;
  byId(id).scrollIntoView({block:'center'});
}
window.addEventListener('hashchange',openLinkedDuty);
if (location.hash) requestAnimationFrame(openLinkedDuty);

const manchuProject = {
  kind:'manchu', title:pair('榫卯光影','Mortise Tenon Light Shadow'),
  category:pair('畢業設計 · 光影裝置','Graduation project · Light installation'),
  description:pair('我在佛山採集嶺南滿洲窗的木格與彩色玻璃，把三維掃描轉為會流動、消散與重組的粒子，再將光影投回眼睛造型的裝置。','I scanned the wooden latticework and coloured glass of Foshan’s Manchu windows, turned the scans into particles that drift apart and regroup, and projected the moving light onto an eye-shaped installation.')
};
const manchuCover = 'assets/manchu-cover.jpg';
const installationPhoto = 'assets/manchu-installation.jpg';
const windowFilms = [
  {file:'assets/manchu-13.webm', label:pair('滿洲窗 13','Window 13')},
  {file:'assets/manchu-17.webm', label:pair('滿洲窗 17','Window 17')},
  {file:'assets/manchu-6.webm', label:pair('滿洲窗 6','Window 6')}
];
const windowProcess = {
  'luma-ai':{tool:'Luma AI',title:pair('現場採集','Field capture'),image:'assets/manchu-luma.jpg',
    note:pair('我在清暉園、梁園、祖廟與嶺南天地從多個角度拍攝滿洲窗，用 Luma AI 重建窗格、玻璃紋樣和顏色。採集的 23 組資料中，我選了 19 組作後續製作。','I photographed the windows from multiple angles at Qinghui Garden, Liang Garden, Foshan Ancestral Temple and Lingnan Tiandi. I used Luma AI to reconstruct the latticework and coloured glass, selecting 19 of the 23 captures for further work.')},
  meshlab:{tool:'MeshLab',title:pair('整理模型與色彩','Model and colour refinement'),image:'assets/manchu-4.2.jpg',
    note:pair('彩色玻璃的反光讓部分掃描出現色差。我在 MeshLab 中對照現場採樣的 RGB 數值校準模型顏色，整理帶有位置與顏色資訊的點雲，供 TouchDesigner 讀取。','Reflections in the glass shifted the colours in some scans. In MeshLab, I checked the model colours against RGB samples from the site and prepared the point cloud with its position and colour data for TouchDesigner.')},
  touchdesigner:{tool:'TouchDesigner',title:pair('粒子與投影','Particles and projection'),image:'assets/manchu-5.6.jpg',
    note:pair('我沿窗格篩選特徵點，把金紅、鈷藍、銅綠映射到粒子上，用噪聲控制流動與消散。最後透過 KantanMapper 調整投影邊界，讓圖像貼合「嶺南文化之眼」的形狀。','I selected points along the lattice and mapped the glass colours onto them: ruby red, cobalt blue and copper green. Noise drove the particles’ drift and dispersal. With KantanMapper, I fitted the projection to the contours of the Eye of Lingnan installation.')}
};

function workFigure(src,caption) {
  const figure = document.createElement('figure');
  const image = document.createElement('img');
  image.src = src;
  image.alt = '';
  image.loading = 'lazy';
  figure.append(image,element('figcaption',caption));
  return figure;
}
// One inspector serves both the printed pieces and the original process images.
const artView = byId('art-view');
const artPlane = byId('art-plane');
const artImage = artPlane.querySelector('img');
const folioNumber = (i,n) => [i+1,n].map(x=>String(x).padStart(2,'0')).join(' / ');
let artSet = [], artIndex = 0, artScale = 1, panX = 0, panY = 0, drag = null;
let pausedForArt;
function positionArt() {
  const w = Math.max(0, (artImage.offsetWidth * artScale - artPlane.clientWidth) / 2);
  const h = Math.max(0, (artImage.offsetHeight * artScale - artPlane.clientHeight) / 2);
  panX = Math.max(-w, Math.min(w,panX));
  panY = Math.max(-h, Math.min(h,panY));
  artImage.style.transform = 'translate('+panX+'px,'+panY+'px) scale('+artScale+')';
  artPlane.classList.toggle('magnified',artScale>1);
  byId('art-fit').textContent = Math.round(artScale*100)+'%';
  byId('art-less').disabled = artScale <= 1;
  byId('art-more').disabled = artScale >= 5;
}
function zoomArt(level,x=0,y=0) {
  const next = Math.max(1, Math.min(5, level));
  panX = x + (panX-x) * next/artScale;
  panY = y + (panY-y) * next/artScale;
  artScale = next;
  positionArt();
}
function displayArt(index) {
  artIndex = (index+artSet.length)%artSet.length;
  const item = artSet[artIndex];
  writeText(byId('art-title'),item.title);
  artImage.alt = item.title.join(' / ');
  artImage.src = item.src;
  byId('art-count').value=folioNumber(artIndex,artSet.length);
  for (const id of ['art-prev','art-next']) byId(id).disabled=artSet.length===1;
  drag = null;
  panX = panY = 0;
  zoomArt(1);
}
function openArt(items,index) {
  artSet = items;
  pausedForArt = document.querySelector('#case-dialog[open] video, #skill-page:not([hidden]) video');
  if (pausedForArt?.paused) pausedForArt = null;
  pausedForArt?.pause();
  displayArt(index);
  artView.showModal();
  artPlane.focus({preventScroll:true});
}
function enableInspection(image,items,position=()=>0) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'inspect';
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-label','放大查看圖片 / Inspect image');
  image.replaceWith(button);
  button.append(image);
  button.addEventListener('click',()=>openArt(items,position()));
}
artView.addEventListener('close',()=>{
  if (artView.open) return;
  if (pausedForArt?.isConnected && pausedForArt.getClientRects().length) pausedForArt.play().catch(()=>{});
  pausedForArt=null;
  drag=null;
  artImage.removeAttribute('src');
  artSet=[];
});
artImage.addEventListener('load',positionArt);
new ResizeObserver(()=>{if(artView.open) positionArt()}).observe(artPlane);
byId('art-prev').onclick=()=>displayArt(artIndex-1);
byId('art-next').onclick=()=>displayArt(artIndex+1);
byId('art-fit').onclick=()=>zoomArt(1);
byId('art-more').onclick=()=>zoomArt(artScale+.5);
byId('art-less').onclick=()=>zoomArt(artScale-.5);
function zoomAtPointer(event,level) {
  const r=artPlane.getBoundingClientRect();
  zoomArt(level,event.clientX-r.left-r.width/2,event.clientY-r.top-r.height/2);
}
artPlane.addEventListener('wheel', event=>{
  if (event.ctrlKey || event.metaKey || !event.deltaY) return;
  event.preventDefault();
  zoomAtPointer(event,artScale * Math.exp(-Math.sign(event.deltaY)*.17));
},{passive:false});
artPlane.addEventListener('pointerdown',event=>{
  if (!event.isPrimary || event.button!==0) return;
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:panX,top:panY};
  artPlane.setPointerCapture(event.pointerId);
});
artPlane.addEventListener('pointermove',event=>{
  if (!drag || event.pointerId!==drag.id || artScale===1) return;
  panX=drag.left+event.clientX-drag.x;
  panY=drag.top+event.clientY-drag.y;
  positionArt();
});
artPlane.addEventListener('pointerup',event=>{
  if (!drag || event.pointerId!==drag.id) return;
  const x=event.clientX-drag.x, y=event.clientY-drag.y;
  drag=null;
  if(Math.hypot(x,y)<6) zoomAtPointer(event,artScale===1?2.4:1);
  else if(artScale===1 && Math.abs(x)>45 && Math.abs(x)>Math.abs(y)) displayArt(artIndex-Math.sign(x));
});
artPlane.addEventListener('lostpointercapture',()=>{drag=null;});
artView.addEventListener('keydown',event=>{
  if(event.ctrlKey||event.metaKey||event.altKey) return;
  const key = event.key;
  if(key==='ArrowRight'||key==='ArrowLeft') displayArt(artIndex+(key==='ArrowRight'?1:-1));
  else if(key==='+'||key==='=') zoomArt(artScale+.5);
  else if(key==='-') zoomArt(artScale-.5);
  else if(key==='0') zoomArt(1);
  else if(key==='Enter' && event.target===artPlane) zoomArt(artScale===1?2.4:1);
  else return;
  event.preventDefault();
});

function buildWindowFilms(host) {
  const video = archiveVideo();
  video.className = 'window-film';
  video.controls = true;
  video.poster = manchuCover;
  const clips = document.createElement('div');
  clips.className = 'window-clips';
  clips.setAttribute('role','group');
  clips.setAttribute('aria-label','選擇影片節選 / Choose an excerpt');
  function select(index) {
    const film = windowFilms[index];
    video.src = film.file;
    video.setAttribute('aria-label',film.label.join(' / '));
    Array.from(clips.children).forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    video.play().catch(()=>{});
  }
  windowFilms.forEach((film,i)=>{
    const button = element('button',film.label);
    button.addEventListener('click',()=>select(i));
    clips.append(button);
  });
  host.append(element('h3',pair('粒子影像節選','Particle studies · Excerpts')),clips,video);
  return ()=>select(0);
}
const processPlates = Object.values(windowProcess).map(stage=>({src:stage.image,title:stage.title}));
processPlates.push({src:installationPhoto,title:pair('裝置展出現場','Installation view')});
function buildWindowCase(body) {
  body.classList.add('window-case');
  const play = buildWindowFilms(body);
  const story=document.createElement('section');
  story.className='process';
  const nav=document.createElement('div');
  nav.className='process-tabs';
  nav.setAttribute('role','group');
  nav.setAttribute('aria-label','製作過程 / Process');
  const stages=[...Object.values(windowProcess),{tool:'',note:pair('《榫卯光影》裝置展出現場','Mortise Tenon Light Shadow on display')}];
  const figure=workFigure(processPlates[0].src,stages[0].note);
  const img=figure.querySelector('img');
  let current=0;
  enableInspection(img,processPlates,()=>current);
  function choose(index) {
    current=index;
    const plate=processPlates[index];
    img.src=plate.src; img.alt=plate.title.join(' / ');
    [...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    writeText(figure.querySelector('figcaption'),stages[index].note);
    animateIn(figure);
  }
  for(const [i,stage] of stages.entries()) {
    const button=element('button',processPlates[i].title);
    const frame = new Image();
    frame.src=processPlates[i].src; frame.alt='';
    button.prepend(frame);
    if (stage.tool) button.append(small('span',stage.tool,'process-tool'));
    button.addEventListener('click',()=>choose(i));
    nav.append(button);
  }
  nav.addEventListener('keydown',event=>{
    if (!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const next=(current+(['ArrowLeft','ArrowUp'].includes(event.key)?-1:1)+stages.length)%stages.length;
    nav.children[next].focus();
    choose(next);
  });
  story.append(element('h3',pair('從滿洲窗到裝置','From window to installation')),nav,figure);
  body.append(story);
  choose(0);
  return play;
}

const moonProject = {
  kind:'moon', title:pair('月滿中秋 · 十二韻月華','Mid-Autumn Moon · Twelve Zodiac Signs'),
  category:pair('中秋月餅禮盒 · 包裝設計','Mid-Autumn mooncake gift box · Packaging design'),
  description:pair('本科小組設計項目。以十二生肖環繞滿月，將同一組圖案延伸至雙開門禮盒與獨立月餅包裝。','An undergraduate group project. Twelve zodiac animals circle a full moon, a motif that carries across the double-door gift box and individual mooncake packs.')
};
const moonDetails = [
  ['visual',pair('主視覺','Key visual'),pair('十二生肖各佔一格，兔、龍、蛇等輪廓隨圓環轉向。深藍底上的白色線條，把這些獨立圖案連成一輪滿月。','Each zodiac animal occupies a segment of the circle. The rabbit, dragon and snake turn with the ring, their white outlines forming a full moon against deep blue.')],
  ['box',pair('雙開門禮盒正視圖','Gift box front view'),pair('兩扇盒門沿圓心分開。合起時，中央的圓紋連成一體，四角的金色紋樣框住盒面。','The two doors meet at the centre of the moon. When closed, they complete the circle, framed by gold motifs in the four corners.')],
  ['dieline',pair('包裝刀版展開圖','Packaging dieline'),pair('攤開刀版，可以看見圓紋在正面的位置，以及角花和品名如何沿摺線延伸到側面。','The flat dieline shows where the moon sits on the front panel and how the corner ornaments and lettering carry around the folds.')],
  ['range',pair('全系列應用樣機','Packaging and digital mockups'),pair('外盒保留完整的生肖圓紋，獨立小盒則取其中一個圖案，配上金色花卉線描。手機畫面展示同一主視覺在數碼媒介上的效果。','The outer box carries the full zodiac circle. Each small pack pairs a single emblem with gold floral linework. The phone mockup shows the motif at screen scale.')]
];
const archiveChapters = [
  {
    kind:'archive-room', title:pair('梵高的房間','Van Gogh’s Room'),
    description:pair('從紅床毯上的鑰匙，到木櫃的抽屜，再到窗邊的花瓶，線索散在房間不同高度。玩家順着物件移動，最後把向日葵插回瓶中。','A key on the red bedspread leads to a wooden drawer and then to the vase by the window. The player follows these objects through the room to put the sunflowers back in place.'),
    duration:29, still:'room-plan.jpg', note:pair('房間俯視圖用來校對家具的位置，以及玩家走近抽屜和花瓶的路線。','The overhead layout helped check furniture placement and the route to the drawer and vase.')
  },
  {
    kind:'archive-court', title:pair('戈爾康達','Golconda'),
    description:pair('飛越紅屋頂，從不同角度辨認懸在庭院上方的人影。二十五個身影之中，有一個拿着 Phillies 咖啡券，把尋人任務接到下一段記憶。','Fly above the red roofs and look at the suspended figures from different angles. One of the twenty-five holds a Phillies café voucher, the clue that leads into the next memory.'),
    duration:39, still:'court-survey.jpg', note:pair('對照山牆、圓窗與門洞，從多個相似的掃描庭院中辨認遊戲場景。','The gable, round window and doorways distinguish this courtyard from similar spaces in the scan.')
  },
  {
    kind:'archive-cafe', title:pair('最後一杯咖啡','The Last Cup of Coffee'),
    description:pair('走進實地掃描的 Phillies 咖啡館，沿紅色吧椅來到客人面前。倒咖啡、伸手、收起銀戒指，最後一段記憶就在吧枱兩側的短短距離內完成。','Inside a scan of Phillies café, the red stools lead to a guest at the counter. Pouring coffee, reaching for a hand and collecting a silver ring bring the final memory to a close.'),
    duration:47, still:'hand-test.jpg', note:pair('近距離檢查握手時的指尖與衣袖，據此調整抬手幅度。','A close-up of the fingertips and sleeve helped refine how far the hand lifts during the handshake.')
  }
].map((chapter,i) => ({
  ...chapter,
  category:pair('第404號檔案館 · 第'+(i+1)+'關','Archive 404 · Chapter '+(i+1)),
  clip:'assets/'+chapter.kind+'.webm', poster:'assets/'+chapter.kind+'.jpg'
}));
const caseRecords = [
  manchuProject, moonProject,
  { kind:'vr', title:pair('第404號檔案館','Archive 404'),
    category:pair('VR 遊戲 · 第一人稱空間敘事','VR game · First-person spatial storytelling'),
    description:pair('我從親自掃描的咖啡館出發，把梵高的房間、紅屋頂庭院和 Phillies 咖啡館串成三關。玩家透過插花、尋人和倒咖啡，逐步完成記憶歸檔。', 'I built three connected levels around a café I scanned. The player arranges sunflowers, searches a rooftop courtyard and pours coffee at Phillies to piece together a memory.') },
  ...archiveChapters
];
const archivePreviewUrl = 'assets/archive404-preview.webm';
function archiveVideo() {
  const video = document.createElement('video');
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.disablePictureInPicture = true;
  video.disableRemotePlayback = true;
  video.setAttribute('controlslist','nodownload noremoteplayback');
  video.addEventListener('contextmenu',event => event.preventDefault());
  return video;
}
const windowPreview = archiveVideo();
const archivePreview = archiveVideo();


function makeCover(record) {
  const cover = document.createElement('div');
  cover.setAttribute('aria-hidden','true');
  if (record.kind === 'manchu') {
    cover.className = 'project-art window-cover';
    const image = document.createElement('img');
    image.src = manchuCover;
    image.alt = '';
    cover.append(image,windowPreview,small('span',pair('畢業設計','Graduation project'),'window-label'));
  } else {
    if (record.kind === 'moon') {
      cover.className = 'project-art moon-cover';
      const poster = document.createElement('img');
      poster.src = 'assets/moon-cover.webp';
      poster.alt = '';
      cover.append(poster);
      return cover;
    }
    cover.className = 'project-art vr-cover';
    const still = document.createElement('img');
    still.src = record.poster || 'assets/archive404-cover.jpg';
    still.alt = '';
    cover.append(still,record.clip ? archiveVideo() : archivePreview,small('span',record.clip ? record.category : pair('查看完整影片','Open full video'),'vr-watch'));
    cover.addEventListener('contextmenu',event => event.preventDefault());
  }
  return cover;
}
function buildArchivePlayer(host) {
  const scenes = [
    { time:64, title:pair('梵高的房間','Van Gogh’s Room'), image:'assets/room-plan.jpg',
      caption:pair('以俯視圖校對家具和可行走的地面。','A top-down view used to check the furniture and walkable floor.'),
      note:pair('我把房間設計成一串動作：在紅床毯上拿鑰匙、拉開木櫃抽屜，再把向日葵插進藍花瓶。校對時，我逐一檢查玩家能否走近、拾起和放下物件。','I built the room around a sequence of actions: take the key from the red blanket, open the drawer and place the sunflowers in the blue vase. I checked the approach, pickup and placement for each object.') },
    { time:138, title:pair('戈爾康達','Golconda'), image:'assets/court-survey.jpg',
      caption:pair('對照山牆、門洞及窗列，辨認目標庭院。','Wall projections matched against the gable, entrance and windows.'),
      note:pair('原始掃描裡有幾座相似的院子。我用中央山牆、圓窗和門洞找回正確的位置，再把玩家的飛行範圍收進紅屋頂之間。25 個懸浮身影中，真身手上的咖啡券指向下一關。','Several courtyards looked alike in the scan. I matched the gable, round window and entrance, then confined flight to the red rooftops. Among 25 floating figures, the real one holds a coffee voucher for the next scene.') },
    { time:236, title:pair('最後一杯咖啡','The Last Cup of Coffee'), image:'assets/hand-test.jpg',
      caption:pair('近距離檢查抬手後的指尖與衣料輪廓。','A close-up check of the fingers and fabric with the hands raised.'),
      note:pair('我從 Atlas 掃描的 Phillies 咖啡館出發，讓玩家隔著吧台倒咖啡、握手，再收起銀戒指。握手已能觸發時，近看仍有手指拉長的問題；我改小抬手幅度，分段檢查指尖和袖口。','I started with my Atlas scan of the Phillies café. The player pours coffee, holds the character’s hands and collects a silver ring. A close-up revealed stretched fingers even after the interaction worked. I reduced the lift and checked the fingertips and sleeve through the movement.') }
  ];
  const frame = document.createElement('div');
  frame.className = 'vr-frame';
  archivePreview.pause();
  const video = archiveVideo();
  video.className = 'vr-film';
  video.src = archivePreviewUrl;
  video.poster = 'assets/archive404-cover.jpg';
  video.preload = 'metadata';
  video.setAttribute('aria-label','第404號檔案館實機錄影 / Archive 404 gameplay');
  const bar = document.createElement('div');
  bar.className = 'vr-transport';
  const play = element('button',pair('播放','Play'));
  const clock = document.createElement('output');
  const seek = document.createElement('input');
  seek.type = 'range'; seek.min = '0'; seek.step = '.1'; seek.value = '0'; seek.disabled = true;
  seek.setAttribute('aria-label','影片進度 / Video position');
  const mute = element('button',pair('開啟聲音','Unmute'));
  const full = element('button',pair('全螢幕','Fullscreen'));
  const feedback = document.createElement('p');
  feedback.setAttribute('role','status');
  bar.append(play,seek,clock,mute);
  if (frame.requestFullscreen) {
    bar.append(full);
    frame.append(caseDialog.querySelector('.case-header .work-back').cloneNode(true));
  }
  frame.append(video,bar,feedback);
  host.append(frame);
  const chapterBar = document.createElement('div');
  chapterBar.className = 'vr-scenes';
  chapterBar.setAttribute('role','group');
  chapterBar.setAttribute('aria-label','跳到場景 / Jump to a scene');
  const notes = document.createElement('details');
  notes.className = 'vr-notes';
  const summary = element('summary',pair('場景製作筆記','Scene production notes'));
  const note = document.createElement('p');
  const figure = document.createElement('figure');
  const img = document.createElement('img');
  img.loading = 'lazy'; img.alt = '';
  const caption = document.createElement('figcaption');
  figure.append(img,caption);
  notes.append(summary,note,figure);
  host.append(chapterBar,notes);
  const plates = scenes.map(scene => ({src:scene.image,title:scene.title}));
  enableInspection(img,plates,()=>Math.max(0,sceneIndex));
  function timecode(s) {
    const seconds = Math.floor(s);
    return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  }
  let sceneIndex = -1;
  function setScene(index) {
    if (sceneIndex === index) return;
    sceneIndex = index;
    const scene = scenes[index];
    writeText(note,scene.note);
    img.src = scene.image;
    writeText(caption,scene.caption);
    Array.from(chapterBar.children).forEach((b,i) => b.setAttribute('aria-pressed',String(i === index)));
  }
  let pendingTime = archivePreview.currentTime || null;
  function startPlayback() {
    const result = video.play();
    result?.catch(error => {
      if (!video.isConnected || error.name === 'AbortError') return;
      writeText(feedback,error.name === 'NotAllowedError' ? pair('點播放開始觀看。','Select Play to start.') : pair('影片未能播放，請使用新版 Edge 或 Chrome。','Playback is unavailable. Try a current version of Edge or Chrome.'));
    });
  }
  scenes.forEach((scene,i) => {
    const b = element('button',scene.title);
    const still = new Image();
    still.src = archiveChapters[i].poster;
    still.alt = '';
    b.prepend(still,small('span',timecode(scene.time),'vr-stamp'));
    b.addEventListener('click',() => {
      pendingTime = scene.time;
      if (video.readyState >= 1) { video.currentTime = pendingTime; pendingTime = null; }
      setScene(i); notes.open = true; startPlayback();
    });
    chapterBar.append(b);
  });
  function syncTime() {
    const t = video.currentTime;
    seek.value = t;
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    clock.textContent = timecode(t)+' / '+timecode(duration);
    seek.setAttribute('aria-valuetext',clock.textContent);
    setScene(Math.max(0,scenes.findLastIndex(scene => scene.time <= t)));
  }
  video.addEventListener('loadedmetadata',() => {
    seek.max = video.duration; seek.disabled = false;
    if (pendingTime !== null) { video.currentTime = pendingTime; pendingTime = null; }
    syncTime();
  });
  video.addEventListener('timeupdate',syncTime);
  video.addEventListener('play',() => { writeText(play,pair('暫停','Pause')); feedback.textContent = ''; });
  video.addEventListener('pause',() => writeText(play,pair('播放','Play')));
  video.addEventListener('ended',() => writeText(play,pair('重播','Replay')));
  video.addEventListener('error',() => writeText(feedback,pair('未能載入實機影片。','The gameplay video could not be loaded.')));
  function togglePlay() { if (video.paused) startPlayback(); else video.pause(); }
  video.addEventListener('click',togglePlay);
  play.addEventListener('click',togglePlay);
  seek.addEventListener('input',() => { video.currentTime = Number(seek.value); });
  mute.addEventListener('click',() => {
    video.muted = !video.muted;
    writeText(mute,video.muted ? pair('開啟聲音','Unmute') : pair('靜音','Mute'));
  });
  full.addEventListener('click',async () => {
    try {
      if (document.fullscreenElement === frame) await document.exitFullscreen();
      else await frame.requestFullscreen();
    } catch { writeText(feedback,pair('此視窗無法使用全螢幕。','Fullscreen is unavailable in this window.')); }
  });
  frame.addEventListener('fullscreenchange',() => writeText(full,document.fullscreenElement === frame ? pair('離開全螢幕','Exit fullscreen') : pair('全螢幕','Fullscreen')));
  syncTime();
  return startPlayback;
}
function stopArchivePlayer() {
  const video = byId('case-body').querySelector('video');
  if (video) {
    video.pause();
    if (video.matches('.vr-film') && video.readyState >= 1) archivePreview.currentTime = video.ended ? 0 : video.currentTime;
    video.removeAttribute('src');
    video.load();
    video.remove();
  }
}


const caseDialog = byId('case-dialog');
caseDialog.addEventListener('close',() => { if (!caseDialog.open) stopArchivePlayer(); });
let activeCase = 0;
let caseOpener = null;
function buildGiftBox(body) {
  const stage = document.createElement('section');
  stage.className = 'gift-stage';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'gift-toggle';
  const box = document.createElement('span');
  box.className = 'gift-fold';
  const visual = new Image();
  visual.src = 'assets/moon-visual.webp';
  visual.alt = '';
  box.append(visual);
  const label = document.createElement('span');
  label.className = 'gift-label';
  const caption = document.createElement('p');
  caption.className = 'gift-caption';
  caption.setAttribute('aria-live','polite');
  function setDoors(open) {
    button.setAttribute('aria-expanded', String(open));
    writeText(label, open ? pair('合上禮盒','Close the box') : pair('打開禮盒看主視覺','Open to see the key visual'));
    writeText(caption,moonDetails[open ? 0 : 1][2]);
  }
  button.addEventListener('click', () => setDoors(button.getAttribute('aria-expanded') !== 'true'));
  setDoors(false);
  button.append(box,label);
  button.setAttribute('aria-describedby','gift-description');
  caption.id = 'gift-description';
  stage.append(button,caption);
  body.append(stage);
}

function showCase(index,opener=null) {
  const record = caseRecords[index];
  stopArchivePlayer();
  let beginVideo;
  activeCase = index;
  if (!caseDialog.open) caseOpener = opener || (document.body.classList.contains('viewing-skill') ? document.activeElement : null);
  const backLabel = caseDialog.querySelector('.case-header .work-back > span:last-child');
  const backToWork = pair('返回作品頁','Back to work');
  writeText(backLabel, caseOpener ? backToWork : pair('返回精選作品','Back to selected work'));
  byId('case-count').value = folioNumber(index,caseRecords.length);
  caseDialog.dataset.project = record.kind;
  const category = element('p',record.category);
  category.id = 'case-type';
  const title = element('h2',record.title);
  title.id = 'case-title';
  const body = byId('case-body');
  body.classList.remove('window-case');
  const intro = document.createElement('header');
  intro.className = 'case-intro';
  intro.append(category,title,small('p',record.description,'case-copy'));
  body.replaceChildren(intro);
  if (record.kind === 'manchu') {
    beginVideo = buildWindowCase(body);
  } else if (record.clip) {
    const video = archiveVideo();
    video.controls = true;
    video.className = 'window-film';
    video.src = record.clip;
    video.poster = record.poster;
    video.setAttribute('aria-label',record.title.join(' / '));
    body.classList.add('window-case');
    body.append(video,element('h3',pair('製作筆記','Production note')),workFigure('assets/'+record.still,record.note));
    const image = body.querySelector('figure img');
    enableInspection(image,[{src:image.src,title:record.title}]);
    beginVideo = () => video.play().catch(() => {});
  } else if (record.kind === 'moon') {
    const spread = document.createElement('div');
    spread.className = 'gift-spread';
    intro.append(small('p',pair('鄧凱文 · Adobe Illustrator、Photoshop','Kevin · Adobe Illustrator and Photoshop'),'gift-credit'));
    spread.append(intro);
    buildGiftBox(spread);
    const plates = moonDetails.map(([file,title]) => ({src:'assets/moon-'+file+'.webp',title}));
    const inspect = small('button',pair('放大查看圖稿','Inspect artwork'),'gift-inspect');
    inspect.addEventListener('click', () => openArt(plates,spread.querySelector('.gift-toggle').ariaExpanded==='true' ? 0 : 1));
    intro.append(inspect);
    body.append(spread);
    for (const [file,title,caption] of moonDetails.slice(2)) {
      const section = document.createElement('section');
      section.className = 'moon-stage';
      const figure = workFigure('assets/moon-'+file+'.webp',caption);
      figure.querySelector('img').alt = title.join(' / ');
      enableInspection(figure.querySelector('img'),plates,()=>plates.findIndex(plate=>plate.title===title));
      section.append(element('h3',title),figure);
      body.append(section);
    }
  } else {
    body.append(small('p',pair('鄧凱文 · Windows 桌面瀏覽器實機','Kevin · Gameplay captured in a Windows desktop browser'),'vr-credit'));
    beginVideo = buildArchivePlayer(body);
  }
  const related = document.createElement('nav');
  related.className = 'case-related';
  related.setAttribute('aria-label','相關履歷章節 / Related CV sections');
  const more = link(pair('查看設計技能','Explore design skills'),'#skills');
  related.append(more,link(pair('聯絡 Kevin','Contact Kevin'),'#contact'));
  for (const anchor of related.children) {
    anchor.addEventListener('click',event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      caseDialog.close();
      const destination = document.querySelector(anchor.hash);
      if (anchor.hash === '#education') destination.querySelector('details').open = true;
      destination.tabIndex = -1;
      destination.focus({preventScroll:true});
    });
  }
  body.append(related);
  const other = caseRecords[(index+1)%caseRecords.length];
  writeText(byId('switch-case'),pair('下一個項目 · '+other.title[0],'Next · '+other.title[1]));
  const playing = byId('skill-page-body').querySelector('video:not([hidden])');
  if (playing && !playing.paused) playing.pause();
  if (!caseDialog.open) caseDialog.showModal();
  caseDialog.scrollTop = 0;
  animateIn(body);
  if (beginVideo) beginVideo();
}
caseRecords.forEach((record,i) => {
  const button = document.createElement('button');
  button.className = 'project-card';
  button.setAttribute('aria-haspopup','dialog');
  const foot = document.createElement('div');
  foot.className = 'project-foot';
  const mark = small('span','↗','open-mark');
  mark.setAttribute('aria-hidden','true');
  button.setAttribute('aria-label',[...record.title,...record.category].join(' / '));
  foot.append(element('strong',record.title),small('span',record.category,'work-medium'),mark);
  button.append(makeCover(record),foot);
  button.addEventListener('click',() => showCase(i));
  const exhibit = document.createElement('article');
  exhibit.className = 'exhibit';
  exhibit.id = 'work-' + record.kind;
  exhibit.append(button);
  if (record.clip) enableCoverPreview(button.querySelector("video"),record.clip);
  byId('cases').append(exhibit);
  const entry = link(record.title,'#'+exhibit.id);
  if (record.clip) {
    entry.className = 'chapter-entry';
    const duration = small('span', '0:'+String(record.duration).padStart(2,'0'), 'entry-duration');
    entry.append(duration);
  } else {
    const numeral = small('span',String(i+1).padStart(2,'0'),'work-number');
    numeral.setAttribute('aria-hidden','true');
    entry.prepend(numeral);
  }
  byId('project-index').append(entry);
});
function stepCase(by) {
  showCase((activeCase+by+caseRecords.length)%caseRecords.length);
}
byId('switch-case').addEventListener('click',()=>{ stepCase(1); byId('case-next').focus({preventScroll:true}); });
byId('case-prev').addEventListener('click',()=>stepCase(-1));
byId('case-next').addEventListener('click',()=>stepCase(1));
caseDialog.addEventListener('keydown',event=>{
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.fullscreenElement || event.target.closest('video,input,.process-tabs')) return;
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const next=event.key==='ArrowRight';
  stepCase(next?1:-1);
  byId(next?'case-next':'case-prev').focus({preventScroll:true});
});
function enableCoverPreview(video,url) {
  video.loop = true;
  video.preload = 'none';
  const cover = video.parentElement;
  const toggle = document.createElement('button');
  toggle.className = 'vr-preview-toggle';
  cover.closest('.exhibit').append(toggle);
  let inView = false;
  let userPaused = reducedMotion.matches;
  function updateToggle() {
    const paused = video.paused;
    toggle.textContent = paused ? '▶' : 'Ⅱ';
    toggle.setAttribute('aria-label',paused ? '播放預覽 / Play preview' : '暫停預覽 / Pause preview');
    toggle.title = toggle.getAttribute('aria-label');
  }
  function syncPreview() {
    if (!inView || userPaused || document.hidden || document.querySelector('dialog[open]')) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) video.src = url;
    if (video.paused) video.play().catch(updateToggle);
  }
  toggle.addEventListener('click',() => {
    userPaused = !video.paused;
    syncPreview();
  });
  video.addEventListener('playing',() => cover.classList.add('has-frame'));
  video.addEventListener('error',() => cover.classList.remove('has-frame'));
  video.addEventListener('play',updateToggle);
  video.addEventListener('pause',updateToggle);
  updateToggle();
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .45;
    syncPreview();
  },{threshold:[0,.45]}).observe(cover);
  const dialogs = new MutationObserver(syncPreview);
  for (const dialog of document.querySelectorAll('dialog')) dialogs.observe(dialog,{attributes:true,attributeFilter:['open']});
  reducedMotion.addEventListener('change',() => { userPaused = reducedMotion.matches; syncPreview(); });
  document.addEventListener('visibilitychange',syncPreview);
}
enableCoverPreview(windowPreview,windowFilms[0].file);
enableCoverPreview(archivePreview,archivePreviewUrl);
  let suspendedFilm;
  document.addEventListener('visibilitychange',() => {
    const film = document.querySelector('dialog[open] video');
    if (document.hidden) {
      suspendedFilm = film && !film.paused ? film : null;
      suspendedFilm?.pause();
    } else if (suspendedFilm) {
      if (suspendedFilm === film) film.play().catch(() => {});
      suspendedFilm = null;
    }
  });
for (const dialog of document.querySelectorAll('dialog')) {
  for (const close of dialog.querySelectorAll('[data-close]')) {
    close.addEventListener('click',() => dialog.close());
  }
  dialog.addEventListener('click',event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

const roles = [...byId('roles').querySelectorAll('details')];
const toggleRoles = byId('toggle-roles');
toggleRoles.setAttribute('aria-controls','roles');
function syncRoles() {
  const allOpen = roles.every(entry => entry.open);
  toggleRoles.setAttribute('aria-expanded',String(allOpen));
  writeText(toggleRoles, allOpen ? pair('收起全部','Collapse all') : pair('展開全部經歷','Expand all experience'));
}
syncRoles();
toggleRoles.addEventListener('click',() => {
  const open = !roles.every(entry => entry.open);
  roles.forEach(entry => { entry.open = open; });
  syncRoles();
});
roles.forEach(entry => entry.addEventListener('toggle',syncRoles));
byId('copy-mail').addEventListener('click',async () => {
  let copied = false;
  try {
    if (!email) return;
    await navigator.clipboard.writeText(email.value);
    copied = true;
  } catch {
    const field = document.createElement('textarea');
    field.value = email.value;
    field.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
    document.body.append(field);
    field.select();
    try { copied = document.execCommand('copy'); } finally { field.remove(); byId('copy-mail').focus(); }
  }
  writeText(byId('copy-status'),copied ? pair('電郵地址已複製','Email address copied') : pair('請選取電郵地址複製','Select the email address to copy it'));
});

// Search the rendered CV, including the text inside collapsed experience entries.
const finder = byId('finder');
const query = byId('query');
const entries = [];
function searchKey(value) {
  // Normalise common input variants for the actual Chinese portfolio vocabulary.
  const variants = {
    '設':'设','計':'计','視':'视','覺':'觉','傳':'传','達':'达','學':'学','歷':'历','經':'经','與':'与',
    '實':'实','踐':'践','藝':'艺','術':'术','灣':'湾','聯':'联','絡':'络','語':'语','粵':'粤','門':'门',
    '碩':'硕','畢':'毕','業':'业','獎':'奖','號':'号','廣':'广','創':'创','會':'会',
    '體':'体','個':'个','優':'优','勢':'势','興':'兴','愛':'爱','電':'电','郵':'邮','職':'职','責':'责',
    '書':'书','製':'制','覽':'览','內':'内','圖':'图','輔':'辅','畫':'画','鄧':'邓','凱':'凯','東':'东',
    '嶺':'岭','動':'动','數':'数','碼':'码','讀':'读','級':'级','獲':'获','項':'项','攝':'摄','籃':'篮'
  };
  return [...value.normalize('NFKC').toLowerCase()].map(c => variants[c] || c).join('');
}
function addResult(label, target, text, open) {
  let keywords = searchKey(label.join(' ')+' '+text);
  if (/generative ai|生成式\s*ai|aigc/.test(keywords)) keywords += ' aigc generative ai 生成式ai 生成式 ai';
  entries.push({ label, text:keywords, target, open });
}
for (const [i,record] of caseRecords.entries()) addResult(record.title, byId('projects'), record.description.join(' '), () => showCase(i));
for (const [i,role] of data.experience.entries()) addResult(role.title,roles[i],role.period.join(' ')+' '+role.duties.flat().join(' '),() => {roles[i].open = true;});
for (const id of ['about','education','skills','languages','strengths','interests','contact']) {
  const section = byId(id);
  const label = [...section.querySelector('h2').children].map(span => span.textContent);
  addResult(label,section,section.textContent, id==='education' ? () => { section.querySelector('details').open = true; } : null);
}
addResult(data.profile.name,byId('top'),data.profile.role.join(' ')+' '+data.profile.location.join(' '));
function showResults() {
  const terms = searchKey(query.value).trim().split(/\s+/);
  const visible = entries.filter(item => terms.every(t => item.text.includes(t)));
  const list = byId('matches');
  list.replaceChildren();
  for (const item of visible) {
    const b = element('button',item.label);
    b.addEventListener('click',() => {
      finder.close();
      if (item.open) item.open();
      if (caseDialog.open) return;
      const section = item.target.closest('section');
      if (section) history.replaceState(null,'','#'+section.id);
      item.target.scrollIntoView({block:'start'});
      const focus = item.target.matches('details') ? item.target.querySelector('summary') : item.target;
      if (!focus.matches('summary')) focus.tabIndex=-1;
      focus.focus({preventScroll:true});
    });
    list.append(b);
  }
  writeText(byId('found-count'),visible.length ? pair(visible.length+' 個結果',visible.length+' results') : pair('沒有相符結果，可試 AIGC 或 Photoshop。','No matches. Try AIGC or Photoshop.'));
}
function openIndex() {
  if (document.body.classList.contains('viewing-skill')) return;
  if (document.querySelector('dialog[open]')) return;
  query.value=''; showResults(); finder.showModal(); query.focus();
}
byId('open-index').addEventListener('click',openIndex);
query.addEventListener('input',showResults);
document.addEventListener('keydown',event => {
  if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key==='/' && !event.target.closest('input,textarea,[contenteditable]') && !document.querySelector('dialog[open]')) {
    event.preventDefault();openIndex();return;
  }
  if (!finder.open) return;
  const buttons=[...byId('matches').children];
  if (!buttons.length) return;
  if (event.key==='Enter' && document.activeElement===query) {event.preventDefault();buttons[0].click();}
  if (!['ArrowDown','ArrowUp'].includes(event.key)) return;
  event.preventDefault();
  const index=buttons.indexOf(document.activeElement);
  const next=event.key==='ArrowDown' ? (index+1)%buttons.length : (index<0 ? buttons.length-1 : (index+buttons.length-1)%buttons.length);
  buttons[next].focus();
});


const head = document.querySelector('.site-head');
const gallery = byId('projects');
const progressLine = head.querySelector('.reading-progress');
const navLinks = [...head.querySelectorAll('nav a')];
const projectLinks = [...byId('project-index').children];
const exhibits = [...byId('cases').children];
const desktopLayout = matchMedia('(min-width:901px)');
const galleryRun = document.querySelector('.gallery-run');
const galleryWindow = galleryRun.querySelector('.gallery-window');
const galleryTrack = byId('cases');
const filmControls = galleryWindow.querySelector('.film-controls');
const filmPosition = filmControls.querySelector('input');
const [prevWork,nextWork] = filmControls.querySelectorAll('button');
filmPosition.max = exhibits.length - 1;
filmPosition.addEventListener('input', () => goToCover(filmPosition.valueAsNumber,'instant'));
prevWork.addEventListener('click', () => goToCover(Math.max(0,filmPosition.valueAsNumber-1),'instant'));
nextWork.addEventListener('click', () => goToCover(Math.min(exhibits.length-1,filmPosition.valueAsNumber+1),'instant'));

function setFilmPosition(index) {
  if (filmControls.dataset.index === String(index)) return;
  filmControls.dataset.index = index;
  gallery.dataset.active = caseRecords[index].kind;
  filmPosition.value = index;
  filmPosition.setAttribute('aria-valuetext',caseRecords[index].title.join(' / '));
  filmPosition.style.setProperty('--fill', 100 * index / (exhibits.length-1) + '%');
  filmControls.querySelector('output').value = String(index+1).padStart(2,'0') + ' / ' + String(exhibits.length).padStart(2,'0');
  prevWork.disabled = index === 0;
  nextWork.disabled = index === exhibits.length - 1;
}
const wheelLayout = matchMedia('screen and (min-width:901px) and (min-height:620px) and (prefers-reduced-motion:no-preference)');

// Keep the document's native vertical scroll. The sticky window maps one short
// stretch of that travel to the horizontal distance across the covers.
function railGeometry() {
  const pin = parseFloat(getComputedStyle(galleryWindow).top);
  const start = galleryRun.getBoundingClientRect().top + scrollY - pin;
  const travel = galleryRun.offsetHeight - galleryWindow.offsetHeight;
  return { start, travel, distance: galleryTrack.scrollWidth - galleryWindow.clientWidth };
}
function goToCover(index, behavior) {
  const { start, travel } = railGeometry();
  const fraction = index / Math.max(1, exhibits.length - 1);
  window.scrollTo({ top:start + travel * fraction, behavior });
}
caseDialog.addEventListener('click',async event => {
  if (!event.target.closest('.work-back')) return;
  if (document.fullscreenElement && caseDialog.contains(document.fullscreenElement)) {
    try { await document.exitFullscreen(); } catch { /* The browser may already be exiting fullscreen. */ }
  }
  if (!caseDialog.open) return;
  const exhibit = exhibits[activeCase];
  caseDialog.close();
  if (caseOpener) { caseOpener.focus({preventScroll:true}); return; }
  const hash = '#' + exhibit.id;
  if (location.hash !== hash) history.replaceState(history.state,'',hash);
  if (wheelLayout.matches) goToCover(activeCase,'instant');
  else exhibit.scrollIntoView({block:'center',behavior:'instant'});
  exhibit.querySelector('.project-card').focus({preventScroll:true});
});
function restoreCover() {
  if (!wheelLayout.matches) return;
  const index = projectLinks.findIndex(anchor => anchor.hash === location.hash);
  if (index >= 0) goToCover(index,'instant');
}
projectLinks.forEach((anchor,index) => {
  anchor.addEventListener('click',event => {
    if (!wheelLayout.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== anchor.hash) history.pushState(null,'',anchor.hash);
    goToCover(index,'auto');
  });
});
galleryTrack.addEventListener('focusin',event => {
  if (!wheelLayout.matches || !event.target.matches(':focus-visible')) return;
  const card = event.target.closest('.exhibit');
  if (!card) return;
  const box = card.getBoundingClientRect();
  const frame = galleryWindow.getBoundingClientRect();
  if (box.left < frame.left - 2 || box.right > frame.right + 2) goToCover(exhibits.indexOf(card),'instant');
});
window.addEventListener('hashchange',restoreCover);
if (location.hash) window.addEventListener('load',restoreCover,{once:true});

// A pointer can pull the strip directly. Normal vertical scrolling stays native.
let slideDrag = null, swallowCover = false, snapTimer;
galleryTrack.addEventListener('dragstart',event=>event.preventDefault());
galleryTrack.addEventListener('pointerdown',event=>{
  swallowCover = false;
  const card=event.target.closest('.project-card');
  if (!card || !wheelLayout.matches || !event.isPrimary || event.button!==0) return;
  slideDrag={id:event.pointerId,card,x:event.clientX,y:event.clientY,index:exhibits.indexOf(card.closest('.exhibit')),moved:false};
  card.setPointerCapture(event.pointerId);
});
galleryTrack.addEventListener('pointermove',event=>{
  if(slideDrag?.id!==event.pointerId) return;
  const shift=slideDrag.x-event.clientX;
  if (!slideDrag.moved) {
    if (Math.abs(shift)<8 || Math.abs(shift)<Math.abs(slideDrag.y-event.clientY)) return;
    slideDrag.moved=swallowCover=true;
    galleryTrack.classList.remove('snapping');
    galleryTrack.classList.add('dragging');
  }
  const delta=shift/galleryWindow.clientWidth;
  slideDrag.position=Math.max(0,Math.min(exhibits.length-1,slideDrag.index+delta));
  scheduleReading();
});
function dropCover(event) {
  if (slideDrag?.id!==event.pointerId) return;
  const drag=slideDrag;
  slideDrag=null;
  galleryTrack.classList.remove('dragging');
  if (!drag.moved || !wheelLayout.matches) return;
  const delta = drag.position-drag.index;
  const index=Math.abs(delta)>.15 && event.type==='pointerup' ? drag.index+Math.sign(delta) : drag.index;
  galleryTrack.classList.add('snapping');
  clearTimeout(snapTimer);
  snapTimer=setTimeout(()=>galleryTrack.classList.remove('snapping'),340);
  goToCover(index,'instant');
  scheduleReading();
}
for(const type of ['pointerup','pointercancel','lostpointercapture']) galleryTrack.addEventListener(type,dropCover);
galleryTrack.addEventListener('click',event=>{
  if(swallowCover && event.detail && event.target.closest('.project-card')) {
    event.preventDefault();event.stopPropagation();swallowCover=false;
  }
},true);
galleryTrack.addEventListener('keydown',event=>{
  if(!wheelLayout.matches || event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  const next=exhibits.indexOf(event.target.closest('.exhibit'))+(event.key==='ArrowRight'?1:-1);
  if (!exhibits[next]) return;
  event.preventDefault();
  goToCover(next,'instant');
  exhibits[next].querySelector('.project-card').focus({preventScroll:true});
});

const contactPrint = document.createElement('div');
contactPrint.className='strip-print';
contactPrint.setAttribute('aria-hidden','true');
const printPreview = new Image();
printPreview.alt='';
const printTitle = document.createElement('strong');
contactPrint.append(printPreview,printTitle);
filmControls.insertBefore(contactPrint,nextWork);
filmPosition.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch') return;
  const box=filmPosition.getBoundingClientRect();
  const parent=filmControls.getBoundingClientRect();
  const fraction=clamp((event.clientX-box.left-6.5)/(box.width-13));
  const index=Math.round(fraction*(caseRecords.length-1));
  if (+contactPrint.dataset.index!==index) {
    printPreview.src=exhibits[index].querySelector('.project-art img').src;
    writeText(printTitle,caseRecords[index].title);
    contactPrint.dataset.index=index;
  }
  contactPrint.style.left=Math.min(parent.width-105,Math.max(105,event.clientX-parent.left))+'px';
  contactPrint.classList.add('revealed');
});
filmPosition.addEventListener('pointerleave',()=>contactPrint.classList.remove('revealed'));

function syncGallery(boxes) {
  if (!wheelLayout.matches) {
    let index = 0;
    const readingLine = Math.max(head.offsetHeight + 24, innerHeight * .25);
    boxes.forEach((box,i) => { if (box.top <= readingLine) index = i; });
    markCurrent(projectLinks,projectLinks[index]);
    return;
  }
  const { start, travel, distance } = railGeometry();
  const fraction = clamp((scrollY - start) / Math.max(1,travel));
  // Give each cover the same reading time and a short stationary interval.
  const steps = exhibits.length - 1;
  const progress = fraction * steps;
  const step = Math.floor(progress);
  const t = clamp((progress - step - .1) / .8);
  const cursor = slideDrag?.position ?? step + t * t * (3 - 2 * t);
  galleryTrack.style.setProperty('--slide-x',(-distance * cursor / Math.max(1,steps)).toFixed(2) + 'px');
  exhibits.forEach((card,i) => {
    card.style.setProperty('--offset',Math.max(-1,Math.min(1,i-cursor)).toFixed(4));
    card.style.setProperty('--depth',Math.min(1,Math.abs(i-cursor)).toFixed(4));
  });
  setFilmPosition(Math.round(cursor));
  markCurrent(projectLinks,projectLinks[Math.round(cursor)]);
}

let scrollFrame = 0;

function clamp(value) { return Math.min(1,Math.max(0,value)); }
function markCurrent(links,current) {
  for (const a of links) {
    if (a === current) {
      if (!a.hasAttribute('aria-current')) a.setAttribute('aria-current','location');
    } else if (a.hasAttribute('aria-current')) a.removeAttribute('aria-current');
  }
}
function syncReading() {
  scrollFrame = 0;
  const limit = document.documentElement.scrollHeight - innerHeight;
  const chapterLine = head.offsetHeight + 24;
  const galleryBox = gallery.getBoundingClientRect();
  const boxes = exhibits.map(node => node.getBoundingClientRect());
  const tops = navLinks.map(a => document.querySelector(a.hash).getBoundingClientRect().top);
  const timeline = byId('roles');
  const timelineBox = timeline.getBoundingClientRect();
  const roleStops = roles.map(role => {
    const rect=role.querySelector('summary').getBoundingClientRect();
    return rect.top + rect.height/2;
  });
  const cursor = innerHeight * .5;
  const firstStop = roleStops[0];
  const lastStop = roleStops.at(-1);
  const completed = Math.max(0, Math.min(lastStop-firstStop, cursor-firstStop));
  timeline.style.setProperty('--timeline-start',(firstStop-timelineBox.top)+'px');
  timeline.style.setProperty('--timeline-length',(lastStop-firstStop)+'px');
  timeline.style.setProperty('--timeline-fill',completed+'px');
  roleStops.forEach((stop,i) => { roles[i].classList.toggle('read-stop',stop <= cursor); });
  const atEnd = limit > 0 && limit - scrollY < 4;
  progressLine.style.transform = 'scaleX(' + (limit > 0 ? clamp(scrollY / limit) : 0) + ')';
  head.dataset.chapter = atEnd ? 'end' : galleryBox.bottom <= head.offsetHeight ? 'contact'
    : galleryBox.top <= chapterLine ? 'gallery' : 'paper';
  let active = null;
  // At wide sizes Experience and Skills sit next to one another.
  tops.forEach((top,i) => {
    if (top > chapterLine) return;
    if (navLinks[i].hash === '#skills' && desktopLayout.matches) return;
    active = navLinks[i];
  });
  markCurrent(navLinks,atEnd ? navLinks.at(-1) : active);
  syncGallery(boxes);
  if (reducedMotion.matches || !desktopLayout.matches) return;
  const bioBox = byId('about').getBoundingClientRect();
  if(bioBox.top<innerHeight && bioBox.bottom>0) {
    const angle=clamp((innerHeight-bioBox.top)/(innerHeight+bioBox.height))*85;
    byId('about').style.setProperty('--sun-angle',angle.toFixed(2)+'deg');
  }

}
function scheduleReading() { if (!scrollFrame) scrollFrame = requestAnimationFrame(syncReading); }
window.addEventListener('scroll',scheduleReading,{passive:true});
window.addEventListener('resize',scheduleReading);
wheelLayout.addEventListener('change',scheduleReading);
reducedMotion.addEventListener('change',scheduleReading);
if ('ResizeObserver' in window) new ResizeObserver(scheduleReading).observe(document.body);
syncReading();

// A two-page print edition, typeset from the same records as the screen edition.
function printHeading(zh,en) { return element('h2',pair(zh,en)); }
function definitionList(pairs) {
  const list=document.createElement('dl');
  addPairs(list,pairs);
  return list;
}
function printPage(subtitle) {
  const page=document.createElement('section');
  page.className='print-page';
  const head=document.createElement('header');
  head.append(element('h1',data.profile.name),small('p',subtitle,'compact'));
  page.append(head);
  byId('print-sheet').append(page);
  return page;
}
const firstPage = printPage(data.profile.role);
const printHead = firstPage.querySelector('header');
printHead.classList.add('cv-identity');
printHead.append(small('p',data.profile.location,'compact'));
firstPage.append(element('p',data.profile.bio));
const columns=document.createElement('div');
columns.className='print-columns';
const left=document.createElement('div');
left.append(printHeading('教育背景','Education'),definitionList(data.education));
const courseList=document.createElement('ul');
addList(courseList,data.undergraduateDetails);
left.append(courseList,printHeading('個人優勢','Strengths'));
const strengthList=document.createElement('ul');
addList(strengthList,data.strengths);
left.append(strengthList);
const right=document.createElement('div');
right.append(printHeading('聯絡','Contact'));
for (const item of data.contact) {
  const p=small('p',item.label,'compact');
  p.append(document.createElement('br'),link(item.href.startsWith('https:')?item.href:item.value,item.href));
  right.append(p);
}
const skillsList=document.createElement('ul');
addList(skillsList,data.skills.map(([name]) => name));
right.append(printHeading('職業技能','Skills'),skillsList,printHeading('語言能力','Languages'),
  definitionList(data.languages));
left.append(printHeading('興趣愛好','Interests'),element('p',data.interests));
columns.append(left,right);
firstPage.append(columns);

const secondPage=printPage(pair('工作與實踐經歷','Work and experience'));
for (const role of data.experience) {
  const job=document.createElement('article');
  job.append(element('h3',role.title),small('p',role.period,'compact small'));
  const duties=document.createElement('ul');
  addList(duties,role.duties);
  job.append(duties);
  if (role.note) job.append(small('p',role.note,'small'));
  secondPage.append(job);
}
secondPage.append(printHeading('精選作品','Selected work'));
const printDescriptions = {
  moon:pair('中秋月餅禮盒小組設計，以 Adobe Illustrator 及 Photoshop 製作。','Group mooncake packaging project using Adobe Illustrator and Photoshop.'),
  manchu:pair('以 Luma AI 掃描滿洲窗，經 MeshLab 校色，再以 TouchDesigner 製作粒子投影裝置。','A particle projection installation made from Luma AI window scans, refined in MeshLab and animated in TouchDesigner.'),
  vr:pair('以第一人稱探索三個記憶場景，透過物件互動推進敘事。','A first-person game in which object interactions connect three memory spaces.')
};
for (const record of caseRecords.filter(record => !record.clip)) {
  const project=document.createElement('article');
  project.append(small('h3',record.title,'compact'),element('p',printDescriptions[record.kind]));
  if (record.url) project.append(link(record.url,record.url));
  secondPage.append(project);
}




const homeTitle = document.title;
const skillPage = byId('skill-page');
const skillReturn = byId('skill-return');
function showSoundscape(content,workNotes) {
  const title = element('h2',pair('360° 沉浸式音頻場景','360° Immersive Soundscape'));
  const intro = element('p',pair('我用 AIGC 製作了這個聲音探索小遊戲，讓人可以親自體驗我們小組構想的產品。拖動視角尋找彩色聲源，再用滾輪切換聲音過濾模式，聽聽同一個空間有何不同。','I made this sound-exploration game with generative AI to demonstrate our group’s product concept. Drag to look around the coloured sound sources, then scroll to switch audio filters and hear the same space differently.'));
  const play = link(pair('在新分頁試玩','Play in a new tab'),'https://kevin-kd-23.github.io/-/');
  play.className = 'soundscape-play';
  play.target = '_blank';
  play.rel = 'noopener noreferrer';
  const recording = document.createElement('video');
  recording.controls = true;
  recording.playsInline = true;
  recording.preload = 'none';
  recording.setAttribute('controlslist','nodownload');
  recording.poster = 'assets/aigc-soundscape.jpg';
  recording.src = 'assets/aigc-soundscape.webm';
  recording.setAttribute('aria-label','遊戲實錄 / Gameplay recording');
  const figure = document.createElement('figure');
  figure.className = 'soundscape-recording';
  figure.append(recording,element('figcaption',pair('遊戲實錄 · 約 43 秒','Gameplay recording · 43 seconds')));
  const lead = document.createElement('section');
  lead.className='soundscape-lead';
  const text = document.createElement('div');
  text.append(title,intro,play);
  lead.append(text,figure);
  content.replaceChildren(lead);
  const archive = document.createElement('section');
  archive.className = 'archive-selection';
  const archiveTitle = element('h2',pair('第404號檔案館','Archive 404'));
  archiveTitle.id = 'aigc-archive-title';
  archive.setAttribute('aria-labelledby',archiveTitle.id);
  const chapters = document.createElement('div');
  chapters.className = 'archive-selection-grid';
  for (const chapter of archiveChapters) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'archive-chapter-link';
    button.setAttribute('aria-haspopup','dialog');
    const still = document.createElement('span');
    still.className = 'chapter-still';
    const poster = document.createElement('img');
    poster.src = chapter.poster;
    poster.alt = '';
    poster.loading = 'lazy';
    still.append(poster);
    const caption = document.createElement('span');
    caption.className = 'chapter-caption';
    caption.append(element('strong',chapter.title),element('small',pair('觀看片段 · '+chapter.duration+' 秒','Watch clip · '+chapter.duration+' s')));
    button.append(still,caption);
    button.addEventListener('click',() => showCase(caseRecords.indexOf(chapter),button));
    chapters.append(button);
  }
  archive.append(archiveTitle,chapters);
  content.append(archive);
  content.append(element('h3',pair('微信公眾號內容製作','WeChat content production')),element('p',workNotes));
}
const skillArtwork = {
  'graphic-design': [
    { file: 'nice-spring.jpg', title: pair('納愛斯，迎新春', 'Chinese New Year for Nice'), caption: pair('春節廣告設計', 'Lunar New Year advertising poster') },
    { file: 'autumn-equinox.jpg', title: pair('秋分', 'Autumn Equinox'), caption: pair('二十四節氣海報設計', 'Poster from the Chinese solar terms calendar') }
  ],
  procreate: [
    { file: 'buddha-study.jpg', title: pair('佛像臨摹', 'Buddhist Figure Study'), caption: pair('Procreate 臨摹練習 · 原作畫師 Merasgar', 'Procreate drawing study after an illustration by Merasgar') }
  ]
};

const shelfTitles = [
  pair('生成式創作','Generative media'),pair('品牌與平面','Brand & print'),
  pair('數碼繪畫','Digital drawing'),pair('粒子與投影','Particles & projection'),
  pair('現場採集','Field capture'),pair('模型與色彩','Model & colour')
];
function syncShelf(index) {
  const menu=byId('shelf-links');
  const labels=['AIGC','Ps / Ai','Procreate','TouchDesigner','Luma AI','MeshLab'];
  const tiles=skillSlugs.map((slug,i)=>{
    const anchor=link(labels[i],'#/work/'+slug);
    anchor.title=shelfTitles[i].join(' / ');
    anchor.setAttribute('aria-label',anchor.title+' · '+[skills[i][0]].flat().join(' / '));
    if (index===i) anchor.setAttribute('aria-current','page');
    anchor.addEventListener('click',event=>{
      if (event.ctrlKey||event.altKey||event.shiftKey||event.metaKey) return;
      event.preventDefault();
      if(i===index) return;
      // One return, even after viewing several skills.
      history.replaceState(history.state,'',anchor.hash);
      renderSkillRoute();
    });
    return anchor;
  });
  menu.replaceChildren(...tiles);
}
function showSkillArtwork(content,works) {
  const collection=document.createElement('div');
  collection.className='print-collection';
  const plates=works.map(work=>({src:'assets/'+work.file,title:work.title}));
  const items=works.length===1 ? works : [
    {file:'moon-cover.webp',title:moonProject.title,caption:pair('中秋月餅禮盒設計','Mooncake packaging'),project:moonProject},...works
  ];
  items.forEach(item=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='print-piece';
    button.setAttribute('aria-haspopup','dialog');
    const mount=document.createElement('span');
    mount.className='print-mount';
    const img = new Image();
    img.src='assets/'+item.file;
    img.alt='';
    img.draggable=false;
    mount.append(img);
    const label=document.createElement('span');
    label.className='print-caption';
    const mark=small('span',item.project ? '↗' : '+','piece-open');
    mark.setAttribute('aria-hidden','true');
    label.append(element('strong',item.title),element('small',item.caption),mark);
    button.append(mount,label);
    button.addEventListener('click',()=>{
      if(item.project) showCase(caseRecords.indexOf(item.project),button);
      else openArt(plates,works.indexOf(item));
    });
    collection.append(button);
  });
  content.replaceChildren(collection);
}

function renderSkillRoute() {
  const slug = location.hash.slice('#/work/'.length);
  const index = location.hash.startsWith('#/work/') ? skillSlugs.indexOf(slug) : -1;
  const leavingShelf = !skillPage.hidden && index<0;
  if(artView.open) artView.close();
  if(caseDialog.open) caseDialog.close();
  document.body.classList.toggle('viewing-skill',index >= 0);
  skillPage.hidden = index < 0;
  if (index < 0) {
    byId('skill-page-body').replaceChildren();
    document.title = homeTitle;
    const entry = /^#skill-entry-/.test(location.hash) && byId(location.hash.slice(1));
    if (entry) {
      for (const id of history.state?.skillOrder || []) {
        const row = byId(id)?.closest('.skill-row');
        if (row) byId('tools').append(row);
      }
      const restore = () => {
        if (location.hash !== '#'+entry.id) return;
        entry.scrollIntoView({block:'center',behavior:'instant'});
        entry.focus({preventScroll:true});
      };
      restore();
      requestAnimationFrame(restore);
    } else if(leavingShelf) {
      const destination=byId(location.hash.slice(1));
      if (destination) requestAnimationFrame(()=>{
        if(wheelLayout.matches && destination.matches('.exhibit')) restoreCover();
        else destination.scrollIntoView({block:'start',behavior:'instant'});
      });
    }
    return;
  }
  const [name,,source] = skills[index];
  skillPage.dataset.skill=slug;
  const heading = byId('skill-page-title');
  writeText(heading,shelfTitles[index]);
  byId('shelf-tool').textContent = Array.isArray(name) ? 'AIGC' : name;
  syncShelf(index);
  document.title = [name].flat()[0]+' · Kevin';
  const startSlug = history.state?.fromSkill || slug;
  skillReturn.href = '#skill-entry-' + startSlug;
  writeText(skillReturn.lastElementChild, pair('返回職業技能', 'Back to skills'));
  const content = byId('skill-page-body');
  if (Object.hasOwn(skillArtwork, slug)) {
    showSkillArtwork(content,skillArtwork[slug]);

  } else if (source === '#work-manchu') {
    const stage = windowProcess[slug];
    const text=document.createElement('div');
    text.append(element('h2',manchuProject.title),element('p',stage.note));
    const project=small('button',pair('查看完整裝置作品','See the full installation'),'soundscape-play');
    project.addEventListener('click',()=>showCase(0,project));
    text.append(project);
    const spread=document.createElement('section');
    spread.className='study-spread';
    const figure=workFigure(stage.image,stage.title);
    enableInspection(figure.querySelector('img'),processPlates,()=>Object.keys(windowProcess).indexOf(slug));
    spread.append(text,figure);
    content.replaceChildren(spread);
    if (slug === 'touchdesigner') buildWindowFilms(content)();
  } else {
    const notes = Array.from(document.querySelector(source).querySelectorAll('span[lang]'),span=>span.textContent);
    if (slug === 'aigc') showSoundscape(content,notes);
    else content.replaceChildren(element('p',notes));
  }
  window.scrollTo({top:0,behavior:'instant'});
  heading.focus({preventScroll:true});
  animateIn(content);
}
skillReturn.addEventListener('click',event=>{
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (history.state?.fromSkill) {
    event.preventDefault();
    history.back();
  }
});
window.addEventListener('hashchange',renderSkillRoute);
renderSkillRoute();


function mountTypePoster() {
  const poster = byId('type-poster');
  const stack = poster.querySelector('.poster-stack');
  const words = Array.from(poster.querySelectorAll('.type-word'), node => ({
    node, ink: node.firstElementChild, x: 0, y: 0, rotation: 0, vx: 0, vy: 0, vr: 0
  }));
  const packedScale = .53;
  const releaseAt = .83;
  let frame = 0, last = 0, active = false;
  let cursor = null, wave = null, pull = null, suppressTap = false;
  const star=poster.querySelector('.paper-star');
  function releaseStar() {
    star.style.removeProperty('translate');
    star.style.removeProperty('rotate');
  }
  let pile = 0, speed = 0, target = 0, previousExit = 0, released = false;
  let scrollDirty = true, geometryDirty = true;

  function measure(box) {
    const inset = Math.max(10, box.width * .035);
    const gap = Math.max(3, box.width * .009);
    const rows = [];
    let row;
    for (const w of words) {
      const anchor = w.node.getBoundingClientRect();
      w.cx = anchor.left + anchor.width / 2 - box.left;
      w.cy = anchor.top + anchor.height / 2 - box.top;
      w.radius = Math.min(160, Math.max(78, anchor.width * .7 + 45));
      const thought = w.node.closest('.poster-thought');
      const rotation = thought ? getComputedStyle(thought).transform : 'none';
      const matrix = rotation === 'none' ? null : new DOMMatrixReadOnly(rotation);
      w.cos = matrix?.a ?? 1;
      w.sin = matrix?.b ?? 0;
      w.angle = Math.atan2(w.sin, w.cos) * 180 / Math.PI;
      w.width = w.node.offsetWidth * packedScale;
      w.height = w.node.offsetHeight * packedScale;
      if (!row || row.width + gap + w.width > box.width - 2 * inset) {
        row = { words: [], width: 0, height: 0 };
        rows.push(row);
      }
      row.width += (row.words.length ? gap : 0) + w.width;
      row.height = Math.max(row.height, w.height);
      row.words.push(w);
    }
    // Stack from the floor up. Keep the reading order within each shelf.
    let floor = box.height - Math.max(7, box.height * .018);
    for (const shelf of rows.reverse()) {
      let left = (box.width - shelf.width) / 2;
      for (const w of shelf.words) {
        w.dropX = left + w.width / 2 - w.cx;
        w.dropY = floor - w.height / 2 - w.cy;
        left += w.width + gap;
      }
      floor -= shelf.height + gap * .5;
    }
    geometryDirty = false;
  }

  function readScroll(box) {
    const exit = clamp((head.getBoundingClientRect().bottom - box.top) / box.height);
    if (exit < previousExit) released = false;
    if (exit >= releaseAt && previousExit < releaseAt) released = true;
    previousExit = exit;
    const t = clamp((exit - .035) / .72);
    target = released ? 0 : t * t * (3 - 2 * t);
    scrollDirty = false;
  }

  function update(now) {
    frame = 0;
    const dt = Math.min(2, Math.max(.1, (now - last) / 16.67));
    last = now;
    const box = poster.getBoundingClientRect();
    if (!box.height) return;
    if (geometryDirty) measure(box);
    if (scrollDirty) readScroll(box);
    speed = (speed + (target - pile) * .11 * dt) * (.71 ** dt);
    pile = Math.min(1.012, Math.max(-.025, pile + speed * dt));
    const falling = Math.abs(target - pile) + Math.abs(speed) > .0004;
    if (!falling) { pile = target; speed = 0; }
    poster.style.setProperty('--ring-opacity',clamp(1 - pile * 3).toFixed(2));
    poster.style.setProperty('--pile-scale', (1 - (1 - packedScale) * pile).toFixed(4));

    let moving = false;
    const drag = .75 ** dt;
    if (wave && now - wave.start > 1000) wave = null;
    for (const w of words) {
      const cx = w.cx + w.dropX * pile, cy = w.cy + w.dropY * pile;
      const dx = cursor ? cx - (cursor.x - box.left) : 0;
      const dy = cursor ? cy - (cursor.y - box.top) : 0;
      const dist = Math.max(1, Math.hypot(dx, dy));
      const proximity = cursor ? Math.max(0, 1 - dist / w.radius) : 0;
      let tx = dx / dist * proximity * 19, ty = dy / dist * proximity * 19;
      let tr = proximity * (dx < 0 ? -7 : 7);
      if (pull) {
        const d = Math.hypot(cx - pull.x, cy - pull.y);
        const weight = pull.handle ? Math.exp(-d/(box.width*.42))*.62
          : w === pull.word ? 1 : .7 * Math.exp(-d / (box.width * .24));
        const mx = Math.max(0, w.width / packedScale / 2 - 1);
        const my = w.height / packedScale / 2;
        tx = Math.min(box.width-cx-mx,Math.max(mx-cx,pull.dx*weight));
        ty = Math.min(box.height-cy-my,Math.max(my-cy,pull.dy*weight));
        tr = Math.max(-10,Math.min(10,pull.dx*.11))*weight;
      }
      if (wave) {
        const wx = cx - wave.x, wy = cy - wave.y;
        const radius = Math.max(1, Math.hypot(wx, wy));
        const phase = (now - wave.start - radius * .55) / 420;
        if (phase > 0 && phase < 1) {
          const pulse = Math.sin(phase * Math.PI * 2) * (1 - phase) * wave.power;
          tx += wx / radius * pulse; ty += wy / radius * pulse; tr += pulse * .35;
        }
      }
      w.vx = (w.vx + (tx - w.x) * .12 * dt) * drag;
      w.vy = (w.vy + (ty - w.y) * .12 * dt) * drag;
      w.vr = (w.vr + (tr - w.rotation) * .12 * dt) * drag;
      w.x += w.vx * dt; w.y += w.vy * dt; w.rotation += w.vr * dt;
      // The original lines are tilted. Map page-space movement to each line's own axes.
      const x = cx - w.cx + w.x, y = cy - w.cy + w.y;
      w.ink.style.setProperty('--x', (x * w.cos + y * w.sin).toFixed(2) + 'px');
      w.ink.style.setProperty('--y', (y * w.cos - x * w.sin).toFixed(2) + 'px');
      w.ink.style.setProperty('--spin', (w.rotation - w.angle * pile).toFixed(2) + 'deg');
      moving ||= Math.abs(tx-w.x) + Math.abs(ty-w.y) + Math.abs(tr-w.rotation)
               + Math.abs(w.vx) + Math.abs(w.vy) + Math.abs(w.vr) > .09;
    }
    if (falling || moving || wave) frame = requestAnimationFrame(update);
  }

  function wake() {
    if (!frame && active && !reducedMotion.matches && !document.hidden) {
      last = performance.now() - 16;
      frame = requestAnimationFrame(update);
    }
  }
  function onScroll() { scrollDirty = true; wake(); }
  function onResize() { geometryDirty = true; onScroll(); }
  function ripple(point, power) {
    wave = { ...point, start: performance.now(), power };
    wake();
  }
  function localPoint(event) {
    const r = poster.getBoundingClientRect();
    return { x: event.clientX - r.left, y: event.clientY - r.top };
  }
  // A light pull on one word carries its neighbours and springs back on release.
  poster.addEventListener('pointerdown',event=>{
    suppressTap=false;
    if (reducedMotion.matches || !event.isPrimary || event.button!==0 || event.target.closest('.poster-eyes')) return;
    const point=localPoint(event);
    if (geometryDirty) measure(poster.getBoundingClientRect());
    const dist=w=>Math.hypot(w.cx+w.dropX*pile-point.x,w.cy+w.dropY*pile-point.y);
    const word=words.reduce((a,b)=>dist(a)<dist(b)?a:b);
    const r=star.getBoundingClientRect();
    const handle=Math.hypot(event.clientX-r.left-r.width/2,event.clientY-r.top-r.height/2) <= r.width*.6;
    pull={...point,word,id:event.pointerId,dx:0,dy:0,handle};
    poster.setPointerCapture(event.pointerId);
    cursor=wave=null;
    wake();
  });
  poster.addEventListener('pointermove',event=>{
    if (!pull || event.pointerId!==pull.id) return;
    const point=localPoint(event);
    pull.dx=point.x-pull.x;
    pull.dy=point.y-pull.y;
    if(pull.handle){
      const inset=star.offsetWidth/2;
      const x=Math.min(poster.clientWidth-inset,Math.max(inset,point.x));
      const y=Math.min(poster.clientHeight-inset,Math.max(inset,point.y));
      star.style.translate=(x-star.offsetLeft-inset)+'px '+(y-star.offsetTop-inset)+'px';
      star.style.rotate=pull.dx*.8+'deg';
    }
    if (Math.hypot(pull.dx,pull.dy)>6) {
      suppressTap=true;
      poster.setAttribute('data-pulling','');
    }
    wake();
  });
  poster.addEventListener('lostpointercapture',event=>{
    if (pull?.id!==event.pointerId) return;
    pull=null;
    releaseStar();
    poster.removeAttribute('data-pulling');
    wake();
  });

  poster.addEventListener('pointermove', event => {
    if (pull) return;
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    cursor = { x: event.clientX, y: event.clientY };
    const point = localPoint(event);
    if (!wave || (performance.now() - wave.start > 220 && Math.hypot(point.x-wave.x, point.y-wave.y) > 52)) ripple(point, 10);
    wake();
  });
  poster.addEventListener('pointerleave', () => { cursor = null; wake(); });
  function press(point) {
    if (reducedMotion.matches) {
      if (geometryDirty) measure(poster.getBoundingClientRect());
      const distance = w => Math.hypot(w.cx-point.x, w.cy-point.y);
      const nearest = words.reduce((a,b) => distance(a) < distance(b) ? a : b);
      nearest.node.classList.toggle('is-lit');
    } else ripple(point, 34);
  }
  poster.addEventListener('click', event => { if (!suppressTap || !event.detail) press(localPoint(event)); suppressTap=false; });
  stack.addEventListener('keydown', event => {
    if (!['Enter',' '].includes(event.key)) return;
    event.preventDefault();
    if (!event.repeat) press({ x: poster.clientWidth * .55, y: poster.clientHeight * .6 });
  });
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0; cursor = wave = pull = null;
    releaseStar();
    poster.removeAttribute('data-pulling');
    pile = speed = target = 0;
    released = false;
    poster.style.removeProperty('--ring-opacity');
    poster.style.removeProperty('--pile-scale');
    for (const w of words) {
      w.x = w.y = w.rotation = w.vx = w.vy = w.vr = 0;
      w.ink.removeAttribute('style');
    }
  }
  const resize = new ResizeObserver(onResize);
  resize.observe(poster);
  resize.observe(stack);
  resize.observe(head);
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    if (active) {
      window.addEventListener('scroll', onScroll, { passive: true });
      // Re-entering from further down the page reveals an already-settled pile.
      if (previousExit === 1 && entry.boundingClientRect.top < 0) pile = 1;
      onResize();
    } else {
      window.removeEventListener('scroll', onScroll);
      reset();
      previousExit = entry.boundingClientRect.bottom <= 0 ? 1 : 0;
    }
  }).observe(poster);
  reducedMotion.addEventListener('change', () => { reset(); onResize(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset();
    else onResize();
  });
}
mountTypePoster();

function mountNameGrain() {
  const name = byId('name');
  const lines = Array.from(name.querySelectorAll('span[lang]'));
  const panel = name.closest('.identity');
  for (const line of lines) {
    line.classList.add('name-grain');
    line.dataset.lettering = line.textContent;
  }
  let frame = 0;
  let pointer;
  panel.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;
    pointer = { x:event.clientX, y:event.clientY };
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      for (const line of lines) {
        const box = line.getBoundingClientRect();
        line.style.setProperty('--name-x', (pointer.x - box.left) + 'px');
        line.style.setProperty('--name-y', (pointer.y - box.top) + 'px');
      }
    });
  });
  panel.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame); frame = 0;
    for (const line of lines) {
      line.style.removeProperty('--name-x');
      line.style.removeProperty('--name-y');
    }
  });
  new IntersectionObserver(([entry]) => name.toggleAttribute('data-resting', !entry.isIntersecting)).observe(name);
}
mountNameGrain();

function mountPosterEyes() {
  const eyes = document.querySelector('.poster-eyes');
  const poster = eyes.parentElement;
  const palettes = ['blue', 'persimmon', 'pine'];
  let paletteIndex = 0;
  let lookFrame = 0;
  let pointer;
  function look() {
    lookFrame = 0;
    const box = eyes.getBoundingClientRect();
    const dx = pointer.clientX - box.left - box.width / 2;
    const dy = pointer.clientY - box.top - box.height / 2;
    const distance = Math.max(box.width, Math.hypot(dx,dy));
    eyes.style.setProperty('--pupil-x', 34 * dx / distance + '%');
    eyes.style.setProperty('--pupil-y', 42 * dy / distance + '%');
  }
  function follow(event) {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    pointer = event;
    if (!lookFrame) lookFrame = requestAnimationFrame(look);
  }
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      window.addEventListener('pointermove',follow, {passive:true});
    } else {
      window.removeEventListener('pointermove',follow);
    }
  }).observe(eyes);
  eyes.addEventListener('click', event => {
    event.stopPropagation();
    paletteIndex = (paletteIndex + 1) % palettes.length;
    poster.dataset.palette = palettes[paletteIndex];
    const colour=getComputedStyle(poster);
    byId('contact').style.setProperty('--contact-bg',colour.getPropertyValue('--poster-bg'));
    byId('about').style.setProperty('--profile-bg',colour.getPropertyValue('--poster-bg'));
    byId('about').style.setProperty('--profile-sun',colour.getPropertyValue('--poster-accent'));
    if (reducedMotion.matches) return;
    eyes.querySelector('.eye').animate([
      {scale:'1 1'}, {scale:'1 .08',offset:.36}, {scale:'1 1'}
    ], {duration:360,easing:'ease-in-out'});
  });
}
mountPosterEyes();

// Small original illustrations for the CV. The résumé data remains separate.
function printIcon(name) {
  const shapes = {
    graphics: '<g transform="rotate(-10 44 50)"><path fill="#ffb791" d="M17 21H72V87H17z"/><path fill="#2a44d6" d="M25 14H81V78H25z"/><path fill="#fff9e8" stroke="none" d="M33 25H72V39H68L64 32H58V60L63 62V65H42V62L47 60V32H41L37 39H33z"/></g><path class="accent" fill="#fffdf7" d="M58 53L91 68L76 72L70 86Z"/><path stroke="#ff7043" d="M10 34L4 31M15 23L9 15M24 18L22 10"/>',
    space: '<g transform="translate(0 3)"><path fill="#ffc548" d="M13 30L48 10L84 30V71L48 91L13 71Z"/><path fill="#ff815b" d="M48 91V50L84 30V71Z"/><path fill="#fff5db" d="M13 30L48 10L84 30L48 50Z"/><path d="M22 35L57 15M32 41L67 21M39 45L75 25M48 50L48 91" stroke-width="1.5"/><path fill="#181920" d="M65 61L77 54V74L65 81Z"/></g><path class="accent" fill="#3154e1" d="M10 79L42 60L42 96ZM24 79L35 72V85Z" fill-rule="evenodd"/>',
    show: '<g transform="rotate(8 49 52)"><path d="M21 32L51 8L78 32"/><circle cx="51" cy="8" r="3" fill="#141621"/><path fill="#bfcbff" d="M9 26H89V84H9Z"/><path fill="#fff9e9" d="M17 34H81V76H17Z"/><circle class="accent" fill="#ff784d" stroke="none" cx="60" cy="48" r="10"/><path fill="#2443cd" stroke="none" d="M18 67L36 45L56 66L68 54L80 66V75H18Z"/><path d="M10 26L17 34M81 34L89 26M9 84L17 76M89 84L81 76" stroke-width="1.5"/></g>',
    drawing: '<path d="M9 60Q25 45 33 50C44 59 4 76 11 82Q14 90 62 77T83 87" stroke="#2b44ce" stroke-width="5"/><g class="accent"><g transform="rotate(39 57 49)"><path fill="#ffbd34" d="M45 11H69V69L57 93L45 69Z"/><path fill="#ff8254" d="M45 13Q45 6 51 6H63Q69 6 69 13V23H45Z"/><path fill="#fce5bc" d="M45 69L51 66L57 69L63 66L69 69L57 93Z"/><path d="M57 25V67M45 29H69"/><path fill="#17181e" d="M53 85H61L57 93Z"/></g></g>',
    camera: '<g transform="rotate(-9 50 50)"><path fill="#ffd05c" d="M12 30H32L38 19H62L69 30H88V81H12Z"/><rect x="12" y="39" width="76" height="34" fill="#ff8756"/><circle cx="50" cy="56" r="22" fill="#fff8e9"/><circle cx="50" cy="56" r="14" fill="#1d2686"/><circle cx="45" cy="51" r="4" fill="white" stroke="none"/><path d="M18 25H26M74 34H80"/></g><path class="accent" fill="#fff8c0" d="M80 4L83 14L94 17L83 20L80 31L77 20L66 17L77 14Z"/>',
    ball: '<g class="accent"><circle cx="50" cy="50" r="39" fill="#ff784c"/><g transform="rotate(27 50 50)"><path d="M50 11V89M11 50H89M21 24C47 32 47 69 21 76M79 24C53 32 53 69 79 76"/></g><path d="M24 36Q28 26 40 23" stroke="#ffd59b" stroke-width="4"/></g>',
    book: '<g transform="rotate(-7 50 50)"><path fill="#2344da" d="M8 25Q31 19 50 30Q70 21 92 25V82Q70 78 50 87Q32 78 8 82Z"/><path fill="#f9f5da" d="M14 17Q31 13 50 25Q70 14 85 17V72Q69 71 50 81Q33 72 14 72Z"/><path d="M50 25V81M21 30L42 34M21 40L42 44M21 50L42 54M21 60L34 63M58 34L78 30M58 44L78 40M58 54L78 50"/><path class="accent" fill="#ff784c" d="M65 14L76 12V46L70 42L65 48Z"/></g>',
    travel: '<path d="M9 82C14 60 45 63 39 82Q32 98 26 83Q20 69 52 56" stroke-dasharray="4 6"/><g class="accent"><path fill="#c7caf6" d="M6 36L93 9L53 86L42 58L24 73L29 48Z"/><path fill="#2446df" d="M29 48L93 9L42 58L24 73Z"/><path fill="#fffaf1" d="M6 36L93 9L29 48ZM42 58L93 9L53 86Z"/></g>',
    design: '<path d="M9 71Q21 5 90 16" stroke="#193cc3" stroke-width="4"/><g class="accent"><path fill="#f9edc6" d="M29 25L74 41L78 65L61 80L38 73Z"/><path d="M29 25L52 49"/><circle fill="#ff734b" cx="54" cy="51" r="5"/><path fill="#7da78f" d="M58 78L76 61L91 77L73 93Z"/></g><path fill="#ffd666" d="M5 66H16V77H5ZM84 11H95V22H84Z"/>'
  };
  const icon=document.createElement('span');
  icon.className='ink-icon icon-'+name;
  icon.setAttribute('aria-hidden','true');
  icon.innerHTML='<svg viewBox="0 0 100 100" fill="none" stroke="#191a20" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round">'+shapes[name]+'</svg>';
  return icon;
}

function arrangeCV() {
  const grid=document.querySelector('.resume-grid');
  const roles=byId('roles');
  const experience=byId('experience');
  const head=document.createElement('div');
  head.className='experience-head';
  head.append(experience.querySelector('h2'),byId('toggle-roles'));
  experience.prepend(head);
  const marks=['graphics','space','show','drawing'];
  [...roles.querySelectorAll('summary')].forEach((summary,i)=>{
    summary.prepend(printIcon(marks[i]));
    summary.parentElement.addEventListener('toggle',()=>{
      if (summary.parentElement.open) animateIn(summary.nextElementSibling);
      scheduleReading();
    });
  });
  // Keep the lower blocks in reading order across all screen sizes.
  const study=document.createElement('div');
  study.className='academic';
  study.append(byId('education'),byId('languages'));
  grid.replaceChildren(experience,byId('skills'),byId('about'),study,byId('strengths'),byId('interests'));
  const profileButton=document.createElement('button');
  profileButton.type='button';
  profileButton.className='profile-sun';
  profileButton.setAttribute('aria-label','切換配色 / Change colours');
  profileButton.innerHTML='<span class="sun-rays"></span><span class="sun-look"><i class="eye"></i><i class="eye"></i></span>';
  profileButton.addEventListener('click',()=>{
    document.querySelector('.poster-eyes').click();
    if (!reducedMotion.matches) profileButton.querySelector('.sun-look').animate(
      [{transform:'rotate(-7deg)'},{transform:'rotate(9deg) translateY(-15%)'},{transform:'rotate(-7deg)'}],{duration:460});
  });
  byId('about').append(profileButton);
  const hobbies=byId('interest-list');
  const cn=data.interests[0].split('、');
  const en=data.interests[1].split(/, | and /);
  hobbies.replaceChildren();
  ['camera','ball','book','travel','design'].forEach((key,i)=>{
    const tile=element('button',pair(cn[i],en[i][0].toUpperCase()+en[i].slice(1)));
    tile.type='button';
    tile.prepend(printIcon(key));
    tile.addEventListener('click',()=>{
      if(reducedMotion.matches) return;
      const icon=tile.firstElementChild;
      for(const run of icon.getAnimations()) run.cancel();
      const poses=[
        ['scale(.91)','scale(1.2) rotate(-12deg)','scale(.96) rotate(5deg)'],
        ['translateY(6%) scaleY(.88)','translateY(-37%) rotate(160deg)','translateY(6%) scaleY(.83) rotate(320deg)'],
        ['rotate(-10deg)','rotate(9deg) scale(1.25)','rotate(-4deg) scale(1.1)'],
        ['translate(-8%,6%)','translate(28%,-27%) rotate(10deg)','translate(12%,-17%) rotate(-7deg)'],
        ['rotate(-15deg)','rotate(22deg) translateY(-8%)','rotate(-8deg)']
      ];
      icon.animate(['none',...poses[i],i===1?'rotate(360deg)':'none'].map(transform=>({transform})),{duration:640,easing:'ease-in-out'});
    });
    hobbies.append(tile);
  });
}
arrangeCV();

const sunLook=document.querySelector('.sun-look');
byId('about').addEventListener('pointermove',event=>{
  if (reducedMotion.matches || event.pointerType==='touch') return;
  const r=sunLook.getBoundingClientRect();
  const dx=event.clientX-r.left-r.width/2, dy=event.clientY-r.top-r.height/2;
  const d=Math.max(r.width,Math.hypot(dx,dy));
  sunLook.style.setProperty('--pupil-x',34*dx/d+'%');
  sunLook.style.setProperty('--pupil-y',39*dy/d+'%');
});
scheduleReading();

const requestedProject = new URLSearchParams(location.search).get('project');
const requestedIndex = caseRecords.findIndex(record => record.kind === requestedProject);
if (requestedIndex >= 0) {
  document.getElementById('projects').scrollIntoView();
  showCase(requestedIndex);
}

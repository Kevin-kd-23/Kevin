'use strict';

const { wheelLayout, restoreCover, scheduleReading } = (() => {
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
    filmPosition.style.setProperty('--fill', 100 * index / Math.max(1, exhibits.length-1) + '%');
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
    const { activeCase, caseOpener } = currentProject();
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
    const index=Math.round(clamp(fraction)*(caseRecords.length-1));
    if (contactPrint.dataset.index !== String(index)) {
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
    const boxes = wheelLayout.matches ? [] : exhibits.map(node => node.getBoundingClientRect());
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

  return { wheelLayout, restoreCover, scheduleReading };
})();

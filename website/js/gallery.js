'use strict';

const { wheelLayout, restoreCover, scheduleReading } = (() => {
  const gallery = byId('projects');
  const progressLine = head.querySelector('.reading-progress');
  const navLinks = [...head.querySelectorAll('nav a')];
  const desktopLayout = matchMedia('(min-width:901px)');
  const exhibits = [...byId('cases').children];
  const deck = createTapeDeck(gallery);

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
    deck.jump(activeCase,true);
    exhibit.querySelector('.project-card').focus({preventScroll:true});
  });
  function restoreCover() {
    const index = exhibits.findIndex(tape => '#'+tape.id === location.hash);
    if (index >= 0) deck.jump(index,true);
  }
  window.addEventListener('hashchange',restoreCover);
  if (location.hash) window.addEventListener('load',restoreCover,{once:true});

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
    // The wide navigation groups experience and skills under one label.
    tops.forEach((top,i) => {
      if (top > chapterLine) return;
      if (navLinks[i].hash === '#skills' && desktopLayout.matches) return;
      active = navLinks[i];
    });
    if (active?.hash==='#projects' && galleryBox.bottom<=head.offsetHeight+1) {
      active=navLinks.find(link=>link.hash==='#experience');
    }
    if (active?.hash==='#education' && byId('strengths').getBoundingClientRect().top<=chapterLine) {
      active=navLinks.find(link=>link.hash==='#about');
    }
    markCurrent(navLinks,atEnd ? navLinks.at(-1) : active);
    deck.sync(galleryBox);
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
  deck.pin.addEventListener('change',scheduleReading);
  reducedMotion.addEventListener('change',scheduleReading);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleReading).observe(document.body);
  syncReading();

  return { wheelLayout:deck.pin, restoreCover, scheduleReading };
})();

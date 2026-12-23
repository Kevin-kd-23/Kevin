'use strict';

const { wheelLayout, restoreCover, scheduleReading } = (() => {
  const gallery = byId('projects');
  const progressLine = head.querySelector('.reading-progress');
  const navLinks = [...head.querySelectorAll('nav a')];
  const desktopLayout = matchMedia('(min-width:901px)');
  const exhibits = [...byId('cases').children];
  const deck = createTapeDeck(gallery);
  const overview=byId('overview');
  const grid=overview.querySelector('.overview-grid');
  const indexButton=byId('overview-open');
  indexButton.addEventListener('click',()=>{
    if (!grid.childElementCount) caseRecords.forEach((record,i)=>{
      const card=small('button','','overview-item');
      card.type='button';
      card.setAttribute('aria-haspopup','dialog');
      const art=exhibits[i].querySelector('.vhs-image img');
      const image=new Image();
      image.alt='';
      image.decoding='async';
      image.src=art.dataset.cover || art.src;
      const label=element('strong',record.title);
      card.append(image,label,element('small',record.category));
      card.addEventListener('click',()=>{
        overview.close();
        showCase(i,card);
      });
      grid.append(card);
    });
    overview.showModal();
    overview.scrollTop=0;
  });

  caseDialog.addEventListener('click',async event => {
    if (!event.target.closest('.work-back')) return;
    if (document.fullscreenElement && caseDialog.contains(document.fullscreenElement)) {
      try { await document.exitFullscreen(); } catch { /* The browser may already be exiting fullscreen. */ }
    }
    if (!caseDialog.open) return;
    const { activeCase, caseOpener } = currentProject();
    const exhibit = exhibits[activeCase];
    caseDialog.close();
    if (caseOpener?.closest('#overview')) {
      overview.showModal();
      caseOpener.focus({preventScroll:true});
      caseOpener.scrollIntoView({block:'nearest',behavior:'instant'});
      return;
    }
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
    const mast = head.offsetHeight;
    const chapterLine = mast + 24;
    const galleryBox = gallery.getBoundingClientRect();
    const inCV = galleryBox.bottom<=mast+1;
    const tops = inCV ? navLinks.map(a => document.querySelector(a.hash).getBoundingClientRect().top) : [];
    const atEnd = limit > 0 && limit - scrollY < 4;
    progressLine.style.transform = 'scaleX(' + (limit > 0 ? clamp(scrollY / limit) : 0) + ')';
    const chapter = atEnd ? 'end' : galleryBox.bottom <= mast ? 'contact'
      : galleryBox.top <= chapterLine ? 'gallery' : 'paper';
    if (head.dataset.chapter!==chapter) head.dataset.chapter=chapter;
    let active = chapter==='gallery' ? navLinks.find(a=>a.hash==='#projects') : null;
    // The wide navigation groups experience and skills under one label.
    tops.forEach((top,i) => {
      if (top > chapterLine) return;
      if (navLinks[i].hash === '#skills' && desktopLayout.matches) return;
      active = navLinks[i];
    });
    if (active?.hash==='#projects' && inCV) {
      active=navLinks.find(link=>link.hash==='#experience');
    }
    if (active?.hash==='#education' && byId('strengths').getBoundingClientRect().top<=chapterLine) {
      active=navLinks.find(link=>link.hash==='#about');
    }
    markCurrent(navLinks,atEnd ? navLinks.at(-1) : active);
    deck.sync(galleryBox);
    if (!inCV || reducedMotion.matches || !desktopLayout.matches) return;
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
  scheduleReading();

  return { wheelLayout:deck.pin, restoreCover, scheduleReading };
})();

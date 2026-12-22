'use strict';

(() => {
  function enableSkillWheel() {
    const list = byId('tools');
    const viewport = list.parentElement;
    let queued = 0;
    let autoMovement = null;
    for (const [index,term] of list.querySelectorAll('dt').entries()) {
      const row = document.createElement('div');
      row.className = 'skill-row';
      const { name, slug, entry } = skills[index];
      const label = viewWork;
      if (entry) writeText(term,entry);
      const cover = new Image();
      cover.alt='';
      cover.loading='lazy';
      cover.decoding='async';
      cover.fetchPriority='low';
      cover.draggable=false;
      cover.src = previewURL('assets/'+skills[index].cover);
      const identity=document.createElement('span');
      identity.append(...term.childNodes);
      term.append(cover,identity);
      const action = link(label,'#/work/'+slug);
      action.id = 'skill-entry-'+slug;
      action.setAttribute('aria-label',[entry || name,label].flat().join(' / '));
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
    new IntersectionObserver(entries => { visible = entries.at(-1).isIntersecting; syncAuto(); }).observe(viewport);
    for (const type of ['pointerenter','pointerleave','focusin','focusout']) {
      section.addEventListener(type,() => queueMicrotask(syncAuto));
    }
    for (const preference of [desktop,reducedMotion]) preference.addEventListener('change',syncAuto);
    document.addEventListener('visibilitychange',syncAuto);
    const overlays = new MutationObserver(syncAuto);
    for (const dialog of document.querySelectorAll('dialog')) overlays.observe(dialog,{attributes:true,attributeFilter:['open']});
  }
  enableSkillWheel();
  const homeTitle = document.title;
  const skillPage = byId('skill-page');
  const skillReturn = byId('skill-return');
  function showSoundscape(content,workNotes) {
    const title = element('h2', soundscape.title);
    const intro = element('p', soundscape.description);
    const play = link(pair('在新分頁試玩','Play in a new tab'), soundscape.url);
    play.className = 'soundscape-play';
    play.target = '_blank';
    play.rel = 'noopener noreferrer';
    const recording = document.createElement('video');
    recording.controls = true;
    recording.playsInline = true;
    recording.preload = 'none';
    recording.setAttribute('controlslist','nodownload');
    recording.poster = mediaURL(soundscape.poster);
    recording.src = mediaURL(soundscape.clip);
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
    const archiveTitle = element('h2',caseRecords.find(item => item.kind === 'vr').title);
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
      poster.src = mediaURL(chapter.poster);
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
  function showPrototype(content,skill) {
    const { title, file, description, note } = skillPrototypes[skill.slug];
    const open = link(pair('在新分頁體驗原型 ↗','Try the prototype in a new tab'),mediaURL('assets/'+file));
    open.target = '_blank';
    open.rel = 'noopener noreferrer';
    const preview = open.cloneNode(false);
    preview.className = 'prototype-preview';
    preview.setAttribute('aria-label',title.join(' / ')+' · '+[...open.children].map(line => line.textContent).join(' / '));
    const image = new Image();
    image.src = mediaURL('assets/'+skill.cover);
    image.alt = '';
    image.width = 1680;
    image.height = 1050;
    preview.append(image);
    open.className = 'soundscape-play';
    const intro = document.createElement('div');
    intro.append(element('h2',title),element('p',description),open,element('small',note));
    const spread = document.createElement('section');
    spread.className = 'study-spread prototype-study';
    spread.append(intro,preview);
    content.replaceChildren(spread);
  }
  function syncShelf(index) {
    const menu=byId('shelf-links');
    const tiles=skills.map(({ label, slug, title, name },i)=>{
      const anchor=link(label,'#/work/'+slug);
      anchor.title=title.join(' / ');
      anchor.setAttribute('aria-label',anchor.title+' · '+[name].flat().join(' / '));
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
    const originals = works.filter(item => !item.project);
    const plates = originals.map(work => ({src: 'assets/' + work.file, title: work.title}));
    works.forEach(item => {
      const button=document.createElement('button');
      button.type='button';
      button.className='print-piece';
      button.setAttribute('aria-haspopup','dialog');
      const mount=document.createElement('span');
      mount.className='print-mount';
      const img = new Image();
      img.src = mediaURL('assets/'+item.file);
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
        else openArt(plates,originals.indexOf(item));
      });
      collection.append(button);
    });
    content.replaceChildren(collection);
  }

  function renderSkillRoute() {
    const slug = location.hash.slice('#/work/'.length);
    const index = location.hash.startsWith('#/work/') ? skills.findIndex(skill => skill.slug === slug) : -1;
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
    const { name, source, title } = skills[index];
    skillPage.dataset.skill=slug;
    const heading = byId('skill-page-title');
    writeText(heading,title);
    byId('shelf-tool').textContent = Array.isArray(name) ? skills[index].label : name;
    syncShelf(index);
    document.title = [name].flat()[0]+' · Kevin';
    const startSlug = history.state?.fromSkill || slug;
    skillReturn.href = '#skill-entry-' + startSlug;
    writeText(skillReturn.lastElementChild, pair('返回職業技能', 'Back to skills'));
    const content = byId('skill-page-body');
    if (Object.hasOwn(skillPrototypes, slug)) {
      showPrototype(content,skills[index]);
    } else if (Object.hasOwn(skillArtwork, slug)) {
      showSkillArtwork(content,skillArtwork[slug]);

    } else if (source === '#work-manchu') {
      const stage = windowProcess[slug];
      const text=document.createElement('div');
      text.append(element('h2',manchuProject.title),element('p',stage.note));
      const project=small('button',pair('查看完整裝置作品','See the full installation'),'soundscape-play');
      project.addEventListener('click',()=>showCase(caseRecords.indexOf(manchuProject),project));
      text.append(project);
      const spread=document.createElement('section');
      spread.className='study-spread';
      const figure=workFigure(stage.image,stage.title);
      enableInspection(figure.querySelector('img'),processPlates,()=>Object.keys(windowProcess).indexOf(slug));
      spread.append(text,figure);
      content.replaceChildren(spread);
      if (slug === 'touchdesigner') buildWindowFilms(content)();
    } else {
      const notes = Array.from(document.querySelector(source)?.querySelectorAll('span[lang]') || [],span=>span.textContent);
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
})();

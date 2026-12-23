'use strict';

const { showCase, currentProject, processPlates, buildWindowFilms } = (() => {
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
  function buildWindowFilms(host) {
    const video = archiveVideo();
    video.className = 'window-film';
    video.controls = true;
    video.poster = mediaURL(manchuCover);
    const clips = document.createElement('div');
    clips.className = 'window-clips';
    clips.setAttribute('role','group');
    clips.setAttribute('aria-label','選擇影片節選 / Choose an excerpt');
    function select(index) {
      const film = windowFilms[index];
      video.src = mediaURL(film.file);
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
      img.src = mediaURL(plate.src); img.alt=plate.title.join(' / ');
      [...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      writeText(figure.querySelector('figcaption'),stages[index].note);
      animateIn(figure);
    }
    for(const [i,stage] of stages.entries()) {
      const button=element('button',processPlates[i].title);
      const frame = new Image();
      frame.src = mediaURL(processPlates[i].src); frame.alt='';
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
  const windowPreview = archiveVideo();
  const archivePreview = archiveVideo();


  function makeCover(record) {
    const cover = document.createElement('div');
    cover.setAttribute('aria-hidden','true');
    cover.className = 'vhs-image';
    const posters = {manchu:manchuCover,moon:'assets/moon-cover.webp',vr:'assets/archive404-cover.jpg'};
    const image = new Image();
    image.decoding = 'async';
    image.dataset.cover = previewURL(record.poster || posters[record.kind]);
    image.alt = '';
    cover.append(image);
    if (record.clip) cover.append(archiveVideo());
    else if (record.kind === 'manchu') cover.append(windowPreview);
    else if (record.kind === 'vr') cover.append(archivePreview);
    cover.addEventListener('contextmenu',event => event.preventDefault());
    return cover;
  }
  function buildArchivePlayer(host) {
    const scenes = archiveScenes;
    const frame = document.createElement('div');
    frame.className = 'vr-frame';
    archivePreview.pause();
    const video = archiveVideo();
    video.className = 'vr-film';
    video.src = mediaURL(archivePreviewUrl);
    video.poster = mediaURL('assets/archive404-cover.jpg');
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
      img.src = mediaURL(scene.image);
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
      still.src = mediaURL(scene.poster);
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

  function setProjectAddress(kind) {
    // file:// only permits hash changes in some browsers.
    if (location.protocol === 'file:') return;
    const address = new URL(location.href);
    if (kind) {
      address.hash = '';
      address.searchParams.set('project', kind);
    }
    else address.searchParams.delete('project');
    if (address.href !== location.href) history.replaceState(history.state, '', address);
  }
  caseDialog.addEventListener('close', () => {
    if (caseDialog.open) return;
    stopArchivePlayer();
    setProjectAddress(null);
  });
  let activeCase = 0;
  let caseOpener = null;
  function currentProject() {
    return { activeCase, caseOpener };
  }
  function buildGiftBox(body) {
    const stage = document.createElement('section');
    stage.className = 'gift-stage';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gift-toggle';
    const box = document.createElement('span');
    box.className = 'gift-fold';
    const visual = new Image();
    visual.src = mediaURL('assets/moon-visual.webp');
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
    if (!record) return;
    stopArchivePlayer();
    let beginVideo;
    activeCase = index;
    if (!caseDialog.open) caseOpener = opener || (document.body.classList.contains('viewing-skill') ? document.activeElement : null);
    const backLabel = caseDialog.querySelector('.case-header .work-back > span:last-child');
    const backToWork = pair('返回作品頁','Back to work');
    const fromOverview = caseOpener?.closest('#overview');
    writeText(backLabel, fromOverview ? pair('返回作品總覽','Back to all work') : caseOpener ? backToWork : pair('返回精選作品','Back to selected work'));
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
    if (record.prototype || record.artwork) {
      const image = new Image();
      image.src = mediaURL(record.poster);
      image.alt = record.title.join(' / ');
      const plate = small('div','','vhs-plate');
      plate.append(image);
      body.append(plate);
      if (record.prototype) {
        const tryIt = link(pair('在新分頁體驗原型 ↗','Try the prototype in a new tab'),mediaURL('assets/'+record.file));
        tryIt.className='soundscape-play';
        tryIt.target='_blank';
        tryIt.rel='noopener noreferrer';
        const preview = tryIt.cloneNode(false);
        preview.className='vhs-app';
        preview.append(image);
        plate.append(preview,element('small',record.note));
        intro.append(tryIt);
      } else {
        enableInspection(image,[{src:record.poster,title:record.title}]);
      }
    } else if (record.kind === 'manchu') {
      beginVideo = buildWindowCase(body);
    } else if (record.clip) {
      const video = archiveVideo();
      video.controls = true;
      video.className = 'window-film';
      video.src = mediaURL(record.clip);
      video.poster = mediaURL(record.poster);
      video.setAttribute('aria-label',record.title.join(' / '));
      body.classList.add('window-case');
      body.append(video);
      if (record.url) {
        const play = link(pair('在新分頁試玩 ↗','Play in a new tab'),record.url);
        play.target='_blank';
        play.rel='noopener noreferrer';
        play.className='soundscape-play';
        intro.append(play);
      }
      if (record.still) {
        body.append(element('h3',pair('製作筆記','Production note')),workFigure('assets/'+record.still,record.note));
        const image = body.querySelector('figure img');
        enableInspection(image,[{src:'assets/'+record.still,title:record.title}]);
      }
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
    const copy = small('button',pair('複製作品連結','Copy project link'),'share-work');
    copy.type='button';
    copy.setAttribute('aria-live','polite');
    const address=new URL(document.querySelector('#contact .site-signature').href);
    address.searchParams.set('project',record.kind);
    copy.addEventListener('click',async()=>{
      try {
        await navigator.clipboard.writeText(address.href);
        writeText(copy,pair('已複製','Link copied'));
      } catch {
        const field=element('input','');
        field.readOnly=true;
        field.value=address.href;
        field.setAttribute('aria-label','作品連結 / Project link');
        copy.replaceWith(field);
        field.focus();
        field.select();
      }
    });
    related.append(copy);
    body.append(related);
    const other = caseRecords[(index+1)%caseRecords.length];
    writeText(byId('switch-case'),pair('下一個項目 · '+other.title[0],'Next · '+other.title[1]));
    const playing = byId('skill-page-body').querySelector('video:not([hidden])');
    if (playing && !playing.paused) playing.pause();
    if (!caseDialog.open) caseDialog.showModal();
    caseDialog.scrollTop = 0;
    animateIn(body);
    if (beginVideo) beginVideo();
    if (!caseOpener || fromOverview) setProjectAddress(record.kind);
  }
  // Only the centre sleeve plays. Stop it when reading a case or leaving the shelf.
  const previewUpdates = [];
  const gallery = byId('projects');
  const shelf = gallery.querySelector('.vhs-shelf');
  let inView = false;
  const dialogObserver = new MutationObserver(() => {
    for (const update of previewUpdates) update();
  });
  dialogObserver.observe(gallery, { attributes: true, attributeFilter: ['data-active','data-turning'] });
  new IntersectionObserver(entries => {
    inView = entries.at(-1).intersectionRatio >= .45;
    for (const update of previewUpdates) update();
  },{threshold:[0,.45]}).observe(shelf);
  for (const dialog of document.querySelectorAll('dialog')) {
    dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }

  caseRecords.forEach((record,i) => {
    const button = document.createElement('button');
    button.className = 'project-card';
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-label',['查看作品', 'View work', ...record.title,...record.category].join(' / '));
    button.append(makeCover(record));
    button.addEventListener('click',() => {
      const origin = button.getBoundingClientRect();
      showCase(i);
      if (compactMedia.matches || reducedMotion.matches || !origin.width || origin.bottom < 0 || origin.top > innerHeight) return;
      const box = caseDialog.getBoundingClientRect();
      const inset = [origin.top-box.top, box.right-origin.right, box.bottom-origin.bottom, origin.left-box.left];
      caseDialog.animate([{clipPath:'inset('+inset.map(n=>Math.max(0,n)+'px').join(' ')+')'},
        {clipPath:'inset(0px)'}],{duration:520, easing:'cubic-bezier(.65,0,.18,1)'});
    });
    const exhibit = document.createElement('article');
    exhibit.className = 'exhibit';
    exhibit.id = 'work-' + record.kind;
    exhibit.dataset.kind = record.kind;
    exhibit.append(button);
    if (record.clip) enableCoverPreview(button.querySelector("video"),record.clip);
    byId('cases').append(exhibit);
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
    toggle.className = 'vhs-preview';
    const exhibit = cover.closest('.exhibit');
    toggle.dataset.preview=exhibit.dataset.kind;
    toggle.hidden=true;
    shelf.append(toggle);
    let userPaused = reducedMotion.matches || !!navigator.connection?.saveData;
    let pending;
    function updateToggle() {
      const paused = video.paused;
      toggle.dataset.paused = paused;
      toggle.setAttribute('aria-label',paused ? '播放預覽 / Play preview' : '暫停預覽 / Pause preview');
      toggle.title = toggle.getAttribute('aria-label');
    }
    function syncPreview() {
      clearTimeout(pending);
      if (!inView || gallery.hasAttribute('data-turning') || gallery.dataset.active !== exhibit.dataset.kind ||
          userPaused || document.hidden || document.querySelector('dialog[open]')) {
        video.pause();
        return;
      }
      if (video.hasAttribute('src')) return playPreview();
      // Passing over a sleeve while scrubbing must not start a full film.
      pending=setTimeout(playPreview,compactMedia.matches ? 380 : 180);
    }
    function playPreview() {
      if (!video.hasAttribute('src')) video.src = previewURL(url);
      if (video.paused) video.play().catch(updateToggle);
    }
    toggle.addEventListener('click',() => {
      userPaused = !video.paused;
      clearTimeout(pending);
      if (userPaused) video.pause();
      else playPreview();
    });
    video.addEventListener('playing',() => cover.classList.add('has-frame'));
    video.addEventListener('error',() => cover.classList.remove('has-frame'));
    video.addEventListener('play',updateToggle);
    video.addEventListener('pause',updateToggle);
    updateToggle();
    previewUpdates.push(syncPreview);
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

  return { showCase, currentProject, processPlates, buildWindowFilms };
})();

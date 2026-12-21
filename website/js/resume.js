'use strict';

(() => {
  const email = contact.find(item => item.href.startsWith('mailto:'));
  function openLinkedDuty() {
    const id = location.hash.slice(1);
    if (!byId(id)?.matches('#roles li, #undergrad li')) return;
    byId(id).closest('details').open = true;
    byId(id).scrollIntoView({block:'center'});
  }
  window.addEventListener('hashchange',openLinkedDuty);
  if (location.hash) requestAnimationFrame(openLinkedDuty);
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
  byId('copy-mail').hidden = !email;
  if (email) byId('copy-mail').addEventListener('click',async () => {
    let copied = false;
    try {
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
      '嶺':'岭','動':'动','數':'数','碼':'码','讀':'读','級':'级','獲':'获','項':'项','攝':'摄','籃':'篮',
      '護':'护','飲':'饮','錶':'表','應':'应','軟':'软'
    };
    return [...value.normalize('NFKC').toLowerCase()].map(c => variants[c] || c).join('');
  }
  function addResult(label, target, text, open) {
    let keywords = searchKey(label.join(' ')+' '+text);
    if (/generative ai|生成式\s*ai|aigc/.test(keywords)) keywords += ' aigc generative ai 生成式ai 生成式 ai';
    entries.push({ label, text:keywords, target, open });
  }
  for (const [i,record] of caseRecords.entries()) {
    if (record.prototype) continue; // Keep the original prototype search result.
    addResult(record.title,byId('projects'),[...record.category,...record.description].join(' '),()=>showCase(i));
  }
  for (const skill of skills) {
    const prototype = skillPrototypes[skill.slug];
    if (!prototype) continue;
    const entry = byId('skill-entry-'+skill.slug);
    const keywords = [skill.name,skill.title,prototype.description,prototype.note,'UI UX app'].flat().join(' ');
    addResult(prototype.title,entry,keywords,() => entry.click());
  }
  for (const [i,role] of data.experience.entries()) addResult(role.title,roles[i],role.period.join(' ')+' '+role.duties.flatMap(item => item.text ?? item).join(' '),() => {roles[i].open = true;});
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
        if (caseDialog.open || !byId('skill-page').hidden) return;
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
    [...roles.querySelectorAll('summary')].forEach((summary,i)=>{
      summary.prepend(printIcon(data.experience[i].icon || 'graphics'));
      summary.parentElement.addEventListener('toggle',()=>{
        if (summary.parentElement.open) animateIn(summary.nextElementSibling);
        scheduleReading();
      });
    });
    // Keep the actual content, controls and anchor IDs in document flow.
    const chapters=[experience,byId('skills'),byId('about'),byId('education'),byId('strengths'),byId('contact')];
    byId('education').append(byId('languages'));
    byId('strengths').append(byId('interests'));
    grid.replaceChildren(...chapters);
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
    byId('about').querySelector('h2').after(profileButton);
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
    chapters.forEach((chapter,i)=>{
      const copy = document.createElement('div');
      copy.className='drift-copy';
      copy.append(...chapter.childNodes);
      chapter.append(copy);
      chapter.classList.add('drift-chapter');
      const title = copy.querySelector('h2');
      const label = [...title.children].map(line=>line.textContent);
      const nav = link(String(i+1).padStart(2,'0'),'#'+chapter.id);
      nav.setAttribute('aria-label',label.join(' / '));
      nav.append(small('span',label,'drift-tip'));
      byId('drift-index').append(nav);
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
})();

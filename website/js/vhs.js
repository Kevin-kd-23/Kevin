'use strict';

// The VHS archive lives inside one section. Its arc follows the document's native
// scroll on desktop; dragging, keys and the catalogue work at every screen size.
function createTapeDeck(gallery) {
  const deck = gallery.querySelector('.vhs-window');
  const shelf = deck.querySelector('.vhs-shelf');
  const stage = byId('cases');
  const cursor = shelf.querySelector('.vhs-cursor');
  const open = byId('vhs-open');
  const ruler = deck.querySelector('.vhs-ruler input');
  const index = byId('vhs-index');
  const originals = [...stage.querySelectorAll('.exhibit')];
  const count = originals.length;
  const steps = count - 1;
  const pin = matchMedia('screen and (min-width:901px) and (min-height:620px) and (prefers-reduced-motion:no-preference)');
  const number = i => String(i+1).padStart(2,'0');
  const wrap = value => ((value % count) + count) % count;
  const relative = value => wrap(value + count/2) - count/2;
  const smooth = t => t*t*(3-2*t);
  ruler.max = steps;
  gallery.style.setProperty('--steps',steps);

  // Each work owns one sleeve, keyboard target and permanent URL.
  const tapes = originals.map((tape,i) => {
    const record = caseRecords[i];
    const front = tape.querySelector('.project-card');
    const art = front.querySelector('img');
    const code = 'K–' + number(i);
    tape.classList.add('vhs-tape');
    tape.dataset.vhs = i;
    const spine = small('div','','vhs-spine');
    spine.setAttribute('aria-hidden','true');
    const thumb = art.cloneNode();
    thumb.draggable = art.draggable = false;
    spine.append(element('b',number(i)),thumb,element('strong',record.title),element('i','VHS'));
    tape.append(spine);
    const band = small('span','','vhs-band');
    band.append(element('b','K.'),element('i','VHS'),element('span',code));
    const print = small('span',record.title,'vhs-title');
    const end = small('span','','vhs-end');
    end.append(element('i',''),element('b','KEVIN'),element('span','▶'));
    front.prepend(band);
    if (!record.artwork && record.kind !== 'moon') front.append(print);
    front.append(end);
    const anchor = link(number(i),'#'+tape.id);
    anchor.setAttribute('aria-label',number(i)+' · '+record.title.join(' / '));
    anchor.append(small('span',record.title,'vhs-tooltip'));
    anchor.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== anchor.hash) history.pushState(null,'',anchor.hash);
      jump(i);
    });
    index.append(anchor);
    return {tape,front,jump:anchor,preview:shelf.querySelector('[data-preview="'+record.kind+'"]')};
  });

  // The spines and fronts share one request per artwork. Warm the shelf
  // on the first scroll towards it, or immediately on navigation intent.
  const galleryLinks = document.querySelectorAll('a[href="#projects"]');
  function loadCovers() {
    arrival.disconnect();
    stage.removeAttribute('data-waiting');
    for (const link of galleryLinks) {
      link.removeEventListener('pointerenter',loadCovers);
      link.removeEventListener('focus',loadCovers);
      link.removeEventListener('click',loadCovers);
    }
    for (const img of stage.querySelectorAll('img[data-cover]')) {
      const isActive = img.closest('.exhibit').dataset.kind === gallery.dataset.active;
      img.fetchPriority = isActive ? 'high' : 'low';
      img.src = img.dataset.cover;
      delete img.dataset.cover;
    }
  }
  if (compactMedia.matches) stage.setAttribute('data-waiting','');
  const arrival = new IntersectionObserver(entries => {
    if (entries.some(entry=>entry.isIntersecting)) loadCovers();
  },{rootMargin:compactMedia.matches ? '160px 0px 90px' : '300px 0px -36px'});
  arrival.observe(compactMedia.matches ? shelf : gallery);
  for (const link of galleryLinks) {
    link.addEventListener('pointerenter',loadCovers);
    link.addEventListener('focus',loadCovers);
    link.addEventListener('click',loadCovers);
  }

  let H, width, depth, gap, falloff;
  let position = 0, target = 0, selected = -1;
  let tiltX = 0, tiltY = 0, aimX = 0, aimY = 0;
  let frame = 0, last = 0, drag, swallow = false, wheelTimer;
  const arc = [];
  const perspective = 1400;
  let measured = '';
  function measure() {
    H = shelf.offsetHeight;
    if (!H) return;
    const gutter=Math.max(0,gallery.getBoundingClientRect().left);
    const mast=head.offsetHeight, pad=getComputedStyle(document.documentElement).scrollPaddingTop;
    const shelfWidth=shelf.offsetWidth;
    const signature=[H,shelfWidth,gutter,mast,pad].join('/');
    if (measured===signature) return;
    measured=signature;
    gallery.style.setProperty('--gutter',gutter+'px');
    gallery.style.setProperty('--mast',mast+'px');
    gallery.style.setProperty('--scroll-pad',pad);
    width = H * .177;
    depth = H * 474/900;
    gap = H * .037;
    falloff = H * (shelfWidth < 760 ? 1.05 : 1.38);
    shelf.style.setProperty('--ws',width+'px');
    shelf.style.setProperty('--depth',depth+'px');
    // Integrate perspective scale along the shelf to pack distant spines.
    arc.length = 0;
    for (let x=0, sum=0; x<=falloff*2; x++) {
      arc.push(sum);
      sum += 1/(1+Math.pow(x/falloff,1.6));
    }
    draw();
  }
  function caption(line,text,dir) {
    const next = element('span',text);
    const old = line.lastElementChild;
    line.replaceChildren(next);
    if (!old || reducedMotion.matches || compactMedia.matches) return;
    line.prepend(old);
    old.setAttribute('aria-hidden','true');
    const settings = {duration:440,easing:'cubic-bezier(.2,.8,.2,1)'};
    old.animate([{transform:getComputedStyle(old).transform},{transform:'translateY('+(-dir*106)+'%)'}],settings).onfinish=()=>old.remove();
    next.animate([{transform:'translateY('+(dir*106)+'%)'},{transform:'none'}],settings);
  }
  function activate(i,dir) {
    if (selected === i) return;
    const record = caseRecords[i];
    const focusInside = stage.contains(document.activeElement);
    selected = i;
    gallery.dataset.active = record.kind;
    tapes.forEach(({tape,front,jump,preview},j)=>{
      const active = i === j;
      tape.classList.toggle('is-current',active);
      front.tabIndex = active ? 0 : -1;
      front.setAttribute('aria-hidden',String(!active));
      if (preview) preview.hidden = !active;
      if (active) jump.setAttribute('aria-current','location');
      else jump.removeAttribute('aria-current');
    });
    if (focusInside) tapes[i].front.focus({preventScroll:true});
    const duration = record.clip ? ' · 0:'+String(record.duration).padStart(2,'0') : '';
    caption(open.children[0],record.title[0],dir);
    caption(open.children[1],record.title[1],dir);
    caption(open.children[2],record.category.map(s=>s+duration),dir);
    ruler.value = i;
    ruler.setAttribute('aria-valuetext',record.title.join(' / '));
    byId('vhs-count').value = folioNumber(i,count);
  }
  function place(node,r) {
    const distance = Math.abs(r);
    const openBy = smooth(clamp(1-distance));
    const extra = distance >= 1 ? Math.sign(r)/2 : (r+Math.sin(Math.PI*r)/Math.PI)/2;
    const offset = r*(width+gap)+(depth-width+gap*1.55)*extra;
    const along = Math.abs(offset)/falloff;
    const scale = 1/(1+Math.pow(along,1.6));
    const z = perspective*(1-1/scale)+openBy*H*.1;
    const x = Math.sign(offset)*arc[Math.min(arc.length-1,Math.round(Math.abs(offset)))]/scale;
    const y = H*(.21*(1-scale)+.012*openBy)/scale;
    // Keep the exposed surface near zero rotation for accurate pointer hits.
    const faceForward = distance < .985;
    const turn = Math.sign(offset)*Math.min(1,along)*26*(1-openBy) + (tiltY-90)*openBy + (faceForward ? 90 : 0);
    node.style.transform = 'translate3d('+x+'px,'+y+'px,'+z+'px) rotateX('+(tiltX*openBy)+'deg) rotateY('+turn+'deg)';
    // Avoid invalidating every nested label and thumbnail on each phone frame.
    if (!compactMedia.matches) {
      node.style.setProperty('--shade',(openBy*.55+(1-scale)*.44).toFixed(3));
      node.style.setProperty('--dimmer',((1-openBy)*.82).toFixed(3));
      node.style.setProperty('--fade',clamp(count-2*distance).toFixed(3));
    }
    node.classList.toggle('is-left',r<0);
    node.classList.toggle('is-open',faceForward);
  }
  function draw() {
    if (!H) return;
    const current = wrap(Math.round(position));
    tapes.forEach(({tape},i)=>place(tape,relative(i-position)));
    const turning = !!drag?.moved || Math.abs(position-target)>.22;
    gallery.toggleAttribute('data-turning',turning);
    const changed=selected!==current;
    activate(current,Math.sign(target-position) || 1);
    const mark = wrap(position);
    if (compactMedia.matches) {
      if (changed || !turning) ruler.parentElement.style.setProperty('--at',100*current/steps+'%');
    } else ruler.parentElement.style.setProperty('--at',100*(mark>steps ? current : mark)/steps+'%');
  }
  function animate(now) {
    frame = 0;
    const dt = Math.min(.05,(now-last)/1000);
    last = now;
    const approach = (a,b,k) => reducedMotion.matches || Math.abs(a-b)<.001 ? b : a+(b-a)*(1-Math.exp(-dt*k));
    position = approach(position,target,drag ? 18 : compactMedia.matches ? 16 : 8.4);
    tiltX = approach(tiltX,aimX,10);
    tiltY = approach(tiltY,aimY,10);
    draw();
    if (position!==target || tiltX!==aimX || tiltY!==aimY) wake();
  }
  function wake() { if (!frame) frame=requestAnimationFrame(animate); }

  function select(i,immediate=false) {
    target = i;
    if (immediate || reducedMotion.matches) { position = i; draw(); }
    else wake();
    const box = gallery.getBoundingClientRect();
    const top = box.top+scrollY-head.offsetHeight;
    if (pin.matches) {
      window.scrollTo({top:top+(box.height-deck.offsetHeight)*wrap(i)/steps,behavior:'instant'});
    } else if (immediate) {
      window.scrollTo({top,behavior:'instant'});
    }
  }
  function jump(i,immediate=false) {
    select(Math.round(position)+relative(i-Math.round(position)),immediate);
  }
  function sync(box) {
    if (!pin.matches || drag || !H) return;
    const travel = Math.max(1,box.height-deck.offsetHeight);
    const i = Math.round(steps*clamp((head.offsetHeight-box.top)/travel));
    if (i===wrap(Math.round(target))) return;
    target = Math.round(target)+relative(i-Math.round(target));
    if (box.top>=innerHeight || box.bottom<=0) position=target;
    wake();
  }
  function step(dir) { select(Math.round(target)+dir); }
  byId('vhs-prev').onclick = ()=>step(-1);
  byId('vhs-next').onclick = ()=>step(1);
  open.onclick = ()=>tapes[selected].front.click();
  ruler.oninput = ()=>jump(ruler.valueAsNumber);
  function keydown(event) {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey ||
        document.querySelector('dialog[open]') || event.target===ruler) return;
    if (!deck.contains(event.target)) {
      const rect=shelf.getBoundingClientRect();
      if (rect.top < head.offsetHeight || rect.bottom > innerHeight || event.target!==document.body) return;
    }
    if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
      event.preventDefault();
      step(event.key==='ArrowRight' ? 1 : -1);
    } else if (event.target===document.body && event.key==='Enter') open.click();
  }
  window.addEventListener('keydown',keydown);

  function rest() {
    aimX=aimY=0;
    shelf.classList.remove('over-sleeve');
    wake();
  }
  shelf.addEventListener('pointerleave',rest);
  shelf.addEventListener('dragstart',event=>event.preventDefault());
  shelf.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button!==0 || event.target.closest('.vhs-preview')) return;
    swallow=false;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,start:position,moved:false};
  });
  shelf.addEventListener('pointermove',event=>{
    if (drag?.id===event.pointerId) {
      const dx=drag.x-event.clientX;
      if (!drag.moved) {
        if (Math.abs(dx)<7 || Math.abs(dx)<Math.abs(drag.y-event.clientY)) return;
        shelf.setPointerCapture(event.pointerId);
        drag.moved=swallow=true;
        shelf.classList.add('pulling');
        rest();
      }
      target=drag.start+dx/Math.max(84,width+gap);
      wake();
      return;
    }
    if (event.pointerType==='touch' || reducedMotion.matches) return;
    const rect=shelf.getBoundingClientRect();
    const x=event.clientX-rect.left, y=event.clientY-rect.top;
    const hover=!!event.target.closest('.is-current .project-card');
    shelf.classList.toggle('over-sleeve',hover);
    cursor.style.transform='translate3d('+x+'px,'+y+'px,0)';
    aimX=hover ? (1-2*y/H)*5 : 0;
    aimY=hover ? (x-rect.width/2)/depth*14 : 0;
    wake();
  });
  function drop(event) {
    if (drag?.id!==event.pointerId) return;
    // Touch starts with implicit capture on the image. Transferring that
    // capture to the shelf must not end the swipe.
    if (event.type==='lostpointercapture' && event.target!==shelf) return;
    const {moved,start}=drag;
    drag=null;
    if (!moved) return;
    shelf.classList.remove('pulling');
    const diff=target-start;
    select(event.type==='pointerup' ? Math.round(start)+(Math.abs(diff)>.28 ? Math.round(diff)||Math.sign(diff) : 0) : Math.round(start));
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) window.addEventListener(type,drop);
  shelf.addEventListener('click',event=>{
    if (swallow && event.detail) {
      event.stopPropagation(); event.preventDefault(); swallow=false; return;
    }
    const tape=event.target.closest('.vhs-tape');
    if (!tape || event.target.closest('.vhs-preview')) return;
    const i=Number(tape.dataset.vhs);
    if (i!==selected || !event.target.closest('.project-card')) {
      event.stopPropagation();
      jump(i);
    }
    rest();
  },true);
  shelf.addEventListener('wheel',event=>{
    if (event.ctrlKey || Math.abs(event.deltaX)<=Math.abs(event.deltaY)) return;
    event.preventDefault();
    if (wheelTimer) return;
    step(Math.sign(event.deltaX));
    wheelTimer=setTimeout(()=>{wheelTimer=0;},220);
  },{passive:false});
  const resize=new ResizeObserver(measure);
  compactMedia.addEventListener('change',()=>{
    for (const {tape} of tapes) {
      for (const name of ['--shade','--dimmer','--fade']) tape.style.removeProperty(name);
    }
    measured='';
    measure();
  });
  resize.observe(shelf);
  resize.observe(head);
  activate(0,1);
  // Pinned desktop links need the travel distance during initial navigation.
  if (pin.matches) measure();
  return {sync,jump,pin};
}

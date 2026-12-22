'use strict';

(() => {
  const hero = document.querySelector('.hero');
  // The sticky masthead can change height when the viewport or font size changes.
  function fitCover() {
    hero.style.setProperty('--mast-height', head.getBoundingClientRect().height + 'px');
  }
  new ResizeObserver(fitCover).observe(head);

  // A temporary copy flies apart. The original text keeps its position and
  // remains intact for the finder, copying, assistive technology and print.
  function scatterLetters(ink, text = ink.textContent, range = 1) {
    const letters = Array.from(text);
    const layer = document.createElement('span');
    layer.className = 'burst-letters';
    layer.setAttribute('aria-hidden', 'true');
    letters.forEach((glyph,i) => {
      const piece = document.createElement('span');
      piece.dataset.glyph = glyph;
      const offset = (i - (letters.length - 1) / 2) * Math.min(1, 9 / letters.length) * range;
      const vertical = (i % 2 ? -1 : 1) * (.36 + (i % 3) * .14) * range;
      piece.style.setProperty('--flight', 'translate(' + offset * .24 + 'em,' + vertical + 'em) rotate(' + (offset * 7 + vertical * 24) + 'deg)');
      layer.append(piece);
    });
    ink.classList.add('scattering');
    ink.append(layer);
    const restore = () => {
      if (!layer.isConnected) return;
      ink.classList.remove('scattering');
      layer.remove();
    };
    layer.lastElementChild.addEventListener('animationend', restore, {once:true});
    layer.lastElementChild.addEventListener('animationcancel', restore, {once:true});
    return restore;
  }

  function mountIdentity() {
    const lines = Array.from(hero.querySelectorAll('#name > span, .byline span[lang]'));
    let pull, restore;
    const animations = [];
    const transform = (x,y) => 'translate(' + x + 'px,' + y + 'px) rotate(' + x * .045 + 'deg)';
    function reset() {
      restore?.();
      for (const anim of animations.splice(0)) anim.cancel();
      if (pull?.node.hasPointerCapture(pull.id)) pull.node.releasePointerCapture(pull.id);
      pull = null;
      for (const line of lines) line.style.removeProperty('transform');
    }
    function release(event) {
      if (event.pointerId !== pull?.id) return;
      const {node, dx, dy, moved, weights} = pull;
      pull = null;
      if (!moved && event.type === 'pointerup') {
        const signature = node.matches('#name [lang=en]');
        restore = scatterLetters(node, node.textContent + (signature ? '.' : ''), signature ? .44 : 1);
      }
      lines.forEach((line,i) => {
        line.style.removeProperty('transform');
        if (!moved && event.type !== 'pointerup') return;
        const x = moved ? dx * weights[i] : (line === node ? 14 : (i % 2 ? 38 : -38)) * weights[i];
        const y = moved ? dy * weights[i] : (line === node ? 12 : (i < lines.indexOf(node) ? -56 : 56)) * weights[i];
        const trail = [1,-.16,.045,0];
        if (!moved) trail.unshift(0);
        animations.push(line.animate(trail.map(n => ({transform:transform(x*n,y*n), easing:'ease-out'})),
          {duration:moved ? 480 : 620}));
      });
    }
    for (const line of lines) {
      line.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0 || reducedMotion.matches) return;
        reset();
        const weights = lines.map(other => {
          const r = other.getBoundingClientRect();
          const distance = Math.hypot(event.clientX-r.left-r.width/2, event.clientY-r.top-r.height/2);
          return other === line ? 1 : .64 * Math.exp(-distance / 180);
        });
        pull = {node:line, id:event.pointerId, x:event.clientX, y:event.clientY, dx:0, dy:0, weights};
        line.setPointerCapture(event.pointerId);
      });
      line.addEventListener('pointermove', event => {
        if (event.pointerId !== pull?.id) return;
        const dx = event.clientX - pull.x, dy = event.clientY - pull.y;
        if (!pull.moved && event.pointerType==='touch' && Math.abs(dy)>=Math.abs(dx)) return;
        if (!pull.moved && Math.hypot(dx,dy) < 6) return;
        pull.moved = true;
        pull.dx = Math.max(-160, Math.min(160,dx));
        pull.dy = Math.max(-160, Math.min(160,dy));
        lines.forEach((item,i) => {
          item.style.transform = transform(pull.dx*pull.weights[i], pull.dy*pull.weights[i]);
        });
      });
      for (const type of ['pointerup','pointercancel','lostpointercapture']) line.addEventListener(type, release);
    }
    reducedMotion.addEventListener('change', reset);
    window.addEventListener('blur', reset);
    window.addEventListener('resize', reset);
  }
  mountIdentity();

  function mountTypePoster() {
    const poster = byId('type-poster');
    const stack = poster.querySelector('.poster-stack');
    const words = Array.from(poster.querySelectorAll('.type-word'), node => ({
      node, ink: node.firstElementChild, x: 0, y: 0, rotation: 0, vx: 0, vy: 0, vr: 0
    }));
    const packedScale = .53;
    const releaseAt = .83;
    let frame = 0, last = 0, active = false;
    let wave = null, pull = null, suppressTap = false;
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
        const rotation = getComputedStyle(w.node.parentElement).transform;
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
      if (geometryDirty || scrollDirty) {
        const box = poster.getBoundingClientRect();
        if (!box.height) return;
        if (geometryDirty) measure(box);
        if (scrollDirty) readScroll(box);
      }
      speed = (speed + (target - pile) * .11 * dt) * (.71 ** dt);
      pile = Math.min(1.012, Math.max(-.025, pile + speed * dt));
      const falling = Math.abs(target - pile) + Math.abs(speed) > .0004;
      if (!falling) { pile = target; speed = 0; }
      poster.style.setProperty('--ring-opacity',clamp(1 - pile * 3).toFixed(2));
      const scale = (1 - (1 - packedScale) * pile).toFixed(4);

      let moving = false;
      const drag = .75 ** dt;
      if (wave && now - wave.start > 1050) wave = null;
      for (const w of words) {
        const cx = w.cx + w.dropX * pile, cy = w.cy + w.dropY * pile;
        let tx = 0, ty = 0, tr = 0;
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
          const phase = (now - wave.start - radius * .29) / 590;
          if (phase > 0 && phase < 1) {
            const pulse = Math.sin(phase * Math.PI * 2) * (1 - phase) * wave.power;
            // A hit on the very centre of a word still needs a direction.
            const direct = radius < 12;
            tx += (direct ? -.35 : wx / radius) * pulse;
            ty += (direct ? -.94 : wy / radius) * pulse;
            tr += pulse * (wx < 0 ? -.26 : .26);
          }
        }
        w.vx = (w.vx + (tx - w.x) * .12 * dt) * drag;
        w.vy = (w.vy + (ty - w.y) * .12 * dt) * drag;
        w.vr = (w.vr + (tr - w.rotation) * .12 * dt) * drag;
        w.x += w.vx * dt; w.y += w.vy * dt; w.rotation += w.vr * dt;
        // The original lines are tilted. Map page-space movement to each line's own axes.
        const x = cx - w.cx + w.x, y = cy - w.cy + w.y;
        w.ink.style.transform = 'translate('+(x*w.cos+y*w.sin).toFixed(2)+'px,'+
          (y*w.cos-x*w.sin).toFixed(2)+'px) rotate('+(w.rotation-w.angle*pile).toFixed(2)+'deg) scale('+scale+')';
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

    let restore;
    function reassemble() {
      restore?.();
      restore = null;
    }
    function scatterAt(point) {
      if (pile > .15) return;
      const box = poster.getBoundingClientRect();
      const hit = words.find(({ink}) => {
        const r = ink.getBoundingClientRect();
        return r.height > 28 && point.x >= r.left - box.left && point.x <= r.right - box.left
          && point.y >= r.top - box.top && point.y <= r.bottom - box.top;
      });
      if (!hit) return;
      restore = scatterLetters(hit.ink);
    }
    // A light pull on one word carries its neighbours and springs back on release.
    poster.addEventListener('pointerdown',event=>{
      suppressTap=false;
      if (reducedMotion.matches || !event.isPrimary || event.button!==0 || event.target.closest('.poster-eyes')) return;
      reassemble();
      const point=localPoint(event);
      if (geometryDirty) measure(poster.getBoundingClientRect());
      const dist=w=>Math.hypot(w.cx+w.dropX*pile-point.x,w.cy+w.dropY*pile-point.y);
      const word=(!pile && words.find(w=>w.node===event.target)) || words.reduce((a,b)=>dist(a)<dist(b)?a:b);
      const r=star.getBoundingClientRect();
      const handle=Math.hypot(event.clientX-r.left-r.width/2,event.clientY-r.top-r.height/2) <= r.width*.6;
      pull={...point,word,id:event.pointerId,dx:0,dy:0,handle};
      poster.setPointerCapture(event.pointerId);
      wave=null;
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
    function releasePull(event) {
      if (pull?.id!==event.pointerId) return;
      pull=null;
      releaseStar();
      poster.removeAttribute('data-pulling');
      wake();
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture']) {
      poster.addEventListener(type, releasePull);
    }

    function press(point) {
      if (reducedMotion.matches) {
        if (geometryDirty) measure(poster.getBoundingClientRect());
        const distance = w => Math.hypot(w.cx-point.x, w.cy-point.y);
        const nearest = words.reduce((a,b) => distance(a) < distance(b) ? a : b);
        nearest.node.classList.toggle('is-lit');
      } else {
        reassemble();
        scatterAt(point);
        ripple(point, Math.min(86, poster.clientWidth * .19));
      }
    }
    poster.addEventListener('click', event => { if (!suppressTap || !event.detail) press(localPoint(event)); suppressTap=false; });
    stack.addEventListener('keydown', event => {
      if (!['Enter',' '].includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat) press({ x: poster.clientWidth * .55, y: poster.clientHeight * .6 });
    });
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0; wave = pull = null;
      reassemble();
      releaseStar();
      poster.removeAttribute('data-pulling');
      pile = speed = target = 0;
      released = false;
      poster.style.removeProperty('--ring-opacity');
      for (const w of words) {
        w.x = w.y = w.rotation = w.vx = w.vy = w.vr = 0;
        w.ink.removeAttribute('style');
      }
    }
    const resize = new ResizeObserver(onResize);
    resize.observe(poster);
    resize.observe(stack);
    resize.observe(head);
    new IntersectionObserver(entries => {
      const entry=entries.at(-1);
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
    new IntersectionObserver(entries => {
      if (entries.at(-1).isIntersecting) {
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
})();

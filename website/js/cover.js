'use strict';

(() => {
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
})();

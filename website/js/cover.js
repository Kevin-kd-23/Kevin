'use strict';

(() => {
  const hero = document.querySelector('.hero');
  // The sticky masthead can change height when the viewport or font size changes.
  function fitCover() {
    hero.style.setProperty('--mast-height', head.getBoundingClientRect().height + 'px');
  }
  fitCover();
  new ResizeObserver(() => requestAnimationFrame(fitCover)).observe(head);

  const random = (min, max) => min + Math.random() * (max - min);

  // Only the temporary glyphs move independently. Leave the real line intact
  // for wrapping, search, screen readers and printing.
  function scatterLetters(ink, event) {
    const line = ink.firstChild;
    const hit = ink.getBoundingClientRect();
    const style = getComputedStyle(ink);
    const size = parseFloat(style.fontSize);
    const viewport = document.documentElement.clientWidth;
    const lineHeight = parseFloat(style.lineHeight);
    const signature = ink.matches('#name [lang=en]');
    const layer = document.createElement('span');
    layer.className = 'burst-letters';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.color = style.color;

    // Measure the original glyph positions, including kerning and line breaks,
    // even if a second tap lands while the word is still recoiling.
    const transform = ink.style.transform;
    ink.style.transform = 'none';
    const box = ink.getBoundingClientRect();
    const x = event.clientX - hit.left - (hit.width - box.width) / 2;
    const y = event.clientY - hit.top - (hit.height - box.height) / 2;
    const range = document.createRange();
    let index = 0, firstTop, last;
    for (const glyph of line.data) {
      range.setStart(line, index);
      index += glyph.length;
      range.setEnd(line, index);
      const rect = range.getBoundingClientRect();
      firstTop ??= rect.top;
      last = rect.right - box.left;
      if (glyph.trim()) addGlyph(glyph, rect.left - box.left, rect.top - firstTop, rect.width);
    }
    if (signature) addGlyph('.', last + .015 * size, 0, box.width - last);
    ink.style.transform = transform;
    ink.classList.add('scattering');
    ink.append(layer);

    function addGlyph(glyph, left, top, width) {
      const piece = document.createElement('span');
      piece.dataset.glyph = glyph;
      piece.style.left = left + 'px';
      piece.style.top = top + 'px';
      const dx = left + width / 2 - x, dy = top + lineHeight / 2 - y;
      const d = Math.hypot(dx, dy);
      const angle = d < size * .23 ? random(0, Math.PI * 2) : Math.atan2(dy, dx) + random(-.95, .95);
      const reach = Math.min(98, size * .8 + 17) * random(.68, 1.26) / (1 + d / (size * 4));
      // Redirect outward momentum vertically near the edge, especially on the K.
      const room = Math.cos(angle) < 0 ? box.left + left : viewport - box.left - left - width;
      const horizontal = Math.cos(angle) * reach;
      const fx = Math.sign(horizontal) * Math.min(Math.abs(horizontal), Math.max(0, room * .55 - size * .07));
      const fy = Math.sign(Math.sin(angle)) * Math.sqrt(Math.max(0, reach * reach - fx * fx));
      const spin = random(-52, 52) * clamp(room / (size * .9));
      const flight = n => 'translate(' + fx*n + 'px,' + fy*n + 'px) rotate(' + spin*n + 'deg)';
      layer.append(piece);
      piece.animate([
        { transform:'none', easing:'cubic-bezier(.12,.64,.22,1)' },
        { transform:flight(1), offset:.29, easing:'cubic-bezier(.42,0,.18,1)' },
        { transform:flight(-.075), offset:.76, easing:'ease-out' },
        { transform:'none' }
      ], { duration:random(600, 800), delay:Math.min(d * .32, 85) });
    }

    function restore() {
      if (!layer.isConnected) return;
      ink.classList.remove('scattering');
      layer.remove();
    }
    Promise.allSettled(layer.getAnimations({subtree:true}).map(a => a.finished)).then(restore);
    return restore;
  }

  function mountCoverType() {
    const poster = byId('type-poster');
    const stack = poster.querySelector('.poster-stack');
    const star = poster.querySelector('.paper-star');
    const selector = '#name > span[lang], .byline span[lang], .type-word';
    // One set of springs, in poster coordinates. The name and byline can have
    // negative coordinates. Only the poster words pack into rows on scroll.
    const words = Array.from(hero.querySelectorAll(selector), node => ({
      node, ink: node.matches('.type-word') ? node.firstElementChild : node,
      x:0, y:0, rotation:0, vx:0, vy:0, vr:0, dropX:0, dropY:0
    }));
    const posterWords = words.filter(w => w.ink !== w.node);
    const packedScale = .53;
    const releaseAt = .83;
    let frame = 0, last = 0, active = false;
    let pull = null, restore, reach;
    let pile = 0, speed = 0, target = 0, previousExit = 0, released = false;
    let scrollDirty = true, geometryDirty = true;

    function measure(box) {
      reach = Math.max(230, Math.min(480, hero.clientWidth * .31));
      for (const w of words) {
        const anchor = w.node.getBoundingClientRect();
        // Identity lines are their own moving anchors.
        const left = anchor.left - (w.node === w.ink ? w.x : 0);
        w.cx = left + anchor.width / 2 - box.left;
        w.cy = anchor.top + anchor.height / 2 - box.top - (w.node === w.ink ? w.y : 0);
        w.leftRoom = Math.max(0, left - 6);
        w.rightRoom = Math.max(0, hero.clientWidth - left - anchor.width - 6);
        w.tilt = Math.min(.32, 30 / anchor.width);
        w.strength = anchor.height < 32 ? .72 : 1;
      }
      const inset = Math.max(10, box.width * .035);
      const gap = Math.max(3, box.width * .009);
      const rows = [];
      let row;
      for (const w of posterWords) {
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

      const drag = .75 ** dt;
      let moving = false;
      for (const w of words) {
        let tx = 0, ty = 0, tr = 0;
        const held = pull?.moved && w === pull.word;
        if (pull?.moved) {
          tx = pull.dx * w.weight;
          ty = pull.dy * w.weight;
          // Use the full cover width. The column boundary is not a wall.
          const room = tx < 0 ? w.leftRoom : w.rightRoom;
          if (Math.abs(tx) > room * .65) {
            const extra = (Math.abs(tx) - room * .65) / Math.max(1, room * .35);
            tx = Math.sign(tx) * room * (1 - .35 * Math.exp(-extra));
          }
          tr = Math.max(-8, Math.min(8, tx * .05));
        }
        if (w.wave) {
          const phase = (now - w.wave.start) / 580;
          if (phase >= 1) w.wave = null;
          else if (phase > 0) {
            const pulse = Math.sin(phase * Math.PI * 2) * (1 - phase);
            tx += w.wave.dx * pulse;
            ty += w.wave.dy * pulse;
            tr += w.wave.spin * pulse;
          }
        }
        if (held) {
          // No spring lag between the pointer and the picked-up text.
          w.x = tx + pull.startX;
          w.y = ty + pull.startY;
          w.rotation = tr;
          w.vx = w.vy = w.vr = 0;
        } else {
          w.vx = (w.vx + (tx - w.x) * .12 * dt) * drag;
          w.vy = (w.vy + (ty - w.y) * .12 * dt) * drag;
          w.vr = (w.vr + (tr - w.rotation) * .12 * dt) * drag;
          w.x += w.vx * dt; w.y += w.vy * dt; w.rotation += w.vr * dt;
        }
        const resting = !held && !w.wave && !pull?.moved &&
          Math.abs(w.x) + Math.abs(w.y) + Math.abs(w.rotation) +
          Math.abs(w.vx) + Math.abs(w.vy) + Math.abs(w.vr) < .07;
        if (resting) w.x = w.y = w.rotation = w.vx = w.vy = w.vr = 0;
        else if (!held) moving ||= !!w.wave || Math.abs(tx-w.x) + Math.abs(ty-w.y) +
          Math.abs(tr-w.rotation) + Math.abs(w.vx) + Math.abs(w.vy) + Math.abs(w.vr) > .07;
        const packed = w.node !== w.ink && pile !== 0;
        const x = w.x + w.dropX * pile, y = w.y + w.dropY * pile;
        w.ink.style.transform = resting && !packed ? '' :
          'translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px) rotate('+w.rotation.toFixed(2)+'deg)' +
          (packed ? ' scale('+scale+')' : '');
      }
      if (falling || moving) frame = requestAnimationFrame(update);
    }

    function wake() {
      if (!frame && active && !reducedMotion.matches && !document.hidden) {
        last = performance.now() - 16;
        frame = requestAnimationFrame(update);
      }
    }
    function onScroll() { scrollDirty = true; wake(); }
    function onResize() { geometryDirty = true; onScroll(); }
    function localPoint(event) {
      const box = poster.getBoundingClientRect();
      if (geometryDirty) measure(box);
      return { x:event.clientX - box.left, y:event.clientY - box.top };
    }
    function distance(w, point) {
      return Math.hypot(w.cx + w.dropX*pile + w.x - point.x, w.cy + w.dropY*pile + w.y - point.y);
    }
    function nearest(point) {
      return posterWords.reduce((a,b) => distance(a,point) < distance(b,point) ? a : b);
    }

    function press(point, hit, event) {
      if (reducedMotion.matches) {
        hit.node.classList.toggle('is-lit');
        return;
      }
      restore?.();
      if (event && (hit.node === hit.ink || pile < .15)) restore = scatterLetters(hit.ink, event);
      const now = performance.now();
      const power = Math.min(84, reach * .21);
      for (const w of words) {
        const d = distance(w, point);
        const dx = w.cx + w.dropX*pile + w.x - point.x;
        const dy = w.cy + w.dropY*pile + w.y - point.y;
        const angle = d < 12 ? random(0, 2*Math.PI) : Math.atan2(dy, dx) + random(-.38, .38);
        const force = power * w.strength * random(.78, 1.19) * (w === hit ? .36 : .24 + .76 * Math.exp(-d / reach));
        const edge = w === hit ? .25 : .78;
        w.wave = {
          start:now + Math.min(d * .32, 215),
          dx:Math.min(w.rightRoom * edge, Math.max(-w.leftRoom * edge, Math.cos(angle) * force)),
          dy:Math.sin(angle) * force, spin:random(-w.tilt, w.tilt) * force
        };
      }
      wake();
    }

    hero.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || pull || event.target.closest('a,button')) return;
      const node = event.target.closest(selector);
      if (!node && !poster.contains(event.target)) return;
      const point = localPoint(event);
      const handle = event.target === star;
      const hit = words.find(w => w.node === node);
      const word = handle ? null : hit || nearest(point);
      pull = { ...point, id:event.pointerId, handle, hit, word, moved:false, dx:0, dy:0 };
      for (const w of words) {
        w.weight = word === w ? 1 : .1 + .62 * Math.exp(-distance(w,point) / reach);
      }
      hero.setPointerCapture(event.pointerId);
    });

    // Follow closely at first, then gradually add resistance to long pulls.
    function stretch(delta) {
      const limit = reach * .42;
      const overflow = Math.max(0, Math.abs(delta) - limit);
      return overflow ? Math.sign(delta) * limit * (1 + .6 * (1 - Math.exp(-overflow / limit))) : delta;
    }
    hero.addEventListener('pointermove', event => {
      if (pull?.id !== event.pointerId) return;
      const point = localPoint(event);
      const dx = point.x - pull.x, dy = point.y - pull.y;
      if (!pull.moved) {
        const touch = event.pointerType === 'touch';
        if (Math.hypot(dx,dy) < (touch ? 8 : 4)) return;
        if (touch && Math.abs(dy) >= Math.abs(dx)) return;
        pull.moved = true;
        if (reducedMotion.matches) return;
        pull.startX = pull.word?.x || 0;
        pull.startY = pull.word?.y || 0;
        restore?.();
        for (const w of words) w.wave = null;
        hero.setAttribute('data-pulling','');
      }
      if (reducedMotion.matches) return;
      pull.dx = stretch(dx);
      pull.dy = stretch(dy);
      if (pull.handle) {
        const inset = star.offsetWidth / 2;
        const x = Math.min(poster.clientWidth-inset, Math.max(inset,point.x));
        const y = Math.min(poster.clientHeight-inset, Math.max(inset,point.y));
        star.style.translate = (x-star.offsetLeft-inset)+'px '+(y-star.offsetTop-inset)+'px';
        star.style.rotate = pull.dx*.8+'deg';
      }
      wake();
    });

    function releasePull(event) {
      if (pull?.id !== event.pointerId) return;
      const { moved, hit, word } = pull;
      pull = null;
      releaseStar();
      hero.removeAttribute('data-pulling');
      if (!moved && event.type === 'pointerup') {
        const point = localPoint(event);
        press(point, word || nearest(point), hit && event);
      } else wake();
    }
    function releaseStar() {
      star.style.removeProperty('translate');
      star.style.removeProperty('rotate');
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture']) {
      hero.addEventListener(type, releasePull);
    }
    function activateStack() {
      if (geometryDirty) measure(poster.getBoundingClientRect());
      const point = { x:poster.clientWidth * .55, y:poster.clientHeight * .6 };
      press(point, nearest(point));
    }
    stack.addEventListener('click', event => { if (!event.detail) activateStack(); });
    stack.addEventListener('keydown', event => {
      if (!['Enter',' '].includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat) activateStack();
    });

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      const id = pull?.id;
      pull = null;
      if (id != null && hero.hasPointerCapture(id)) hero.releasePointerCapture(id);
      restore?.();
      releaseStar();
      hero.removeAttribute('data-pulling');
      pile = speed = target = 0;
      released = false;
      poster.style.removeProperty('--ring-opacity');
      for (const w of words) {
        w.wave = null;
        w.x = w.y = w.rotation = w.vx = w.vy = w.vr = 0;
        w.ink.style.removeProperty('transform');
      }
    }
    const resize = new ResizeObserver(onResize);
    for (const node of [hero, poster, stack, head, byId('name'), hero.querySelector('.byline')]) resize.observe(node);
    document.fonts.ready.then(onResize);
    new IntersectionObserver(entries => {
      const entry = entries.at(-1);
      active = entry.isIntersecting;
      if (active) {
        window.addEventListener('scroll', onScroll, { passive: true });
        if (previousExit === 1 && entry.boundingClientRect.top < 0) pile = 1;
        onResize();
      } else {
        window.removeEventListener('scroll', onScroll);
        reset();
        previousExit = entry.boundingClientRect.bottom <= 0 ? 1 : 0;
      }
    }).observe(hero);
    window.addEventListener('blur', () => { if (pull) { reset(); onResize(); } });
    reducedMotion.addEventListener('change', () => { reset(); onResize(); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) reset();
      else onResize();
    });
  }
  mountCoverType();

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

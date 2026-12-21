'use strict';

(() => {
  const video = document.getElementById('cybernetic');
  const hero = video.closest('.hero');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  // The supplied clip turns from profile to front, then right and holds.
  // Times mark the three poses in this particular recording.
  const rest = 0.94, front = 1.93, end = 3.2, step = 1 / 24;
  let target = rest, active = false, frame = 0, last = 0, touchTimer;

  function requestPose() {
    if (!active || document.hidden || frame || video.seeking || video.readyState < 1 || video.error) return;
    if (Math.abs(target - video.currentTime) >= step / 2) frame = requestAnimationFrame(turn);
  }

  function turn(time) {
    frame = 0;
    if (!active || document.hidden || video.seeking || video.error) return;
    const gap = target - video.currentTime;
    if (Math.abs(gap) < step / 2) return;
    const elapsed = time - last > 140 ? 16.7 : Math.min(65, time - last);
    last = time;
    const ease = motion.matches ? 1 : 1 - Math.exp(-elapsed / 84);
    const delta = Math.min(Math.abs(gap), Math.max(step, Math.abs(gap) * ease));
    video.currentTime = Math.max(0, video.currentTime + Math.sign(gap) * delta);
  }

  function follow(event) {
    if (!active || motion.matches || !event.isPrimary || document.hidden) return;
    clearTimeout(touchTimer);
    const box = video.getBoundingClientRect();
    const centre = box.left + box.width * .7;
    const x = Math.max(0, Math.min(innerWidth, event.clientX));
    target = x < centre
      ? front * Math.pow(x / Math.max(1, centre), 1.3)
      : front + (end - front) * (x - centre) / Math.max(1, innerWidth - centre);
    requestPose();
  }

  function relax() {
    clearTimeout(touchTimer);
    target = rest;
    requestPose();
  }
  function endTouch(event) {
    if (event.pointerType === 'touch') touchTimer = setTimeout(relax, 950);
  }

  // Let each seek finish before requesting another frame, including on slow decoders.
  video.addEventListener('loadedmetadata', requestPose);
  video.addEventListener('seeked', requestPose);
  video.addEventListener('error', () => hero.classList.add('portrait-missing'));
  if (video.error) hero.classList.add('portrait-missing');
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    if (active) requestPose();
    else relax();
  }).observe(video);
  window.addEventListener('pointermove', follow, { passive:true });
  window.addEventListener('pointerdown', follow, { passive:true });
  window.addEventListener('pointerup', endTouch, { passive:true });
  window.addEventListener('pointercancel', endTouch, { passive:true });
  document.documentElement.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch') relax();
  });
  document.addEventListener('visibilitychange', relax);
  motion.addEventListener('change', relax);
})();

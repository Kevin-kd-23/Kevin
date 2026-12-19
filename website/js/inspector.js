'use strict';

const { openArt, enableInspection } = (() => {
  // One inspector serves both the printed pieces and the original process images.
  const artPlane = byId('art-plane');
  const artImage = artPlane.querySelector('img');
  let artSet = [], artIndex = 0, artScale = 1, panX = 0, panY = 0, drag = null;
  let pausedForArt;
  function positionArt() {
    const w = Math.max(0, (artImage.offsetWidth * artScale - artPlane.clientWidth) / 2);
    const h = Math.max(0, (artImage.offsetHeight * artScale - artPlane.clientHeight) / 2);
    panX = Math.max(-w, Math.min(w,panX));
    panY = Math.max(-h, Math.min(h,panY));
    artImage.style.transform = 'translate('+panX+'px,'+panY+'px) scale('+artScale+')';
    artPlane.classList.toggle('magnified',artScale>1);
    byId('art-fit').textContent = Math.round(artScale*100)+'%';
    byId('art-less').disabled = artScale <= 1;
    byId('art-more').disabled = artScale >= 5;
  }
  function zoomArt(level,x=0,y=0) {
    const next = Math.max(1, Math.min(5, level));
    panX = x + (panX-x) * next/artScale;
    panY = y + (panY-y) * next/artScale;
    artScale = next;
    positionArt();
  }
  function displayArt(index) {
    artIndex = (index+artSet.length)%artSet.length;
    const item = artSet[artIndex];
    writeText(byId('art-title'),item.title);
    artImage.alt = item.title.join(' / ');
    artImage.src = mediaURL(item.src);
    byId('art-count').value=folioNumber(artIndex,artSet.length);
    for (const id of ['art-prev','art-next']) byId(id).disabled=artSet.length===1;
    drag = null;
    panX = panY = 0;
    zoomArt(1);
  }
  function openArt(items,index) {
    artSet = items;
    pausedForArt = document.querySelector('#case-dialog[open] video, #skill-page:not([hidden]) video');
    if (pausedForArt?.paused) pausedForArt = null;
    pausedForArt?.pause();
    displayArt(index);
    artView.showModal();
    artPlane.focus({preventScroll:true});
  }
  function enableInspection(image,items,position=()=>0) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'inspect';
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-label','放大查看圖片 / Inspect image');
    image.replaceWith(button);
    button.append(image);
    button.addEventListener('click',()=>openArt(items,position()));
  }
  artView.addEventListener('close',()=>{
    if (artView.open) return;
    if (pausedForArt?.isConnected && pausedForArt.getClientRects().length) pausedForArt.play().catch(()=>{});
    pausedForArt=null;
    drag=null;
    artImage.removeAttribute('src');
    artSet=[];
  });
  artImage.addEventListener('load',positionArt);
  new ResizeObserver(()=>{if(artView.open) positionArt()}).observe(artPlane);
  byId('art-prev').onclick=()=>displayArt(artIndex-1);
  byId('art-next').onclick=()=>displayArt(artIndex+1);
  byId('art-fit').onclick=()=>zoomArt(1);
  byId('art-more').onclick=()=>zoomArt(artScale+.5);
  byId('art-less').onclick=()=>zoomArt(artScale-.5);
  function zoomAtPointer(event,level) {
    const r=artPlane.getBoundingClientRect();
    zoomArt(level,event.clientX-r.left-r.width/2,event.clientY-r.top-r.height/2);
  }
  artPlane.addEventListener('wheel', event=>{
    if (event.ctrlKey || event.metaKey || !event.deltaY) return;
    event.preventDefault();
    zoomAtPointer(event,artScale * Math.exp(-Math.sign(event.deltaY)*.17));
  },{passive:false});
  artPlane.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button!==0) return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:panX,top:panY};
    artPlane.setPointerCapture(event.pointerId);
  });
  artPlane.addEventListener('pointermove',event=>{
    if (!drag || event.pointerId!==drag.id || artScale===1) return;
    panX=drag.left+event.clientX-drag.x;
    panY=drag.top+event.clientY-drag.y;
    positionArt();
  });
  artPlane.addEventListener('pointerup',event=>{
    if (!drag || event.pointerId!==drag.id) return;
    const x=event.clientX-drag.x, y=event.clientY-drag.y;
    drag=null;
    if(Math.hypot(x,y)<6) zoomAtPointer(event,artScale===1?2.4:1);
    else if(artScale===1 && Math.abs(x)>45 && Math.abs(x)>Math.abs(y)) displayArt(artIndex-Math.sign(x));
  });
  artPlane.addEventListener('lostpointercapture',()=>{drag=null;});
  artView.addEventListener('keydown',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey) return;
    const key = event.key;
    if(key==='ArrowRight'||key==='ArrowLeft') displayArt(artIndex+(key==='ArrowRight'?1:-1));
    else if(key==='+'||key==='=') zoomArt(artScale+.5);
    else if(key==='-') zoomArt(artScale-.5);
    else if(key==='0') zoomArt(1);
    else if(key==='Enter' && event.target===artPlane) zoomArt(artScale===1?2.4:1);
    else return;
    event.preventDefault();
  });

  return { openArt, enableInspection };
})();

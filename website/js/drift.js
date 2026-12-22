'use strict';

(() => {
  const track=byId('drift'), view=track.querySelector('.drift-view');
  const jelly=byId('drift-jelly'), canvas=byId('drift-ribbon');
  const intro=track.querySelector('.drift-intro'), thumb=track.querySelector('.drift-meter i');
  const fallback=track.querySelector('.drift-fallback');
  const typeLayers=track.querySelectorAll('.drift-type');
  const hud=track.querySelector('.drift-hud');
  const panels=[...track.querySelectorAll('.drift-chapter')];
  const copies=panels.map(p=>p.querySelector('.drift-copy'));
  const marks=[...byId('drift-index').children];
  const words=['DESIGN CV',...panels.map(p=>p.querySelector('h2 [lang=en]').textContent.toUpperCase())];
  const narrow=matchMedia('(max-width:860px)');
  const smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const mix=(a,b,t)=>a+(b-a)*t;
  const ease=t=>t*t*t*(t*(6*t-15)+10);

  // The template's curved type strip. Only the type is a WebGL texture.
  // The keyed film stays in the DOM so local file:// playback never needs
  // cross-origin access to the video pixels.
  function ribbon() {
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
    if (!gl) return null;
    const program=gl.createProgram();
    const shaders=[
      [gl.VERTEX_SHADER,`
        layout(location=0) in vec2 a;
        uniform vec4 word, place;
        uniform vec2 origin;
        out vec2 v;
        out float edge;
        void main(){
          float t=(a.x-.5)*word.x+word.y;
          float th=clamp(t/9.,-1.45,1.45);
          float x=9.*sin(th),z=9.*(1.-cos(th))*.82;
          float y=(a.y-.5)*1.13-3.6*pow(smoothstep(.8,8.,t),1.25)-.012*t*t;
          float w=11.-z;
          v=vec2(a.x*word.z,word.w+(1.-a.y)*place.z);
          vec2 pos=vec2(x,y)*8.14*place.xy;
          edge=pos.x/(w*place.w);
          gl_Position=vec4(pos+origin*w,0.,w);
        }`],
      [gl.FRAGMENT_SHADER,`
        uniform sampler2D atlas;
        in vec2 v;
        in float edge;
        out vec4 colour;
        void main(){
          float alpha=texture(atlas,v).a*(1.-smoothstep(.91,1.,abs(edge)));
          colour=vec4(vec3(.043,.043,.063)*alpha,alpha);
        }`]
    ];
    for (const [type,source] of shaders) {
      const sh=gl.createShader(type);
      gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh,gl.COMPILE_STATUS)) return null;
      gl.attachShader(program,sh);
      gl.deleteShader(sh);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const word=gl.getUniformLocation(program,'word'), place=gl.getUniformLocation(program,'place');
    const origin=gl.getUniformLocation(program,'origin');
    const cols=72,strip=new Float32Array((cols+1)*4);
    for(let i=0;i<=cols;i++) strip.set([i/cols,0,i/cols,1],4*i);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,strip,gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    const sheet=document.createElement('canvas');
    const row=384,em=330;
    sheet.width=2304; sheet.height=row*words.length;
    const ctx=sheet.getContext('2d');
    ctx.font=em+'px "Drift Anton"';
    ctx.letterSpacing='6px';
    ctx.textBaseline='middle';
    let start=0;
    const layout=words.map((text,i)=>{
      const m=ctx.measureText(text), width=m.width+16;
      ctx.fillText(text,8,(i+.5)*row+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
      const len=width/em*.86, centre=start+len/2;
      start+=len+2.8;
      const angle=len/18;
      return {len,centre,u:width/sheet.width,half:9*Math.sin(angle)*8.14/(11-9*(1-Math.cos(angle))*.82)};
    });
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    const draw=(w,h,i,t,x,y,space,height)=>{
      const dpr=Math.min(1.75,devicePixelRatio||1);
      if (canvas.width!==Math.round(w*dpr) || canvas.height!==Math.round(h*dpr)) {
        canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
        gl.viewport(0,0,canvas.width,canvas.height);
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      const a=layout[i],b=layout[i+1],centre=mix(a.centre,b.centre,t);
      const sx=Math.min(space*.89/mix(a.half,b.half,t),height*h/w*1.22);
      gl.uniform4f(place,sx,Math.min(sx*w/h*1.13,height),1/words.length,space);
      gl.uniform2f(origin,x*2-1,1-y*2);
      layout.forEach((item,j)=>{
        if (Math.abs(item.centre-centre)>7) return;
        gl.uniform4f(word,item.len,item.centre-centre,item.u,j/words.length);
        gl.drawArrays(gl.TRIANGLE_STRIP,0,(cols+1)*2);
      });
    };
    return draw;
  }

  let drawType, loading=false, inRange=false, visible=false;
  function startType() {
    if (loading || drawType || compactMedia.matches) return;
    loading=true;
    document.fonts.load('330px "Drift Anton"','DESIGN CV').then(()=>{
      drawType=ribbon();
      track.querySelector('.drift-scene').classList.toggle('rendered',!!drawType && !compactMedia.matches);
      queueRead();
    }).catch(()=>{/* The same titles remain in the HTML fallback. */});
  }
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    drawType=null;
    canvas.closest('.drift-scene').classList.remove('rendered');
    queueRead();
  });
  canvas.addEventListener('webglcontextrestored',()=>{loading=false;startType();});

  // A quiet field of points behind the type, as in the supplied sky.
  let seed=7;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  const dust=small('div','','drift-dust');
  canvas.before(dust);
  for (let i=0;i<(compactMedia.matches ? 7 : 40);i++) {
    const dot=document.createElement('i');
    dot.style.cssText='left:'+rnd()*100+'%;width:'+(i%4 ? .7+rnd()*1.7 : .35+rnd()*.88)+'svh;'+
      'animation-duration:'+(38+rnd()*72)+'s;animation-delay:-'+rnd()*110+'s';
    dust.append(dot);
  }
  const sound=byId('drift-sound');
  let audio, gain;
  function setAudio(on) {
    sound.setAttribute('aria-pressed',String(on));
    sound.querySelector('b').textContent=on?'ON':'OFF';
    if (!audio) return;
    if (on) audio.resume();
    gain.gain.setTargetAtTime(on ? .30 : 0,audio.currentTime,.28);
  }
  sound.hidden=!window.AudioContext;
  sound.addEventListener('click',()=>{
    if (!audio) {
      audio=new AudioContext();
      gain=audio.createGain(); gain.gain.value=0;
      const buffer=audio.createBuffer(2,audio.sampleRate*4,audio.sampleRate);
      for(let c=0;c<2;c++){
        const data=buffer.getChannelData(c);
        let last=0;
        for(let i=0;i<data.length;i++){
          last=(last+.02*(Math.random()*2-1))/1.02;
          data[i]=last*3.5;
        }
      }
      const src=audio.createBufferSource(),lp=audio.createBiquadFilter();
      src.buffer=buffer; src.loop=true;
      lp.type='lowpass'; lp.frequency.value=520;
      const lfo=audio.createOscillator(),lg=audio.createGain();
      lfo.frequency.value=.09; lg.gain.value=240; lfo.connect(lg).connect(lp.frequency);
      src.connect(lp).connect(gain).connect(audio.destination);
      src.start(); lfo.start();
    }
    setAudio(sound.getAttribute('aria-pressed')!=='true');
  });

  let previous=-1, reading=0, motion=0, clock=0;
  let px=0,py=0,dx=0,dy=0;
  let pose;
  function drift(now) {
    motion=0;
    if(!pose) return;
    const calm=reducedMotion.matches;
    const light=compactMedia.matches;
    if (!calm) clock+=Math.min(60,now-(drift.last||now))*.001;
    drift.last=now;
    px+=(dx-px)*.085; py+=(dy-py)*.085;
    const {w,h,x,y,size,s}=pose;
    const roll=calm ? 0 : Math.sin(s*13+.4)*5.7+(light ? 0 : Math.sin(clock*.5)*1.65);
    const tx=w*(x+(calm?0:px*.009))-h*9/32;
    const ty=h*(y-.5+(calm||light?0:.010*Math.sin(clock*.8)+py*.009));
    jelly.style.transform='translate3d('+tx+'px,'+ty+'px,0) rotate('+roll+'deg) scale('+size+')';
    if (visible && !calm && !light) motion=requestAnimationFrame(drift);
  }
  function wake() { if (!motion) motion=requestAnimationFrame(drift); }
  // Only the rear lettering and specks recede behind the reading columns.
  // Both masks live below the film. The CV itself paints just its glyphs.
  function syncLayers(rect,edges) {
    const {w,h,x,y,size,phase}=pose;
    const side=h*size*.245, high=h*size*.46;
    const phone=narrow.matches;
    // Let the final fragments of one word dissolve before the next enters.
    let clear=smooth(Math.abs(phase-.5)/.31);
    const fade=(axis,a,b)=>'linear-gradient(to '+axis+',black '+(a-48)+'px,transparent '+a+
      'px,transparent '+b+'px,black '+(b+48)+'px)';
    let n=0;
    edges.forEach((box,j)=>{
      const top=box.top-rect.top, bottom=box.bottom-rect.top;
      const over=box.left<w*x+side && box.right>w*x-side && top<h*y+high && bottom>h*y-high;
      copies[j].classList.toggle('over-jelly',over);
      if (top>h+48 || bottom<-48 || n>=typeLayers.length) return;
      if (phone) {
        // The large title fades out as the first line reaches it.
        const gap=Math.max(top-h*y,h*y-bottom);
        clear=Math.min(clear,smooth((gap/(size*h)-.22)/.19));
        // The phone layout has one column. Fading that title is sufficient,
        // without repainting two full-screen gradient masks on each scroll.
        return;
      }
      typeLayers[n++].style.maskImage=fade('right',box.left,box.right)+','+fade('bottom',top,bottom);
    });
    canvas.style.opacity=fallback.style.opacity=clear;
    hud.classList.toggle('reading',phone && edges.some(box=>box.bottom>rect.bottom-56 && box.top<rect.bottom-8));
    while (n<typeLayers.length) {
      const layer=typeLayers[n++];
      if (layer.style.maskImage) layer.style.removeProperty('mask-image');
    }
  }
  function read() {
    reading=0;
    if (!visible) return;
    const w=view.clientWidth,h=view.clientHeight;
    if (!w || !h) return;
    const rect=view.getBoundingClientRect(), mobile=narrow.matches;
    const frames=panels.map(p=>p.getBoundingClientRect());
    const edges=copies.map((n,j)=>frames[j].top>rect.bottom+64 || frames[j].bottom<rect.top-64
      ? frames[j] : n.getBoundingClientRect());
    const total=track.offsetHeight-h;
    const s=clamp((rect.top-track.getBoundingClientRect().top)/total);
    // Stay on a chapter for its entire expanded height. Only the space
    // between successive sections drives the transition to the next word.
    let i=0,t=0;
    for (let j=0;j<frames.length;j++){
      const end=frames[j].top-rect.top;
      const begin=j===0 ? end-h : frames[j-1].bottom-rect.bottom;
      i=j;
      t=clamp(-begin/Math.max(1,end-begin));
      if (end>=0) break;
    }
    const idx=Math.max(0,i+(t>=.5?1:0)-1);
    if (idx!==previous) {
      marks.forEach((link,j)=>j===idx?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
      previous=idx;
    }
    const fade=i===0 ? 1-smooth((t-.025)/.21) : 0;
    intro.style.opacity=fade;
    intro.style.visibility=fade ? 'visible':'hidden';
    thumb.style.transform='translateY('+s*1011+'%)';
    dust.style.transform='translate3d('+(s*6-3)+'%,0,0)';
    if (!compactMedia.matches) view.style.backgroundPosition=(43+12*s)+'% center';
    const side=j=>j===0||mobile ? .5 : j%2 ? .731 : .269;
    const move=reducedMotion.matches ? Math.round(t) : smooth((t-.19)/.62);
    const x=mix(side(i),side(i+1),move);
    const front=i===0 ? 1-move : 0;
    const mid=mobile ? Math.min(.39*h,.69*w)/h : 1;
    const y=mix(mobile?mid*.50:.50,.473,front);
    const space=mix(mobile ? .91 : .415,mobile ? .94 : .86,front);
    const size=mix(mobile ? mid*.98 : Math.min(.94,w/h*.61),Math.min(.95,w/h*1.24),front);
    const phase=reducedMotion.matches ? Math.round(t) : ease(t);
    pose={w,h,x,y,size,s,phase};
    syncLayers(rect,edges);
    const baseY=y-size*.071;
    if (drawType && !compactMedia.matches) drawType(w,h,i,phase,x,baseY,space,size*1.07);
    else {
      const text=words[i+Math.round(t)];
      if (fallback.textContent!==text) fallback.textContent=text;
      fallback.style.left=x*100+'%';
      fallback.style.top=baseY*100+'%';
      fallback.style.fontSize=Math.min(size*h*.345,w*space/(text.length*.54))+'px';
    }
    if (compactMedia.matches) drift(performance.now());
    else wake();
  }
  function queueRead() { if (visible && !reading) reading=requestAnimationFrame(read); }
  let playTimer;
  function playFilm() {
    if (!visible || reducedMotion.matches || navigator.connection?.saveData) return;
    if (!jelly.hasAttribute('src')) jelly.src=previewURL('assets/drift-jelly.mp4');
    jelly.muted=true;
    jelly.play().catch(()=>{ /* Keep the keyed poster if autoplay is blocked. */ });
  }
  function onScroll() {
    if (!visible) return;
    queueRead();
    if (!compactMedia.matches || reducedMotion.matches || navigator.connection?.saveData) return;
    // Keep the current frame in the composition during a swipe. Decode
    // the next frames only once native momentum scrolling has settled.
    if (!jelly.paused) jelly.pause();
    clearTimeout(playTimer);
    playTimer=setTimeout(playFilm,220);
  }
  function syncMedia() {
    clearTimeout(playTimer);
    visible=inRange && !document.hidden && !document.querySelector('dialog[open]') && !document.body.classList.contains('viewing-skill');
    track.classList.toggle('drifting',visible && !reducedMotion.matches);
    canvas.closest('.drift-scene').classList.toggle('rendered',!!drawType && !compactMedia.matches);
    if (visible) {
      startType();
      if (!jelly.hasAttribute('poster')) jelly.poster=previewURL('assets/drift-still.webp');
      queueRead();
    } else setAudio(false);
    if (visible && !reducedMotion.matches && !navigator.connection?.saveData) {
      if (compactMedia.matches) playTimer=setTimeout(playFilm,260);
      else playFilm();
    } else jelly.pause();
  }
  // A fast jump during layout can queue both an exit and a re-entry.
  new IntersectionObserver(entries=>{
    inRange=entries.at(-1).isIntersecting;
    syncMedia();
  },{rootMargin:compactMedia.matches ? '0px 0px -150px' : '100px 0px'}).observe(track);
  const resize=new ResizeObserver(()=>{
    track.style.setProperty('--mast',head.offsetHeight+'px');
    track.style.setProperty('--scroll-pad',getComputedStyle(document.documentElement).scrollPaddingTop);
    queueRead();
  });
  for (const node of [head,view,...panels]) resize.observe(node);
  const modals=new MutationObserver(syncMedia);
  document.querySelectorAll('dialog').forEach(d=>modals.observe(d,{attributes:true,attributeFilter:['open']}));
  window.addEventListener('scroll',onScroll,{passive:true});
  compactMedia.addEventListener('change',syncMedia);
  window.addEventListener('resize',queueRead);
  window.addEventListener('pageshow',syncMedia);
  document.addEventListener('visibilitychange',syncMedia);
  reducedMotion.addEventListener('change',syncMedia);
  track.addEventListener('pointermove',event=>{
    if (event.pointerType==='touch' || reducedMotion.matches) return;
    dx=event.clientX/innerWidth*2-1;dy=event.clientY/innerHeight*2-1;
  });
  track.addEventListener('pointerleave',()=>{dx=dy=0;});
})();

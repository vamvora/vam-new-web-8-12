(function(){
  if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var ring=document.getElementById('vcursor'), dot=document.getElementById('vcDot');
  if(!ring||!dot) return;
  var tx=innerWidth/2,ty=innerHeight/2,x=tx,y=ty,raf=0,active=false;
  function theme(target){
    var surface=target&&target.closest?target.closest('[data-surface]'):null;
    var isLight=surface?surface.dataset.surface==='sky':true;
    ring.classList.toggle('is-light',isLight);ring.classList.toggle('is-dark',!isLight);
    dot.classList.toggle('is-light',isLight);dot.classList.toggle('is-dark',!isLight);
  }
  function render(){
    raf=0;x+=(tx-x)*.24;y+=(ty-y)*.24;
    ring.style.left=x+'px';ring.style.top=y+'px';
    dot.style.left=tx+'px';dot.style.top=ty+'px';
    if(Math.abs(tx-x)+Math.abs(ty-y)>.3) raf=requestAnimationFrame(render);
  }
  function updateTarget(target){
    var wrap=target&&target.closest?target.closest('[data-cursor="wrap"]'):null;
    var outline=target&&target.closest?target.closest('[data-cursor="outline"]'):null;
    var small=target&&target.closest?target.closest('[data-cursor="dot"]'):null;
    var nav=target&&target.closest?target.closest('.nav'):null;
    ring.classList.toggle('is-wrap',!!wrap);ring.classList.toggle('is-outline',!!outline);
    ring.classList.toggle('is-dot',!!small);ring.classList.toggle('is-nav',!!nav);
    dot.classList.toggle('is-hidden',!!small);
    if(outline){var r=outline.getBoundingClientRect();ring.style.setProperty('--vc-r',getComputedStyle(outline).borderTopLeftRadius||'12px');ring.style.width=r.width+'px';ring.style.height=r.height+'px';ring.style.margin='0'}
    else {ring.style.width=small?'20px':'44px';ring.style.height=small?'20px':'44px';ring.style.margin=small?'-10px 0 0 -10px':'-22px 0 0 -22px'}
    theme(target);
  }
  addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;tx=e.clientX;ty=e.clientY;ring.classList.add('show');dot.classList.add('show');active=true;updateTarget(e.target);if(!raf)raf=requestAnimationFrame(render)},{passive:true});
  addEventListener('pointerover',function(e){updateTarget(e.target)},{passive:true});
  addEventListener('pointerdown',function(){ring.classList.add('press')},{passive:true});
  addEventListener('pointerup',function(){ring.classList.remove('press')},{passive:true});
  document.documentElement.addEventListener('pointerleave',function(){ring.classList.remove('show','press');dot.classList.remove('show')},{passive:true});
  addEventListener('scroll',function(){if(!active)return;updateTarget(document.elementFromPoint(tx,ty))},{passive:true});
})();
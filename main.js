(() => {
  const strip=document.querySelector('#filmstrip'), toggle=document.querySelector('#gallery-grid-toggle'), lb=document.querySelector('#lightbox'), image=document.querySelector('#light-image'), counter=document.querySelector('#light-count'), caption=document.querySelector('#light-caption');
  const prev=document.querySelector('#gallery-prev'), next=document.querySelector('#gallery-next');
  const photos=Array.from(strip.querySelectorAll('a[data-photo]'));
  let active=0,lastFocus=null;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsDialog=typeof lb.showModal==='function';
  function updateScroll(){prev.disabled=strip.scrollLeft<=2;next.disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-3;}
  prev.addEventListener('click',()=>strip.scrollBy({left:-strip.clientWidth*.78,behavior:reduce?'auto':'smooth'}));
  next.addEventListener('click',()=>strip.scrollBy({left:strip.clientWidth*.78,behavior:reduce?'auto':'smooth'}));
  strip.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll);
  document.documentElement.classList.add('gallery-enhanced');updateScroll();
  toggle.addEventListener('change',()=>{document.querySelector('#gallery-status').textContent=toggle.checked?photos.length+' fotografie':photos.length+' fotografie · scorri lateralmente';if(!toggle.checked){strip.scrollLeft=0;updateScroll()}});
  function render(){
    active=(active+photos.length)%photos.length;
    const anchor=photos[active], thumb=anchor.querySelector('img');
    image.src=anchor.hasAttribute('data-preview')?thumb.src:anchor.href;
    image.alt=thumb.alt;counter.textContent=(active+1)+' / '+photos.length;caption.textContent=thumb.alt;
  }
  if(supportsDialog){
    photos.forEach((anchor,i)=>anchor.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();lastFocus=anchor;active=i;render();lb.showModal();document.body.classList.add('body-lock');lb.querySelector('.close-light').focus()}));
    document.querySelector('.close-light').addEventListener('click',()=>lb.close());
    lb.addEventListener('close',()=>{document.body.classList.remove('body-lock');lastFocus?.focus()});
    document.querySelector('.light-prev').addEventListener('click',()=>{active--;render()});
    document.querySelector('.light-next').addEventListener('click',()=>{active++;render()});
    document.addEventListener('keydown',e=>{if(!lb.open)return;if(e.key==='ArrowLeft'){e.preventDefault();active--;render()}else if(e.key==='ArrowRight'){e.preventDefault();active++;render()}});
    lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
    let touchX=null;image.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].screenX},{passive:true});image.addEventListener('touchend',e=>{if(touchX===null)return;const delta=e.changedTouches[0].screenX-touchX;touchX=null;if(Math.abs(delta)>55){active+=delta<0?1:-1;render()}},{passive:true});
  }
  // Anteprima locale: non inviare il formulario.
  document.querySelector('#contact-form').addEventListener('submit',e=>{
    if(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)){
      e.preventDefault();document.querySelector('#form-status').textContent='Il formulario è pronto per Netlify. In questa anteprima locale non invia messaggi; puoi scriverci direttamente via e-mail.';
    }
  });
})();

var pj;function loadPdfJs(){return pj||(pj=new Promise(function(res,rej){
  if(window.pdfjsLib)return res(window.pdfjsLib);
  var base='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/',x=document.createElement('script');
  x.src=base+'pdf.min.js';
  x.onload=function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.js';res(window.pdfjsLib)};
  x.onerror=function(e){pj=null;x.remove();rej(e)};   /* allow a retry after a network error */
  document.head.appendChild(x)}))}
 /* From Uiverse.io by Nawsome - https://uiverse.io/Nawsome/wet-mayfly-23 | MIT License, Copyright (c) Nawsome */
 var HAMSTER='<div class="wkld" aria-label="Loading PDF" role="img"><div class="wheel"></div><div class="hamster"><div class="hamster__body"><div class="hamster__head"><div class="hamster__ear"></div><div class="hamster__eye"></div><div class="hamster__nose"></div></div><div class="hamster__limb hamster__limb--fr"></div><div class="hamster__limb hamster__limb--fl"></div><div class="hamster__limb hamster__limb--br"></div><div class="hamster__limb hamster__limb--bl"></div><div class="hamster__tail"></div></div></div><div class="spoke"></div></div>';
 function pdfView(u){
  var box=document.createElement('div');box.className='wkpdf';box.innerHTML='<div class="wkldw">'+HAMSTER+'</div>';
  var loader=box.firstChild;
  function fail(err){console.error('PDF preview failed:',err);box.textContent='Preview unavailable right now.'}
  loadPdfJs().then(function(L){
   return L.getDocument({url:u,rangeChunkSize:262144,disableAutoFetch:true,disableStream:true,isEvalSupported:false}).promise
  }).then(function(d){
   return d.getPage(1).then(function(first){
    var v=first.getViewport({scale:1});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
     if(!e.isIntersecting)return;var c=e.target,n=+c.dataset.n;io.unobserve(c);
     d.getPage(n).then(function(p){
      var b=p.getViewport({scale:1}),vp=p.getViewport({scale:(box.clientWidth-20)/b.width*Math.min(devicePixelRatio||1,1.5)});
      c.width=vp.width;c.height=vp.height;
      return p.render({canvasContext:c.getContext('2d'),viewport:vp}).promise
     }).then(function(){if(n===1)loader.remove()}).catch(fail)
    })},{root:box,rootMargin:'200px'});
    for(var n=1;n<=d.numPages;n++){
     var c=document.createElement('canvas');c.dataset.n=n;c.width=v.width;c.height=v.height;
     c.style.width='100%';c.style.height='auto';box.appendChild(c);io.observe(c)}
   })
  }).catch(fail);
  return box}
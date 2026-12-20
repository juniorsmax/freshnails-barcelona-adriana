(function(){
  var box=document.createElement('div');
  box.className='lb';box.setAttribute('role','dialog');box.setAttribute('aria-label','Foto ampliada');
  box.innerHTML='<button type="button" class="lb-x">Cerrar</button><img alt="">';
  var st=document.createElement('style');
  st.textContent='.lb{position:fixed;inset:0;z-index:70;background:rgba(20,12,16,.94);display:none;place-items:center;padding:56px 12px 16px}.lb.on{display:grid}.lb img{max-height:100%;max-width:100%;object-fit:contain;border-radius:4px}.lb-x{position:fixed;top:12px;right:12px;font:500 15px/1 system-ui,sans-serif;background:#fff;color:#222;border:0;border-radius:999px;padding:11px 18px;cursor:pointer}';
  document.head.appendChild(st);document.body.appendChild(box);
  var im=box.querySelector('img'),x=box.querySelector('button'),last=null;
  function close(){box.classList.remove('on');if(last)last.focus()}
  document.querySelectorAll('[data-full]').forEach(function(el){
    el.addEventListener('click',function(e){e.preventDefault();last=el;im.src=el.getAttribute('data-full');im.alt=el.getAttribute('aria-label')||'';box.classList.add('on');x.focus()});
  });
  x.addEventListener('click',close);
  box.addEventListener('click',function(e){if(e.target===box)close()});
  addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();

(function(){
  var f=document.querySelector('.wa-f'); if(!f) return;
  var h=document.querySelector('.hero .ctas');
  function chk(){var lim=h?h.getBoundingClientRect().bottom+window.scrollY:400; f.classList.toggle('show', window.scrollY+80>lim);}
  addEventListener('scroll',chk,{passive:true}); chk();
})();

(function(){
  document.querySelectorAll('[data-fade]').forEach(function(box){
    var sl=box.querySelectorAll('.sl'), d=box.querySelectorAll('.dots button'), i=0, t=null;
    var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function go(n){sl[i].classList.remove('on');d[i].classList.remove('on');i=(n+sl.length)%sl.length;sl[i].classList.add('on');d[i].classList.add('on');}
    function play(){if(!still){stop();t=setInterval(function(){go(i+1)},6000);}}
    function stop(){if(t)clearInterval(t);t=null;}
    d.forEach(function(b,k){b.addEventListener('click',function(){go(k);play();});});
    box.addEventListener('mouseenter',stop);box.addEventListener('mouseleave',play);
    play();
  });
})();

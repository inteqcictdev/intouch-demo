/* หน้าดูวิดีโอ: รายการคลิปอยู่ใน video-data.js
   ชนิดคลิป  f = ไฟล์ mp4, yt = รหัส YouTube, sp = ลิงก์ Microsoft Stream, ไม่มีทั้งสามอย่าง = ยังไม่มีไฟล์ */
(function(){
  var D=window.VIDEOS,$=function(i){return document.getElementById(i)},c=0,i=0,O='',pn=[];
  function el(n,k,t){var e=document.createElement(n);if(k)e.className=k;if(t!=null)e.textContent=t;return e}
  function ic(n){var s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');s.setAttribute('class','i');s.setAttribute('aria-hidden','true');u.setAttribute('href','#'+n);s.appendChild(u);return s}
  function cover(v){return v.im||(v.yt?'https://i.ytimg.com/vi/'+v.yt+'/hqdefault.jpg':'')}
  function thumb(v){var p=el('span','th'),u=cover(v);if(u){var m=el('img');m.loading='lazy';m.alt='';m.src=u;m.onerror=function(){m.remove()};p.appendChild(m)}p.appendChild(ic('play'));if(v.m)p.appendChild(el('em',null,v.m));return p}
  function start(){
    var v=D[c].v[i],s=$('vs'),m;
    if(v.sp){window.open(v.sp,'_blank','noopener');return}
    if(v.f){m=el('video');m.controls=true;m.playsInline=true;m.src=v.f;m.setAttribute('aria-label',v.t);m.onerror=function(){poster('เปิดวิดีโอไม่ได้ ลองรีเฟรชหน้านี้อีกครั้ง')}}
    else{m=el('iframe');m.src='https://www.youtube-nocookie.com/embed/'+v.yt+'?autoplay=1&rel=0';m.title=v.t;m.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';m.allowFullscreen=true;m.referrerPolicy='strict-origin-when-cross-origin'}
    s.textContent='';s.appendChild(m);if(v.f){var r=m.play();if(r&&r.catch)r.catch(function(){});m.focus()}
  }
  function poster(err){
    var v=D[c].v[i],s=$('vs'),ok=!err&&(v.f||v.yt||v.sp),b=el(ok?'button':'div','po'),u=cover(v);s.textContent='';
    if(u){var m=el('img',/\.svg$/.test(u)?'art':'');m.alt='';m.src=u;b.appendChild(m)}
    if(ok){b.type='button';b.setAttribute('aria-label',(v.sp?'เปิดใน Microsoft Stream ':'เล่นวิดีโอ ')+v.t);b.onclick=start;var g=el('span','pl');g.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.200v13.600a.8.800 0 0 0 1.200.7l11-6.800a.8.800 0 0 0 0-1.400l-11-6.800A.8.800 0 0 0 8 5.200z"/></svg>';b.appendChild(g);
      if(v.sp)b.appendChild(el('span','no','เปิดใน Microsoft Stream ต้องใช้บัญชีบริษัท'))}
    else b.appendChild(el('span','no',err||v.w||'คลิปนี้ยังไม่มีไฟล์วิดีโอ'));
    s.appendChild(b);
  }
  function co(v){return v.co&&v.co.length?v.co.map(function(k){return window.VCO[k]}).join(', '):'ทุกบริษัท'}
  function vis(a){var r=[];D[a].v.forEach(function(v,n){if(!O||(v.co||[]).indexOf(O)>=0)r.push(n)});return r}
  function row(a,b,on){var v=D[a].v[b],r=el('a',on?'on':'');r.href='#'+D[a].k+'/'+(b+1);if(on)r.setAttribute('aria-current','true');r.appendChild(thumb(v));var t=el('span','tx');t.appendChild(el('b',null,v.t));t.appendChild(el('small',null,co(v)));r.appendChild(t);return r}
  function show(){
    var h=location.hash.slice(1).split('/');c=0;D.forEach(function(d,n){if(d.k===h[0])c=n});i=Math.min(Math.max((parseInt(h[1],10)||1)-1,0),D[c].v.length-1);
    if(O&&vis(c).indexOf(i)<0){if(vis(c).length)i=vis(c)[0];else for(var z=0;z<D.length;z++)if(vis(z).length){c=z;i=vis(z)[0];break}}
    var d=D[c],v=d.v[i],T=$('vt'),L=$('vl'),V=vis(c),at=V.indexOf(i);document.title=v.t+' : INTEQC in TOUCH';
    T.textContent='';D.forEach(function(x,n){var q=vis(n);if(!q.length)return;var b=el('button',null,x.c);b.type='button';b.setAttribute('aria-pressed',n===c);b.appendChild(el('small',null,q.length));b.onclick=function(){location.hash=x.k+'/'+(q[0]+1)};T.appendChild(b);if(n===c&&T.scrollWidth>T.clientWidth)T.scrollLeft=b.offsetLeft-T.offsetLeft-20});
    poster();$('vc').textContent=d.c;$('vn').textContent=v.t;$('vd').textContent=[co(v),v.d&&'อัปเดต '+v.d,v.n].filter(Boolean).join(' · ');
    pn=[V[at-1],V[at+1]];$('vp').disabled=pn[0]==null;$('vx').disabled=pn[1]==null;
    $('lh').textContent=d.c;$('lc').textContent=V.length+' คลิป';L.textContent='';var on;V.forEach(function(n){var r=row(c,n,n===i);if(n===i)on=r;L.appendChild(r)});
    if(V.length<5){var o=[];for(var n=0;n<9;n++)D.forEach(function(x,a){var q=vis(a);if(a!==c&&q[n]!=null&&o.length<6-V.length)o.push([a,q[n]])});if(o.length){L.appendChild(el('p','mo','หมวดอื่น'));o.forEach(function(q){L.appendChild(row(q[0],q[1]))})}}
    var B=$('lb');B.scrollTop=on?Math.max(0,on.offsetTop-90):0;
  }
  var S=$('vo');[['','ทุกบริษัท']].concat(Object.keys(window.VCO).filter(function(k){return D.some(function(d){return d.v.some(function(v){return(v.co||[]).indexOf(k)>=0})})}).map(function(k){return[k,window.VCO[k]]})).forEach(function(x){var o=el('option',null,x[1]);o.value=x[0];S.appendChild(o)});
  S.onchange=function(){O=S.value;show()};
  $('vp').onclick=function(){location.hash=D[c].k+'/'+(pn[0]+1)};$('vx').onclick=function(){location.hash=D[c].k+'/'+(pn[1]+1)};
  addEventListener('hashchange',function(){show();var y=$('vs').getBoundingClientRect().top;if(y<60)scrollTo({top:scrollY+y-100,behavior:'smooth'})});show();

  var bg=document.querySelector('.burger'),nv=$('nav');
  bg.addEventListener('click',function(){var o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'ปิดเมนู':'เปิดเมนู')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nv.classList.contains('open')){bg.click();bg.focus()}});
})();

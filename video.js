/* หน้าดูวิดีโอ: รายการคลิปอยู่ใน video-data.js
   ชนิดคลิป  f = ไฟล์ mp4, yt = รหัส YouTube, sp = ลิงก์ Microsoft Stream, ไม่มีทั้งสามอย่าง = ยังไม่มีไฟล์ */
(function(){
  var D=window.VIDEOS,$=function(i){return document.getElementById(i)},c=0,i=0;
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
  function row(a,b,on){var v=D[a].v[b],r=el('a',on?'on':'');r.href='#'+D[a].k+'/'+(b+1);if(on)r.setAttribute('aria-current','true');r.appendChild(thumb(v));var t=el('span','tx');t.appendChild(el('b',null,v.t));t.appendChild(el('small',null,v.n||D[a].c));r.appendChild(t);return r}
  function show(){
    var h=location.hash.slice(1).split('/');c=0;D.forEach(function(d,n){if(d.k===h[0])c=n});i=Math.min(Math.max((parseInt(h[1],10)||1)-1,0),D[c].v.length-1);
    var d=D[c],v=d.v[i],T=$('vt'),L=$('vl');document.title=v.t+' : INTEQC in TOUCH';
    T.textContent='';D.forEach(function(x,n){var b=el('button',null,x.c);b.type='button';b.setAttribute('aria-pressed',n===c);b.appendChild(el('small',null,x.v.length));b.onclick=function(){location.hash=x.k+'/1'};T.appendChild(b);if(n===c&&T.scrollWidth>T.clientWidth)T.scrollLeft=b.offsetLeft-T.offsetLeft-20});
    poster();$('vc').textContent=d.c;$('vn').textContent=v.t;$('vd').textContent=[v.d&&'อัปเดต '+v.d,v.n].filter(Boolean).join(' · ');
    $('vp').disabled=i===0;$('vx').disabled=i===d.v.length-1;
    $('lh').textContent=d.c;$('lc').textContent=d.v.length+' คลิป';L.textContent='';var on;d.v.forEach(function(_,n){var r=row(c,n,n===i);if(n===i)on=r;L.appendChild(r)});
    if(d.v.length<5){var o=[],n=0;while(o.length<6-d.v.length&&n<9){D.forEach(function(x,a){if(a!==c&&x.v[n]&&o.length<6-d.v.length)o.push([a,n])});n++}if(o.length){L.appendChild(el('p','mo','หมวดอื่น'));o.forEach(function(q){L.appendChild(row(q[0],q[1]))})}}
    var B=$('lb');B.scrollTop=on?Math.max(0,on.offsetTop-90):0;
  }
  $('vp').onclick=function(){location.hash=D[c].k+'/'+i};$('vx').onclick=function(){location.hash=D[c].k+'/'+(i+2)};
  addEventListener('hashchange',function(){show();var y=$('vs').getBoundingClientRect().top;if(y<60)scrollTo({top:scrollY+y-100,behavior:'smooth'})});show();
})();

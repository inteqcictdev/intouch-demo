/* ตัวเปิดหนังสือ: openBook({title, ratio, count, face(i), pdf}) เปิดจากปกแล้วพลิกทีละแผ่น
   พลิกได้ด้วยปุ่ม ลูกศรซ้ายขวา แตะที่หน้า หรือลากหน้ากระดาษ */
(function(){
  var d,book,stage,bk,L=[],max=0,pos=0,one=false,pw=0,T,no,rg,pv,nx,pdf,wait,T0=1000,still=matchMedia('(prefers-reduced-motion:reduce)');
  function el(n,c,x){var e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function btn(p,l,x){var b=el('button');b.type='button';b.innerHTML='<svg class="x" viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';if(x)b.appendChild(el('span',null,x));else b.setAttribute('aria-label',l);return b}
  function make(){
    d=el('dialog','bo');d.setAttribute('aria-labelledby','bo-n');
    var t=el('div','bo-t'),c=el('div','bo-c'),x=btn('M6 6l12 12M18 6L6 18','ปิดหนังสือ');
    T=el('b');T.id='bo-n';pdf=el('a');pdf.target='_blank';pdf.rel='noopener';pdf.setAttribute('aria-label','เปิดไฟล์ PDF');pdf.innerHTML='<svg class="x" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg><span>เปิดไฟล์ PDF</span>';
    t.appendChild(T);t.appendChild(pdf);t.appendChild(x);
    stage=el('div','bo-s');bk=el('div','bo-b');stage.appendChild(bk);
    pv=btn('M15 5l-7 7 7 7','หน้าก่อน');nx=btn('M9 5l7 7-7 7','หน้าถัดไป');no=el('span');no.setAttribute('aria-live','polite');rg=el('input');rg.type='range';rg.min=0;rg.setAttribute('aria-label','เลื่อนไปหน้าที่ต้องการ');
    [pv,no,rg,nx].forEach(function(e){c.appendChild(e)});[t,stage,c].forEach(function(e){d.appendChild(e)});document.body.appendChild(d);
    x.onclick=function(){shut()};pv.onclick=function(){go(pos-1)};nx.onclick=function(){go(pos+1)};rg.oninput=function(){go(+rg.value)};
    d.addEventListener('cancel',function(e){e.preventDefault();shut()});d.addEventListener('close',function(){if(!d.open)shut()});
    d.addEventListener('keydown',function(e){var k=e.key;if(e.target===rg&&k!=='Escape')return;var p={ArrowRight:pos+1,PageDown:pos+1,ArrowLeft:pos-1,PageUp:pos-1,Home:0,End:max}[k];if(p!=null){e.preventDefault();go(p)}});
    addEventListener('resize',function(){if(book)size()});drag();
  }
  /* ปิดและล้างหน้าในเล่ม (quiet = กำลังจะเปิดเล่มอื่นต่อ) */
  function shut(quiet){
    clearTimeout(wait);L.forEach(function(l){clearTimeout(l.h);clearTimeout(l.e)});L=[];bk.textContent='';var f=book&&book.onclose;book=null;if(d.open)d.close();if(f&&!quiet)f();
  }
  /* ขนาดหน้า: จอแคบดูทีละหน้า จอกว้างดูเป็นคู่ */
  function size(){
    var W=stage.clientWidth-(innerWidth<700?28:84),H=stage.clientHeight-(innerWidth<700?30:44),r=book.ratio,two=Math.min(W/2,H*r),sg=Math.min(W,H*r),o=sg>two*1.6&&W<(r>1?1000:600);
    pw=Math.floor(o?sg:two);d.style.setProperty('--pw',pw+'px');d.style.setProperty('--ph',Math.floor(pw/r)+'px');
    if(o!==one||!L.length){var at=L.length?(one?pos:Math.max(0,pos*2-1)):0;one=o;build(one?at:Math.ceil(at/2))}
  }
  function build(p){
    bk.textContent='';L=[];bk.classList.toggle('one',one);var n=one?book.count:Math.ceil(book.count/2),i;max=one?n-1:n;
    if(!one){bk.appendChild(el('div','bo-g'));bk.appendChild(el('div','bo-e l'));bk.appendChild(el('div','bo-e r'))}
    for(i=0;i<n;i++){var l=el('div','bo-l off');bk.appendChild(l);L.push(l)}
    pos=Math.min(p,max);rg.max=max;lay();
  }
  function face(i,b){var f=el('div','bo-f'+(b?' bk2':''));if(i<book.count)f.appendChild(book.face(i));f.appendChild(el('i','sh'));return f}
  function fill(k){var l=L[k];if(l&&!l.firstChild){l.appendChild(face(one?k:k*2));l.appendChild(one?el('div','bo-f bk2'):face(k*2+1,true))}}
  function order(k,left){return left?k+1:L.length-k}
  function lay(){
    L.forEach(function(l,k){var near=k>=pos-2&&k<=pos+2;if(near)fill(k);if(l.fly)return;l.classList.toggle('off',!near);l.classList.add('now');l.classList.toggle('fp',k<pos);l.style.zIndex=order(k,k<pos);l.inert=!(k===pos||(!one&&k===pos-1))});
    var a=pos===0,z=!one&&pos===max,sx=one?0:a?-pw/2:z?pw/2:0;bk.style.setProperty('--sx',sx+'px');bk.style.transform='translateX('+sx+'px)';bk.classList.toggle('shut0',a&&!one);bk.classList.toggle('shut1',z);
    if(!one){var m=Math.min(12,3+book.count/9);bk.querySelector('.bo-e.l').style.setProperty('--w',(a||z?0:m*pos/max)+'px');bk.querySelector('.bo-e.r').style.setProperty('--w',(a||z?0:m*(1-pos/max))+'px')}
    var n=book.count,f=one?pos+1:pos*2,g=Math.min(f+1,n);no.textContent=a?'ปก (ทั้งหมด '+n+' หน้า)':one||f>=n?'หน้า '+Math.min(f,n)+' จาก '+n:'หน้า '+f+'–'+g+' จาก '+n;
    rg.value=pos;rg.setAttribute('aria-valuetext',no.textContent);pv.disabled=a;nx.disabled=pos===max;
  }
  /* ให้แผ่นที่ k พลิกไปซ้าย (left) หรือกลับมาขวา จากมุมที่อยู่ตอนนี้ */
  function fly(k,left,half){
    var l=L[k];if(!l)return;clearTimeout(l.h);clearTimeout(l.e);if(still.matches){l.fly=0;l.style.transform='';return}
    l.fly=1;l.classList.remove('off');l.classList.remove('fl');void l.offsetWidth;l.classList.remove('now');l.classList.add('fl');l.style.transform='';l.classList.toggle('fp',left);
    l.style.zIndex=1000+order(k,half?left:!left);l.h=setTimeout(function(){l.style.zIndex=1000+order(k,left)},T0*.42);
    l.e=setTimeout(function(){l.fly=0;l.classList.remove('fl');if(book)lay()},T0+30);
  }
  function go(p,slow){
    p=Math.max(0,Math.min(max,p));if(p===pos||!book)return;clearTimeout(wait);T0=slow?1500:900;d.style.setProperty('--t',T0+'ms');
    var f=p>pos,k=f?p-1:p;fill(k);L[k].classList.remove('off');pos=p;L[k].fly=1;fly(k,f);lay();
  }
  function drag(){
    var sx,sy,k,dir,pr,id=null;
    function end(e){
      if(id===null||e.pointerId!==id)return;id=null;
      if(k==null){if(e.type==='pointerup'&&Math.abs(e.clientX-sx)<8&&Math.abs(e.clientY-sy)<8){var r=bk.getBoundingClientRect(),m=pos===0?-1:r.left+r.width*(one?.35:.5);if(e.clientX>r.left-20&&e.clientX<r.right+20)go(e.clientX>m?pos+1:pos-1)}return}
      var ok=e.type==='pointerup'&&pr>.14,left=dir>0?ok:!ok;T0=600;d.style.setProperty('--t','600ms');if(ok)pos+=dir;fly(k,left,(pr>.5)===ok||!ok);lay();k=null}
    stage.addEventListener('pointerdown',function(e){if(e.button||id!==null)return;clearTimeout(wait);id=e.pointerId;sx=e.clientX;sy=e.clientY;k=null;pr=0});
    stage.addEventListener('pointermove',function(e){
      if(e.pointerId!==id)return;var x=e.clientX-sx;
      if(k==null){if(Math.abs(x)<9)return;dir=x<0?1:-1;var q=dir>0?pos:pos-1;if(q<0||(dir>0&&pos>=max)||L[q].fly){return}k=q;fill(k);stage.setPointerCapture(id);L[k].fly=1;L[k].classList.add('now');if(!one&&L[k+dir])L[k+dir].classList.remove('off')}
      pr=Math.max(0,Math.min(1,-x*dir/(pw*(one?1:1.8))));L[k].style.transform='rotateY('+(dir>0?-180*pr:-180+180*pr)+'deg)';L[k].style.zIndex=1000+order(k,dir>0?pr>.5:pr<.5)});
    stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
    stage.addEventListener('dragstart',function(e){e.preventDefault()});
  }
  window.openBook=function(o){
    if(!d)make();shut(true);book=o;T.textContent=o.title;pdf.hidden=!o.pdf;pdf.style.display=o.pdf?'':'none';if(o.pdf)pdf.href=o.pdf;
    L=[];pos=0;one=false;d.showModal();size();nx.focus({preventScroll:true});
    bk.classList.remove('first');void bk.offsetWidth;bk.classList.add('first');wait=setTimeout(function(){if(book===o&&pos===0)go(1,true)},still.matches?0:900);
  };
  window.closeBook=function(){if(d&&d.open)shut()};
})();

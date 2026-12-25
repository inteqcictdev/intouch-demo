(function(){
  var HUB=document.getElementById('hub'),RD=document.getElementById('rd'),TT=document.title;
  var D=window.CFC||window.DECKS,$=function(i){return document.getElementById(i)},c=0,t=0,p=0;
  var G={c:'CFC ส่วนกลาง',d:'CFC1–CFC6',f:'คณะทำงาน FC'};
  function el(n,a,x){var e=document.createElement(n);for(var k in a||{})if(k==='src')PK(e,a[k]);else e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e}
  function ico(id){var s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');s.setAttribute('class','i');s.setAttribute('aria-hidden','true');u.setAttribute('href','#'+id);s.appendChild(u);return s}
  ['c','d','f'].forEach(function(g){if(!D.some(function(x){return x.g===g}))return;var o=el('optgroup',{label:G[g]});D.forEach(function(x,i){if(x.g===g)o.appendChild(el('option',{value:i},x.c+'  '+x.n))});$('com').appendChild(o)});
  D.forEach(function(x,i){if(!x.g)$('com').appendChild(el('option',{value:i},x.c))});if(D.length<2)$('com').parentNode.hidden=true;

  /* หลอดความคืบหน้า: สัตว์เดินหรือว่ายน้ำไปหาไซโล แต่ละหัวข้อได้คนละตัวตามลำดับใน PETS
     [ชื่อ, สี, ขนาด (ติดลบ = กลับด้าน), จุดกลาง, ท่า, เอียง] ท่า: walk เดิน, hop กระโดด, swim ว่ายน้ำ */
  var PETS=[['pig','#a5132b',-.62,0,'walk',0],['duck','#e79a10',.72,0,'swim',0],['hen','#a5132b',-.78,0,'walk',0],['fish','#23508f',.6,0,'swim',22],['cow','#a5132b',-.55,0,'walk',0],['prawn','#d2491f',-.68,-5,'swim',0],['dog','#a5132b',.47,0,'hop',0],['cat','#a5132b',.52,4,'hop',0]];
  /* โรงแป้งใช้ของทำแป้ง FOODS ใช้ไส้กรอก ฟาร์มสุกรใช้หมู นอกนั้นเป็นสัตว์สลับกัน (รหัสหมวด -> ชุด) */
  var PIG=PETS[0],SETS={flour:{a:[['sack','#c98a1b',.68,0,'hop',0],['wheat','#d29a1a',.6,0,'hop',0],['bread','#b06a2c',.66,0,'hop',0]],goal:'mill',l:'#f6dc9c'},
    foods:{a:[['sausage','#a5132b',.56,0,'hop',0]],goal:'dish'},
    pig:{a:[PIG]},all:{a:PETS}},
    THEME={flourmill:'flour',ifm:'flour',foods:'foods',ifd:'foods',breeder:'pig',isw:'pig',laos:'pig',swine:'pig',inteqc:'all',itg:'all'},
    GOAL={silo:'<path d="M1 34V15l8-6 8 6v19zM20 34V9l9.500-8L39 9v25z"/><path class="ln" d="M1 20h16M1 27h16M20 15h19M20 22h19M20 29h19"/>',
      mill:'<path d="M12.500 34l3-20a4.500 4.500 0 0 1 9 0l3 20z"/><path class="ln" d="M17.500 34v-5a2.500 2.500 0 0 1 5 0v5"/><g class="bl">'+[45,135,225,315].map(function(r){return'<path transform="rotate('+r+' 20 13)" d="M19.200 13V-1h5.300v9.500h-3.700V13z"/>'}).join('')+'</g><circle class="hb" cx="20" cy="13" r="1.700"/>',
      dish:'<path d="M4 28a16 16 0 0 1 32 0zM1 30h38v1.500a2.500 2.500 0 0 1-2.500 2.500h-33A2.500 2.500 0 0 1 1 31.500z"/><circle cx="20" cy="9.500" r="2.600"/><path class="ln" d="M9.500 24a11 11 0 0 1 6-7"/>'};
  var pb=el('div',{'class':'pb',role:'progressbar','aria-label':'ความคืบหน้าของหัวข้อนี้','aria-valuemin':1}),pbk='',pbp=0,pbt;
  pb.innerHTML='<div class="pb-t"><i></i><svg class="pig" viewBox="-20 -30 40 30" aria-hidden="true"><g><g><use/></g></g></svg><b></b></div><svg class="silo" viewBox="0 0 40 34" aria-hidden="true"><path d="M1 34V15l8-6 8 6v19zM20 34V9l9.500-8L39 9v25z"/><path class="ln" d="M1 20h16M1 27h16M20 15h19M20 22h19M20 29h19"/></svg><span></span>';
  $('stage').insertBefore(pb,$('sl'));
  function bar(n){
    pb.hidden=n<2;if(n<2){pbk='';return}
    var key=c+'/'+t,same=key===pbk,end=p===n-1;
    if(!same){var K=THEME[D[c].k],Q=SETS[K||'all'],o=K?0:c*3,a,j;for(j=0;j<t;j++)if(D[c].t[j].p.length>1)o++;a=Q.a[o%Q.a.length];pb.querySelector('.silo').innerHTML=GOAL[Q.goal||'silo'];pb.style.setProperty('--pl',Q.l||'#e58a7f');pb.style.setProperty('--pe',Q.l?a[1]:'var(--red)');var gg=pb.querySelector('.pig g g');gg.setAttribute('transform','scale('+a[2]+' '+Math.abs(a[2])+') translate('+-a[3]+' 0) rotate('+a[5]+' 0 -14)');gg.firstChild.setAttribute('href','#p-'+a[0]);pb.style.setProperty('--pc',a[1]);pb.className='pb '+a[4]+'er'}
    pb.classList.toggle('jump',!same);pb.classList.toggle('back',same&&p<pbp);pb.classList.toggle('end',end);
    pb.style.setProperty('--k',p/(n-1));pb.setAttribute('aria-valuemax',n);pb.setAttribute('aria-valuenow',p+1);
    pb.lastChild.textContent=end?'ครบแล้ว':'อีก '+(n-1-p)+' หน้า';pb.setAttribute('aria-valuetext','หน้า '+(p+1)+' จาก '+n);
    if(same&&p!==pbp){pb.classList.add('walk');clearTimeout(pbt);pbt=setTimeout(function(){pb.classList.remove('walk','back')},700)}
    pbk=key;pbp=p}

  function first(k){for(var i=0;i<D[k].t.length;i++)if(D[k].t[i].p.length)return i;return 0}
  function nextTopic(){for(var i=t+1;i<D[c].t.length;i++)if(D[c].t[i].p.length)return i;return -1}
  function prevTopic(){for(var i=t-1;i>=0;i--)if(D[c].t[i].p.length)return i;return -1}
  function ext(f){if(!f[2])return f[3]||'ลิงก์';var m=/\.(\w{2,5})(?:\?.*)?$/.exec(f[2].replace(/^https?:\/\/[^\/]+/,''));return f[1]==='E-book'?'E-book':m&&/^(pdf|docx?|xlsx?|pptx?|pps|mp4|jpe?g|png|gif|jfif|dwg|mpp|zip)$/i.test(m[1])?m[1].toUpperCase():'ลิงก์'}

  function list(){
    var x=D[c];$('com').value=c;$('cc').textContent=x.c;$('cn').textContent=x.n;var l=$('tl');l.textContent='';
    x.t.forEach(function(q,i){var b=el('button',{type:'button','class':(q.l?'sub ':'')+(q.p.length?'':'no')},null);b.appendChild(el('span',null,q.t));b.appendChild(el('small',null,count(q)));b.onclick=function(){go(c,i,0)};l.appendChild(b)});
    l.scrollTop=0;
  }
  function strip(){
    var q=D[c].t[t],s=$('st'),g=$('pg');s.textContent='';g.textContent='';s.scrollLeft=0;
    (q&&!kind(q)?q.p:[]).forEach(function(x,i){
      g.appendChild(el('option',{value:i},i+1));
      var b=el('button',{type:'button','aria-label':'หน้า '+(i+1)}),w=el('span');
      if(x.v)w.textContent='วิดีโอ';else if(x.i){var m=el('img',{src:x.s,alt:'',loading:'lazy'});m.onerror=function(){m.remove();w.textContent='ภาพ'};w.appendChild(m)}else w.textContent=x.n||'เนื้อหา';
      b.appendChild(w);b.appendChild(document.createTextNode(i+1));b.onclick=function(){go(c,t,i)};s.appendChild(b)});
    s.hidden=!q||q.p.length<2;
  }
  function msg(a,b){var m=el('div',{'class':'msg'});m.appendChild(el('b',null,a));m.appendChild(document.createTextNode(b));return m}
  function pageOf(q,x){
      var g=el('div',{'class':'pg'});
      if(x.n)g.appendChild(el('h3',null,x.n));
      if(x.h){var r=el('div',{'class':'rich'});r.innerHTML=x.h;[].forEach.call(r.querySelectorAll('img[data-p]'),function(m){PK(m,m.getAttribute('data-p'))});g.appendChild(r)}
      if(x.tr){var T=el('table'),h=el('tr');(x.th||[]).forEach(function(y){h.appendChild(el('th',null,y))});T.appendChild(h);
        x.tr.forEach(function(r){var w=el('tr');r.forEach(function(y){var d=el('td');if(/^[^\s@]+@[^\s@]+$/.test(y))d.appendChild(el('a',{href:'mailto:'+y},y));else d.textContent=y;w.appendChild(d)});T.appendChild(w)});g.appendChild(T)}
      if(x.f){var F=el('div',{'class':'fl'});if(x.f.some(function(f){return !f[2]}))g.appendChild(el('p',{'class':'fnote'},'ชุดนี้แสดงเฉพาะรายชื่อไฟล์ ยังไม่ได้แนบตัวไฟล์มาด้วย'));x.f.forEach(function(f){var a=el(f[2]?'a':'span',!f[2]?{'class':'na'}:/^\w+\.html/.test(f[2])?{href:f[2]}:{href:f[2],target:'_blank',rel:'noopener'}),d=el('div');a.appendChild(el('i',null,ext(f)));d.appendChild(el('b',null,f[0]));d.appendChild(el('small',null,f[1]));a.appendChild(d);if(f[2])a.appendChild(ico('right'));F.appendChild(a)});g.appendChild(F)}
      return g}
  /* ---- หน้าที่ไม่ใช้กรอบ slide: คลิป (clips) อัลบั้มภาพ (album) ประวัติ (hist) ---- */
  /* มีสไลด์เกิน 3 หน้า หรือเป็นสไลด์ล้วนตั้งแต่ 2 หน้า = ใช้กรอบ slide นอกนั้นแสดงต่อกันเป็นหน้าอ่าน (read) */
  function kind(q){if(q&&q.k0===undefined)q.k0=kind0(q);return q?q.k0:''}
  function kind0(q){return!q||!q.p.length?'':q.hs?'hist':q.p[0].ti?'clips':q.p.some(function(y){return y.g})?'album':slides(q)?'':'read'}
  function slides(q){var n=q.p.filter(function(y){return y.i||y.x}).length,m=q.p.filter(function(y){return y.h||y.tr||y.f}).length;return n>3||n>1&&!m||!n&&!m}
  function vids(q){return q.p.filter(function(y){return y.ti})}
  function pics(q){var a=[];q.p.forEach(function(y){(y.g||[]).forEach(function(u,i){a.push({u:u,r:y.r&&y.r[i]||1.5})})});return a}
  function count(q){var k=kind(q);return k==='clips'?vids(q).length+' คลิป':k==='album'?pics(q).length.toLocaleString()+' รูป':k==='hist'?q.hs.span:k==='read'?'':q.p.length?q.p.length+' หน้า':'ว่าง'}
  function foot(W){var n=nextTopic();if(n<0)return;var b=el('button',{type:'button','class':'ow-n'}),s=el('span');s.appendChild(el('small',null,'หัวข้อถัดไป'));s.appendChild(el('b',null,D[c].t[n].t));b.appendChild(s);b.appendChild(ico('right'));b.onclick=function(){go(c,n,0)};W.appendChild(b)}

  /* ข้อความ ตาราง ไฟล์แนบ: ต่อกันเป็นหน้าเดียว ไม่ต้องเลื่อนในกรอบ */
  function doc(q){var W=el('div',{'class':'dc'});
    q.p.forEach(function(y){if(y.v)return;if(y.i||y.x){var z=el('div',{'class':'pg ow-c shot'});if(y.x)z.appendChild(msg('ไม่พบภาพของหน้านี้','ไฟล์ภาพถูกลบไปจากระบบเดิมแล้ว'));else{var zb=el('button',{type:'button','aria-label':'ขยายภาพ'});zb.appendChild(el('img',{src:y.i,alt:q.t}));zb.onclick=function(){look([{u:y.i}],0,q.t)};z.appendChild(zb)}W.appendChild(z);return}var a=pageOf(q,y),logo=/x43cbb5338939/.test(y.h||'');if(logo&&q.p.length>1&&!a.textContent.trim()&&a.querySelectorAll('img').length<2)return;a.className+=' ow-c';W.appendChild(a);
      [].forEach.call(a.querySelectorAll('.rich img'),function(m){if(m.closest('a[href]:not([href=""])'))return;function fit(){if(!m.naturalWidth)return;if(m.naturalWidth<420)m.className='nat';else m.className=logo?'sm':m.naturalWidth/m.naturalHeight<1.3?'mid':'wide'}m.loading='eager';m.addEventListener('load',fit);if(m.complete)fit();m.addEventListener('click',function(){if(m.naturalWidth>=420)look([{u:m.getAttribute('data-p')||m.getAttribute('src')}],0,q.t)})})});
    var v=q.p.filter(function(y){return y.v}).length;if(v)W.appendChild(el('p',{'class':'al-v'},'หัวข้อนี้มีวิดีโออีก '+v+' คลิป ยังไม่ได้รวมไฟล์มาด้วย'));
    foot(W);return W}

  /* อัลบั้ม: เรียงรูปเต็มแถวตามสัดส่วนจริง แสดงทีละ 60 รูป */
  function album(q){
    var L=pics(q),W=el('div',{'class':'al'}),G=el('div',{'class':'al-g'}),M=el('button',{type:'button','class':'al-m'}),n=0,row=0,wide;
    q.p.forEach(function(y){if(y.h||y.tr){var a=pageOf(q,y);a.className+=' ow-c';W.appendChild(a)}});
    function tile(i){var y=L[i],b=el('button',{type:'button','class':'al-t','aria-label':'เปิดรูปที่ '+(i+1),style:'--r:'+y.r}),m=el('img',{src:y.u,alt:'',loading:'lazy'});
      m.onload=function(){var r=m.naturalWidth/m.naturalHeight;if(r&&Math.abs(r-y.r)>.03){y.r=r;b.style.setProperty('--r',r)}};m.onerror=function(){y.bad=1;b.remove()};b.appendChild(m);b.onclick=function(){look(L,i,q.t)};return b}
    function more(){var end=Math.min(n+60,L.length);
      while(n<end){var w=wide>1000?1.5:wide>540?0:-1.5,full=w+(row%3?4.4:3),R=el('div',{'class':'al-r'}),s=0;
        while(n<L.length&&(!s||s+L[n].r/2<full)){s+=L[n].r;R.appendChild(tile(n));n++}
        if(s<full*.8)R.appendChild(el('i',{style:'flex-grow:'+(full-s)}));G.appendChild(R);row++}
      M.hidden=n>=L.length;M.textContent='แสดงรูปเพิ่ม (เหลืออีก '+(L.length-n).toLocaleString()+' รูป)'}
    function build(){var x=n;G.textContent='';n=row=0;do more();while(n<x)}
    M.onclick=more;W.appendChild(G);W.appendChild(M);wide=$('sl').offsetWidth;more();
    new ResizeObserver(function(e,o){if(!W.isConnected)return;var v=W.offsetWidth,z=function(k){return k>1000?2:k>540?1:0};if(v&&z(v)!==z(wide)){wide=v;build()}}).observe(W);
    var v=q.p.filter(function(y){return y.v}).length;if(v)W.appendChild(el('p',{'class':'al-v'},'หัวข้อนี้มีวิดีโออีก '+v+' คลิป ยังไม่ได้รวมไฟล์มาด้วย'));
    q.p.forEach(function(y){if(y.f){var a=pageOf(q,y);a.className+=' ow-c';W.appendChild(a)}});
    foot(W);return W}

  /* ดูรูปใหญ่: ปุ่มซ้ายขวา ปัดนิ้ว แถบรูปเล็ก และเล่นต่อเนื่อง */
  var K,kl,ki,kt,kn;
  function look(L,i,title,play){
    if(!K){K=el('dialog',{'class':'lk','aria-label':'ดูรูปขนาดใหญ่'});
      K.innerHTML='<header><p><b></b><span></span></p><button type="button" class="lk-p"></button><button type="button" class="lk-x">ปิด</button></header><div class="lk-m"><button type="button" class="lk-a" aria-label="รูปก่อนหน้า"><svg class="i flip" aria-hidden="true"><use href="#right"/></svg></button><figure></figure><button type="button" class="lk-b" aria-label="รูปถัดไป"><svg class="i" aria-hidden="true"><use href="#right"/></svg></button></div><div class="lk-s"></div>';
      document.body.appendChild(K);var f=function(s){return K.querySelector(s)},sx=null;
      f('.lk-x').onclick=function(){K.close()};f('.lk-a').onclick=function(){run(0);show(ki-1)};f('.lk-b').onclick=function(){run(0);show(ki+1)};f('.lk-p').onclick=function(){run(!kt)};
      K.addEventListener('close',function(){run(0)});
      K.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();run(0);show(ki+(e.key==='ArrowRight'?1:-1))}});
      f('figure').onclick=function(e){if(e.target===this)K.close()};
      f('.lk-m').addEventListener('touchstart',function(e){sx=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
      f('.lk-m').addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>45){run(0);show(ki+(d<0?1:-1))}})}
    kl=L.filter(function(y){return!y.bad});kn=title;K.classList.toggle('one',kl.length<2);K.showModal();show(Math.max(0,kl.indexOf(L[i])));run(play)}
  function run(on){clearInterval(kt);kt=on?setInterval(function(){show(ki+1)},4000):0;var b=K.querySelector('.lk-p');b.textContent=on?'หยุดเล่น':'เล่นต่อเนื่อง'}
  function show(i){
    var n=kl.length,F=K.querySelector('figure'),S=K.querySelector('.lk-s'),m,j;ki=(i+n)%n;
    m=el('img',{src:kl[ki].u,alt:kn+' รูปที่ '+(ki+1)});m.onerror=function(){F.textContent='เปิดรูปนี้ไม่ได้'};F.textContent='';F.appendChild(m);
    K.querySelector('b').textContent=kn;K.querySelector('p span').textContent=n>1?(ki+1).toLocaleString()+' จาก '+n.toLocaleString():'';
    S.textContent='';if(n<2)return;
    for(j=Math.max(0,ki-9);j<Math.min(n,ki+10);j++)(function(j){var b=el('button',{type:'button','aria-label':'รูปที่ '+(j+1),'aria-current':j===ki});b.appendChild(el('img',{src:kl[j].u,alt:''}));b.onclick=function(){run(0);show(j)};S.appendChild(b);if(j===ki)setTimeout(function(){S.scrollLeft=b.offsetLeft-S.offsetLeft-S.clientWidth/2+b.offsetWidth/2})})(j)}
  var sh=el('button',{type:'button','class':'ghost al-p'});sh.appendChild(ico('play'));sh.appendChild(el('span',null,'เล่นต่อเนื่อง'));$('fs').after(sh);sh.onclick=function(){look(pics(D[c].t[t]),0,D[c].t[t].t,true)};
  /* คลิป (ข้อมูลมาจาก video-data.js ผ่าน vdo-company.js) */
  function thumb(y){var a=el('span',{'class':'cv-t'});a.appendChild(el('img',{src:y.im,alt:'',loading:'lazy'}));if(y.du)a.appendChild(el('em',null,y.du));return a}
  function clips(q){
    var x=q.p[p],L=q.p.filter(function(y){return y.ti}),W=el('div',{'class':'cv'}),b=el(x.m?'button':'div',x.m?{type:'button','class':'cv-p','aria-label':'เล่นวิดีโอ '+x.ti}:{'class':'cv-p'}),i=el('div',{'class':'cv-i'}),k=el('div',{'class':'cv-k'});
    b.appendChild(el('img',{src:x.im,alt:''}));
    if(x.m){var o=el('span',{'class':'cv-o'});o.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.200v13.600a.8.800 0 0 0 1.200.7l11-6.800a.8.800 0 0 0 0-1.400l-11-6.800A.8.800 0 0 0 8 5.200z"/></svg>';b.appendChild(o);if(x.du)b.appendChild(el('em',null,x.du));
      b.onclick=function(){var h=el('div',{'class':'cv-p'}),v=el('video',{controls:'',playsinline:'',src:x.m,poster:x.im,'aria-label':x.ti});v.onerror=function(){h.textContent='';h.appendChild(el('p',null,'เปิดวิดีโอไม่ได้ ลองเปิดหน้านี้ใหม่อีกครั้ง'))};h.appendChild(v);W.replaceChild(h,b);var r=v.play();if(r&&r.catch)r.catch(function(){});v.focus()}}
    else b.appendChild(el('p',null,x.w||'คลิปนี้ยังไม่มีไฟล์วิดีโอ'));
    W.appendChild(b);i.appendChild(el('h3',null,x.ti));i.appendChild(el('p',null,[D[c].c,x.dt&&'อัปเดต '+x.dt,x.no].filter(Boolean).join(' · ')));W.appendChild(i);
    if(L.length>1){W.appendChild(el('h4',null,'คลิปอื่นของ '+D[c].c));var g=el('div',{'class':'cv-g'});L.forEach(function(y,n){if(n===p)return;var a=el('button',{type:'button'}),d=el('span',{'class':'cv-n'});a.appendChild(thumb(y));d.appendChild(el('b',null,y.ti));d.appendChild(el('small',null,y.dt||''));a.appendChild(d);a.onclick=function(){go(c,t,n);var P=$('sl').querySelector('.cv-p');if(P.focus)P.focus({preventScroll:true});var r=$('tt').getBoundingClientRect().top;if(r<80)scrollTo({top:scrollY+r-100,behavior:'smooth'})};g.appendChild(a)});W.appendChild(g)}
    var A=el('a',{href:'video.html'},'ดูคลิปของทุกบริษัท');A.appendChild(ico('right'));k.appendChild(A);
    q.p.forEach(function(y){(y.f||[]).forEach(function(f){if(!f[2])return;var e=el('a',/^\w+\.html/.test(f[2])?{href:f[2]}:{href:f[2],target:'_blank',rel:'noopener'},f[0]);e.appendChild(ico('right'));k.appendChild(e)})});
    W.appendChild(k);foot(W);return W}
  function hist(q){var W=window.drawHistory(q.hs,el,look);foot(W);return W}
  function draw(){
    var q=D[c].t[t],k=kind(q),s=$('sl');if(k&&!(k==='clips'&&q.p[p].ti))p=0;var x=q&&q.p[p];s.textContent='';document.querySelector('.view').className='view'+(k?' own v-'+k:'');
    if(!q)s.appendChild(msg(HUB?'ยังไม่มีข้อมูลในหมวดนี้':'ยังไม่มีหัวข้อในคณะทำงานนี้',HUB?'เลือกหมวดอื่นจากด้านบน':'เลือกคณะทำงานอื่นจากด้านบน'));
    else if(!x)s.appendChild(msg('หัวข้อนี้ยังไม่มีเนื้อหา','เลือกหัวข้ออื่นที่มีจำนวนหน้ากำกับ'));
    else if(k)s.appendChild(k==='clips'?clips(q):k==='album'?album(q):k==='read'?doc(q):hist(q));
    else if(x.v)s.appendChild(msg('หน้านี้เป็นวิดีโอ','เว็บตัวอย่างนี้ยังไม่รวมวิดีโอ เพราะไฟล์มีขนาดใหญ่'));
    else if(x.x)s.appendChild(msg('ไม่พบภาพของหน้านี้','ไฟล์ภาพถูกลบไปจากระบบเดิมแล้ว'));
    else if(x.i){var m=el('img',{src:x.i,alt:q.t+' หน้า '+(p+1)});m.onerror=function(){s.textContent='';s.appendChild(msg('เปิดภาพหน้านี้ไม่ได้','ลองเปิดหน้านี้ใหม่อีกครั้ง'))};s.appendChild(m)}
    else{
      s.appendChild(pageOf(q,x));
    }
    $('tt').textContent=q?q.t:D[c].n;$('td').textContent=[k==='clips'||k==='album'?count(q):'',q&&q.d&&k!=='clips'?'อัปเดต '+q.d:''].filter(Boolean).join(' · ');
    var n=q?q.p.length:0,nt=nextTopic();
    bar(k?0:n);
    $('pg').value=p;$('pg').disabled=n<2;$('of').textContent='จาก '+n;
    $('pv').disabled=p===0&&prevTopic()<0;
    $('nx').disabled=p>=n-1&&nt<0;$('nl').textContent=p>=n-1&&nt>=0?'หัวข้อถัดไป':'ถัดไป';
    [].forEach.call($('tl').children,function(b,i){b.setAttribute('aria-current',i===t)});
    [].forEach.call($('st').children,function(b,i){b.setAttribute('aria-current',i===p);if(i===p){var S=$('st');S.scrollLeft=b.offsetLeft-S.offsetLeft-S.clientWidth/2+56}});
    var a=$('tl').children[t],L=$('tl');if(a){var y=a.offsetTop-L.offsetTop;if(y<L.scrollTop||y+a.offsetHeight>L.scrollTop+L.clientHeight)L.scrollTop=y-80}
    if(q&&q.p[p+1]&&q.p[p+1].i)PK(new Image(),q.p[p+1].i);
    if(HUB)document.title=(q?q.t:D[c].c)+' : INTEQC in TOUCH';
    history.replaceState(null,'','#'+D[c].k+'/'+(t+1)+'/'+(p+1));
    size();
  }
  function go(a,b,d){var nc=a!==c,nt=nc||b!==t;c=a;t=b;p=d;if(nc)list();if(nt)strip();draw();if(nt){var y=$('tt').getBoundingClientRect().top;if(y<0)scrollTo({top:scrollY+y-100,behavior:'instant'})}}
  function step(d){if(kind(D[c].t[t]))return;var n=D[c].t[t]?D[c].t[t].p.length:0;if(d>0){if(p<n-1)go(c,t,p+1);else{var x=nextTopic();if(x>=0)go(c,x,0)}}else{if(p>0)go(c,t,p-1);else{var y=prevTopic();if(y>=0)go(c,y,kind(D[c].t[y])?0:D[c].t[y].p.length-1)}}}
  function size(){var v=document.querySelector('.view');if(innerWidth>860&&!$('stage').classList.contains('full'))document.querySelector('.topics').style.setProperty('--dh',v.offsetHeight+'px')}

  $('com').onchange=function(){var k=+this.value;go(k,first(k),0)};
  $('pg').onchange=function(){go(c,t,+this.value)};
  $('pv').onclick=function(){step(-1)};$('nx').onclick=function(){step(1)};
  document.addEventListener('keydown',function(e){if(/^(SELECT|INPUT|TEXTAREA)$/.test(e.target.tagName)||e.altKey||e.metaKey||e.ctrlKey)return;if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();step(-1)}});
  var x0=null;$('sl').addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
  $('sl').addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>60)step(d<0?1:-1);x0=null});
  var S=$('stage'),cx=el('button',{type:'button','class':'ghost cx','aria-label':'ออกจากเต็มจอ'},'ปิด'),was=false;S.querySelector('.ctl').appendChild(cx);
  function full(on){S.classList.toggle('full',on);document.documentElement.classList.toggle('lock',on);
    if(on){if(S.requestFullscreen){var r=S.requestFullscreen();if(r&&r.catch)r.catch(function(){})}cx.focus()}
    else{if(document.fullscreenElement)document.exitFullscreen();$('fs').focus()}size()}
  $('fs').onclick=function(){full(true)};
  /* กดที่ภาพ slide เพื่อขยายเต็มจอ */
  $('sl').addEventListener('click',function(e){if(e.target.parentNode===this&&e.target.tagName==='IMG'&&!S.classList.contains('full'))full(true)});cx.onclick=function(){full(false)};
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&S.classList.contains('full')){e.preventDefault();full(false)}});
  document.addEventListener('fullscreenchange',function(){var f=!!document.fullscreenElement;if(was&&!f&&S.classList.contains('full'))full(false);was=f;size()});window.addEventListener('resize',size);

  function route(){if(HUB){var hb=!location.hash.slice(1),ch=HUB.hidden===hb;HUB.hidden=!hb;RD.hidden=hb;if(ch||hb)scrollTo(0,0);if(hb){document.title=TT;return}}
    var h=decodeURIComponent(location.hash.slice(1)).split('/'),k=0;D.forEach(function(x,i){if(x.k===h[0])k=i});
    var a=h[1]?Math.min(Math.max(h[1]-1||0,0),Math.max(D[k].t.length-1,0)):first(k),n=D[k].t[a]?D[k].t[a].p.length:0,b=Math.min(Math.max(h[2]-1||0,0),Math.max(n-1,0));
    c=k;t=a;p=b;list();strip();draw()}
  /* ช่องค้นหาในหน้าอ่าน */
  (function(){
    var pk=document.querySelector('.cfc-hd .pick'),T=el('div',{'class':'tools'}),B=el('div',{'class':'fnd'}),L=el('label',{'class':'pick'},'ค้นหาหัวข้อและเนื้อหา'),F=el('span',{'class':'find'}),I=el('input',{type:'search',id:'rq',placeholder:'พิมพ์คำที่ต้องการหา',autocomplete:'off'}),O=el('div',{'class':'fnd-r',hidden:'','aria-live':'polite'}),max;
    F.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg>';F.appendChild(I);L.appendChild(F);B.appendChild(L);B.appendChild(O);pk.before(T);T.appendChild(B);T.appendChild(pk);if(pk.hidden)T.classList.add('solo');
    function close(){O.hidden=true}
    function run(){O.textContent='';var w=WORDS(I.value);if(!w.length){close();return}var R=FIND(D,I.value);O.hidden=false;
      O.appendChild(el('p',null,R.length?'พบ '+R.length.toLocaleString()+' หัวข้อ':'ไม่พบ "'+I.value.trim()+'" ลองใช้คำที่สั้นลง'));
      R.slice(0,max).forEach(function(r){var b=el('button',{type:'button'});b.appendChild(MARK(el('b'),r.q.t,w));if(D.length>1)b.appendChild(el('small',null,D[r.d].c+(D[r.d].g&&D[r.d].n?'  '+D[r.d].n:'')));if(r.sn)b.appendChild(MARK(el('span'),r.sn,w));if(!r.q.p.length)b.appendChild(el('em',null,'ว่าง'));
        b.onclick=function(){close();go(r.d,r.t,r.p);var e=kind(r.q)==='read'&&r.p&&$('sl').querySelectorAll('.ow-c')[r.p];if(e)scrollTo({top:scrollY+e.getBoundingClientRect().top-100})};O.appendChild(b)});
      if(R.length>max){var m=el('button',{type:'button','class':'more'},'แสดงเพิ่มอีก '+(R.length-max)+' หัวข้อ');m.onclick=function(){var n=max;max=999;run();var q=O.querySelectorAll('button')[n];if(q)q.focus()};O.appendChild(m)}O.scrollTop=0}
    I.addEventListener('input',function(){max=30;run()});I.addEventListener('focus',function(){if(I.value&&O.hidden){max=30;run()}});
    B.addEventListener('keydown',function(e){var A=[].slice.call(O.querySelectorAll('button')),i=A.indexOf(document.activeElement);
      if(e.key==='Escape'){e.stopPropagation();close();I.focus()}
      else if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!A.length||O.hidden)return;e.preventDefault();var j=i+(e.key==='ArrowDown'?1:-1);(j<0?I:A[Math.min(j,A.length-1)]).focus()}
      else if(e.key==='Enter'&&e.target===I&&A[0]&&!O.hidden){e.preventDefault();A[0].click()}});
    document.addEventListener('pointerdown',function(e){if(!B.contains(e.target))close()});
  })();
  window.addEventListener('hashchange',route);route();

  var bg=document.querySelector('.burger'),nv=$('nav');
  bg.addEventListener('click',function(){var o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'ปิดเมนู':'เปิดเมนู')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nv.classList.contains('open')){bg.click();bg.focus()}});
})();

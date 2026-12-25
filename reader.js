(function(){
  var HUB=document.getElementById('hub'),RD=document.getElementById('rd'),TT=document.title;
  var D=window.CFC||window.DECKS,$=function(i){return document.getElementById(i)},c=0,t=0,p=0;
  var G={c:'CFC ส่วนกลาง',d:'CFC1–CFC6',f:'คณะทำงาน FC'};
  function el(n,a,x){var e=document.createElement(n);for(var k in a||{})if(k==='src'&&n==='img')PK(e,a[k]);else e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e}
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
    x.t.forEach(function(q,i){var b=el('button',{type:'button','class':(q.l?'sub ':'')+(q.p.length?'':'no')},null);b.appendChild(el('span',null,q.t));b.appendChild(el('small',null,q.p.length&&q.p[0].ti?q.p.filter(function(y){return y.ti}).length+' คลิป':q.p.length?q.p.length+' หน้า':'ว่าง'));b.onclick=function(){go(c,i,0)};l.appendChild(b)});
    l.scrollTop=0;
  }
  function strip(){
    var q=D[c].t[t],s=$('st'),g=$('pg');s.textContent='';g.textContent='';s.scrollLeft=0;
    (q?q.p:[]).forEach(function(x,i){
      g.appendChild(el('option',{value:i},i+1));
      var b=el('button',{type:'button','aria-label':'หน้า '+(i+1)}),w=el('span');
      if(x.ti){w.appendChild(el('img',{src:x.im,alt:'',loading:'lazy'}));b.title=x.ti;b.setAttribute('aria-label','คลิป '+x.ti)}else if(x.v||x.m)w.textContent='วิดีโอ';else if(x.i||x.g){var m=el('img',{src:x.g?x.g[0]:x.s,alt:'',loading:'lazy'});m.onerror=function(){m.remove();w.textContent='ภาพ'};w.appendChild(m)}else w.textContent=x.n||'เนื้อหา';
      b.appendChild(w);b.appendChild(document.createTextNode(i+1));b.onclick=function(){go(c,t,i)};s.appendChild(b)});
    s.hidden=!q||q.p.length<2;
  }
  function msg(a,b){var m=el('div',{'class':'msg'});m.appendChild(el('b',null,a));m.appendChild(document.createTextNode(b));return m}
  function draw(){
    var q=D[c].t[t],x=q&&q.p[p],s=$('sl');s.textContent='';
    if(!q)s.appendChild(msg(HUB?'ยังไม่มีข้อมูลในหมวดนี้':'ยังไม่มีหัวข้อในคณะทำงานนี้',HUB?'เลือกหมวดอื่นจากด้านบน':'เลือกคณะทำงานอื่นจากด้านบน'));
    else if(!x)s.appendChild(msg('หัวข้อนี้ยังไม่มีเนื้อหา','เลือกหัวข้ออื่นที่มีจำนวนหน้ากำกับ'));
    else if(x.ti&&!x.m){var nv0=el('div',{'class':'nv'});nv0.appendChild(el('img',{src:x.im,alt:''}));nv0.appendChild(el('p',null,x.w||'คลิปนี้ยังไม่มีไฟล์วิดีโอ'));s.appendChild(nv0)}
    else if(x.m){var mv=el('video',{controls:'',playsinline:'',preload:'metadata',src:x.m,poster:x.im||'','aria-label':x.ti||q.t});mv.onerror=function(){s.textContent='';s.appendChild(msg('เปิดวิดีโอไม่ได้','ลองเปิดหน้านี้ใหม่อีกครั้ง'))};s.appendChild(mv)}
    else if(x.v)s.appendChild(msg('หน้านี้เป็นวิดีโอ','เว็บตัวอย่างนี้ยังไม่รวมวิดีโอ เพราะไฟล์มีขนาดใหญ่'));
    else if(x.x)s.appendChild(msg('ไม่พบภาพของหน้านี้','ไฟล์ภาพถูกลบไปจากระบบเดิมแล้ว'));
    else if(x.i){var m=el('img',{src:x.i,alt:q.t+' หน้า '+(p+1)});m.onerror=function(){s.textContent='';s.appendChild(msg('เปิดภาพหน้านี้ไม่ได้','ลองเปิดหน้านี้ใหม่อีกครั้ง'))};s.appendChild(m)}
    else{
      var g=el('div',{'class':'pg'});
      if(x.n)g.appendChild(el('h3',null,x.n));
      if(x.g){var A=el('div',{'class':'gal'}),base=0;q.p.slice(0,p).forEach(function(y){if(y.g)base+=y.g.length});x.g.forEach(function(u,i){var b=el('button',{type:'button','aria-label':'ขยายรูปที่ '+(base+i+1)}),m=el('img',{src:u,alt:'',loading:'lazy'});b.appendChild(m);b.onclick=function(){zoom(q,base+i)};A.appendChild(b)});g.appendChild(A)}
      if(x.h){var r=el('div',{'class':'rich'});r.innerHTML=x.h;[].forEach.call(r.querySelectorAll('img[data-p]'),function(m){PK(m,m.getAttribute('data-p'))});g.appendChild(r)}
      if(x.tr){var T=el('table'),h=el('tr');(x.th||[]).forEach(function(y){h.appendChild(el('th',null,y))});T.appendChild(h);
        x.tr.forEach(function(r){var w=el('tr');r.forEach(function(y){var d=el('td');if(/^[^\s@]+@[^\s@]+$/.test(y))d.appendChild(el('a',{href:'mailto:'+y},y));else d.textContent=y;w.appendChild(d)});T.appendChild(w)});g.appendChild(T)}
      if(x.f){var F=el('div',{'class':'fl'});if(x.f.some(function(f){return !f[2]}))g.appendChild(el('p',{'class':'fnote'},'ชุดนี้แสดงเฉพาะรายชื่อไฟล์ ยังไม่ได้แนบตัวไฟล์มาด้วย'));x.f.forEach(function(f){var a=el(f[2]?'a':'span',!f[2]?{'class':'na'}:/^\w+\.html/.test(f[2])?{href:f[2]}:{href:f[2],target:'_blank',rel:'noopener'}),d=el('div');a.appendChild(el('i',null,ext(f)));d.appendChild(el('b',null,f[0]));d.appendChild(el('small',null,f[1]));a.appendChild(d);if(f[2])a.appendChild(ico('right'));F.appendChild(a)});g.appendChild(F)}
      s.appendChild(g);
    }
    $('tt').textContent=q?q.t:D[c].n;$('td').textContent=x&&x.ti?x.ti+(x.dt?' · อัปเดต '+x.dt:''):q&&q.d?'อัปเดต '+q.d:'';
    var n=q?q.p.length:0,nt=nextTopic();
    bar(n);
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
  var Z,zl,zi;
  function zoom(q,i){
    if(!Z){Z=el('dialog',{'class':'zoom','aria-label':'ดูรูปขนาดใหญ่'});Z.appendChild(el('p'));var x=el('button',{type:'button','class':'x'},'ปิด'),a=el('button',{type:'button','class':'p','aria-label':'รูปก่อนหน้า'},'‹'),b=el('button',{type:'button','class':'q','aria-label':'รูปถัดไป'},'›');
      Z.appendChild(x);Z.appendChild(a);Z.appendChild(el('img',{alt:''}));Z.appendChild(b);document.body.appendChild(Z);x.onclick=function(){Z.close()};a.onclick=function(){zs(-1)};b.onclick=function(){zs(1)};
      Z.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();zs(e.key==='ArrowRight'?1:-1)}})}
    zl=[];q.p.forEach(function(y){if(y.g)zl=zl.concat(y.g)});zi=i;zs(0);Z.showModal()}
  function zs(d){zi=(zi+d+zl.length)%zl.length;PK(Z.querySelector('img'),zl[zi]);Z.querySelector('p').textContent='รูปที่ '+(zi+1)+' จาก '+zl.length}
  function go(a,b,d){var nc=a!==c,nt=nc||b!==t;c=a;t=b;p=d;if(nc)list();if(nt)strip();draw()}
  function step(d){var n=D[c].t[t]?D[c].t[t].p.length:0;if(d>0){if(p<n-1)go(c,t,p+1);else{var x=nextTopic();if(x>=0)go(c,x,0)}}else{if(p>0)go(c,t,p-1);else{var y=prevTopic();if(y>=0)go(c,y,D[c].t[y].p.length-1)}}}
  function size(){var v=document.querySelector('.view');if(innerWidth>860&&!$('stage').classList.contains('full'))document.querySelector('.topics').style.setProperty('--dh',v.offsetHeight+'px')}

  $('com').onchange=function(){var k=+this.value;go(k,first(k),0)};
  $('pg').onchange=function(){go(c,t,+this.value)};
  $('pv').onclick=function(){step(-1)};$('nx').onclick=function(){step(1)};
  document.addEventListener('keydown',function(e){if(/^(SELECT|INPUT|TEXTAREA|VIDEO)$/.test(e.target.tagName)||e.altKey||e.metaKey||e.ctrlKey)return;if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();step(-1)}});
  var x0=null;$('sl').addEventListener('touchstart',function(e){x0=e.touches.length===1&&e.target.tagName!=='VIDEO'?e.touches[0].clientX:null},{passive:true});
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
  window.addEventListener('hashchange',route);route();

  var bg=document.querySelector('.burger'),nv=$('nav');
  bg.addEventListener('click',function(){var o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'ปิดเมนู':'เปิดเมนู')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nv.classList.contains('open')){bg.click();bg.focus()}});
})();

/* หน้ารวมหมวด: สร้างการ์ดจากข้อมูล DECKS และค้นหาหัวข้อในหมวด */
(function(){
  var D=window.DECKS,H=document.getElementById('hub'),K=H.getAttribute('data-kind'),C=document.getElementById('cards'),R=document.getElementById('res'),Q=document.getElementById('fq');
  var IC={link:'link',file:'folder',eform:'form',calendar:'cal',photo:'photo',article:'book',expertise:'people',kb:'bulb',support:'head',compliance:'shield',law:'law',licenses:'badge',pdpa:'lock',esg:'leaf',she:'helmet',energy:'bolt',itg:'ITG',lab:'LAB',ifm:'IFM',ifd:'IFD',swine:'ISW','5s':'5ส',sap:'SAP'};
  function el(n,c,x){var e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function lk(h,x){var a=el('a',null,x);a.href=h;return a}
  function ico(id){var N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg'),u=document.createElementNS(N,'use');s.setAttribute('class','i');s.setAttribute('aria-hidden','true');u.setAttribute('href','#'+id);s.appendChild(u);return s}
  function pic(src,id){var d=el('div','im');function no(){d.textContent='';var s=el('span');s.appendChild(ico(id||'photo'));d.appendChild(s)}
    if(!src){no();return d}var m=el('img');m.alt='';m.loading='lazy';m.onerror=no;PK(m,src);d.appendChild(m);return d}
  function cover(d){for(var i=0;i<d.t.length;i++)for(var j=0;j<d.t[i].p.length;j++){var x=d.t[i].p[j];if(x.g)return x.g[0];if(x.i)return x.i}return''}
  function h2(h,x){var e=el('h2');e.appendChild(h?lk(h,x):document.createTextNode(x));return e}
  /* ---- หน้ารวมแบบใหม่ของ Resources (browse) และ News (feed) ---- */
  var HUE={link:'b',file:'y',eform:'v',calendar:'r',photo:'g',article:'b',expertise:'o',kb:'v',support:'g',news:'r',event:'o',product:'g',tip:'v',vdo:'b',ict:'g',compliance:'b',law:'r',licenses:'o',pdpa:'v',esg:'g',she:'r',energy:'y',itg:'r',lab:'b',ifm:'o',ifd:'r',swine:'v','5s':'g',sap:'b'};
  var NI={news:'photo',event:'people',product:'badge',tip:'bulb',vdo:'play',ict:'head'};
  var MO='ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.'.split(' ');
  function fic(n){if(/^([A-Z]{3}|5ส)$/.test(n))return el('span','tx',n);var s=ico(n);if(n==='folder')s.classList.add('fo');return s}
  function when(s){var m=(s||'').split(' ');return m.length===3&&MO.indexOf(m[1])>=0?m[2]*10000+MO.indexOf(m[1])*100+ +m[0]:0}
  function has(t,k){return t.p.some(function(x){return x[k]})}
  function kind(d,t){return d.k==='calendar'?'cal':has(t,'v')?'play':has(t,'f')?'folder':has(t,'g')||has(t,'i')?'photo':d.k==='link'?'link':'book'}
  function browse(){
    C.className='bw';var KEY='hub-'+location.pathname.split('/').pop(),L=el('div','bw-l'+(D.length>9?' many':'')),V=el('section','bw-r'),B=[];V.setAttribute('aria-live','polite');C.appendChild(L);C.appendChild(V);
    function open(n,tap){
      var d=D[n],full=d.t.filter(function(t){return t.p.length});B.forEach(function(b,i){b.setAttribute('aria-pressed',i===n)});
      try{sessionStorage.setItem(KEY,d.k)}catch(e){}
      V.textContent='';V.className='bw-r h-'+(HUE[d.k]||'r');var h=el('header'),z=el('div');z.appendChild(el('h2',null,d.c));z.appendChild(el('p',null,d.n+' · '+full.length+' หัวข้อ'));h.appendChild(z);h.appendChild(fic(IC[d.k]||'folder'));V.appendChild(h);
      var box=el('div','bw-t'),g=null,grp=d.t.some(function(t,i){return !t.l&&d.t[i+1]&&d.t[i+1].l});
      function grid(){g=el('div','bw-g');box.appendChild(g);return g}
      d.t.forEach(function(t,i){
        var kids=!t.l&&d.t[i+1]&&d.t[i+1].l;
        if(kids){for(var j=i+1,ok=t.p.length;j<d.t.length&&d.t[j].l;j++)ok+=d.t[j].p.length;if(!ok){g=null;return}box.appendChild(el('h3',null,t.t));grid()}
        else if(!t.l&&grp&&(!g||g.sub)){grid()}
        if(kids)g.sub=true;if(!t.p.length)return;if(!g)grid();
        var a=lk('#'+d.k+'/'+(i+1)),s=el('i'),w=el('span');s.appendChild(fic(kind(d,t)));a.appendChild(s);w.appendChild(el('b',null,t.t));w.appendChild(el('small',null,t.d?'อัปเดต '+t.d:t.p.length+' หน้า'));a.appendChild(w);a.appendChild(ico('right'));g.appendChild(a)});
      if(!grp&&full.length<7){box.className='bw-t few n'+full.length;[].forEach.call(g.children,function(a,i){var im='';full[i].p.some(function(q){im=q.g?q.g[0]:q.s||q.i||'';return im});if(im){var m=el('img');m.src=im;m.alt='';m.onerror=function(){m.remove()};a.firstChild.appendChild(m)}})}
      V.appendChild(box);if(tap&&innerWidth<861){var y=V.getBoundingClientRect().top+scrollY-84;scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
    }
    D.forEach(function(d,n){var b=el('button','h-'+(HUE[d.k]||'r')),i=el('i'),c=d.t.filter(function(t){return t.p.length}).length;b.type='button';i.appendChild(fic(IC[d.k]||'folder'));b.appendChild(i);b.appendChild(el('b',null,d.c));b.appendChild(el('small',null,c+' หัวข้อ'));b.onclick=function(){open(n,true)};L.appendChild(b);B.push(b)});
    var s='file',n0=0;try{s=sessionStorage.getItem(KEY)||s}catch(e){}D.forEach(function(d,i){if(d.k===s)n0=i});open(n0);
  }
  function feed(){
    C.className='fd';var T=el('div','fd-t'),O=el('div'),A=[],B=[],cur='',max=0;T.setAttribute('role','group');T.setAttribute('aria-label','เลือกหมวดข่าว');C.appendChild(T);C.appendChild(O);
    D.forEach(function(d){var par='';d.t.forEach(function(t,i){if(!t.l)par=t.t;if(t.p.length)A.push({d:d,t:t,h:'#'+d.k+'/'+(i+1),w:when(t.d),u:t.l&&par!==t.t?par:''})})});
    A.sort(function(a,b){return b.w-a.w});A.forEach(function(x){x.pic=!!x.t.im||x.t.p.some(function(q){return q.g||q.s||q.i})});
    function art(x){var im=x.t.im||'';if(!im)x.t.p.some(function(q){im=q.g?q.g[0]:q.s||q.i||'';return im});if(!im&&/\.svg$/.test(x.d.im||''))im=x.d.im;
      var v=x.d.k==='vdo'||has(x.t,'v'),p=pic(im,v?'play':NI[x.d.k]||'photo');p.className='im h-'+(HUE[x.d.k]||'r');if(!im)p.className+=' no';if(im&&v){var s=el('em',null,'วิดีโอ');p.appendChild(s)}return p}
    function item(x,c,tag){var a=lk(x.h);a.className=c;a.appendChild(art(x));var b=el('div','bd'),m=el('span','mt');m.appendChild(el('em','h-'+(HUE[x.d.k]||'r'),x.d.c));m.appendChild(document.createTextNode(x.t.d||''));b.appendChild(m);b.appendChild(el(tag,null,x.t.t));if(x.u)b.appendChild(el('small',null,x.u));a.appendChild(b);return a}
    function show(k,more){
      if(!more)max=9;cur=k;B.forEach(function(b){b.setAttribute('aria-pressed',b.value===k)});O.textContent='';
      var L=A.filter(function(x){return !k||x.d.k===k}),r=el('div','fd-h'),n=1,at0=L.findIndex(function(x){return x.pic});if(at0>0)L=[L[at0]].concat(L.slice(0,at0),L.slice(at0+1));
      if(L.length){var f=item(L[0],'fd-1','h2');f.querySelector('.bd').appendChild(el('span','btn','อ่านต่อ'));f.querySelector('.mt').insertBefore(el('strong',null,at0>0?'ข่าวเด่น':'ล่าสุด'),f.querySelector('.mt').firstChild);r.appendChild(f)}
      if(L.length>1&&L.length<4){L.slice(1).forEach(function(x){var q=item(x,'fd-1','h2');q.querySelector('.bd').appendChild(el('span','btn','อ่านต่อ'));r.appendChild(q)});r.className='fd-h eq n'+L.length;n=L.length}
      else if(L.length>1){var s=el('div','fd-s');L.slice(1,5).forEach(function(x){s.appendChild(item(x,'',"h3"))});r.appendChild(s);n=Math.min(L.length,5)}else r.className='fd-h one';
      O.appendChild(r);
      if(L.length>n){var g=el('div','fd-g');L.slice(n,n+max).forEach(function(x){g.appendChild(item(x,'','h3'))});O.appendChild(g);
        var rest=L.length-n-max;if(rest>0){var m=el('button','fd-m','ดูเพิ่มอีก '+rest+' เรื่อง');m.type='button';m.onclick=function(){var at=g.children.length;max=999;show(cur,true);var q=O.querySelectorAll('.fd-g a')[at];if(q)q.focus({preventScroll:true})};O.appendChild(m)}}
    }
    [{k:'',c:'ทั้งหมด',z:A.length}].concat(D.map(function(d){return{k:d.k,c:d.c,z:A.filter(function(x){return x.d===d}).length}})).forEach(function(q){if(!q.z)return;var b=el('button',null,q.c);b.type='button';b.value=q.k;b.appendChild(el('small',null,q.z));b.onclick=function(){show(q.k)};T.appendChild(b);B.push(b)});
    show('');
  }
  /* ---- หน้ารวม Articles: วางหน้าแรกของเอกสารเป็นแผ่นบนพื้นสีเรียบ เรื่องที่ไม่มีภาพคมชัดใช้ปกตัวหนังสือ ---- */
  function articles(){
    var KD={slide:['สไลด์','photo'],ebook:['E-book','book'],pic:['ภาพกิจกรรม','photo'],vid:['วิดีโอ','play'],doc:['เอกสาร','folder'],text:['บทความ','bulb']};
    var L=D[0].t.map(function(t,i){var o={t:t,h:'#'+D[0].k+'/'+(i+1),n:t.t.replace(/\.{4,}/g,' … ').replace(/_/g,' ')},s=0,g=0;
      t.p.forEach(function(y){if(y.i){s++;o.u=o.u||y.i}if(y.g){g+=y.g.length;o.g=o.g||y.g[0]}if(y.v)o.v=1;(y.f||[]).forEach(function(f){var m=/^ebook\/(\d+)\.pdf$/.exec(f[2]||'');if(m)o.e='ebook/'+m[1]+'/1.webp';else o.f=1})});
      o.k=s?'slide':o.e?'ebook':g?'pic':o.v?'vid':o.f?'doc':'text';o.u=o.u||o.e||o.g;o.m=s?'สไลด์ '+s+' หน้า':g&&o.k==='pic'?g+' รูป':KD[o.k][0];if(/\.svg$/.test(t.im||'')){o.u=t.im;o.full=1}return o});
    function cover(o){var P=el('span','ar-p k-'+o.k+(o.full?' full':''));
      function word(){P.textContent='';P.className='ar-p k-'+o.k;var s=el('span','ar-s tx');s.appendChild(ico(KD[o.k][1]));s.appendChild(el('b',null,o.n));s.appendChild(el('small',null,KD[o.k][0]));P.appendChild(s)}
      if(!o.u){word();return P}
      var m=pic(o.u).querySelector('img');m.className='ar-s';m.onerror=word;m.onload=function(){if(m.naturalHeight>m.naturalWidth*1.6)m.classList.add('tall')};P.appendChild(m);return P}
    function item(o,big){var a=lk(o.h);a.className=big?'ar-1':'ar-c';a.appendChild(cover(o));var b=el('span','ar-t');if(big)b.appendChild(el('em',null,'ล่าสุด'));b.appendChild(el(big?'h2':'h3',null,o.n));b.appendChild(el('small',null,[o.m,o.t.d].filter(Boolean).join(' · ')));if(big)b.appendChild(el('span','btn','อ่านต่อ'));a.appendChild(b);return a}
    C.className='ar fd';var T=el('div','fd-t'),O=el('div'),B=[];T.setAttribute('role','group');T.setAttribute('aria-label','เลือกประเภท');
    function show(k){B.forEach(function(b){b.setAttribute('aria-pressed',b.value===k)});O.textContent='';var M=L.filter(function(o){return!k||o.k===k}),G=el('div','ar-g');if(!k&&M.length>3)O.appendChild(item(M.shift(),1));M.forEach(function(o){G.appendChild(item(o))});O.appendChild(G)}
    var ks=Object.keys(KD).filter(function(k){return L.some(function(o){return o.k===k})});
    if(ks.length>1){[''].concat(ks).forEach(function(k){var b=el('button',null,k?KD[k][0]:'ทั้งหมด');b.type='button';b.value=k;b.appendChild(el('small',null,L.filter(function(o){return!k||o.k===k}).length));b.onclick=function(){show(k)};T.appendChild(b);B.push(b)});C.appendChild(T)}
    C.appendChild(O);show('')}
  if(K==='browse')browse();else if(K==='feed')feed();else
  if(K==='articles'){
    articles();
  }else D.forEach(function(d){
    var full=d.t.filter(function(t){return t.p.length}),off=!full.length,a=el('article','card'+(K==='icon'?'':' pic'+(K==='logo'&&/logo-/.test(d.im)?' logo':''))+(off?' off':'')),b=a,h='#'+d.k;
    if(K==='icon'){
      var r=el('div','row'),i=el('div','ic'),g=IC[d.k]||'folder',z=el('div');if(/^[a-z]+$/.test(g))i.appendChild(ico(g));else i.textContent=g;
      z.appendChild(h2(h,d.c));if(d.n&&d.n!==g)z.appendChild(el('p',null,d.n));r.appendChild(i);r.appendChild(z);a.appendChild(r);
    }else{a.appendChild(pic(K==='logo'||/^(tip|vdo|ict)$/.test(d.k)?d.im:cover(d)||d.im,K==='logo'?'badge':'play'));b=el('div','bd');b.appendChild(h2(off?'':h,d.c));if(d.n)b.appendChild(el('p',null,d.n));a.appendChild(b)}
    if(K!=='logo'&&!off){var u=el('ul');d.t.map(function(t,i){return[t,i]}).filter(function(x){return x[0].p.length}).slice(0,3).forEach(function(x){var l=el('li');l.appendChild(lk('#'+d.k+'/'+(x[1]+1),x[0].t));u.appendChild(l)});b.appendChild(u)}
    b.appendChild(el('div','n',off?'ยังไม่มีข้อมูล':d.t.length+' หัวข้อ'));C.appendChild(a)});
  Q.addEventListener('input',function(){
    var w=WORDS(Q.value),F=FIND(D,Q.value),n=F.length;C.hidden=!!w.length;R.hidden=!w.length;R.textContent='';if(!w.length)return;
    F.slice(0,80).forEach(function(r){var a=lk('#'+D[r.d].k+'/'+(r.t+1)+'/'+(r.p+1));a.appendChild(MARK(el('b'),r.q.t,w));if(D.length>1)a.appendChild(el('small',null,D[r.d].c));if(r.sn)a.appendChild(MARK(el('span'),r.sn,w));a.appendChild(el('em',null,r.q.p.length?'':'ว่าง'));R.appendChild(a)});
    R.insertBefore(el('h2',null,n?'พบ '+n+' หัวข้อ':'ไม่พบหัวข้อที่ค้นหา'),R.firstChild);
  });
})();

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
  if(K==='articles'){
    D[0].t.forEach(function(t,i){var a=el('article','card pic'),b=el('div','bd');a.appendChild(pic(t.im,'book'));b.appendChild(h2('#a/'+(i+1),t.t));b.appendChild(el('div','n',t.d));a.appendChild(b);C.appendChild(a)});
  }else D.forEach(function(d){
    var full=d.t.filter(function(t){return t.p.length}),off=!full.length,a=el('article','card'+(K==='icon'?'':' pic'+(K==='logo'&&/logo-/.test(d.im)?' logo':''))+(off?' off':'')),b=a,h='#'+d.k;
    if(K==='icon'){
      var r=el('div','row'),i=el('div','ic'),g=IC[d.k]||'folder',z=el('div');if(/^[a-z]+$/.test(g))i.appendChild(ico(g));else i.textContent=g;
      z.appendChild(h2(h,d.c));if(d.n&&d.n!==g)z.appendChild(el('p',null,d.n));r.appendChild(i);r.appendChild(z);a.appendChild(r);
    }else{a.appendChild(pic(K==='logo'||/^(tip|vdo|ict)$/.test(d.k)?d.im:cover(d)||d.im,K==='logo'?'badge':'play'));b=el('div','bd');b.appendChild(h2(off?'':h,d.c));if(d.n)b.appendChild(el('p',null,d.n));a.appendChild(b)}
    if(K!=='logo'&&!off){var u=el('ul');d.t.map(function(t,i){return[t,i]}).filter(function(x){return x[0].p.length}).slice(0,3).forEach(function(x){var l=el('li');l.appendChild(lk('#'+d.k+'/'+(x[1]+1),x[0].t));u.appendChild(l)});b.appendChild(u)}
    b.appendChild(el('div','n',off?'ยังไม่มีข้อมูล':d.t.length+' หัวข้อ'));C.appendChild(a)});
  Q.addEventListener('input',function(){
    var w=Q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);C.hidden=!!w.length;R.hidden=!w.length;R.textContent='';if(!w.length)return;var n=0;
    D.forEach(function(d){d.t.forEach(function(t,i){var s=(t.t+' '+d.c+' '+d.n).toLowerCase();if(!w.every(function(x){return s.indexOf(x)>=0}))return;n++;if(n>80)return;
      var a=lk('#'+d.k+'/'+(i+1));a.appendChild(el('b',null,t.t));if(D.length>1)a.appendChild(el('small',null,d.c));a.appendChild(el('em',null,t.p.length?'':'ว่าง'));R.appendChild(a)})});
    R.insertBefore(el('h2',null,n?'พบ '+n+' หัวข้อ':'ไม่พบหัวข้อที่ค้นหา'),R.firstChild);
  });
})();

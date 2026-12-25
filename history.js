/* วาดหน้าประวัติเป็นเส้นทางตามปี ข้อมูลอยู่ใน history-data.js */
window.drawHistory=function(h,el,look){
  var W=el('div',{'class':'hs'}),C=el('div',{'class':'hs-c'}),T=el('p',{'class':'hs-t'}),R=el('div',{'class':'hs-r'}),n=0;
  C.appendChild(el('img',{src:h.cover,alt:''}));T.appendChild(el('b',null,h.head));T.appendChild(el('span',null,h.lead));C.appendChild(T);W.appendChild(C);
  if(h.parts.length>2){var J=el('div',{'class':'hs-j',role:'group','aria-label':'เลือกช่วงปี'});W.appendChild(J)}
  R.innerHTML='<svg class="hs-l" aria-hidden="true"><path/></svg><svg class="hs-l on" aria-hidden="true"><path/></svg>';
  h.parts.forEach(function(g){
    var H=el('h3',{'class':'hs-e'});H.appendChild(el('span',null,g.n));H.appendChild(el('small',null,g.y));R.appendChild(H);
    if(J){var b=el('button',{type:'button'});b.appendChild(el('b',null,g.y));b.appendChild(el('span',null,g.n));b.onclick=function(){scrollTo({top:scrollY+H.getBoundingClientRect().top-100,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};J.appendChild(b)}
    g.r.forEach(function(x){
      var A=el('article',{'class':'hs-i'+(n%2?' r':'')+(x.im?'':' t')}),K=el('div',{'class':'hs-k'}),Y=el('h4',null,x.y);
      if(x.be!==0)Y.appendChild(el('small',null,'พ.ศ. '+String(x.y).split('–').map(function(v){return+v+543}).join('–')));K.appendChild(Y);
      if(x.t)K.appendChild(el('b',null,x.t));if(x.d)K.appendChild(el('p',null,x.d));
      if(x.big){var B=el('div',{'class':'hs-b'});B.appendChild(el('strong',null,x.big[0]));B.appendChild(el('span',null,x.big[1]));K.appendChild(B)}
      if(x.li){var U=el('ul');x.li.forEach(function(v){var a=[].concat(v),l=el('li',null,a[0]);if(a[1])l.appendChild(el('em',null,a[1]));U.appendChild(l)});K.appendChild(U)}
      A.appendChild(K);A.appendChild(el('i',{'class':'hs-n n'+n%3}));
      if(x.im){var F=el('div',{'class':'hs-p'});F.appendChild(el('img',{src:x.im,alt:'',loading:'lazy'}));A.appendChild(F)}
      R.appendChild(A);n++})});
  W.appendChild(R);
  if(h.people){W.appendChild(el('h3',{'class':'hs-h'},h.peopleTitle));var Q=el('div',{'class':'hs-q'});h.people.forEach(function(x){var a=el('div'),s=el('span');a.appendChild(el('img',{src:x.im,alt:'',loading:'lazy'}));s.appendChild(el('b',null,x.n));s.appendChild(el('small',null,x.r));a.appendChild(s);Q.appendChild(a)});W.appendChild(Q)}
  if(h.art){var L=el('button',{type:'button','class':'hs-o'},'ดูภาพ '+h.art[0]+' ต้นฉบับ');L.onclick=function(){look([{u:h.art[1]}],0,h.art[0])};W.appendChild(L)}
  /* เส้นทาง: ลากผ่านจุดของทุกปี แล้วเติมสีตามที่เลื่อนอ่าน */
  function path(){if(!W.isConnected)return;var o=R.getBoundingClientRect(),d='',p=null;
    R.querySelectorAll('.hs-n').forEach(function(e){var b=e.getBoundingClientRect(),x=b.left+b.width/2-o.left,y=b.top+b.height/2-o.top;
      if(!p)d='M'+x+' 44V'+y;else{var m=(p[1]+y)/2;d+='C'+p[0]+' '+m+' '+x+' '+m+' '+x+' '+y}p=[x,y]});
    d+='V'+(o.height);R.querySelectorAll('path').forEach(function(e){e.setAttribute('d',d)});paint()}
  function paint(){if(!W.isConnected){removeEventListener('scroll',paint);return}var o=R.getBoundingClientRect(),v=innerHeight*.62;
    R.style.setProperty('--y',Math.max(0,Math.min(o.height,v-o.top))+'px');
    R.querySelectorAll('.hs-n').forEach(function(e){e.classList.toggle('on',e.getBoundingClientRect().top<v)})}
  addEventListener('scroll',paint,{passive:true});new ResizeObserver(path).observe(R);setTimeout(path);
  return W};

/* หน้าแมกกาซีน: หมวดหมู่ ค้นหา เรียงลำดับ มุมมองปก/รายการ และบันทึกเล่มไว้ในเครื่องนี้ */
(function(){
  var C=[['all','ทั้งหมด','grid'],['strategy','กลยุทธ์และการบริหาร','target'],['ops','การดำเนินงาน','cog'],['quality','คุณภาพและมาตรฐาน','shield'],['policy','นโยบายและระเบียบ','rule'],['training','ความรู้ / Training','cap'],['news','ข่าวสาร / Newsletter','paper'],['other','อื่น ๆ','dots'],['saved','ที่บันทึกไว้','mark']];
  var PICK=[15,13,9,5,2];
  var $=function(i){return document.getElementById(i)},cat='all',view='grid',saved=[],B=window.BOOKS.map(function(b,i){return{id:b[0],t:b[1],c:b[2],d:b[3],n:b[4],im:b[5],r:b[6],i:i}});
  try{saved=JSON.parse(localStorage.getItem('mz-saved'))||[];view=localStorage.getItem('mz-view')==='rows'?'rows':'grid'}catch(e){}
  function keep(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function el(n,c,x){var e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function ico(id){var N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg'),u=document.createElementNS(N,'use');s.setAttribute('class','i');s.setAttribute('aria-hidden','true');u.setAttribute('href','#'+id);s.appendChild(u);return s}
  function name(k){return C.filter(function(c){return c[0]===k})[0][1]}
  function inCat(b,k){return k==='all'||(k==='saved'?saved.indexOf(b.id)>=0:b.c===k)}
  function link(b){var a=el('a',null,b.t);a.href='#b'+b.id;return a}

  var cb={};C.forEach(function(c){var b=el('button');b.type='button';b.appendChild(ico(c[2]));b.appendChild(el('span',null,c[1]));b.appendChild(el('em'));b.onclick=function(){cat=c[0];draw()};$('cat').appendChild(b);cb[c[0]]=b});
  PICK.forEach(function(id){var b=B.filter(function(x){return x.id===id})[0],l=el('li');l.appendChild(link(b));$('pick').appendChild(l)});

  B.forEach(function(b){
    var a=el('article','bk'),m=el('div','im'),g=el('img'),t=el('h3'),f=el('div','ft'),s=el('button','sv');
    g.alt='';PK(g,b.im);g.width=400;g.height=200;g.loading='lazy';m.appendChild(g);t.appendChild(link(b));
    f.appendChild(el('i',null,'E-Book'));f.appendChild(el('span','dt',b.d));f.appendChild(el('span','pp',name(b.c)+' · '+b.n+' หน้า'));
    s.type='button';s.appendChild(ico('mark'));s.onclick=function(){var i=saved.indexOf(b.id);if(i<0)saved.push(b.id);else saved.splice(i,1);keep('mz-saved',JSON.stringify(saved));draw()};
    a.appendChild(m);a.appendChild(t);a.appendChild(f);a.appendChild(s);b.el=a;b.sv=s});

  function draw(){
    var w=$('fq').value.trim().toLowerCase().split(/\s+/).filter(Boolean),o=$('sort').value,G=$('cards');
    function hit(b){var s=(b.t+' '+name(b.c)).toLowerCase();return w.every(function(x){return s.indexOf(x)>=0})}
    var L=B.filter(function(b){return inCat(b,cat)&&hit(b)}).sort(function(a,b){return o==='old'?b.i-a.i:o==='name'?a.t.localeCompare(b.t,'th'):a.i-b.i});
    G.textContent='';L.forEach(function(b){G.appendChild(b.el)});
    B.forEach(function(b){var on=saved.indexOf(b.id)>=0;b.sv.setAttribute('aria-pressed',on);b.sv.setAttribute('aria-label',(on?'เอาออกจากที่บันทึก: ':'บันทึก: ')+b.t)});
    C.forEach(function(c){cb[c[0]].setAttribute('aria-pressed',c[0]===cat);cb[c[0]].lastChild.textContent=B.filter(function(b){return inCat(b,c[0])}).length});
    $('cnt').textContent=cat==='all'?'เอกสารทั้งหมด':name(cat);$('cnt').appendChild(el('small',null,L.length+' รายการ'));
    $('none').hidden=!!L.length;$('none').textContent=w.length?'ไม่พบเอกสารที่ค้นหา ลองใช้คำที่สั้นลง หรือเลือกหมวดทั้งหมด':'ยังไม่มีเล่มที่บันทึกไว้ กดรูปที่คั่นหนังสือบนปกเพื่อเก็บไว้อ่านภายหลัง';
    G.classList.toggle('rows',view==='rows');[].forEach.call(document.querySelectorAll('.mz-view button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===view)});
  }
  $('fq').addEventListener('input',draw);$('sort').onchange=draw;
  [].forEach.call(document.querySelectorAll('.mz-view button'),function(b){b.onclick=function(){view=b.getAttribute('data-v');keep('mz-view',view);draw()}});
  draw();

  /* กดเล่มไหน เปิดเล่มนั้นเป็นหนังสือ ที่อยู่ลงท้าย #b ตามด้วยเลขเล่ม ปุ่มย้อนกลับของเบราว์เซอร์ปิดหนังสือ */
  function open(){
    var b=B.filter(function(x){return '#b'+x.id===location.hash})[0];if(!b){window.closeBook();return}
    window.openBook({title:b.t,ratio:b.r||.72,count:b.n,face:window.bookFace(b),onclose:function(){if(location.hash==='#b'+b.id)history.replaceState(null,'',location.pathname+location.search);var a=b.el.querySelector('h3 a');if(a)a.focus({preventScroll:true})}});
  }
  addEventListener('hashchange',open);if(location.hash)open();

  var bg=document.querySelector('.burger'),nv=$('nav');
  bg.addEventListener('click',function(){var o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'ปิดเมนู':'เปิดเมนู')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nv.classList.contains('open')){bg.click();bg.focus()}});
})();

/* ค้นหาหัวข้อและเนื้อหาในหน้าเดียวกัน ใช้ทั้งหน้ารวมหมวด (hub.js) และหน้าอ่าน (reader.js)
   ค้นได้จากชื่อหัวข้อ ชื่อหมวด ข้อความ ตาราง และชื่อไฟล์แนบ (ข้อความที่อยู่ในรูปสไลด์ค้นไม่ได้) */
(function(){
  var B,box=document.createElement('div');
  function low(s){return s.toLowerCase().replace(/\s+/g,' ')}
  function bare(h){var x=document.implementation.createHTMLDocument('').body;x.innerHTML=h.replace(/<(\/(p|li|h\d|td|tr|div)|br)[^>]*>/g,'$& ');return x.textContent}
  function deep(o){return typeof o==='string'?(/^img\//.test(o)?'':o):o&&typeof o==='object'?Object.keys(o).map(function(k){return deep(o[k])}).filter(Boolean).join(' '):''}
  function text(y){var a=[];if(y.ti)a.push(y.ti);if(y.n&&!/^(รูปภาพ|เอกสารแนบ|E-book)/.test(y.n))a.push(y.n);if(y.h)a.push(bare(y.h));if(y.th)a.push(y.th.join(' '));if(y.tr)y.tr.forEach(function(r){a.push(r.join(' '))});if(y.f)y.f.forEach(function(f){a.push(f[0]+' '+(f[1]||''))});return a.join(' ').replace(/\s+/g,' ').trim()}
  function build(D){B=[];D.forEach(function(d,i){d.t.forEach(function(t,j){var p=t.hs?[deep(t.hs.lead)+' '+deep(t.hs.parts)]:t.p.map(text);B.push({d:i,t:j,q:t,n:low(t.t),c:low(d.c+' '+(d.n||'')),p:p,l:p.map(low),a:low(p.join(' '))})})})}
  window.WORDS=function(s){return low(s).trim().split(' ').filter(Boolean)};
  window.FIND=function(D,s){if(!B)build(D);var w=window.WORDS(s),R=[];if(!w.length)return R;
    B.forEach(function(b){var nt=b.n.replace(/ /g,''),all=0,ti=0;
      if(!w.every(function(x){var a=b.n.indexOf(x)>=0||nt.indexOf(x)>=0;if(a)ti++;return a||b.c.indexOf(x)>=0||b.a.indexOf(x)>=0}))return;
      var pg=0,sn='';if(ti<w.length){var x=w.filter(function(x){return b.n.indexOf(x)<0&&b.a.indexOf(x)>=0})[0];
        if(x)b.l.some(function(l,i){var k=l.indexOf(x);if(k<0)return false;pg=i;var o=b.p[i],s0=Math.max(0,k-34);if(s0)while(s0<k&&o[s0-1]!==' ')s0++;sn=(s0?'… ':'')+o.slice(s0,s0+130).trim()+(o.length>s0+130?' …':'');return true})}
      R.push({d:b.d,t:b.t,p:pg,q:b.q,sn:sn,s:(b.q.p.length?0:4)+(ti===w.length?0:ti?1:2)})});
    return R.sort(function(a,b){return a.s-b.s})};
  window.MARK=function(e,s,w){var l=s.toLowerCase(),i=0;while(i<s.length){var k=-1,n=0;w.forEach(function(x){var j=l.indexOf(x,i);if(j>=0&&(k<0||j<k)){k=j;n=x.length}});if(k<0)break;e.appendChild(document.createTextNode(s.slice(i,k)));var m=document.createElement('mark');m.textContent=s.slice(k,k+n);e.appendChild(m);i=k+n}e.appendChild(document.createTextNode(s.slice(i)));return e};
})();

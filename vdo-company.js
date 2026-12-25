/* เอาคลิปใน video-data.js ไปขึ้นในหน้า About Us ของบริษัทนั้น (และในผลค้นหา) ให้เอง
   คลิปที่ co ว่าง = ใช้ร่วมทุกบริษัท ดูได้ที่เมนู VDO */
(function(){
  var N=window.VCO,T0='VDO INTEQC GROUP',by={};
  window.VIDEOS.forEach(function(d){d.v.forEach(function(v){(v.co||[]).forEach(function(k){(by[k]=by[k]||[]).push(v)})})});
  function name(k){return k==='inteqc'?T0:'VDO '+N[k]}
  (window.DECKS||[]).forEach(function(x){var L=by[x.k];if(!L)return;
    var pg=L.map(function(v){return{m:v.f||'',im:v.im,ti:v.t,w:v.w,dt:v.d,du:v.m,no:v.n}}),t=x.t.filter(function(q){return q.t===T0})[0];
    if(t)t.p=pg.concat(t.p);else x.t.unshift({t:name(x.k),l:0,d:L[0].d,p:pg})});
  if(window.INDEX)Object.keys(by).forEach(function(k){
    var A=window.INDEX.t,R=A.filter(function(r){return r[0]==='about'&&r[1]===k}),t=R.filter(function(r){return r[3]===T0})[0];
    if(t){t[5]+=by[k].length;return}
    R.forEach(function(r){r[2]++});var e=['about',k,1,name(k),R[0]?R[0][4]:N[k],by[k].length],i=R[0]?A.indexOf(R[0]):A.length;A.splice(i,0,e)});
})();

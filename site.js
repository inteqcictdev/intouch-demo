/* ปุ่มที่ยังไม่เปิดใช้ในชุดตัวอย่าง: แสดงข้อความสั้นๆ แทนการพาไปเว็บอื่น */
(function(){
  var t,h;
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-demo]');if(!b)return;
    if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}
    t.textContent=b.getAttribute('data-demo');t.classList.add('on');clearTimeout(h);h=setTimeout(function(){t.classList.remove('on')},3500)});
})();
/* รูปในเว็บตัวอย่างเก็บรวมเป็นชุดต่อหมวด (pack/*.json) โหลดเมื่อเปิดหมวดนั้น */
(function(){
  var L={};
  window.PK=function(e,u){
    var m=/^P:([\w-]+):(\d+)$/.exec(u||'');if(!m){e.src=u;return}
    e._u=u;L[m[1]]=L[m[1]]||fetch('pack/'+m[1]+'.json').then(function(r){if(!r.ok)throw 0;return r.json()});
    L[m[1]].then(function(a){if(e._u!==u)return;var d=a[m[2]];e.src=d.slice(0,5)==='data:'?d:'data:image/webp;base64,'+d},function(){delete L[m[1]];if(e.onerror)e.onerror()});
  };
})();

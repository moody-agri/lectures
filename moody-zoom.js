/* Moody: zoom buttons for the explanation pages */
(function(){
  var page=(location.pathname.split('/').pop()||'');
  var wide=/^rural-(hammad-)?explain\.html$/.test(page);
  var text=/^(botany-anatomy-sections|botany-key-points|zoology-key-points|rural-exam|math-rules|zoology-phyla|chemistry-laws|home-economics-review|home-economics-oral)\.html$/.test(page);
  var book=page==='home-economics.html'; /* sheets are sized by the page's own --z variable */
  if(!wide&&!text&&!book)return;
  var u=1,root=document.documentElement;
  var st=document.createElement('style');
  st.textContent='#moody-zoom{position:fixed;left:12px;z-index:2147483000;display:flex;direction:ltr;gap:6px}#moody-zoom button{min-width:42px;height:42px;border-radius:14px;background:linear-gradient(160deg,#24306b,#111838);color:#fff;border:2px solid #ffd166;font:900 20px/1 Cairo,Tahoma,sans-serif;box-shadow:0 4px 14px #0006;cursor:pointer}@media print{#moody-zoom{display:none}}'+(wide?'#moody-home,#moody-sec{font-size:13px!important;padding:5px 14px!important;border-width:2px!important;left:12px!important}#moody-home{bottom:66px!important}#moody-sec{bottom:112px!important}.moody-sign{font-size:13px!important}':'');
  document.body.appendChild(st);
  var sticky=/^(math-rules|zoology-phyla|chemistry-laws)\.html$/.test(page); /* pages with a top bar that must stay sticky */
  function targets(){
    if(sticky&&page!=='math-rules.html')return [].slice.call(document.body.children).filter(function(e){
      if(e.id.indexOf('moody')===0||/^(SCRIPT|STYLE)$/.test(e.tagName)||e.classList.contains('moody-sign'))return false;
      var p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')return false;
      if(/^(SECTION|MAIN)$/.test(e.tagName))e.style.overflowX='auto';return true});
    if(page==='math-rules.html')return [document.querySelector('main')]; /* keeps its top bar sticky */
    if(wide)return [].slice.call(document.querySelectorAll('.sheet,.cover')).filter(function(e){return !e.parentElement.closest('.sheet,.cover')});
    return [].slice.call((document.getElementById('moody-scroll')||document.body).children).filter(function(e){return e.id.indexOf('moody')!==0&&!/^(SCRIPT|STYLE)$/.test(e.tagName)&&getComputedStyle(e).position!=='fixed'});
  }
  function apply(){
    if(book){
      var m=document.getElementById('book');m.style.overflowX='auto';
      root.style.setProperty('--z',Math.min(1,root.clientWidth/1620)*u);
      val.textContent=Math.round(u*100)+'%';return;
    }
    var z=wide?Math.min(1,(root.clientWidth-8)/(page.indexOf('hammad')>0?1640:1600))*u:u;
    targets().forEach(function(e){e.style.zoom=z});
    val.textContent=Math.round(u*100)+'%';
  }
  function set(n){var r=scrollY/Math.max(1,root.scrollHeight);u=Math.max(.6,Math.min(wide||book?5:2.2,n));apply();scrollTo(scrollX,r*root.scrollHeight)}
  var box=document.createElement('div');box.id='moody-zoom';
  function btn(t,label,f){var b=document.createElement('button');b.textContent=t;b.setAttribute('aria-label',label);b.onclick=f;box.appendChild(b);return b}
  btn('−','تصغير',function(){set(u/1.2)});
  var val=btn('100%','الحجم العادي',function(){set(1)});val.style.fontSize='13px';
  btn('+','تكبير',function(){set(u*1.2)});
  document.body.appendChild(box);
  var back=document.querySelector('.backbtn');
  box.style.bottom=(back&&innerHeight-back.getBoundingClientRect().bottom<60)?'112px':'12px';
  if(book){box.style.bottom='158px';var ob=document.getElementById('oralbox');new MutationObserver(function(){box.style.display=ob.style.display==='block'?'none':'flex'}).observe(ob,{attributes:true});addEventListener('resize',apply);return}
  /* wait until the page has finished laying out its sheets before scaling them */
  var t=setInterval(function(){
    if(document.getElementById('raw'))return;
    clearInterval(t);
    if(!sticky&&!document.getElementById('moody-scroll')){
      /* enlarged sheets scroll inside their own box, so the buttons stay where they are */
      var w=document.createElement('div');w.id='moody-scroll';w.style.cssText='overflow-x:auto;max-width:100%';
      (wide?targets().map(function(e){return e.closest('body > *')}):targets()).forEach(function(e){if(e.parentElement===document.body){if(!w.parentElement)document.body.insertBefore(w,e);w.appendChild(e)}});
    }
    apply();
  },200);
  addEventListener('resize',apply);
})();

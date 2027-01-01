/* Moody: shared navigation (home button, section back button, phone back button) */
(function(){
  var $=function(s){return document.querySelector(s)};
  var page=(location.pathname.split('/').pop()||'index.html');
  /* one compact row, same place on every page: home · section · zoom */
  var css=document.createElement('style');
  css.textContent='#moody-dock{position:fixed;left:10px;bottom:10px;z-index:2147483000;display:flex;direction:ltr;gap:6px;align-items:center}'
  +'#moody-dock>*{position:static!important;display:flex!important;align-items:center;justify-content:center;box-sizing:border-box!important;height:38px!important;margin:0!important;padding:0 12px!important;background:linear-gradient(160deg,#24306b,#111838)!important;color:#fff!important;border:2px solid #ffd166!important;border-radius:999px!important;font:900 12.5px/1 Cairo,Tahoma,sans-serif!important;text-decoration:none!important;box-shadow:0 4px 14px #0006;direction:rtl;white-space:nowrap;cursor:pointer}'
  +'#moody-dock>button{width:38px;padding:0!important;font-size:15px!important}body.moody-zopen #moody-dock>button{background:#ffd166!important}'
  +'body #moody-zoom{display:none!important;left:10px!important;bottom:calc(var(--mbase,10px) + 46px)!important}body.moody-zopen #moody-zoom{display:flex!important}'
  +'@media (pointer:coarse) and (min-width:700px){#moody-dock,body #moody-zoom{zoom:2.4}}@media print{#moody-dock,body #moody-zoom{display:none!important}}'
  +'#oralbtn{left:auto!important;right:12px!important;bottom:14px!important;transform:none!important}'
  +(page==='zoology-phyla-map.html'?'.deck{height:calc(100dvh - 66px)!important;margin-bottom:50px!important}':'')
  +(page==='home-economics-flashcards.html'?'body .wrap{padding-bottom:58px!important;box-sizing:border-box}':'')
  +(page==='home-economics-oral-exam-detailed.html'?'#backbtn{display:none!important}':'')
  +(/^zoology-(comparisons|night-review)\.html$/.test(page)?'body .credit{left:auto!important;right:12px!important}body #top{bottom:52px!important}':'');
  document.body.appendChild(css);
  var dock=document.getElementById('moody-dock')||document.createElement('div');dock.id='moody-dock';document.documentElement.appendChild(dock); /* outside body, so a page-wide zoom does not shrink it */
  /* some pages carry their own copy of these buttons: pull it into the row */
  function link(id,href,text){var a=document.getElementById(id);if(!a){a=document.createElement('a');a.id=id}a.removeAttribute('style');a.href=href;a.target='_top';a.textContent=text;dock.appendChild(a)}
  function fill(){
  link('moody-home','index.html','🏠 الرئيسية');
  [[/^botany-/,'botany','النبات'],[/^zoology-/,'zoology','الحيوان'],[/^chemistry-/,'chemistry','الكيمياء'],[/^(math-|algebra-)/,'math','الرياضة'],
   [/^rural-(?!sociology)/,'rural-sociology','المجتمع الريفي'],[/^home-economics/,'home-econ','الاقتصاد المنزلي'],[/^community-/,'community','القضايا']]
  .forEach(function(r){if(r[0].test(page))link('moody-sec',r[1]+'.html','↩ '+r[2])});
  if($('script[src^="moody-zoom"]')&&!dock.querySelector('button')){
    var zb=document.createElement('button');zb.type='button';zb.textContent='🔍';zb.setAttribute('aria-label','تكبير وتصغير');
    zb.onclick=function(e){e.stopPropagation();document.body.classList.toggle('moody-zopen')};dock.appendChild(zb);
  }
  var zbtn=dock.querySelector('button');if(zbtn)dock.appendChild(zbtn);
  }
  fill();document.addEventListener('DOMContentLoaded',fill);
  /* sit above any bar or button the page itself pins to the bottom */
  function lift(){
    var k=dock.getBoundingClientRect().width||200,base=10,pass,x,y,el,p,r;
    for(pass=0;pass<3;pass++){
      var hit=null;
      for(x=14;x<=k+6&&!hit;x+=28)for(y=base+4;y<=base+36&&!hit;y+=10){
        document.elementsFromPoint(x,innerHeight-y).some(function(e){
          for(p=e;p&&p!==document.body&&p!==document.documentElement;p=p.parentElement){
            if(p===dock||p.id==='moody-zoom')return false;
            var pos=getComputedStyle(p).position;
            if(pos==='fixed'||pos==='sticky'){r=p.getBoundingClientRect();if(r.height<innerHeight*.3&&r.bottom>innerHeight-140){hit=r;return true}return false}
          }
          return false});
      }
      if(!hit)break;
      base=Math.round(innerHeight-hit.top+8);
    }
    dock.style.bottom=base+'px';document.documentElement.style.setProperty('--mbase',base+'px');
  }
  lift();setInterval(lift,900);addEventListener('resize',lift);

  /* the old inner "home" button led to a one-card screen: send it to the real first page */
  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('.hm')){e.preventDefault();e.stopImmediatePropagation();location.href='index.html'}
  },true);

  /* phone back button steps back inside the page instead of leaving it */
  var depth,up;
  if($('#home')&&$('#pane-zoo')){
    depth=function(){return $('#home').hidden?1:0};
    up=function(){window.show('home')};
  }else if($('#v')&&$('#back')){
    depth=function(){return !$('#v').classList.contains('on')?0:($('#c').style.display==='none'?2:1)};
    up=function(){$('#back').click()};
  }
  if($('#oralbox')&&$('#oralback')){
    depth=function(){return $('#oralbox').style.display==='block'?1:0};
    up=function(){$('#oralback').click()};
  }
  if(!depth)return;
  var at=(history.state&&history.state.d)||0,going=false;
  function sync(){
    var d=depth();
    while(at<d){history.pushState({d:++at},'',location.pathname+location.search)}
    if(at>d){var n=at-d;at=d;going=true;history.go(-n)}
  }
  document.addEventListener('click',function(){setTimeout(sync,0)});
  addEventListener('popstate',function(e){
    if(going){going=false;return}
    if(!e.state&&location.hash)return; /* in-page anchor */
    var want=(e.state&&e.state.d)||0;
    var guard=4;while(depth()>want&&guard--)up();
    at=depth();
  });
  /* "back to the lecture" links open the content directly */
  if(location.hash==='#open'){
    var t=setInterval(function(){var c=$('#home .card[data-go]');if(window.__done!==undefined&&c){clearInterval(t);history.replaceState(null,'',location.pathname);c.click()}},150);
  }
})();

/* Moody: shared navigation (home button, section back button, phone back button) */
(function(){
  var $=function(s){return document.querySelector(s)};
  var page=(location.pathname.split('/').pop()||'index.html');
  var css=document.createElement('style');
  css.textContent='#moody-home,#moody-sec{position:fixed;left:12px;z-index:2147483000;background:linear-gradient(160deg,#24306b,#111838);color:#fff;border:2px solid #ffd166;border-radius:999px;padding:5px 14px;font:900 13px/1.7 Cairo,Tahoma,sans-serif;text-decoration:none;box-shadow:0 4px 14px #0006;direction:rtl}#moody-home{bottom:66px}#moody-sec{bottom:112px}@media (pointer:coarse) and (min-width:700px){#moody-home,#moody-sec{font-size:36px!important;padding:8px 32px!important;border-width:5px!important;left:30px!important}#moody-home{bottom:120px!important}#moody-sec{bottom:220px!important}}@media print{#moody-home,#moody-sec{display:none!important}}#oralbtn{left:auto!important;right:12px!important;bottom:14px!important;transform:none!important}';
  document.body.appendChild(css);
  function link(id,href,text){if($('#'+id))return;var a=document.createElement('a');a.id=id;a.href=href;a.target='_top';a.textContent=text;document.body.appendChild(a)}
  link('moody-home','index.html','🏠 الصفحة الأولى');
  if(/^rural-(?!sociology)/.test(page))link('moody-sec','rural-sociology.html','↩ المجتمع الريفي');
  if(/^home-economics(-review|-oral)?\.html$/.test(page))link('moody-sec','home-econ.html','↩ الاقتصاد المنزلي');
  if(/^zoology-(lectures|phyla)\.html$/.test(page))link('moody-sec','zoology.html','↩ الحيوان');
  if(/^chemistry-/.test(page))link('moody-sec','chemistry.html','↩ الكيمياء');
  if(/^math-/.test(page))link('moody-sec','math.html','↩ الرياضة');
  if(/^community-/.test(page))link('moody-sec','community.html','↩ قضايا مجتمعية');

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

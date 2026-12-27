/* Moody: colours per lecture + comparison cards for the "أهم النقط" pages. Text is never changed. */
(function(){
  function run(){
    var zoo=document.documentElement.dataset.kp==='zoology';
    function hue(sel){[].forEach.call(document.querySelectorAll(sel),function(e,i){e.setAttribute('data-hue',i%6)})}
    if(zoo){hue('.lec');hue('.cmp')}
    else{
      hue('.stncard:not(.cmpend)');hue('.tile.topic');hue('.cmpfull');
      [].forEach.call(document.querySelectorAll('.stncard:not(.cmpend)'),function(b){var d=b.closest('.stn').querySelector('.dot');if(d)b.setAttribute('data-n',d.textContent)});
      var n=document.querySelector('.hero .num');
      if(n){var i=+n.textContent.replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})-1;document.querySelector('.view').setAttribute('data-hue',((i%6)+6)%6)}
    }
    [].forEach.call(document.querySelectorAll('table'),function(t){
      if(t.dataset.done)return;t.dataset.done=1;
      var first=t.rows[0];if(!first||!first.querySelector('th'))return;
      var h=[].map.call(first.cells,function(c){return c.textContent.trim()});
      if(first.parentNode.tagName!=='THEAD')first.classList.add('hr');
      t.classList.add('cards');if(h.length===3&&h[0]!=='#')t.classList.add('two');
      [].forEach.call(t.rows,function(r){if(r===first)return;[].forEach.call(r.cells,function(c,i){if(i&&h[i])c.setAttribute('data-l',h[i])})});
    });
  }
  run();
  var app=document.getElementById('app');
  if(app)new MutationObserver(run).observe(app,{childList:true});
})();

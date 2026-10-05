/* LCARS chrome glue: today's date in the top-left ribbon, and the theme switcher. */
(function(){
  /* ---- date in panel-2, in the theme's "02-262000" style (MM-DDYYYY) ---- */
  const dateEl = document.getElementById('panelDate');
  function paintDate(){
    if(!dateEl) return;
    const d = new Date();
    dateEl.innerHTML = String(d.getMonth()+1).padStart(2,'0') +
      '<span class="hop">-' + String(d.getDate()).padStart(2,'0') + d.getFullYear() + '</span>';
  }
  paintDate();
  setInterval(paintDate, 60000);

  /* ---- theme switcher: Lower Decks PADD -> Lower Decks -> Voyager ---- */
  const THEMES = [
    {id:'padd',       name:'Lower Decks PADD'},
    {id:'lowerdecks', name:'Lower Decks'},
    {id:'voyager',    name:'Voyager'}
  ];
  const KEY = 'workbench_lcars_theme';
  const root = document.documentElement;
  const link = document.getElementById('lcarsTheme');
  const nameEl = document.getElementById('themeName');
  const btn = document.getElementById('themeBtn');
  const bodyWrap = document.querySelectorAll('.wrap-all > .wrap')[1];

  function current(){
    const t = root.getAttribute('data-lcars');
    return THEMES.some(x=>x.id===t) ? t : 'padd';
  }
  function apply(id){
    root.setAttribute('data-lcars', id);
    if(link) link.setAttribute('href', 'assets/lcars-' + id + '.css');
    if(nameEl) nameEl.textContent = THEMES.find(x=>x.id===id).name;
    /* the Lower Decks demo spaces its two frames with #gap instead of a divider row */
    if(bodyWrap){ if(id==='lowerdecks') bodyWrap.id = 'gap'; else bodyWrap.removeAttribute('id'); }
    try{ localStorage.setItem(KEY, id); }catch(e){}
    /* the today-bar ticker measures its width -- re-measure after the new CSS lands */
    setTimeout(()=>{
      if(typeof lastTickerSignature !== 'undefined'){ lastTickerSignature = null; }
      if(typeof refreshTickerBanner === 'function') refreshTickerBanner();
    }, 250);
  }
  if(btn){
    btn.addEventListener('click', ()=>{
      const i = THEMES.findIndex(x=>x.id===current());
      apply(THEMES[(i+1)%THEMES.length].id);
    });
  }
  apply(current());
})();

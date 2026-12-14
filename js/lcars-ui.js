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

  /* ---- live readout in the header's data-cascade slot ---- */
  const $ = id => document.getElementById(id);
  const to12 = v => {
    if(!v) return '—';
    const m = /^(\d{1,2}):(\d{2})/.exec(v); if(!m) return '—';
    let h = +m[1]; const ap = h>=12 ? 'PM' : 'AM'; h = h%12 || 12;
    return h + ':' + m[2] + ' ' + ap;
  };
  function paintReadout(){
    const set = (id, v) => { const e = $(id); if(e && e.textContent !== v) e.textContent = v; };
    const txt = id => { const e = $(id); return e ? (e.textContent.trim() || '—') : '—'; };
    const val = id => { const e = $(id); return e ? e.value : ''; };
    set('ro_in',     to12(val('t_clockIn')));
    set('ro_out',    to12(val('t_clockOut')));
    set('ro_rem',    txt('dash_remaining'));
    set('ro_worked', txt('dash_worked'));
    set('ro_week',   txt('dash_weekHours'));
    const wb = $('dash_weekBar');
    set('ro_weekPct', wb && wb.style.width ? wb.style.width : '—');
    set('ro_b1',     to12(val('t_break1')));
    set('ro_b2',     to12(val('t_break2')));
    const st = $('hdrStatus'), src = $('dash_statusTag');
    if(st && src){ st.className = src.className + ' hdr-status'; if(st.textContent !== src.textContent) st.textContent = src.textContent; }
    /* big "Next" readout beside the clock (the ticker no longer carries it) */
    const hn = $('hdrNext');
    if(hn && typeof computeUpcomingItems==='function' && typeof minutesToHM==='function'){
      const items = computeUpcomingItems();
      hn.querySelectorAll('small, #hdrNextValue').forEach(e=>{ e.style.display = items.length ? '' : 'none'; });
      if(items.length) set('hdrNextValue', items[0].icon + ' ' + items[0].label + ' in ' + minutesToHM(items[0].remain));
    }
  }
  paintReadout();
  setInterval(paintReadout, 1000);

  /* ---- click a generated note (or an export box) to copy it, same as its Copy button ---- */
  document.addEventListener('click', e=>{
    const box = e.target.closest('.note-box, #view-export textarea[readonly]');
    if(!box || box.classList.contains('pending') || box.hasAttribute('data-copy-legacy')) return;
    if(String(window.getSelection && window.getSelection()).trim()) return;   // let people select part of it
    const text = box.tagName==='TEXTAREA' ? box.value : box.textContent;
    if(text.trim() && typeof copyText==='function') copyText(text);
  });

  /* ---- Legacy converter: copy all three parts at once (tab-separated, so Excel pastes them across cells) ---- */
  const LEG = ['company','customer','premise'];
  const legVal = k => { const e = $('legacy_' + k); const v = e ? e.textContent.trim() : ''; return v === '—' ? '' : v; };
  function paintLegacyAll(){
    LEG.forEach(k=>{ const e = $('legacy_all_' + k); if(e){ const v = legVal(k) || '—'; if(e.textContent !== v) e.textContent = v; } });
  }
  const legInput = $('legacy_num');
  if(legInput){ legInput.addEventListener('input', ()=>setTimeout(paintLegacyAll, 0)); paintLegacyAll(); }
  document.addEventListener('click', e=>{
    const el = e.target.closest('[data-copy-legacy]');
    if(!el) return;
    const which = el.dataset.copyLegacy;
    if(which === 'labeled'){
      const names = {company:'Company Code', customer:'Customer Code', premise:'Premise'};
      if(!LEG.some(legVal)){ if(typeof toast==='function') toast('Enter a legacy account number first'); return; }
      copyText(LEG.map(k=>names[k] + ': ' + legVal(k)).join('\n'));      // one labelled line each, for pasting into an email
      return;
    }
    const parts = which === 'all' ? LEG.map(legVal) : [legVal(which)];
    if(!parts.some(Boolean)){ if(typeof toast==='function') toast('Enter a legacy account number first'); return; }
    copyText(parts.join('\t'));
  });

  /* ---- theme switcher: Lower Decks PADD -> Lower Decks -> Voyager -> Custom ---- */
  const THEMES = [
    {id:'padd',       name:'Lower Decks PADD'},
    {id:'lowerdecks', name:'Lower Decks'},
    {id:'voyager',    name:'Voyager'},
    {id:'custom',     name:'Custom'}
  ];
  /* theme id -> vendor stylesheet (the custom theme re-colours the PADD frame) */
  const cssFor = id => 'assets/lcars-' + (id==='custom' ? 'padd' : id) + '.css';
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
    if(link && link.getAttribute('href') !== cssFor(id)) link.setAttribute('href', cssFor(id));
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
      const next = THEMES[(i+1)%THEMES.length].id;
      apply(next);
      /* landing on Custom opens its colour panel */
      if(next==='custom' && window.LcarsCustom) window.LcarsCustom.open();
    });
  }
  apply(current());
})();

/* Custom LCARS theme: eleven colours you pick yourself, with starter presets.
   Loaded in <head> so the saved colours are on <html> before the first paint.
   The colours live in the app data (DATA.lcarsCustom), so Backup / Restore carries them.
   assets/app-lcars-custom.css maps the --cx-* colours onto the LCARS frame and app styles. */
(function(){
  const STORE_KEY = 'collectionsWorkbench_v1';
  const root = document.documentElement;

  const PRESETS = {
    'Spreadsheet':      {frame:'#9b9eb9', nav2:'#ff7fa8', active:'#ffe08b', accent:'#ff7fa8', heading:'#ff8fb3', label:'#b9bcd6', text:'#f2f2f7', button:'#ffe08b', alert:'#ff4d6d', bg:'#000000', panel:'#2f3348'},
    'Slate (discreet)': {frame:'#5b6270', nav2:'#6e7685', active:'#a3abb8', accent:'#8a93a3', heading:'#c9ced6', label:'#9aa2ae', text:'#e4e6ea', button:'#a3abb8', alert:'#d98080', bg:'#1b1d22', panel:'#24272e'},
    'Classic LCARS':    {frame:'#cc99cc', nav2:'#ff9966', active:'#ffcc66', accent:'#ff9900', heading:'#ff9900', label:'#9999ff', text:'#ffddaa', button:'#ffcc66', alert:'#ff5555', bg:'#000000', panel:'#14141c'},
    'Deep blue':        {frame:'#5f86c4', nav2:'#8fb4e8', active:'#c4dcff', accent:'#6fa8ff', heading:'#9cc4ff', label:'#7f9bc8', text:'#e6efff', button:'#9cc4ff', alert:'#ff6b6b', bg:'#05080f', panel:'#101a2c'}
  };
  const DEFAULT_PRESET = 'Spreadsheet';
  const SLOTS = [
    ['frame','Frame & nav'], ['nav2','Alternate nav'], ['active','Selected tab'], ['accent','Accent'],
    ['heading','Headings & clock'], ['label','Labels'], ['text','Text'], ['button','Copy buttons'],
    ['alert','Alerts'], ['bg','Background'], ['panel','Panels']
  ];
  /* bright colours that have text drawn on them get a black-or-white partner */
  const ON = {frame:'on-frame', nav2:'on-nav2', active:'on-active', accent:'on-accent', button:'on-button', alert:'on-alert', label:'on-label'};

  const isHex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
  function luminance(hex){
    const c = [1,3,5].map(i => parseInt(hex.substr(i,2),16)/255)
      .map(v => v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4));
    return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
  }
  /* black text unless white reads better (WCAG contrast of each) */
  const textOn = hex => ((luminance(hex)+0.05)/0.05 >= 1.05/(luminance(hex)+0.05)) ? '#000' : '#fff';

  /* { preset, colors } -- always complete and valid */
  function normalise(saved){
    const preset = saved && PRESETS[saved.preset] ? saved.preset : DEFAULT_PRESET;
    const colors = Object.assign({}, PRESETS[preset]);
    if(saved && saved.colors) SLOTS.forEach(([k]) => { if(isHex(saved.colors[k])) colors[k] = saved.colors[k].toLowerCase(); });
    return {preset, colors};
  }
  function readSaved(){
    if(typeof DATA !== 'undefined' && DATA) return DATA.lcarsCustom;
    try{ const raw = localStorage.getItem(STORE_KEY); return raw ? JSON.parse(raw).lcarsCustom : null; }catch(e){ return null; }
  }

  let state = normalise(readSaved());

  function paint(){
    const c = state.colors;
    SLOTS.forEach(([k]) => root.style.setProperty('--cx-' + k, c[k]));
    Object.keys(ON).forEach(k => root.style.setProperty('--cx-' + ON[k], textOn(c[k])));
  }
  function persist(){
    if(typeof DATA === 'undefined' || typeof save !== 'function') return;
    DATA.lcarsCustom = {preset: state.preset, colors: Object.assign({}, state.colors)};
    save();
  }
  paint();

  /* ---------------- the Colors panel ---------------- */
  let pop = null;
  function build(){
    pop = document.createElement('div');
    pop.className = 'modal-overlay';
    pop.id = 'customThemePopup';
    pop.innerHTML =
      '<div class="modal-card cx-card" role="dialog" aria-modal="true" aria-labelledby="cxTitle">' +
        '<div class="modal-head"><h2 id="cxTitle">Custom theme colors</h2>' +
          '<button type="button" class="icon-btn" data-cx-close aria-label="Close">✕</button></div>' +
        '<p class="cx-intro muted">Start from a preset, then click any square to change that color. Changes save as you go.</p>' +
        '<div class="cx-presets">' + Object.keys(PRESETS).map(n =>
          '<button type="button" class="btn small ghost" data-cx-preset="' + n + '">' + n + '</button>').join('') + '</div>' +
        '<div class="cx-grid">' + SLOTS.map(([k,name]) =>
          '<label class="cx-slot"><input type="color" data-cx-slot="' + k + '" aria-label="' + name + '">' +
          '<span class="cx-name">' + name + '<small data-cx-hex="' + k + '"></small></span></label>').join('') + '</div>' +
        '<div class="cx-actions">' +
          '<button type="button" class="btn ghost" data-cx-reset>Reset to preset</button>' +
          '<button type="button" class="btn primary" data-cx-close>Done</button></div>' +
        '<p class="cx-foot muted">Saved in this browser with the rest of your data, and included in Backup / Restore.</p>' +
      '</div>';
    document.body.appendChild(pop);

    pop.addEventListener('click', e => {
      if(e.target === pop || e.target.closest('[data-cx-close]')){ close(); return; }
      const p = e.target.closest('[data-cx-preset]');
      if(p){ state = normalise({preset: p.dataset.cxPreset}); update(); return; }
      if(e.target.closest('[data-cx-reset]')){ state = normalise({preset: state.preset}); update(); }
    });
    pop.addEventListener('input', e => {
      const k = e.target.dataset && e.target.dataset.cxSlot;
      if(!k || !isHex(e.target.value)) return;
      state.colors[k] = e.target.value.toLowerCase();
      paint(); syncHex(); persistSoon();
    });
    pop.addEventListener('change', e => { if(e.target.dataset && e.target.dataset.cxSlot) persist(); });
    document.addEventListener('keydown', e => { if(e.key === 'Escape' && pop.classList.contains('show')) close(); });
  }
  let t = null;
  function persistSoon(){ clearTimeout(t); t = setTimeout(persist, 400); }
  function syncHex(){
    pop.querySelectorAll('[data-cx-hex]').forEach(el => { el.textContent = state.colors[el.dataset.cxHex]; });
  }
  function sync(){
    pop.querySelectorAll('[data-cx-slot]').forEach(el => { el.value = state.colors[el.dataset.cxSlot]; });
    pop.querySelectorAll('[data-cx-preset]').forEach(el => {
      const on = el.dataset.cxPreset === state.preset;
      el.classList.toggle('cx-on', on); el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    syncHex();
  }
  function update(){ paint(); sync(); persist(); }
  function open(){
    if(!pop) build();
    sync();
    pop.classList.add('show');
    const first = pop.querySelector('.cx-on') || pop.querySelector('[data-cx-preset]');
    if(first) first.focus();
  }
  function close(){
    if(!pop) return;
    clearTimeout(t); persist();
    pop.classList.remove('show');
    const b = document.getElementById('colorsBtn'); if(b) b.focus();
  }

  function wire(){
    /* the app data has loaded now: prefer it over what we read from storage at startup */
    state = normalise(readSaved()); paint();
    const b = document.getElementById('colorsBtn');
    if(b) b.addEventListener('click', open);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();

  window.LcarsCustom = {
    open, close,
    /* after Backup / Restore replaces DATA */
    reload(){ state = normalise(readSaved()); paint(); if(pop && pop.classList.contains('show')) sync(); }
  };
})();

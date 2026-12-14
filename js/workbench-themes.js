/* Themes: the Theme button opens a popup that lists every look, and any look's colours can be changed.

   Loaded in <head> (after the inline script that picks the LCARS frame stylesheet) so the colours are on
   <html> before the first paint.  Colour changes are kept per theme in the app data (DATA.themeColors),
   so Backup / Restore carries them.  assets/app-themes.css turns the colours into styles.

   Other looks (the sci-fi ones) plug in from their own script, loaded after this one:
     WorkbenchThemes.register({ id, name, group, attr:'data-scifi', swatch:[5 hex], defaults:{slot:hex},
                                slots:[[key,label],...] (optional), onApply(id), onRemove(id) })
   They are given <html attr="id"> and the --cx-* colours whatever data-mode is.
   WorkbenchThemes.use(id), .current(), .lastLcars(), .open(), .list() are there for them too. */
(function(){
  const STORE_KEY = 'collectionsWorkbench_v1';
  const LCARS_KEY = 'workbench_lcars_theme';   /* last LCARS theme; the <head> script reads it for the frame stylesheet */
  const LOOK_KEY  = 'workbench_look';          /* the look in use, LCARS or not */
  const root = document.documentElement;

  const SLOTS = [
    ['frame','Frame & nav'], ['nav2','Alternate nav'], ['active','Selected tab'], ['accent','Accent'],
    ['heading','Headings & clock'], ['label','Labels'], ['text','Text'], ['button','Copy buttons'],
    ['alert','Alerts'], ['bg','Background'], ['panel','Panels']
  ];
  /* bright colours that have text drawn on them get a black-or-white partner, --cx-on-<slot> */
  const ON = ['frame','nav2','active','accent','button','alert','label'];

  /* LCARS themes.  native: the frame stylesheet's own look is used until you change a colour. */
  const THEMES = [
    {id:'padd', name:'Lower Decks PADD', group:'LCARS', vendor:'padd', native:true,
     defaults:{frame:'#5588ee', nav2:'#7799dd', active:'#66ccff', accent:'#66ccff', heading:'#66ccff', label:'#7799dd', text:'#f3f3fc', button:'#5588ee', alert:'#ff3300', bg:'#000000', panel:'#0a1830'}},
    {id:'lowerdecks', name:'Lower Decks', group:'LCARS', vendor:'lowerdecks', native:true,
     defaults:{frame:'#ff4400', nav2:'#ff7700', active:'#ffeecc', accent:'#ffaa44', heading:'#ffcc99', label:'#ffaa44', text:'#ffeecc', button:'#ffaa44', alert:'#ff4400', bg:'#000000', panel:'#1a0d04'}},
    {id:'voyager', name:'Voyager', group:'LCARS', vendor:'voyager', native:true,
     defaults:{frame:'#828cad', nav2:'#ffe1ca', active:'#ffbb33', accent:'#99ccff', heading:'#ffbb33', label:'#828cad', text:'#f0f0f4', button:'#828cad', alert:'#ff3300', bg:'#000000', panel:'#0d1220'}},
    {id:'sheet', name:'Spreadsheet', group:'LCARS', vendor:'padd',
     defaults:{frame:'#9b9eb9', nav2:'#ff7fa8', active:'#ffe08b', accent:'#ff7fa8', heading:'#ff8fb3', label:'#b9bcd6', text:'#f2f2f7', button:'#ffe08b', alert:'#ff4d6d', bg:'#000000', panel:'#2f3348'}},
    {id:'slate', name:'Slate (discreet)', group:'LCARS', vendor:'padd',
     defaults:{frame:'#5b6270', nav2:'#6e7685', active:'#a3abb8', accent:'#8a93a3', heading:'#c9ced6', label:'#9aa2ae', text:'#e4e6ea', button:'#a3abb8', alert:'#d98080', bg:'#1b1d22', panel:'#24272e'}}
  ].map(t => Object.assign({kind:'lcars'}, t));

  const isHex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
  function luminance(hex){
    const c = [1,3,5].map(i => parseInt(hex.substr(i,2),16)/255)
      .map(v => v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4));
    return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
  }
  /* black text unless white has more contrast */
  const textOn = hex => { const L = luminance(hex); return (L+0.05)/0.05 >= 1.05/(L+0.05) ? '#000' : '#fff'; };
  const store = (k, v) => { try{ localStorage.setItem(k, v); }catch(e){} };
  const read  = k => { try{ return localStorage.getItem(k); }catch(e){ return null; } };

  /* ---------------- saved colour changes ---------------- */
  let edits = loadEdits();
  function loadEdits(){
    let saved = null;
    if(typeof DATA !== 'undefined' && DATA) saved = DATA.themeColors;
    else { try{ const raw = read(STORE_KEY); saved = raw ? JSON.parse(raw).themeColors : null; }catch(e){} }
    const out = {};
    if(saved && typeof saved === 'object') Object.keys(saved).forEach(id => {
      const e = {}; Object.keys(saved[id] || {}).forEach(k => { if(isHex(saved[id][k])) e[k] = saved[id][k].toLowerCase(); });
      if(Object.keys(e).length) out[id] = e;
    });
    return out;
  }
  let saveTimer = null;
  function persist(){
    clearTimeout(saveTimer);
    if(typeof DATA === 'undefined' || typeof save !== 'function') return;
    DATA.themeColors = JSON.parse(JSON.stringify(edits));
    save();
  }
  function persistSoon(){ clearTimeout(saveTimer); saveTimer = setTimeout(persist, 400); }

  const find = id => THEMES.find(t => t.id === id);
  const slotsOf = t => t.slots || SLOTS;
  const colorsOf = t => Object.assign({}, t.defaults, edits[t.id] || {});
  const customised = t => !!edits[t.id];

  /* ---------------- applying a look ---------------- */
  let currentId = read(LOOK_KEY) || read(LCARS_KEY) || 'padd';
  let lcarsId = read(LCARS_KEY) || 'padd';
  if(!find(lcarsId) || find(lcarsId).kind !== 'lcars') lcarsId = 'padd';

  function paint(){
    const t = find(currentId);
    if(!t) return;
    const c = colorsOf(t);
    Object.keys(c).forEach(k => root.style.setProperty('--cx-' + k, c[k]));
    ON.forEach(k => { if(isHex(c[k])) root.style.setProperty('--cx-on-' + k, textOn(c[k])); });
    const drawn = t.kind === 'lcars' && (!t.native || customised(t));
    if(drawn) root.setAttribute('data-cx', ''); else root.removeAttribute('data-cx');
  }
  function setLcarsAttrs(t){
    root.setAttribute('data-lcars', t.id);
    root.setAttribute('data-vendor', t.vendor);
  }
  /* first paint: the <head> script has already chosen the frame stylesheet from LCARS_KEY */
  setLcarsAttrs(find(lcarsId));
  if(!find(currentId)) { /* a plug-in look that registers later, or a stale id */ }
  else if(find(currentId).kind !== 'lcars') currentId = lcarsId;
  paint();

  /* things that need the page (the frame link, the nav label, the ticker) */
  function afterLcarsSwitch(t){
    const link = document.getElementById('lcarsTheme');
    const href = 'assets/lcars-' + t.vendor + '.css';
    if(link && link.getAttribute('href') !== href) link.setAttribute('href', href);
    /* the Lower Decks demo spaces its two frames with #gap instead of a divider row */
    const bodyWrap = document.querySelectorAll('.wrap-all > .wrap')[1];
    if(bodyWrap){ if(t.vendor === 'lowerdecks') bodyWrap.id = 'gap'; else if(bodyWrap.id === 'gap') bodyWrap.removeAttribute('id'); }
    /* the today-bar ticker measures its width -- re-measure after the new CSS lands */
    setTimeout(()=>{
      if(typeof lastTickerSignature !== 'undefined'){ lastTickerSignature = null; }
      if(typeof refreshTickerBanner === 'function') refreshTickerBanner();
    }, 250);
  }
  function showName(){
    const el = document.getElementById('themeName');
    const t = find(currentId);
    if(el && t) el.textContent = t.name;
  }

  function use(id){
    const next = find(id);
    if(!next) return;
    const prev = find(currentId);
    if(prev && prev.id !== next.id){
      if(prev.attr) root.removeAttribute(prev.attr);
      if(typeof prev.onRemove === 'function'){ try{ prev.onRemove(prev.id); }catch(e){ console.error(e); } }
    }
    currentId = next.id;
    store(LOOK_KEY, next.id);
    if(next.kind === 'lcars'){
      lcarsId = next.id;
      store(LCARS_KEY, next.id);
      setLcarsAttrs(next);
      if(document.body) afterLcarsSwitch(next);
    } else {
      if(next.attr) root.setAttribute(next.attr, next.id);
      if(typeof next.onApply === 'function' && (!prev || prev.id !== next.id)){ try{ next.onApply(next.id); }catch(e){ console.error(e); } }
    }
    paint(); showName();
    if(pop && pop.classList.contains('show')) render();
  }

  function register(def){
    if(!def || !def.id || find(def.id) || !def.defaults) return;
    const t = Object.assign({group:'Sci-fi', attr:'data-scifi'}, def, {kind:'plugin'});
    THEMES.push(t);
    /* it was the look in use last time: put it back on now, before the first paint */
    if(read(LOOK_KEY) === t.id){
      currentId = t.id;
      if(t.attr) root.setAttribute(t.attr, t.id);
      paint();
    }
    if(pop && pop.classList.contains('show')) render();
  }

  /* ---------------- the popup ---------------- */
  let pop = null, editing = null;
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  function build(){
    pop = document.createElement('div');
    pop.className = 'modal-overlay';
    pop.id = 'themePopup';
    pop.innerHTML = '<div class="modal-card th-card" role="dialog" aria-modal="true" aria-labelledby="thTitle"></div>';
    document.body.appendChild(pop);
    pop.addEventListener('click', e => {
      if(e.target === pop || e.target.closest('[data-th-close]')){ close(); return; }
      const u = e.target.closest('[data-th-use]');   if(u){ use(u.dataset.thUse); return; }
      const c = e.target.closest('[data-th-edit]');  if(c){ use(c.dataset.thEdit); editing = c.dataset.thEdit; render(); focusFirst(); return; }
      if(e.target.closest('[data-th-back]')){ const id = editing; editing = null; persist(); render(); focusOn('[data-th-edit="' + id + '"]'); return; }
      if(e.target.closest('[data-th-reset]')){ delete edits[editing]; persist(); paint(); render(); }
    });
    pop.addEventListener('input', e => {
      const k = e.target.dataset && e.target.dataset.cxSlot;
      if(!k || !editing || !isHex(e.target.value)) return;
      const t = find(editing);
      const v = e.target.value.toLowerCase();
      edits[editing] = Object.assign({}, edits[editing] || {}, {[k]: v});
      if(edits[editing][k] === (t.defaults[k] || '').toLowerCase() &&
         Object.keys(edits[editing]).every(x => edits[editing][x] === (t.defaults[x] || '').toLowerCase())) delete edits[editing];
      paint();
      const hex = pop.querySelector('[data-cx-hex="' + k + '"]'); if(hex) hex.textContent = v;
      persistSoon();
    });
    pop.addEventListener('change', e => { if(e.target.dataset && e.target.dataset.cxSlot) persist(); });
    document.addEventListener('keydown', e => {
      if(e.key !== 'Escape' || !pop.classList.contains('show')) return;
      if(editing){ editing = null; persist(); render(); focusFirst(); } else close();
    });
  }
  function card(t){
    const c = colorsOf(t), on = t.id === currentId;
    const sw = (customised(t) || !t.swatch ? [c.frame, c.nav2, c.active, c.accent, c.bg] : t.swatch).slice(0,5);
    return '<div class="th-item' + (on ? ' th-on' : '') + '">' +
      '<div class="th-sw" aria-hidden="true">' + sw.map(x => '<span style="background:' + esc(x) + '"></span>').join('') + '</div>' +
      '<div class="th-top"><span class="th-name">' + esc(t.name) + '</span>' +
        (customised(t) ? '<span class="th-badge">Customized</span>' : '') + '</div>' +
      '<div class="th-btns">' +
        '<button type="button" class="btn ' + (on ? 'primary' : '') + '" data-th-use="' + esc(t.id) + '" aria-pressed="' + on + '">' + (on ? 'In use' : 'Use') + '</button>' +
        '<button type="button" class="btn ghost" data-th-edit="' + esc(t.id) + '" aria-label="Change ' + esc(t.name) + ' colors">Colors</button>' +
      '</div></div>';
  }
  function render(){
    const box = pop.querySelector('.th-card');
    if(editing && find(editing)){
      const t = find(editing), c = colorsOf(t);
      box.innerHTML =
        '<div class="modal-head th-head-edit">' +
          '<button type="button" class="btn small ghost" data-th-back>‹ All themes</button>' +
          '<h2 id="thTitle">' + esc(t.name) + ' colors</h2>' +
          '<button type="button" class="icon-btn" data-th-close aria-label="Close">✕</button></div>' +
        '<p class="th-intro muted">Click any square to change that color. The app updates as you go and saves automatically.</p>' +
        '<div class="cx-grid">' + slotsOf(t).map(([k,name]) =>
          '<label class="cx-slot"><input type="color" data-cx-slot="' + esc(k) + '" value="' + esc(c[k] || '#000000') + '" aria-label="' + esc(name) + '">' +
          '<span class="cx-name">' + esc(name) + '<small data-cx-hex="' + esc(k) + '">' + esc(c[k] || '') + '</small></span></label>').join('') + '</div>' +
        '<div class="th-actions">' +
          '<button type="button" class="btn ghost" data-th-reset' + (customised(t) ? '' : ' disabled') + '>Reset to original</button>' +
          '<button type="button" class="btn primary" data-th-back>Done</button></div>' +
        '<p class="th-foot muted">Saved in this browser with the rest of your data, and included in Backup / Restore.</p>';
    } else {
      editing = null;
      const groups = [];
      THEMES.forEach(t => { if(groups.indexOf(t.group) < 0) groups.push(t.group); });
      box.innerHTML =
        '<div class="modal-head"><h2 id="thTitle">Choose a theme</h2>' +
          '<button type="button" class="icon-btn" data-th-close aria-label="Close">✕</button></div>' +
        '<p class="th-intro muted">Click Use to switch. Colors changes any theme\'s colors, and you can always reset it to the original.</p>' +
        groups.map(g => '<div class="th-group">' + esc(g) + '</div><div class="th-grid">' +
          THEMES.filter(t => t.group === g).map(card).join('') + '</div>').join('');
    }
  }
  function focusOn(sel){ const el = pop.querySelector(sel); if(el) el.focus(); }
  function focusFirst(){ focusOn(editing ? '[data-th-back]' : '[data-th-use][aria-pressed="true"]'); }
  let opener = null;
  function open(){
    if(!pop) build();
    opener = document.activeElement;
    editing = null; render();
    pop.classList.add('show');
    focusFirst();
  }
  function close(){
    if(!pop) return;
    persist(); editing = null;
    pop.classList.remove('show');
    if(opener && opener.focus) opener.focus();
  }

  function wire(){
    /* the app data has loaded now: prefer it over what we read from storage at startup */
    edits = loadEdits(); paint(); showName();
    const t = find(currentId);
    if(t && t.kind === 'lcars') afterLcarsSwitch(t);
    const b = document.getElementById('themeBtn');
    if(b) b.addEventListener('click', open);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();

  window.WorkbenchThemes = {
    register, use, open, close,
    current: () => currentId,
    lastLcars: () => lcarsId,
    list: () => THEMES.map(t => ({id:t.id, name:t.name, group:t.group, kind:t.kind})),
    /* after Backup / Restore replaces DATA */
    reload(){ edits = loadEdits(); paint(); if(pop && pop.classList.contains('show')) render(); }
  };
})();

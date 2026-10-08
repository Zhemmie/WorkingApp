/* Stealth mode: the whole app dressed as an Excel workbook.
   Toggle with the STEALTH tab (LCARS side) or Ctrl+Shift+X (either side); the little "page break preview"
   icon in the status bar also switches back. In stealth the app is silent, alerts become Excel-style
   message bars, the window title/favicon change, and the sheet tabs are the navigation.
   Nothing is duplicated: every control proxies to the real one, so all features keep working. */
(function(){
  const KEY = 'workbench_mode';
  const root = document.documentElement;
  const $ = id => document.getElementById(id);
  const LCARS_TITLE = 'Collections Workbench';
  const STEALTH_TITLE = 'Super_Mega_SpreadSheet.xlsm - Excel';
  const FAV_STEALTH = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="3" fill="#217346"/><path d="M9 9l14 14M23 9L9 23" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></svg>');
  const FAV_LCARS = 'app_icon.ico';
  const SHEETS = [['dashboard','SUMMARY'],['clock','TIMESHEET'],['calls','CALLS'],['notes','CASE NOTES'],['ip','IP NOTES'],['stats','WEEKLY'],['pdd','PDD'],['notepad','NOTES'],['export','EXPORT']];
  const ROW_H = 20, COL_W = 64, GUTTER = 40, COLS_H = 20;

  /* ---------- build the Excel shell (hidden until stealth) ---------- */
  const letters = n => { let s = ''; n++; while(n > 0){ const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; };

  const top = document.createElement('div');
  top.id = 'stealthTop';
  top.innerHTML =
    '<div class="st-menu"><span class="st-file">File</span><span class="on">Home</span><span>Insert</span><span>Page Layout</span><span>Formulas</span><span>Data</span><span>Review</span><span>View</span><span>Help</span><span class="st-clock" id="stClock"></span></div>' +
    '<div class="st-ribbon">' +
      '<div class="st-group"><div class="st-big"><i>📋</i>Paste</div><div class="st-col"><span>✂ Cut</span><span>⧉ Copy</span></div><small>Clipboard</small></div>' +
      '<div class="st-group st-font"><div class="st-row"><span class="st-sel">Calibri ▾</span><span class="st-sel st-sm">11 ▾</span></div><div class="st-row"><b>B</b><i>I</i><u>U</u><span class="st-fill">A</span></div><small>Font</small></div>' +
      '<div class="st-group st-font"><div class="st-row"><span>≡</span><span>≡</span><span>≡</span><span class="st-sel">Wrap Text</span></div><div class="st-row"><span>⇤</span><span>⇥</span><span class="st-sel">Merge &amp; Center ▾</span></div><small>Alignment</small></div>' +
      '<div class="st-group st-font"><div class="st-row"><span class="st-sel">General ▾</span></div><div class="st-row"><span>$</span><span>%</span><span>,</span><span>.0</span></div><small>Number</small></div>' +
      '<div class="st-group st-real"><button type="button" class="st-btn" data-proxy="exportBtn"><i>💾</i>Backup</button><button type="button" class="st-btn" data-proxy="importBtn"><i>📂</i>Restore</button><button type="button" class="st-btn" data-proxy="navWeekBtn"><i>📅</i>Week</button><button type="button" class="st-btn" data-proxy="navSchedBtn"><i>🗒</i>Agenda</button><small>Workbook</small></div>' +
      '<div class="st-group st-info"><div class="st-next" id="stNext"></div><small>Schedule</small></div>' +
    '</div>' +
    '<div class="st-formula"><div class="st-name" id="stName">A1</div><span class="st-fx">fx</span><div class="st-fbar" id="stFormula"></div></div>';

  const cols = document.createElement('div');
  cols.id = 'stealthCols';
  cols.innerHTML = '<span class="st-corner"></span>' + Array.from({length: 60}, (_, i)=>'<span>' + letters(i) + '</span>').join('');
  const rows = document.createElement('div');
  rows.id = 'stealthRows';

  const bottom = document.createElement('div');
  bottom.id = 'stealthBottom';
  bottom.innerHTML =
    '<div class="st-tabs"><span class="st-nav">◀ ▶</span>' +
      SHEETS.map(s=>'<button type="button" class="st-tab" data-sheet="' + s[0] + '">' + s[1] + '</button>').join('') +
      '<span class="st-plus">+</span></div>' +
    '<div class="st-status"><span class="st-ready">Ready</span><span class="st-spacer"></span>' +
      '<span class="st-views"><i>▦</i><i>▤</i><button type="button" id="stBack" title="Page Break Preview">▥</button></span><span class="st-zoom">− <span class="st-slider"></span> + &nbsp;100%</span></div>';

  document.body.insertBefore(top, document.body.firstChild);
  const wrapAll = document.querySelector('.wrap-all');
  wrapAll.insertBefore(rows, wrapAll.firstChild);
  wrapAll.insertBefore(cols, wrapAll.firstChild);
  document.body.appendChild(bottom);

  /* ---------- mode switch ---------- */
  const isStealth = () => root.getAttribute('data-mode') === 'stealth';
  function setMode(stealth){
    if(stealth) root.setAttribute('data-mode', 'stealth'); else root.removeAttribute('data-mode');
    try{ localStorage.setItem(KEY, stealth ? 'stealth' : 'lcars'); }catch(e){}
    const link = $('lcarsTheme'); if(link) link.disabled = stealth;
    document.title = stealth ? STEALTH_TITLE : LCARS_TITLE;
    const fav = $('favicon'); if(fav) fav.setAttribute('href', stealth ? FAV_STEALTH : FAV_LCARS);
    if(stealth && window.LCARSSound){ /* silent: LCARSSound.play() checks the mode */ }
    window.scrollTo(0, 0);
    paint(); buildRows();
    // the ticker measures its width, so re-measure once the new styles are in
    setTimeout(()=>{ if(typeof lastTickerSignature !== 'undefined') lastTickerSignature = null; if(typeof refreshTickerBanner === 'function') refreshTickerBanner(); buildRows(); }, 300);
  }
  const toggle = () => setMode(!isStealth());
  window.LCARSStealth = {toggle, set:setMode, isOn:isStealth};
  if(isStealth()){ const fav = $('favicon'); if(fav) fav.setAttribute('href', FAV_STEALTH); }

  $('stealthBtn').addEventListener('click', toggle);
  $('stBack').addEventListener('click', toggle);
  document.addEventListener('keydown', e=>{
    if(e.ctrlKey && e.shiftKey && (e.key === 'X' || e.key === 'x')){ e.preventDefault(); toggle(); }
  });

  /* ---------- sheet tabs = the app's tabs; ribbon buttons proxy to the real ones ---------- */
  bottom.addEventListener('click', e=>{
    const t = e.target.closest('[data-sheet]'); if(!t) return;
    const real = document.querySelector('#tabNav button[data-tab="' + t.dataset.sheet + '"]'); if(real) real.click();
    window.scrollTo(0, 0); wrapAll.scrollTop = 0; setTimeout(buildRows, 60);
  });
  top.addEventListener('click', e=>{
    const b = e.target.closest('[data-proxy]'); if(!b) return;
    const real = $(b.dataset.proxy); if(real) real.click();
  });

  /* ---------- live bits: clock, next event, active tab, row numbers ---------- */
  function paint(){
    const clock = $('liveClock'); if($('stClock') && clock) $('stClock').textContent = clock.textContent;
    const nv = $('hdrNextValue'), nextOn = nv && nv.style.display !== 'none' && nv.textContent.trim() && nv.textContent.trim() !== '—';
    const status = $('hdrStatus');
    const txt = (nextOn ? 'Next: ' + nv.textContent.trim().replace(/^\S+\s/, '') : '') + (status && status.textContent.trim() && status.textContent.trim() !== '—' ? (nextOn ? '\n' : '') + status.textContent.trim() : '');
    if($('stNext') && $('stNext').textContent !== txt) $('stNext').textContent = txt;
    const active = document.querySelector('.view.active');
    const id = active ? active.id.replace('view-', '') : '';
    bottom.querySelectorAll('.st-tab').forEach(t=>t.classList.toggle('on', t.dataset.sheet === id));
  }
  setInterval(()=>{ if(isStealth()) paint(); }, 500);

  let rowsBuilt = 0;
  function buildRows(){
    if(!isStealth()) return;
    const need = Math.ceil(Math.max(wrapAll.scrollHeight, wrapAll.clientHeight) / ROW_H) + 6;
    if(need === rowsBuilt) return;
    rowsBuilt = need;
    let h = '';
    for(let i = 1; i <= need; i++) h += '<span>' + i + '</span>';
    rows.innerHTML = h;
  }
  if(window.ResizeObserver){ new ResizeObserver(()=>buildRows()).observe(document.querySelector('main')); }
  window.addEventListener('resize', buildRows);
  setInterval(buildRows, 1500);

  /* ---------- name box + formula bar follow the field you're in ---------- */
  function refFor(el){
    const r = el.getBoundingClientRect(), w = wrapAll.getBoundingClientRect();
    const x = r.left - w.left - GUTTER, y = r.top - w.top + wrapAll.scrollTop - COLS_H;
    return letters(Math.max(0, Math.floor(x / COL_W))) + (Math.max(0, Math.floor(y / ROW_H)) + 1);
  }
  document.addEventListener('focusin', e=>{
    const el = e.target; if(!isStealth() || !el.matches || !el.matches('main input, main textarea, main select')) return;
    $('stName').textContent = refFor(el);
    $('stFormula').textContent = el.value || '';
  });
  document.addEventListener('input', e=>{
    if(!isStealth() || e.target !== document.activeElement || !e.target.matches('main input, main textarea')) return;
    $('stFormula').textContent = e.target.value;
  });

  paint();
  if(isStealth()){ buildRows(); }
})();

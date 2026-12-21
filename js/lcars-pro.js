/* Pro mode: a clean, modern work-app look -- icon sidebar, slim top bar, soft cards, light or dark.
   Like Stealth, it only adds a shell; every control proxies to the real one, so all features keep working.
   Silent by design (see lcars-sound.js). Switch via the Pro tab in LCARS, Ctrl+Shift+M, or the menu in Pro's top bar. */
(function(){
  const root = document.documentElement;
  const $ = id => document.getElementById(id);
  const SCHEME_KEY = 'workbench_pro_scheme';
  const ICON = {
    dashboard:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
    calls:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    notes:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/>',
    ip:'<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    stats:'<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="15"/>',
    pdd:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    notepad:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    export:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    backup:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    restore:'<polyline points="1 4 1 10 7 10"/><path d="M3.5 15a9 9 0 1 0 2.1-9.4L1 10"/>',
    week:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    agenda:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
    moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="6.3" y2="6.3"/><line x1="17.7" y1="17.7" x2="19.1" y2="19.1"/><line x1="4.9" y1="19.1" x2="6.3" y2="17.7"/><line x1="17.7" y1="6.3" x2="19.1" y2="4.9"/>',
    more:'<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>'
  };
  const svg = n => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>';
  const NAV = [['dashboard','Dashboard'],['clock','Time Clock'],['notes','Case Notes'],['ip','IP Notes'],['stats','Weekly / Monthly'],['pdd','PDD Journal'],['notepad','Notes'],['export','Export']];

  const side = document.createElement('aside');
  side.id = 'proSide';
  side.innerHTML =
    '<div class="pro-brand"><span class="pro-logo">W</span><span class="pro-name">Workbench</span><span class="pro-ver side-ver" data-app-version></span></div>' +
    '<nav class="pro-nav">' + NAV.map(n=>'<button type="button" class="pro-link" data-nav="' + n[0] + '" title="' + n[1] + '">' + svg(n[0]) + '<span>' + n[1] + '</span></button>').join('') + '</nav>' +
    '<div class="pro-foot"><span>Stored on this device</span></div>';

  const top = document.createElement('header');
  top.id = 'proTop';
  top.innerHTML =
    '<h1 id="proTitle">Dashboard</h1>' +
    '<div class="pro-chip" id="proChip" hidden><span class="pro-dot"></span><span id="proChipText"></span></div>' +
    '<div class="pro-spacer"></div>' +
    '<div class="pro-clock" id="proClock"></div>' +
    '<div class="pro-actions">' +
      '<button type="button" class="pro-icon" data-proxy="exportBtn" title="Backup">' + svg('backup') + '</button>' +
      '<button type="button" class="pro-icon" data-proxy="importBtn" title="Restore">' + svg('restore') + '</button>' +
      '<button type="button" class="pro-icon" data-proxy="navWeekBtn" title="Week view">' + svg('week') + '</button>' +
      '<button type="button" class="pro-icon" data-proxy="navSchedBtn" title="Today\'s agenda">' + svg('agenda') + '</button>' +
      '<span class="pro-sep"></span>' +
      '<button type="button" class="pro-icon" id="proScheme" title="Light / dark"></button>' +
      '<div class="pro-menuwrap"><button type="button" class="pro-icon" id="proMore" title="Appearance">' + svg('more') + '</button>' +
        '<div class="pro-menu" id="proMenu" hidden><div class="pro-menu-h">Appearance</div>' +
          '<button type="button" data-mode-set="pro" class="on">Pro</button>' +
          '<button type="button" data-mode-set="lcars">LCARS</button>' +
          '<button type="button" data-mode-set="stealth">Stealth (spreadsheet)</button></div></div>' +
    '</div>';

  document.body.insertBefore(top, document.body.firstChild);
  document.body.insertBefore(side, document.body.firstChild);

  const isPro = () => root.getAttribute('data-mode') === 'pro';

  /* ---------- light / dark ---------- */
  function paintScheme(){
    const dark = root.getAttribute('data-pro') === 'dark';
    $('proScheme').innerHTML = svg(dark ? 'sun' : 'moon');
  }
  $('proScheme').addEventListener('click', ()=>{
    const dark = root.getAttribute('data-pro') !== 'dark';
    if(dark) root.setAttribute('data-pro', 'dark'); else root.removeAttribute('data-pro');
    try{ localStorage.setItem(SCHEME_KEY, dark ? 'dark' : 'light'); }catch(e){}
    paintScheme();
  });
  paintScheme();

  /* ---------- navigation + ribbon-style buttons proxy to the real controls ---------- */
  side.addEventListener('click', e=>{
    const b = e.target.closest('[data-nav]'); if(!b) return;
    const real = document.querySelector('#tabNav button[data-tab="' + b.dataset.nav + '"]'); if(real) real.click();
    window.scrollTo(0, 0); document.querySelector('.wrap-all').scrollTop = 0; setTimeout(paint, 30);
  });
  top.addEventListener('click', e=>{
    const p = e.target.closest('[data-proxy]'); if(p){ const real = $(p.dataset.proxy); if(real) real.click(); return; }
    const m = e.target.closest('[data-mode-set]'); if(m){ $('proMenu').hidden = true; LCARSModes.set(m.dataset.modeSet); return; }
    if(e.target.closest('#proMore')){ $('proMenu').hidden = !$('proMenu').hidden; return; }
  });
  document.addEventListener('click', e=>{ if(!e.target.closest('.pro-menuwrap')) $('proMenu').hidden = true; });
  $('proBtn').addEventListener('click', ()=>LCARSModes.set('pro'));

  /* ---------- live bits: page title, active link, clock, next-event chip ---------- */
  function paint(){
    if(!isPro()) return;
    const active = document.querySelector('.view.active');
    const id = active ? active.id.replace('view-', '') : 'dashboard';
    side.querySelectorAll('.pro-link').forEach(l=>l.classList.toggle('on', l.dataset.nav === id));
    const nav = NAV.find(n=>n[0] === id); if(nav && $('proTitle').textContent !== nav[1]) $('proTitle').textContent = nav[1];
    const clock = $('liveClock'); if(clock && $('proClock').textContent !== clock.textContent) $('proClock').textContent = clock.textContent;
    const nv = $('hdrNextValue'), st = $('hdrStatus');
    const nextOn = nv && nv.style.display !== 'none' && nv.textContent.trim() && nv.textContent.trim() !== '—';
    const text = nextOn ? nv.textContent.trim().replace(/^\S+\s/, '') : (st && st.textContent.trim() !== '—' ? st.textContent.trim() : '');
    $('proChip').hidden = !text; if($('proChipText').textContent !== text) $('proChipText').textContent = text;
    const alerting = document.body.classList.contains('flash-alert');
    top.classList.toggle('alerting', alerting);
  }
  setInterval(paint, 500);
  LCARSModes.onChange(m=>{
    side.querySelector('.pro-link') && 0;
    top.querySelectorAll('[data-mode-set]').forEach(b=>b.classList.toggle('on', b.dataset.modeSet === m));
    if(m === 'pro'){ paintScheme(); paint(); }
  });
  paint();
})();

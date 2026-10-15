/* Look-and-feel modes: lcars (default) | pro (modern work-app look) | stealth (Excel workbook).
   One place owns which mode is active -- it sets <html data-mode>, switches the LCARS stylesheet off for
   the other two, swaps the window title/favicon, remembers the choice, and offers the shortcuts:
     Ctrl+Shift+X  stealth on/off (returns to whichever of LCARS/Pro you were in)
     Ctrl+Shift+M  cycle LCARS -> Pro -> Stealth
   The Pro and Stealth scripts build their own shells and subscribe with LCARSModes.onChange(). */
(function(){
  const KEY = 'workbench_mode', LAST = 'workbench_mode_last';
  const root = document.documentElement;
  const MODES = ['lcars', 'pro', 'stealth'];
  const TITLES = {lcars:'Collections Workbench', pro:'Collections Workbench', stealth:'Super_Mega_SpreadSheet.xlsm - Excel'};
  const FAV = {
    lcars: 'app_icon.ico', pro: 'app_icon.ico',
    stealth: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="3" fill="#217346"/><path d="M9 9l14 14M23 9L9 23" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></svg>')
  };
  let current = root.getAttribute('data-mode') || 'lcars';
  if(MODES.indexOf(current) < 0) current = 'lcars';
  let lastVisual = current === 'stealth' ? 'lcars' : current;
  try{ const l = localStorage.getItem(LAST); if(current === 'stealth' && (l === 'lcars' || l === 'pro')) lastVisual = l; }catch(e){}
  const hooks = [];

  function set(m){
    if(MODES.indexOf(m) < 0) m = 'lcars';
    current = m;
    if(m !== 'stealth') lastVisual = m;
    try{ localStorage.setItem(KEY, m); localStorage.setItem(LAST, lastVisual); }catch(e){}
    if(m === 'lcars') root.removeAttribute('data-mode'); else root.setAttribute('data-mode', m);
    const link = document.getElementById('lcarsTheme'); if(link) link.disabled = (m !== 'lcars');
    document.title = TITLES[m];
    const fav = document.getElementById('favicon'); if(fav) fav.setAttribute('href', FAV[m]);
    window.scrollTo(0, 0);
    hooks.forEach(h=>{ try{ h(m); }catch(e){} });
    // the ticker measures its width, so re-measure once the new styles are in
    setTimeout(()=>{
      if(typeof lastTickerSignature !== 'undefined') lastTickerSignature = null;
      if(typeof refreshTickerBanner === 'function') refreshTickerBanner();
      hooks.forEach(h=>{ try{ h(m); }catch(e){} });
    }, 300);
  }
  const toggleStealth = () => set(current === 'stealth' ? lastVisual : 'stealth');
  const cycle = () => set(MODES[(MODES.indexOf(current) + 1) % MODES.length]);

  document.addEventListener('keydown', e=>{
    if(!(e.ctrlKey && e.shiftKey)) return;
    const k = e.key.toLowerCase();
    if(k === 'x'){ e.preventDefault(); toggleStealth(); }
    else if(k === 'm'){ e.preventDefault(); cycle(); }
  });

  window.LCARSModes = {set, get: ()=>current, last: ()=>lastVisual, toggleStealth, cycle, onChange: fn=>hooks.push(fn)};
  try{ localStorage.setItem(LAST, lastVisual); }catch(e){}
  const fav0 = document.getElementById('favicon'); if(fav0 && current === 'stealth') fav0.setAttribute('href', FAV.stealth);
})();

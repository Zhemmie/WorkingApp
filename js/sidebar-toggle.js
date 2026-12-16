/* Collapsible left sidebar, for LCARS and for Pro (and every sci-fi look, which sit on Pro).
   A "Hide menu" button (LCARS: first of the lower button group; Pro: foot of the sidebar) folds it into a slim rail; the same button opens it again.
   Folded, LCARS shows each tab as its LCARS number (01-08) and Pro shows icons; hovering shows the full name.
   The choice is remembered on this device (localStorage workbench_side_collapsed) and sets
   <html data-side="collapsed">; all styling is in assets/app-sidebar.css. Stealth has no sidebar. */
(function(){
  const KEY = 'workbench_side_collapsed';
  const root = document.documentElement;
  const read = () => { try{ return localStorage.getItem(KEY) === '1'; }catch(e){ return false; } };
  let collapsed = read();
  if(collapsed) root.setAttribute('data-side', 'collapsed');

  const ICON = {
    open:'<polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/>',
    close:'<polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/>',
    theme:'<circle cx="13.5" cy="6.5" r="1.3"/><circle cx="17.5" cy="10.5" r="1.3"/><circle cx="8.5" cy="7.5" r="1.3"/><circle cx="6.5" cy="12.5" r="1.3"/><path d="M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7h2A5.6 5.6 0 0 0 22 10.6C22 5.8 17.5 2 12 2z"/>',
    stealth:'<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/>',
    lcars:'<path d="M3 21V9a6 6 0 0 1 6-6h12"/><line x1="9" y1="9" x2="21" y2="9"/><line x1="9" y1="9" x2="9" y2="21"/>'
  };
  const svg = n => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>';

  const buttons = [];
  function paint(){
    if(collapsed) root.setAttribute('data-side', 'collapsed'); else root.removeAttribute('data-side');
    buttons.forEach(b=>{
      b.setAttribute('aria-expanded', String(!collapsed));
      b.title = collapsed ? 'Show the menu' : 'Hide the menu';
      const s = b.querySelector('.sb-ico'); if(s) s.innerHTML = svg(collapsed ? 'open' : 'close');
    });
  }
  function toggle(){
    collapsed = !collapsed;
    try{ localStorage.setItem(KEY, collapsed ? '1' : '0'); }catch(e){}
    paint();
    /* the LCARS ticker measures its width */
    setTimeout(()=>{
      if(typeof lastTickerSignature !== 'undefined') lastTickerSignature = null;
      if(typeof refreshTickerBanner === 'function') refreshTickerBanner();
    }, 60);
  }
  window.SidebarToggle = { toggle, isCollapsed: () => collapsed };

  function init(){
    const $ = id => document.getElementById(id);

    /* LCARS: short labels for the folded rail, and the toggle at the foot of the lower button group */
    document.querySelectorAll('#tabNav button[data-tab]').forEach((b, i)=>{
      if(b.classList.contains('calls-off')) return;
      const n = [...b.parentNode.children].filter(x=>!x.classList.contains('calls-off')).indexOf(b) + 1;
      b.dataset.short = String(n).padStart(2, '0');
      if(!b.title) b.title = b.textContent.trim();
    });
    const SHORT = { soundBtn:'SND', proBtn:'PRO', stealthBtn:'XLS', themeBtn:'THM' };
    Object.keys(SHORT).forEach(id=>{ const b = $(id); if(b) b.dataset.short = SHORT[id]; });
    const themeNav = $('themeNav');
    if(themeNav){
      const b = document.createElement('button');
      b.type = 'button'; b.id = 'sideToggle'; b.className = 'side-toggle'; b.dataset.short = '»';
      b.innerHTML = '<span>Hide<br>menu</span>';
      b.addEventListener('click', toggle);
      themeNav.insertBefore(b, themeNav.firstChild); buttons.push(b);
    }

    /* Pro and the sci-fi looks: icons for the extra buttons, and the toggle at the foot of the sidebar */
    const side = $('proSide');
    if(side){
      const extra = side.querySelector('.sf-extra');
      if(extra) extra.querySelectorAll('[data-sf]').forEach(x=>{
        if(ICON[x.dataset.sf] && !x.querySelector('svg')) x.insertAdjacentHTML('afterbegin', svg(x.dataset.sf));
        if(!x.title) x.title = x.textContent.trim();
      });
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pro-link side-toggle';
      b.innerHTML = '<span class="sb-ico"></span><span>Hide menu</span>';
      b.addEventListener('click', toggle);
      const wrap = document.createElement('div'); wrap.className = 'side-toggle-wrap';
      wrap.appendChild(b);
      side.appendChild(wrap); buttons.push(b);
    }
    paint();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

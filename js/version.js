/* App version. Bump APP_VERSION (and APP_VERSION_DATE) on every change pushed to main, so a copy
   of the app can tell whether it is the newest one. Format: YYYY.MM.DD, plus .2, .3 ... for extra
   updates on the same day. "Check for updates" on the Export tab compares this with main on GitHub. */
window.APP_VERSION = '2026.12.21';
window.APP_VERSION_DATE = 'Dec 21, 2026';

(function(){
  const LATEST_URL = 'https://raw.githubusercontent.com/Zhemmie/WorkingApp/main/js/version.js';
  const parts = v => String(v).split('.').map(n => parseInt(n, 10) || 0);
  function compare(a, b){
    const x = parts(a), y = parts(b);
    for(let i = 0; i < Math.max(x.length, y.length); i++){
      const d = (x[i] || 0) - (y[i] || 0);
      if(d) return d < 0 ? -1 : 1;
    }
    return 0;
  }

  function fill(){
    document.querySelectorAll('[data-app-version]').forEach(el => { el.textContent = 'v' + window.APP_VERSION; });
    document.querySelectorAll('[data-app-version-date]').forEach(el => { el.textContent = window.APP_VERSION_DATE; });
  }

  function check(){
    const out = document.getElementById('verStatus');
    const btn = document.getElementById('verCheck');
    if(!out) return;
    out.className = 'ver-status muted';
    out.textContent = 'Checking…';
    if(btn) btn.disabled = true;
    fetch(LATEST_URL + '?t=' + Date.now(), {cache: 'no-store'})
      .then(r => { if(!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(txt => {
        const m = txt.match(/APP_VERSION\s*=\s*'([^']+)'/);
        if(!m) throw new Error('no version found');
        const latest = m[1], c = compare(window.APP_VERSION, latest);
        if(c >= 0){
          out.className = 'ver-status ok';
          out.textContent = '✓ You have the newest version (v' + latest + ').';
        } else {
          out.className = 'ver-status warn';
          out.innerHTML = 'A newer version is out: <b>v' + latest + '</b>. Back up first, then download ' +
            '<a href="https://github.com/Zhemmie/WorkingApp/archive/refs/heads/main.zip" target="_blank" rel="noopener">the newest copy</a>.';
        }
      })
      .catch(() => {
        out.className = 'ver-status warn';
        out.textContent = 'Couldn\'t reach GitHub from this network, so the check didn\'t run. Your version is shown above.';
      })
      .finally(() => { if(btn) btn.disabled = false; });
  }

  function init(){
    fill();
    const btn = document.getElementById('verCheck');
    if(btn) btn.addEventListener('click', check);
  }
  /* Pro and Stealth build their shells in scripts at the end of the page, so fill after load. */
  if(document.readyState === 'complete') init(); else window.addEventListener('load', init);
})();

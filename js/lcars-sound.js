/* LCARS sound design, using the audio files shipped with the LCARS kit (www.TheLCARS.com).
     beep2  -- the kit's navigation tone: every panel / sidebar / header button press
     beep1  -- its short click: ordinary buttons and small controls
     beep3  -- confirmation tone: primary actions (clock in, save, add, break)
     beep4  -- long tone: theme change and "needs attention" alerts
     picard-key -- the kit's keystroke sound: copying a note
   One mute switch (the SOUND tab in the sidebar) silences all of it; the choice is remembered. */
(function(){
  const KEY = 'workbench_lcars_muted';
  const FILES = { b1:'beep1', b2:'beep2', b3:'beep3', b4:'beep4', key:'picard-key' };
  const VOLUME = { b1:.55, b2:.6, b3:.7, b4:.9, key:.6 };
  const MASTER = 0.08;   // overall level: 8% of the original mix
  const audio = {};
  Object.keys(FILES).forEach(k=>{
    try{ const a = new Audio('assets/' + FILES[k] + '.mp3'); a.preload = 'auto'; audio[k] = a; }catch(e){}
  });

  let muted = false;
  try{ muted = localStorage.getItem(KEY) === '1'; }catch(e){}

  function play(name, opts){
    if(muted || !audio[name] || document.documentElement.getAttribute('data-mode') === 'stealth') return;   // stealth mode is always silent
    try{
      const a = audio[name].cloneNode();          // clone so quick presses overlap instead of cutting off
      a.volume = Math.min(1, ((opts && opts.volume) || VOLUME[name] || .6) * MASTER);
      const p = a.play(); if(p && p.catch) p.catch(()=>{});
    }catch(e){}
  }
  function isMuted(){ return muted; }
  function setMuted(m){
    muted = !!m;
    try{ localStorage.setItem(KEY, muted ? '1' : '0'); }catch(e){}
    paintButton();
  }

  /* ---- the SOUND tab ---- */
  const btn = document.getElementById('soundBtn');
  const state = document.getElementById('soundState');
  function paintButton(){
    if(state) state.textContent = muted ? 'Muted' : 'On';
    if(btn){ btn.classList.toggle('is-muted', muted); btn.setAttribute('aria-pressed', muted ? 'true' : 'false'); }
  }
  if(btn) btn.addEventListener('click', ()=>{ setMuted(!muted); if(!muted) play('b2'); });
  paintButton();

  /* ---- sounds for ordinary clicks, chosen by what was pressed ---- */
  document.addEventListener('click', e=>{
    if(!e.isTrusted) return;                                              // script-triggered clicks stay silent
    const el = e.target.closest('button, summary, .note-box, textarea[readonly], [data-tab], [data-copy-legacy]');
    if(!el || el.id === 'soundBtn') return;
    if(el.matches('[data-copy], [data-copy-text], [data-copy-area], [data-copy-legacy], textarea[readonly]') ||
       (el.matches('.note-box') && !el.classList.contains('pending'))){ play('key'); return; }
    if(el.matches('.note-box')) return;                                   // nothing copied, stay quiet
    if(el.id === 'themeBtn'){ play('b4'); return; }
    if(el.matches('#tabNav button, .right-frame-top nav button, .panel-1, .panel-2, .jump-strip button')){ play('b2'); return; }
    if(el.matches('.btn.primary, .btn.danger')){ play('b3'); return; }
    play('b1');
  });

  window.LCARSSound = { play, isMuted, setMuted };
})();

/* Sci-fi looks: Phosphor terminal, 1970s Mission control, Neon, Rainy neon noir, Synthwave grid.
   Each look is a skin over Pro mode's shell (Pro already hides the LCARS frame and restyles every tab),
   switched on with <html data-scifi="phosphor|mission|neon|noir|synthwave"> while data-mode="pro".
   The theme picker (js/lcars-custom.js, WorkbenchThemes) owns which look is chosen and writes the colors
   as --cx-<slot> vars on <html>; assets/app-scifi.css reads them. This file registers the looks, flips Pro
   on and off with them, and adds the shift readout + a few sidebar buttons the looks show. */
(function(){
  const root = document.documentElement;
  const SLOTS = ['frame','nav2','active','accent','heading','label','text','button','alert','bg','panel'];
  const LOOKS = [
    { id:'phosphor', name:'Phosphor terminal',
      swatch:['#3dff73','#20b24a','#8affab','#0b2a12','#030803'],
      defaults:{ frame:'#1d7a35', nav2:'#2fd45e', active:'#3dff73', accent:'#3dff73', heading:'#3dff73', label:'#20b24a', text:'#b5ffca', button:'#3dff73', alert:'#ff6b4a', bg:'#030803', panel:'#06120a' } },
    { id:'mission', name:'Mission control',
      swatch:['#bdb6a3','#f0a63a','#7fc3a8','#c2471c','#0a1411'],
      defaults:{ frame:'#2b2a26', nav2:'#e9e2cd', active:'#f0a63a', accent:'#2f7d66', heading:'#d8fff0', label:'#6fbf9f', text:'#d8fff0', button:'#7fc3a8', alert:'#d0432a', bg:'#b3ac98', panel:'#0e1a16' } },
    { id:'neon', name:'Neon',
      swatch:['#ff2bd6','#00eaff','#f3ff3a','#1a0b2c','#0a0414'],
      defaults:{ frame:'#ff2bd6', nav2:'#00eaff', active:'#f3ff3a', accent:'#ff2bd6', heading:'#ffffff', label:'#00eaff', text:'#f2e9ff', button:'#f3ff3a', alert:'#ff3b5c', bg:'#0a0414', panel:'#160a26' } },
    { id:'noir', name:'Rainy neon noir',
      swatch:['#ffb347','#3de0c8','#ff5a72','#0d1428','#060914'],
      defaults:{ frame:'#ffb347', nav2:'#3de0c8', active:'#ffb347', accent:'#3de0c8', heading:'#ffc56b', label:'#7fa6c9', text:'#dce6f5', button:'#3de0c8', alert:'#ff5a72', bg:'#060914', panel:'#0d1428' } },
    { id:'synthwave', name:'Synthwave grid',
      swatch:['#ff4fd8','#ffb000','#39e6ff','#1e0836','#12021f'],
      defaults:{ frame:'#ff4fd8', nav2:'#39e6ff', active:'#ffb000', accent:'#ff4fd8', heading:'#ffe1fb', label:'#c58bff', text:'#f6e8ff', button:'#39e6ff', alert:'#ff5a5a', bg:'#12021f', panel:'#1e0836' } }
  ];
  const IDS = LOOKS.map(l=>l.id);
  const isLook = () => IDS.indexOf(root.getAttribute('data-scifi')) >= 0;
  let switching = false;

  function onApply(){
    if(!window.LCARSModes){ return; }                       // head time: the saved mode is already pro
    if(LCARSModes.get() !== 'pro'){ switching = true; LCARSModes.set('pro'); switching = false; }
  }
  function onRemove(){
    if(window.LCARSModes && LCARSModes.get() === 'pro'){ switching = true; LCARSModes.set('lcars'); switching = false; }
  }

  if(window.WorkbenchThemes && WorkbenchThemes.register){
    LOOKS.forEach(l=>WorkbenchThemes.register(Object.assign({ group:'Sci-fi', attr:'data-scifi', onApply, onRemove }, l)));
  }
  window.SciFiLooks = { list: LOOKS, slots: SLOTS };

  document.addEventListener('DOMContentLoaded', ()=>{
    const $ = id => document.getElementById(id);
    const side = $('proSide'); if(!side) return;

    /* brand: name + date, like the LCARS corner */
    const brand = side.querySelector('.pro-brand');
    if(brand){
      const d = document.createElement('span'); d.className = 'sf-brand';
      d.innerHTML = '<b>Collections</b><b>Workbench</b><small id="sfDate"></small><small class="side-ver" data-app-version></small>';
      brand.appendChild(d);
      const paintDate = () => { const n = new Date(); $('sfDate').textContent = String(n.getMonth()+1).padStart(2,'0') + '-' + String(n.getDate()).padStart(2,'0') + '-' + n.getFullYear(); };
      paintDate(); setInterval(paintDate, 60000);
    }

    /* extra sidebar buttons: theme picker, Stealth, back to LCARS */
    const extra = document.createElement('div'); extra.className = 'sf-extra';
    extra.innerHTML =
      '<button type="button" class="pro-link" data-sf="theme"><span>Theme</span></button>' +
      '<button type="button" class="pro-link" data-sf="stealth"><span>Stealth mode</span></button>' +
      '<button type="button" class="pro-link" data-sf="lcars"><span>LCARS mode</span></button>';
    const foot = side.querySelector('.pro-foot'); side.insertBefore(extra, foot || null);
    extra.addEventListener('click', e=>{
      const b = e.target.closest('[data-sf]'); if(!b) return;
      if(b.dataset.sf === 'theme'){ if(window.WorkbenchThemes && WorkbenchThemes.open) WorkbenchThemes.open(); }
      else if(b.dataset.sf === 'stealth') LCARSModes.set('stealth');
      else if(isLook() && window.WorkbenchThemes && WorkbenchThemes.use) WorkbenchThemes.use(WorkbenchThemes.lastLcars ? WorkbenchThemes.lastLcars() : 'padd');
      else LCARSModes.set('lcars');
    });

    /* shift readout under the top bar, fed by the LCARS header readout (kept live by lcars-ui.js) */
    const stats = document.createElement('div'); stats.id = 'sfStats';
    const CELLS = [['ro_in','Clock in'],['ro_out','Clock out'],['ro_rem','Remaining'],['ro_worked','Worked'],
                   ['ro_week','Week hrs'],['ro_weekPct','Of target'],['ro_b1','Break 1'],['ro_b2','Break 2']];
    stats.innerHTML = CELLS.map(c=>'<div class="sf-cell"><span class="sf-k">' + c[1] + '</span><span class="sf-v" data-src="' + c[0] + '">—</span></div>').join('');
    document.body.insertBefore(stats, side.nextSibling);
    function paint(){
      if(root.getAttribute('data-mode') !== 'pro') return;   /* plain Pro (Starship) shows the readout too */
      stats.querySelectorAll('[data-src]').forEach(v=>{ const s = $(v.dataset.src); const t = s ? s.textContent.trim() || '—' : '—'; if(v.textContent !== t) v.textContent = t; });
    }
    setInterval(paint, 1000); paint();

    /* plain Pro (its own button or menu) means leaving the sci-fi look */
    function plainPro(e){
      if(!isLook() || switching) return;
      const hit = e.target.closest('#proBtn, [data-mode-set="pro"]'); if(!hit) return;
      if(window.WorkbenchThemes && WorkbenchThemes.use){ WorkbenchThemes.use(WorkbenchThemes.lastLcars ? WorkbenchThemes.lastLcars() : 'padd'); }
      root.removeAttribute('data-scifi');
      LCARSModes.set('pro');
    }
    document.addEventListener('click', plainPro, true);
  });
})();

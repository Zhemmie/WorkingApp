/* Companion features layered on the app:
   undo for deletes - end-of-day wrap-up - reminders on notes - PDD journal nudge -
   editable note wording - monthly performance snapshot.
   Uses the app's own globals (DATA, save, refreshAll, ...). */
(function(){
  const $ = id => document.getElementById(id);
  const stack = $('alertChips');
  const esc = s => escapeHtml(String(s));
  const todayStr = () => todayISO();
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return toISODateLocal(d); };
  const daysSince = iso => Math.floor((new Date(todayStr() + 'T12:00:00') - new Date(iso + 'T12:00:00')) / 86400000);
  const open = id => $(id).classList.add('show');
  const close = id => $(id).classList.remove('show');

  /* ================= UNDO FOR DELETES ================= */
  const DEL = '[data-del-ts],[data-del-call],[data-del-week],[data-del-pdd],[data-del-note],[data-del-sch]';
  const DEL_LABEL = {delTs:'Time entry', delCall:'Call day', delWeek:'Stats day', delPdd:'Journal entry', delNote:'Note', delSch:'Schedule item'};
  let undoEl = null, undoTimer = null;
  function dropUndo(){ clearTimeout(undoTimer); if(undoEl){ undoEl.remove(); undoEl = null; } }
  function offerUndo(json, label){
    dropUndo();
    undoEl = document.createElement('div');
    undoEl.className = 'alert-chip lcars-alert is-undo';
    undoEl.innerHTML = '<span class="la-cap">↶</span><span class="la-msg">' + esc(label) + ' deleted</span><button class="icon-btn alert-ack">UNDO</button>';
    undoEl.querySelector('button').addEventListener('click', ()=>{
      DATA = JSON.parse(json);
      save(); refreshAll();
      dropUndo(); toast(label + ' restored');
    });
    stack.appendChild(undoEl);
    undoTimer = setTimeout(dropUndo, 9000);
  }
  document.addEventListener('click', e=>{
    const b = e.target.closest(DEL);
    if(!b) return;
    const before = JSON.stringify(DATA);
    const key = Object.keys(b.dataset).find(k=>DEL_LABEL[k]);
    setTimeout(()=>{ if(JSON.stringify(DATA) !== before) offerUndo(before, DEL_LABEL[key] || 'Entry'); }, 0);
  }, true);

  /* ================= PDD JOURNAL: log + nudge ================= */
  function logToPdd(text){
    const y = String(new Date().getFullYear());
    DATA.pdd[y] = DATA.pdd[y] || [];
    DATA.pdd[y].push(text);
    DATA.pddLast = todayStr();
    save(); renderPdd(); paintNudge();
  }
  document.addEventListener('click', e=>{
    const b = e.target.closest('[data-note-pdd]');
    if(!b) return;
    const n = DATA.notes.find(x=>x.ts === b.dataset.notePdd);
    if(n){ logToPdd(n.text); toast('Logged to the PDD journal'); }
  });

  const NUDGE_DAYS = 21;
  if(!DATA.pddLast){ DATA.pddLast = todayStr(); save(); }            // start the clock the first time the nudge exists
  function paintNudge(){
    const quiet = DATA.pddSnooze && DATA.pddSnooze > todayStr();
    const days = daysSince(DATA.pddLast || todayStr());
    ['pddNudgeDash', 'pddNudgePdd'].forEach(id=>{
      const el = $(id); if(!el) return;
      const show = !quiet && days >= NUDGE_DAYS;
      el.hidden = !show;
      if(show && el.dataset.days !== String(days)){
        el.dataset.days = String(days);
        el.innerHTML = '<span class="pn-cap">📓</span><span class="pn-msg">No journal entry in <b>' + days + ' days</b> — anything worth logging?</span>' +
          '<button class="btn small" data-nudge="add">Add entry</button><button class="btn small ghost" data-nudge="snooze">Snooze 7 days</button>';
      }
    });
  }
  document.addEventListener('click', e=>{
    const b = e.target.closest('[data-nudge]');
    if(!b) return;
    if(b.dataset.nudge === 'snooze'){ DATA.pddSnooze = addDays(todayStr(), 7); save(); paintNudge(); toast('Reminder snoozed for a week'); return; }
    const tab = document.querySelector('#tabNav button[data-tab="pdd"]'); if(tab) tab.click();
    setTimeout(()=>{ const t = $('pdd_entryText'); if(t) t.focus(); }, 60);
  });
  setInterval(paintNudge, 5000); paintNudge();

  /* ================= REMINDERS ON NOTES ================= */
  document.addEventListener('click', e=>{
    const b = e.target.closest('[data-remind-for]');
    if(!b) return;
    const d = new Date();
    if(b.dataset.remindTomorrow){ d.setDate(d.getDate() + 1); d.setHours(9, 0, 0, 0); }
    else d.setMinutes(d.getMinutes() + Number(b.dataset.remindIn));
    $(b.dataset.remindFor).value = remindToInput(d.toISOString());
  });
  function snooze(n, ms){
    n.remind = new Date(Date.now() + ms).toISOString(); n.reminded = false;
    save(); renderNotes(); refreshDashboardTimeline();
  }
  function checkReminders(){
    const now = Date.now();
    DATA.notes.forEach(n=>{
      if(!n.remind || n.reminded || Date.parse(n.remind) > now) return;
      n.reminded = true; save(); renderNotes(); refreshDashboardTimeline();
      const late = now - Date.parse(n.remind) > 120000;
      const text = n.text.length > 90 ? n.text.slice(0, 89) + '…' : n.text;
      showAlertChip('Reminder: ' + text + (late ? '  (set for ' + remindLabel(n.remind) + ')' : ''), null,
        {key:'rem-' + n.ts, level:'remind', actions:[
          {label:'+10 MIN', fn:()=>snooze(n, 600000)},
          {label:'+1 HR',   fn:()=>snooze(n, 3600000)}]});
      if(window.LCARSSound && DATA.settings.alertSound) LCARSSound.play('b4', {volume:1});
    });
  }
  setInterval(checkReminders, 4000); setTimeout(checkReminders, 800);

  /* ================= END-OF-DAY WRAP-UP ================= */
  function tile(num, lbl){ return '<div class="stat"><div class="num">' + esc(num) + '</div><div class="lbl">' + esc(lbl) + '</div></div>'; }
  function openWrapUp(){
    const {worked} = readTodayState();
    $('wrapStats').innerHTML =
      tile(worked != null ? minutesToHM(worked) : '—', 'Worked today') +
      tile(String(getTodayCalls()), 'Calls made') +
      tile($('callsPerHrToday').textContent.trim() || '—', 'Calls / hr') +
      tile($('callsPlusMinus').textContent.trim() || '—', 'vs quota');
    $('wrap_pdd').value = '';
    const entry = findTodayEntry();
    const prev = previousWorkday();
    const checks = [
      [!!(entry && entry.clockOut), 'Time entry saved'],
      [getTodayCalls() > 0, 'Calls logged'],
      [!!(prev && DATA.weekly.some(r=>r.date === prev && (r.core != null || r.prod != null || r.note))), 'Stats for ' + (prev ? fmtDate(prev).slice(0, 5) : 'yesterday') + ' entered'],
      [DATA.pddLast === todayStr(), 'Journal entry added today']
    ];
    $('wrapChecklist').innerHTML = checks.map(c=>'<li class="' + (c[0] ? 'ok' : 'todo') + '">' + (c[0] ? '✔' : '○') + ' ' + c[1] + '</li>').join('');
    open('wrapPopup');
  }
  function saveWrapUp(){
    const j = $('wrap_pdd').value.trim();
    if(j){ const y = String(new Date().getFullYear()); DATA.pdd[y] = DATA.pdd[y] || []; DATA.pdd[y].push(j); DATA.pddLast = todayStr(); }
    save(); refreshAll();
    close('wrapPopup'); paintNudge(); toast('Wrap-up saved');
  }
  $('openWrapUp').addEventListener('click', openWrapUp);
  $('dash_clockOut').addEventListener('click', ()=> setTimeout(openWrapUp, 120));
  $('wrapClose').addEventListener('click', ()=>close('wrapPopup'));
  $('wrapSkip').addEventListener('click', ()=>close('wrapPopup'));
  $('wrapSave').addEventListener('click', saveWrapUp);

  /* ================= EDITABLE NOTE WORDING ================= */
  const REFRESH_NOTES = ()=>{ refreshZC63(); refreshZD23(); refreshZD22(); refreshZD26(); refreshZP08(); refreshFBCC(); refreshDunning(); refreshZB20(); refreshIP(); };
  function buildTplList(){
    const groups = {};
    Object.keys(TEMPLATE_DEFAULTS).forEach(k=>{ (groups[TEMPLATE_DEFAULTS[k].group] = groups[TEMPLATE_DEFAULTS[k].group] || []).push(k); });
    $('tplList').innerHTML = Object.keys(groups).map(g =>
      '<h3 class="tpl-group">' + esc(g) + '</h3>' + groups[g].map(k=>{
        const d = TEMPLATE_DEFAULTS[k];
        const cur = typeof DATA.templates[k] === 'string' ? DATA.templates[k] : d.text;
        return '<div class="tpl-item" data-tpl="' + k + '">' +
          '<div class="tpl-top"><label>' + esc(d.label) + '</label><button class="btn small ghost" data-tpl-reset="' + k + '">Reset</button></div>' +
          '<textarea data-tpl-edit="' + k + '" spellcheck="false">' + esc(cur) + '</textarea>' +
          '<div class="tpl-vars">Fills in: ' + esc(d.vars) + '</div></div>';
      }).join('')).join('');
  }
  function openTemplates(focusKey){
    buildTplList(); open('tplPopup');
    const el = focusKey && document.querySelector('[data-tpl="' + focusKey + '"]');
    if(el) setTimeout(()=>el.scrollIntoView({block:'start'}), 30);
  }
  document.addEventListener('click', e=>{
    const o = e.target.closest('[data-open-templates]');
    if(o){
      // the Case Notes button opens at whichever panel is showing
      let key = o.dataset.openTemplates;
      if(key === 'zc63'){ const a = document.querySelector('#notesSubtabs button.active'); const m = {zc63:'zc63_note1', zd23:'zd23_note1', zd22:'zd22_note1', zd26:'zd26_note1', zp08:'zp08_note1', fbcc:'fbcc_note1', dunning:'dun_note1', zb20:'zb20_note1'}; key = (a && m[a.dataset.sub]) || key; }
      openTemplates(key); return;
    }
    const r = e.target.closest('[data-tpl-reset]');
    if(r){ delete DATA.templates[r.dataset.tplReset]; save(); REFRESH_NOTES(); const ta = document.querySelector('[data-tpl-edit="' + r.dataset.tplReset + '"]'); ta.value = TEMPLATE_DEFAULTS[r.dataset.tplReset].text; }
  });
  $('tplList').addEventListener('input', e=>{
    const ta = e.target.closest('[data-tpl-edit]'); if(!ta) return;
    const k = ta.dataset.tplEdit;
    if(ta.value === TEMPLATE_DEFAULTS[k].text) delete DATA.templates[k]; else DATA.templates[k] = ta.value;
    save(); REFRESH_NOTES();
  });
  $('tplResetAll').addEventListener('click', ()=>{
    if(!confirm('Put every note back to its original wording?')) return;
    DATA.templates = {}; save(); REFRESH_NOTES(); buildTplList();
  });
  $('tplDone').addEventListener('click', ()=>close('tplPopup'));
  $('tplClose').addEventListener('click', ()=>close('tplPopup'));

  /* ================= MONTHLY SNAPSHOT ================= */
  const r1 = n => Math.round(n * 10) / 10;
  function avg(list){ const v = list.filter(x=>x != null && !isNaN(x)); return v.length ? v.reduce((a,b)=>a + b, 0) / v.length : null; }
  function buildSnapshot(){
    const ym = $('snap_month').value; if(!ym) { toast('Pick a month'); return; }
    const inMonth = d => d && d.slice(0, 7) === ym;
    const label = new Date(ym + '-15T12:00:00').toLocaleDateString(undefined, {month:'long', year:'numeric'});
    // time
    let mins = 0, days = 0; const leave = {pto:0, upto:0, holiday:0};
    DATA.timesheet.filter(r=>inMonth(r.date)).forEach(r=>{
      if(r.type && r.type !== 'normal'){ leave[r.type] = (leave[r.type] || 0) + (Number(r.hours) || 0); return; }
      const m = workedMinutes(r); if(m){ mins += m; days++; }
    });
    const hrs = mins / 60;
    // calls
    const calls = DATA.calls.filter(r=>inMonth(r.date));
    const callTotal = calls.reduce((a,r)=>a + (r.count || 0), 0), callDays = calls.length;
    const perDay = Number(DATA.callSettings.quotaPerDay) || 0;
    const quotaTotal = perDay * callDays, delta = callTotal - quotaTotal;
    // stats
    const wk = DATA.weekly.filter(r=>inMonth(r.date));
    const stat = wk.filter(r=>statVal(r,'core') != null || statVal(r,'prod') != null);
    const core = avg(stat.map(r=>statVal(r,'core'))), non = avg(stat.map(r=>statVal(r,'nonCore'))), prod = avg(stat.map(r=>statVal(r,'prod'))), idle = avg(stat.map(r=>statVal(r,'idle')));
    const noted = wk.filter(r=>r.note);
    const y = ym.slice(0, 4), pddN = (DATA.pdd[y] || []).length;
    const pct = n => n == null ? '—' : r1(n) + '%';
    const lines = [
      'MONTHLY SNAPSHOT — ' + label.toUpperCase(),
      '',
      'TIME: ' + r1(hrs) + ' hrs worked over ' + days + ' day' + (days === 1 ? '' : 's') + (days ? ' (' + r1(hrs / days) + ' hrs/day)' : ''),
      ...(leave.pto + leave.upto + leave.holiday ? ['  Paid leave: ' + [['PTO', leave.pto], ['UPTO', leave.upto], ['Holiday', leave.holiday]].filter(x=>x[1]).map(x=>x[0] + ' ' + x[1] + 'h').join(', ')] : []),
      'CALLS: ' + callTotal + ' over ' + callDays + ' call day' + (callDays === 1 ? '' : 's') + (callDays ? ' (' + r1(callTotal / callDays) + '/day)' : '') +
        (perDay ? ' — quota ' + perDay + '/day = ' + quotaTotal + ', ' + (delta >= 0 ? '+' : '') + delta + ' vs quota' : ''),
      'STATS (' + stat.length + ' day' + (stat.length === 1 ? '' : 's') + ' logged): core util ' + pct(core) + ', non-core ' + pct(non) + ', productivity ' + pct(prod) + ', idle ' + (idle == null ? '—' : r1(idle) + ' min/day'),
      ...(noted.length ? ['NOTED DAYS: ' + noted.map(r=>fmtDate(r.date) + ' ' + r.note).join('; ')] : []),
      'JOURNAL: ' + pddN + ' PDD entr' + (pddN === 1 ? 'y' : 'ies') + ' for ' + y + (DATA.pddLast ? ' (last added ' + fmtDate(DATA.pddLast) + ')' : '')
    ];
    $('snap_out').value = lines.join('\n');
    $('snap_tiles').innerHTML =
      tile(r1(hrs) + 'h', 'Hours worked') + tile(String(callTotal), 'Calls') +
      tile(pct(prod), 'Avg productivity') + tile(perDay && callDays ? Math.round(callTotal / quotaTotal * 100) + '%' : '—', 'Of quota');
  }
  $('snap_month').value = todayStr().slice(0, 7);
  $('snap_go').addEventListener('click', buildSnapshot);
  $('snap_copy').addEventListener('click', ()=>{ if(!$('snap_out').value) buildSnapshot(); copyText($('snap_out').value); });
  $('snap_month').addEventListener('change', buildSnapshot);

  /* ================= IDLE TIME: HH : MM : SS boxes ================= */
  (function(){
    const hidden = $('ws_idle'), box = $('ws_idle_hms');
    if(!hidden || !box) return;
    const segs = {h: box.querySelector('[data-hms="h"]'), m: box.querySelector('[data-hms="m"]'), s: box.querySelector('[data-hms="s"]')};
    const order = [segs.h, segs.m, segs.s];
    const pad = n => String(n).padStart(2, '0');
    const proto = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');

    // the app reads/writes #ws_idle as decimal minutes or "h:mm:ss" -- keep that contract, mirror it into the boxes
    function show(v){
      v = (v == null ? '' : String(v)).trim();
      if(v === ''){ order.forEach(i=>i.value = ''); return; }
      let secs;
      if(v.includes(':')){ const p = v.split(':').map(x=>Number(x) || 0); while(p.length < 3) p.unshift(0); secs = Math.round(p[0]*3600 + p[1]*60 + p[2]); }
      else secs = Math.round((Number(v) || 0) * 60);
      segs.h.value = pad(Math.floor(secs / 3600)); segs.m.value = pad(Math.floor(secs % 3600 / 60)); segs.s.value = pad(secs % 60);
    }
    Object.defineProperty(hidden, 'value', {
      get(){ return proto.get.call(hidden); },
      set(v){ proto.set.call(hidden, v); show(v); }
    });
    function push(){
      const h = segs.h.value, m = segs.m.value, s = segs.s.value;
      const v = (h === '' && m === '' && s === '') ? '' : (Number(h) || 0) + ':' + pad(Math.min(59, Number(m) || 0)) + ':' + pad(Math.min(59, Number(s) || 0));
      proto.set.call(hidden, v);
      hidden.dispatchEvent(new Event('input', {bubbles:true}));
    }
    order.forEach((inp, i)=>{
      inp.addEventListener('focus', ()=>inp.select());
      inp.addEventListener('input', ()=>{
        inp.value = inp.value.replace(/\D/g, '').slice(0, 2);
        if(i > 0 && Number(inp.value) > 59) inp.value = '59';
        push();
        if(inp.value.length === 2 && i < 2) { order[i + 1].focus(); }       // two digits typed -> on to the next box
      });
      inp.addEventListener('blur', ()=>{ if(inp.value !== '' ) inp.value = pad(inp.value); });
      inp.addEventListener('keydown', e=>{
        if(e.key === 'Backspace' && inp.value === '' && i > 0){ e.preventDefault(); order[i - 1].focus(); }
        if(e.key === ':' || e.key === '.' || e.key === ',' ){ e.preventDefault(); if(i < 2) order[i + 1].focus(); }
      });
    });
    show(hidden.value);
  })();
})();

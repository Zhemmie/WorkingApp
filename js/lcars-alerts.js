/* Alert system, rebuilt for the LCARS look.
   Two stages per event (break, clock-out, meeting, "start calls"):
     SOON  -- a heads-up bar with a live countdown, `alertLeadMin` minutes ahead (two short tones)
     NOW   -- when the event arrives: the bar turns red and says NOW, the frame bars flash, and the
              long tone repeats every 30 s (up to 6 times) until you press ACK
   Alerts are always visual; sound follows the SOUND tab and the "Play sound" setting.
   This file replaces app.js's chip/beep/alert-check functions (same names, same data). */
(function(){
  const box = document.getElementById('alertChips');
  const live = new Map();          // key -> {el, level, at, timers}
  let lastLevel = 'soon';

  const snd = (n)=>{ if(window.LCARSSound && (!window.DATA || DATA.settings.alertSound)) LCARSSound.play(n, {volume:1}); };
  function soundFor(level){
    if(level === 'now'){ snd('b4'); }
    else { snd('b3'); setTimeout(()=>snd('b3'), 260); }
  }
  const mmss = ms => { const s = Math.max(0, Math.ceil(ms/1000)); return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0'); };
  const targetFor = atMin => { const d = new Date(); d.setHours(0,0,0,0); d.setMinutes(atMin); return d.getTime(); };

  function dismiss(key, el, onDismiss){
    const rec = live.get(key);
    if(rec){ rec.timers.forEach(clearInterval); live.delete(key); }
    el.remove();
    if(onDismiss) onDismiss();
  }

  /* one shared blink for the whole frame (see body.flash-on in the stylesheet) */
  let blink = null;
  const origStart = window.startAlertFlash, origStop = window.stopAlertFlash;
  window.startAlertFlash = function(key){
    origStart(key);
    if(!blink){ document.body.classList.add('flash-on'); blink = setInterval(()=>document.body.classList.toggle('flash-on'), 500); }
  };
  window.stopAlertFlash = function(){
    origStop();
    clearInterval(blink); blink = null; document.body.classList.remove('flash-on');
  };

  /* showAlertChip(msg, onDismiss, {key, at, level}) -- one LCARS alert bar per event */
  window.showAlertChip = function(msg, onDismiss, opts){
    opts = opts || {};
    const level = opts.level || (/\b(over|now)\b/i.test(msg) ? 'now' : 'soon');
    const key = opts.key || ('a' + Date.now() + Math.random());
    lastLevel = level;
    const old = live.get(key);
    if(old){ old.timers.forEach(clearInterval); old.el.remove(); live.delete(key); }

    const el = document.createElement('div');
    el.className = 'alert-chip lcars-alert is-' + level;
    el.setAttribute('role', 'alert');
    const acts = opts.actions || [];
    el.innerHTML = '<span class="la-cap">' + (level === 'now' ? '❗' : level === 'remind' ? '🔔' : '⏰') + '</span>' +
      '<span class="la-msg">' + escapeHtml(String(msg).replace(/^⏰\s*/, '')) + '</span>' +
      (level === 'soon' && opts.at != null ? '<span class="la-count">--:--</span>' : '') +
      acts.map((a, i)=>'<button class="icon-btn alert-ack alert-act" data-act="' + i + '">' + escapeHtml(a.label) + '</button>').join('') +
      '<button class="icon-btn alert-ack alert-ok" title="Acknowledge">ACK</button>';
    el.querySelector('.alert-ok').addEventListener('click', ()=> dismiss(key, el, onDismiss));
    el.querySelectorAll('.alert-act').forEach(b=>b.addEventListener('click', ()=>{ acts[Number(b.dataset.act)].fn(); dismiss(key, el, onDismiss); }));

    const timers = [];
    const countEl = el.querySelector('.la-count');
    if(countEl){
      const tgt = targetFor(opts.at);
      const upd = ()=>{ countEl.textContent = mmss(tgt - Date.now()); };
      upd(); timers.push(setInterval(upd, 500));
    }
    if(level === 'now'){
      let n = 0;
      timers.push(setInterval(()=>{ if(++n > 6) return clearInterval(timers[timers.length-1]); soundFor('now'); }, 30000));
    }
    live.set(key, {el, level, timers});
    box.appendChild(el);
    return el;
  };

  /* the beep the app calls after raising an alert: tone matches the stage just raised */
  window.playAlertBeep = function(){ soundFor(lastLevel); };

  window.fireShiftAlert = function(label, atMinutes, key){
    const msg = `${label} at ${minutesLabel(atMinutes)} -- ${DATA.settings.alertLeadMin} min from now`;
    startAlertFlash(key);
    showAlertChip('⏰ ' + msg, stopAlertFlash, {key, at:atMinutes, level:'soon'});
    notify(msg);
    if(DATA.settings.alertSound) playAlertBeep();
  };
  function fireNowAlert(label, key){
    const msg = `${label} -- NOW`;
    startAlertFlash(key + ':now');
    showAlertChip('⏰ ' + msg, stopAlertFlash, {key, level:'now'});
    notify(msg);
    if(DATA.settings.alertSound) playAlertBeep();
  }
  function notify(msg){
    if(typeof Notification !== 'undefined' && Notification.permission === 'granted'){
      try{ new Notification(document.documentElement.getAttribute('data-mode') === 'stealth' ? 'Microsoft Excel' : 'Collections Workbench', {body: msg}); }catch(e){}
    }
  }

  /* starting a break answers that break's alert: clear its bar and don't alert for it again today */
  const origStartBreak = window.startBreak;
  window.startBreak = function(which){
    origStartBreak(which);
    const today = todayISO();
    if(shiftAlertsFired.date !== today) shiftAlertsFired = {date: today, fired: {}};
    shiftAlertsFired.fired[which] = shiftAlertsFired.fired[which + ':now'] = true;
    const rec = live.get(which);
    if(rec){ rec.timers.forEach(clearInterval); rec.el.remove(); live.delete(which); stopAlertFlash(); }
  };

  window.checkShiftAlerts = function(){
    const today = todayISO();
    if(shiftAlertsFired.date !== today) shiftAlertsFired = {date: today, fired: {}};
    const lead = Number(DATA.settings.alertLeadMin) || 0;
    if(lead <= 0) return;
    const {break1Remaining, break2Remaining, remaining, b1, b2, outM} = readTodayState();
    const callsStartAt = outM !== null ? outM - 2 - 180 : null;
    const callsStartRemaining = remaining !== null ? remaining - 2 - 180 : null;
    const nowMin = new Date().getHours()*60 + new Date().getMinutes();
    const scheduleChecks = DATA.schedule.filter(s=>s.date === today).map(s=>{
      const m = parseHM(s.time);
      return {key:'sch-' + s.id, remain: m !== null ? m - nowMin : null, label:s.label, at:m};
    });
    const checks = [
      {key:'break1', remain:break1Remaining, label:'Break 1', at:b1},
      {key:'break2', remain:break2Remaining, label:'Break 2', at:b2},
      {key:'clockOut', remain:remaining, label:'Clock Out', at:outM},
      {key:'callsStart', remain:callsStartRemaining, label:'Time to start calls', at:callsStartAt},
      ...scheduleChecks
    ];
    const fired = shiftAlertsFired.fired;
    checks.forEach(c=>{
      if(c.remain == null || c.at == null) return;
      if(onBreak && onBreak.which === c.key) return;     // you're already on that break -- no alert for it
      if(!fired[c.key] && c.remain <= lead && c.remain > 0){ fired[c.key] = true; fireShiftAlert(c.label, c.at, c.key); }
      if(!fired[c.key + ':now'] && c.remain <= 0 && c.remain > -2){
        fired[c.key] = true; fired[c.key + ':now'] = true; fireNowAlert(c.label, c.key);
      }
    });
  };
})();

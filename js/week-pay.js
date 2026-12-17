/* ---------------- This Week: money earned so far ----------------
   Hours worked this week (same number the "Hours worked" tile shows) times
   the hourly rate you type in. The rate and the show/hide choice live in
   DATA.settings, so Backup/Restore carries them.
   While you're on the clock the figure ticks up every second; it's hidden
   behind dots with one click when someone is looking at your screen. */
(function(){
  const $ = id => document.getElementById(id);
  const tile = $('dash_payStat');
  if(!tile) return;
  const amount = $('dash_weekPay'), eye = $('dash_payEye'), lbl = $('dash_payLbl');
  const rateBtn = $('dash_payRate'), rateIn = $('dash_payRateInput'), toggle = $('dash_payToggle');

  const rate = () => Number(DATA.settings.hourlyRate) || 0;
  const hidden = () => !!DATA.settings.hidePay;

  // Seconds past the last whole minute, but only while the clock is running
  // today (clocked in, not past Clock Out, not inside a logged lunch).
  function liveSeconds(){
    const todayEntry = DATA.timesheet.find(r=>r.date===todayISO());
    if(todayEntry && todayEntry.type && todayEntry.type!=='normal') return 0;
    const v = id => parseHM($(id).value);
    const inM = v('t_clockIn');
    if(inM===null) return 0;
    const now = new Date();
    let n = now.getHours()*60 + now.getMinutes(); if(n<inM) n += 1440;
    let out = v('t_clockOut'); if(out!==null && out<inM) out += 1440;
    if(out!==null && n>=out) return 0;
    let lo = v('t_lunchOut'), li = v('t_lunchIn');
    if(lo!==null && li!==null){ if(lo<inM) lo+=1440; if(li<inM) li+=1440; if(n>=lo && n<li) return 0; }
    return now.getSeconds()/60;
  }

  // Paid minutes this week. UPTO is unpaid, so it counts toward hours but not toward pay.
  function paidMinutes(){
    const wh = $('weekHours');
    const {startISO, endISO} = getWeekRange(new Date());
    const unpaid = DATA.timesheet.filter(x=>x.type==='upto' && x.date>=startISO && x.date<=endISO)
      .reduce((s,x)=>s + (workedMinutes(x)||0), 0);
    return Math.max(0, (Number(wh && wh.dataset.mins) || 0) - unpaid) + liveSeconds();
  }

  // The same figure for the end of the top "upcoming" ticker (js/app.js).
  // null when no hourly rate is set, so the ticker leaves it out.
  window.weekPayTickerText = function(){
    const r = rate();
    if(!r) return null;
    return hidden() ? '$ • • • •' : money(r * paidMinutes() / 60);
  };

  function render(){
    const r = rate();
    const mins = paidMinutes();
    tile.classList.toggle('pay-hidden', hidden());
    rateBtn.textContent = r ? `${money(r)}/hr` : 'Set rate';
    if(!r){
      amount.textContent = '—';
      lbl.textContent = 'Earned this week';
      eye.style.visibility = 'hidden';
      toggle.disabled = true;
      return;
    }
    toggle.disabled = false;
    eye.style.visibility = '';
    toggle.title = hidden() ? 'Show pay' : 'Hide pay';
    amount.textContent = hidden() ? '$ • • • •' : money(r * mins / 60);
    lbl.textContent = 'Earned this week';
  }

  toggle.addEventListener('click', ()=>{
    if(!rate()) return;
    DATA.settings.hidePay = !hidden(); save(); render();
    if(typeof refreshTickerBanner==='function') refreshTickerBanner();
  });

  function openRate(){
    rateBtn.hidden = true; rateIn.hidden = false;
    rateIn.value = rate() ? rate().toFixed(2) : '';
    rateIn.focus(); rateIn.select();
  }
  function closeRate(keep){
    if(rateIn.hidden) return;
    if(keep){
      const n = Number(rateIn.value);
      if(rateIn.value.trim()==='' ) DATA.settings.hourlyRate = 0;
      else if(isFinite(n) && n>=0) DATA.settings.hourlyRate = Math.round(n*100)/100;
      save();
    }
    rateIn.hidden = true; rateBtn.hidden = false; render();
    if(typeof refreshTickerBanner==='function') refreshTickerBanner();
  }
  rateBtn.addEventListener('click', openRate);
  rateIn.addEventListener('keydown', e=>{
    if(e.key==='Enter'){ e.preventDefault(); closeRate(true); }
    else if(e.key==='Escape'){ e.preventDefault(); closeRate(false); }
  });
  rateIn.addEventListener('blur', ()=>closeRate(true));

  window.refreshWeekPay = render;
  render();
  setInterval(render, 1000);
})();

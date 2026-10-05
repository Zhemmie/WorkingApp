/* LCARS chrome glue: the decorative panel-2 label in the top-left ribbon
   shows today's date in the theme's "02-262000" style (MM-DDYYYY). */
(function(){
  const el = document.getElementById('panelDate');
  if(!el) return;
  function paint(){
    const d = new Date();
    const mm = String(d.getMonth()+1).padStart(2,'0');
    const dd = String(d.getDate()).padStart(2,'0');
    el.innerHTML = mm + '<span class="hop">-' + dd + d.getFullYear() + '</span>';
  }
  paint();
  setInterval(paint, 60000);
})();

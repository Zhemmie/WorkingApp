/* Your own case types.
   Each one is stored in DATA.caseTypes as
     {id:'c_…', code, name, minutes, fields:[{key, label, kind, choices}], notes:[{title, text}]}
   and shows up in the Case type dropdown under "Your case types", with its own panel of boxes and
   Copy-ready notes. Note wording uses the same {PLACEHOLDER} style as "Edit note wording": {KEY} is
   replaced by whatever is typed in the box with that key. The builder popup ("+ Add a case type…" or
   "Edit this case type") creates, edits and deletes them. */
(function(){
  const $ = id => document.getElementById(id);
  const esc = s => escapeHtml(s);
  const ADD = '__add';

  const KINDS = [
    ['text',    'Text'],
    ['account', 'Account number'],
    ['money',   'Dollar amount'],
    ['number',  'Number'],
    ['date',    'Date'],
    ['list',    'Pick list']
  ];
  const SAMPLE = {text:'SAMPLE', account:'200012345678', money:'$125.00', number:'3', date: fmtDate(todayISO())};

  const types = () => (Array.isArray(DATA.caseTypes) ? DATA.caseTypes : (DATA.caseTypes = []));
  const byId = id => types().find(t => t.id === id);
  const title = t => [t.code, t.name].filter(Boolean).join(' ');

  // Turns a box label into its {KEY}: "Deposit amount" -> DEPOSIT_AMOUNT. Keys stay unique within a type.
  function keyFor(label, taken){
    let k = String(label || '').toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'BOX';
    if(/^[0-9]/.test(k)) k = 'BOX_' + k;
    let out = k, n = 2;
    while(taken.includes(out)) out = k + '_' + (n++);
    return out;
  }
  function choicesOf(f){ return String(f.choices || '').split(',').map(s => s.trim()).filter(Boolean); }

  // What a box's value looks like inside a note
  function display(f, raw){
    if(raw === '') return '';
    if(f.kind === 'money') return money(raw);
    if(f.kind === 'date') return fmtDate(raw);
    if(f.kind === 'text' || f.kind === 'account' || f.kind === 'list') return raw.toUpperCase();
    return raw;
  }
  function fill(text, values){
    return String(text || '').replace(/\{([A-Z0-9_]+)\}/g, (m, k) => (k in values) ? values[k] : m).trim();
  }
  const usedKeys = text => [...String(text || '').matchAll(/\{([A-Z0-9_]+)\}/g)].map(m => m[1]);

  /* ---------------- dropdown + panels ---------------- */
  function renderSelect(){
    const sel = $('caseType');
    const keep = sel.value;
    sel.querySelectorAll('optgroup[data-custom], option[data-custom]').forEach(o => o.remove());
    if(types().length){
      const g = document.createElement('optgroup');
      g.label = 'Your case types'; g.dataset.custom = '1';
      g.innerHTML = types().map(t => '<option value="' + esc(t.id) + '">' + esc(title(t)) + '</option>').join('');
      sel.appendChild(g);
    }
    const add = document.createElement('option');
    add.value = ADD; add.dataset.custom = '1'; add.textContent = '+ Add a case type…';
    sel.appendChild(add);
    sel.value = [...sel.options].some(o => o.value === keep) && keep !== ADD ? keep : 'zc63';
  }

  function fieldInput(t, f){
    const id = 'ct_' + t.id + '_' + f.key;
    if(f.kind === 'list'){
      return '<select id="' + id + '"><option value=""></option>' +
        choicesOf(f).map(c => '<option>' + esc(c) + '</option>').join('') + '</select>';
    }
    const type = f.kind === 'money' ? 'number" step="0.01' : f.kind === 'number' ? 'number' : f.kind === 'date' ? 'date' : 'text';
    return '<input type="' + type + '" id="' + id + '">';
  }

  function renderPanels(){
    const wrap = $('customCasePanels');
    const active = $('caseType').value;
    wrap.innerHTML = types().map(t => {
      const cols = Math.min(Math.max(t.fields.length, 1), 4);
      const head = esc(t.code || t.name) + (t.code && t.name ? ' (' + esc(t.name) + ')' : '') +
        (t.minutes ? ' — ' + esc(t.minutes) + ' minute' + (Number(t.minutes) === 1 ? '' : 's') : '');
      return '<div class="sub-panel card" id="sub-' + esc(t.id) + '" data-case-type="' + esc(t.id) + '">' +
        '<h2>' + head + '</h2>' +
        (t.fields.length ? '<div class="grid cols-' + cols + '">' + t.fields.map(f =>
          '<div class="field"><label for="ct_' + esc(t.id) + '_' + f.key + '">' + esc(f.label) + (f.kind === 'money' ? ' ($)' : '') + '</label>' + fieldInput(t, f) + '</div>'
        ).join('') + '</div>' : '') +
        t.notes.map((n, i) =>
          '<div class="note-head"><b>' + esc(n.title || 'Note ' + (i + 1)) + '</b><button class="btn small" data-copy="ct_' + esc(t.id) + '_note' + i + '">Copy</button></div>' +
          '<div class="note-box" id="ct_' + esc(t.id) + '_note' + i + '"></div>'
        ).join('') +
        (t.notes.length ? '' : '<p class="muted">No notes yet. Use “Edit this case type” to add one.</p>') +
        '</div>';
    }).join('');
    types().forEach(refreshPanel);
    showCasePanel(active);
    syncEditButton();
  }

  function refreshPanel(t){
    const values = {}, missing = {};
    t.fields.forEach(f => {
      const el = $('ct_' + t.id + '_' + f.key);
      const raw = el ? el.value.trim() : '';
      values[f.key] = display(f, raw);
      if(raw === '') missing[f.key] = f.label;
    });
    t.notes.forEach((n, i) => {
      const need = [...new Set(usedKeys(n.text).filter(k => k in missing).map(k => missing[k]))];
      setNote('ct_' + t.id + '_note' + i, need.length ? 'ENTER ' + (need.length === 1 ? 'A VALUE IN ' : 'VALUES IN ') + need.join(', ').toUpperCase() : fill(n.text, values));
    });
  }

  function syncEditButton(){
    const v = $('caseType').value;
    $('editCaseType').hidden = !v.startsWith('c_');
  }

  let lastReal = 'zc63';
  $('caseType').addEventListener('change', e => {
    if(e.target.value === ADD){
      e.target.value = lastReal;
      openBuilder(null);
      return;
    }
    lastReal = e.target.value;
    syncEditButton();
  });
  $('editCaseType').addEventListener('click', () => openBuilder($('caseType').value));
  $('customCasePanels').addEventListener('input', e => {
    const p = e.target.closest('[data-case-type]');
    if(p) refreshPanel(byId(p.dataset.caseType));
  });
  $('customCasePanels').addEventListener('change', e => {
    const p = e.target.closest('[data-case-type]');
    if(p) refreshPanel(byId(p.dataset.caseType));
  });

  /* ---------------- builder popup ---------------- */
  const pop = document.createElement('div');
  pop.className = 'modal-overlay';
  pop.id = 'caseBuilder';
  pop.innerHTML =
    '<div class="modal-card tpl-card cb-card" role="dialog" aria-labelledby="cbTitle">' +
      '<div class="modal-head"><h2 id="cbTitle">New case type</h2><button class="icon-btn" data-cb="cancel" title="Close">✕</button></div>' +
      '<p class="muted wrap-sub">Set up a case type once and it shows up in the Case type list with its own boxes and Copy-ready notes.</p>' +
      '<div class="cb-sec">1 · Name</div>' +
      '<div class="grid cols-3">' +
        '<div class="field"><label for="cbCode">Code</label><input type="text" id="cbCode" placeholder="e.g. ZR15"></div>' +
        '<div class="field"><label for="cbName">Name</label><input type="text" id="cbName" placeholder="e.g. Deposit Return"></div>' +
        '<div class="field"><label for="cbMin">Time target (minutes, optional)</label><input type="number" min="0" step="0.25" id="cbMin"></div>' +
      '</div>' +
      '<div class="cb-sec">2 · Boxes to fill in</div>' +
      '<div class="cb-fields" id="cbFields"></div>' +
      '<button type="button" class="btn small cb-add" data-cb="addField">+ Add a box</button>' +
      '<div class="cb-sec">3 · Notes</div>' +
      '<div id="cbNotes"></div>' +
      '<button type="button" class="btn small cb-add" data-cb="addNote">+ Add a note</button>' +
      '<div class="wrap-actions">' +
        '<button type="button" class="btn ghost cb-del" data-cb="delete">Delete case type</button>' +
        '<button type="button" class="btn ghost" data-cb="cancel">Cancel</button>' +
        '<button type="button" class="btn primary" data-cb="save">Save case type</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(pop);

  let draft = null, editingId = null;

  function blankDraft(){
    return {code:'', name:'', minutes:'', fields:[{key:'CA', label:'CA', kind:'account', choices:''}], notes:[{title:'', text:''}]};
  }

  function openBuilder(id){
    const t = id && byId(id);
    editingId = t ? t.id : null;
    draft = t ? JSON.parse(JSON.stringify(t)) : blankDraft();
    $('cbTitle').textContent = t ? 'Edit case type' : 'New case type';
    $('cbCode').value = draft.code || '';
    $('cbName').value = draft.name || '';
    $('cbMin').value = draft.minutes || '';
    pop.querySelector('.cb-del').hidden = !t;
    drawFields(); drawNotes();
    pop.classList.add('show');
    pop.querySelector('.modal-card').scrollTop = 0;
    $('cbCode').focus();
  }
  function closeBuilder(){ pop.classList.remove('show'); draft = null; editingId = null; }

  function drawFields(){
    $('cbFields').innerHTML =
      '<div class="cb-frow head"><span>Box label</span><span>Kind</span><span>Use in notes as</span><span></span></div>' +
      draft.fields.map((f, i) =>
        '<div class="cb-frow" data-fi="' + i + '">' +
          '<input type="text" data-f="label" value="' + esc(f.label) + '" aria-label="Box label">' +
          '<select data-f="kind" aria-label="Kind">' + KINDS.map(k => '<option value="' + k[0] + '"' + (k[0] === f.kind ? ' selected' : '') + '>' + k[1] + '</option>').join('') + '</select>' +
          '<span class="cb-key">{' + esc(f.key) + '}</span>' +
          '<button type="button" class="cb-x" data-cb="delField" title="Remove this box">✕</button>' +
        '</div>' +
        (f.kind === 'list' ? '<div class="cb-frow cb-choices" data-fi="' + i + '"><input type="text" data-f="choices" value="' + esc(f.choices) + '" placeholder="Choices, separated by commas (e.g. Check, Credit to account)" aria-label="Pick list choices"></div>' : '')
      ).join('') +
      (draft.fields.length ? '' : '<p class="muted">No boxes yet. Notes can still be fixed wording.</p>');
  }

  function chipsHtml(){
    return draft.fields.length
      ? '<span class="muted">Click to insert:</span>' + draft.fields.map(f => '<button type="button" data-insert="' + esc(f.key) + '">{' + esc(f.key) + '}</button>').join('')
      : '';
  }
  function previewText(text){
    const v = {};
    draft.fields.forEach(f => { v[f.key] = f.kind === 'list' ? (choicesOf(f)[0] || 'CHOICE').toUpperCase() : SAMPLE[f.kind]; });
    return fill(text, v) || '—';
  }
  function drawNotes(){
    $('cbNotes').innerHTML = draft.notes.map((n, i) =>
      '<div class="cb-note" data-ni="' + i + '">' +
        '<div class="top"><input type="text" data-n="title" value="' + esc(n.title) + '" placeholder="Note name (e.g. Deposit returned)" aria-label="Note name">' +
        '<button type="button" class="cb-x" data-cb="delNote" title="Remove this note">✕</button></div>' +
        '<textarea data-n="text" spellcheck="false" placeholder="Type the note. Click a {TAG} below to drop in a box’s value." aria-label="Note wording">' + esc(n.text) + '</textarea>' +
        '<div class="cb-chips">' + chipsHtml() + '</div>' +
        '<div class="cb-prev"><b class="muted">Preview with sample values</b><div class="cb-prev-text">' + esc(previewText(n.text)) + '</div></div>' +
      '</div>'
    ).join('') + (draft.notes.length ? '' : '<p class="muted">No notes yet.</p>');
  }
  function refreshNoteBits(){
    $('cbNotes').querySelectorAll('.cb-note').forEach(el => {
      const n = draft.notes[+el.dataset.ni];
      el.querySelector('.cb-chips').innerHTML = chipsHtml();
      el.querySelector('.cb-prev-text').textContent = previewText(n.text);
    });
  }

  // Box label edits re-key the box and rewrite {OLD} -> {NEW} in the notes, without redrawing inputs
  function relabel(i, label){
    const f = draft.fields[i];
    const oldKey = f.key;
    f.label = label;
    const newKey = keyFor(label, draft.fields.filter((_, j) => j !== i).map(x => x.key));
    if(newKey === oldKey) return;
    f.key = newKey;
    draft.notes.forEach((n, ni) => {
      n.text = n.text.split('{' + oldKey + '}').join('{' + newKey + '}');
      const ta = $('cbNotes').querySelector('[data-ni="' + ni + '"] textarea');
      if(ta) ta.value = n.text;
    });
    const row = $('cbFields').querySelector('.cb-frow[data-fi="' + i + '"] .cb-key');
    if(row) row.textContent = '{' + newKey + '}';
    refreshNoteBits();
  }

  pop.addEventListener('input', e => {
    if(!draft) return;
    const t = e.target;
    if(t.id === 'cbCode') draft.code = t.value.trim();
    else if(t.id === 'cbName') draft.name = t.value.trim();
    else if(t.id === 'cbMin') draft.minutes = t.value.trim();
    else if(t.dataset.f === 'label') relabel(+t.closest('[data-fi]').dataset.fi, t.value);
    else if(t.dataset.f === 'choices'){ draft.fields[+t.closest('[data-fi]').dataset.fi].choices = t.value; refreshNoteBits(); }
    else if(t.dataset.n){
      const n = draft.notes[+t.closest('[data-ni]').dataset.ni];
      n[t.dataset.n] = t.value;
      if(t.dataset.n === 'text') t.closest('.cb-note').querySelector('.cb-prev-text').textContent = previewText(n.text);
    }
  });
  pop.addEventListener('change', e => {
    if(draft && e.target.dataset.f === 'kind'){
      draft.fields[+e.target.closest('[data-fi]').dataset.fi].kind = e.target.value;
      drawFields(); refreshNoteBits();
    }
  });
  pop.addEventListener('mousedown', e => {
    // keep the cursor in the note while clicking a {TAG}
    if(e.target.closest('[data-insert]')) e.preventDefault();
  });
  pop.addEventListener('click', e => {
    if(e.target === pop){ closeBuilder(); return; }
    const ins = e.target.closest('[data-insert]');
    if(ins){
      const box = ins.closest('.cb-note'), ta = box.querySelector('textarea');
      const tag = '{' + ins.dataset.insert + '}';
      const a = ta.selectionStart ?? ta.value.length, b = ta.selectionEnd ?? ta.value.length;
      ta.value = ta.value.slice(0, a) + tag + ta.value.slice(b);
      ta.focus(); ta.selectionStart = ta.selectionEnd = a + tag.length;
      ta.dispatchEvent(new Event('input', {bubbles:true}));
      return;
    }
    const b = e.target.closest('[data-cb]');
    if(!b || !draft) return;
    const act = b.dataset.cb;
    if(act === 'cancel') closeBuilder();
    else if(act === 'addField'){
      draft.fields.push({key: keyFor('Box ' + (draft.fields.length + 1), draft.fields.map(f => f.key)), label: 'Box ' + (draft.fields.length + 1), kind: 'text', choices: ''});
      drawFields(); refreshNoteBits();
      const rows = $('cbFields').querySelectorAll('input[data-f="label"]');
      if(rows.length){ rows[rows.length - 1].focus(); rows[rows.length - 1].select(); }
    }
    else if(act === 'delField'){
      draft.fields.splice(+b.closest('[data-fi]').dataset.fi, 1);
      drawFields(); refreshNoteBits();
    }
    else if(act === 'addNote'){
      draft.notes.push({title:'', text:''});
      drawNotes();
      const t = $('cbNotes').querySelectorAll('input[data-n="title"]');
      if(t.length) t[t.length - 1].focus();
    }
    else if(act === 'delNote'){
      draft.notes.splice(+b.closest('[data-ni]').dataset.ni, 1);
      drawNotes();
    }
    else if(act === 'delete'){
      const t = byId(editingId);
      if(t && confirm('Delete the case type "' + title(t) + '"? Its boxes and notes will be removed.')){
        DATA.caseTypes = types().filter(x => x.id !== editingId);
        save(); closeBuilder();
        $('caseType').value = lastReal = 'zc63';
        renderSelect(); renderPanels();
        toast('Case type deleted');
      }
    }
    else if(act === 'save'){
      if(!draft.code && !draft.name){ toast('Give the case type a code or a name'); $('cbCode').focus(); return; }
      draft.notes = draft.notes.filter(n => n.title.trim() || n.text.trim());
      draft.fields.forEach(f => { f.label = f.label.trim() || f.key; });
      let id = editingId;
      if(id){
        const i = types().findIndex(x => x.id === id);
        types()[i] = Object.assign({id}, draft, {id});
      } else {
        id = 'c_' + Date.now().toString(36);
        types().push(Object.assign({id}, draft, {id}));
      }
      save(); closeBuilder();
      renderSelect();
      $('caseType').value = lastReal = id;
      renderPanels();
      toast('Case type saved');
    }
  });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && pop.classList.contains('show')) closeBuilder();
  });

  function renderAll(){ renderSelect(); renderPanels(); }

  // Keep in step when a backup is restored or another tab changes the data
  const baseRefreshAll = refreshAll;
  refreshAll = function(){ baseRefreshAll.apply(this, arguments); renderAll(); };

  renderAll();
  window.CaseTypes = {edit: openBuilder, add: () => openBuilder(null), render: renderAll};
})();

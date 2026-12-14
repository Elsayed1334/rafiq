/* Rafiq Al Mohaseb - Ask an accounting question (a knowledge base, not open AI) */
'use strict';
(function(){
  var KB = null, $ = function(s){ return document.querySelector(s); };
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }

  function loadKB(){
    if (KB) return Promise.resolve(KB);
    return fetch('data/kb.en.json').then(function(r){ return r.json(); }).then(function(d){ KB = d; return d; });
  }
  function norm(s){
    return String(s||'').toLowerCase()
      .replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u0652]/g,'')
      .replace(/[^\w\u0600-\u06FF\s]/g,' ').replace(/\s+/g,' ').trim();
  }
  var STOP = 'في من علي على عن الي إلى الى ان أن إن ما مش لا لو بس كل بعد قبل عند عندي مع ازاي إزاي اعمل أعمل اعملها أعملها اسجلها أسجلها ازاى دة ده دي هو هي كان كانت يكون ايه إيه ليه عشان علشان و او أو ثم كذلك بين جنب حد حاجة حاجه شهر شهور يوم ايام ايام'.split(' ');
  function words(q){
    return norm(q).split(' ').filter(function(w){ return w.length > 2 && STOP.indexOf(w) < 0; });
  }
  function score(q, c){
    var ws = words(q); if (!ws.length) return {s:0, strong:0, n:0};
    var title = norm(c.title);
    var kws = (c.kws||[]).map(norm);
    var hay = norm(c.title + ' ' + (c.kws||[]).join(' ') + ' ' + c.intro + ' ' + c.steps.map(function(s){return s.t+' '+s.d+' '+s.c;}).join(' '));
    var s = 0, strong = 0;
    ws.forEach(function(w){
      var isStrong = false;
      if (title.indexOf(w) >= 0) { s += 6; isStrong = true; }
      else if (kws.some(function(k){ return k.indexOf(w) >= 0 || w.indexOf(k) >= 0; })) { s += 5; isStrong = true; }
      else if (hay.indexOf(w) >= 0) s += 1;
      if (isStrong) strong++;
    });
    return {s:s, strong:strong, n:ws.length};
  }
  function renderCase(c){
    var rows = c.steps.map(function(s,i){
      return '<div class="ask-step"><div class="ask-step-h">' + (i+1) + '. ' + esc(s.t) + '</div>' +
        '<div class="ask-entry"><div class="ask-dr"><span class="ask-lbl">Debit</span><span>' + esc(s.d) + '</span></div>' +
        '<div class="ask-cr"><span class="ask-lbl">Credit</span><span>' + esc(s.c) + '</span></div></div>' +
        (s.n ? '<div class="ask-note">' + esc(s.n) + '</div>' : '') + '</div>';
    }).join('');
    var apps = c.apps ? '<div class="ask-apps"><div class="ask-h">How to record it in your software</div>' +
      '<div class="ask-app"><b>Qioud</b><span>' + esc(c.apps.qioud) + '</span></div>' +
      '<div class="ask-app"><b>Daftara</b><span>' + esc(c.apps.daftara) + '</span></div>' +
      '<div class="ask-app"><b>QuickBooks</b><span>' + esc(c.apps.quickbooks) + '</span></div></div>' : '';
    var notes = (c.notes && c.notes.length) ? '<div class="ask-notes"><div class="ask-h">Watch out</div><ul>' +
      c.notes.map(function(n){ return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div>' : '';
    return '<div class="card ask-answer"><div class="ask-title">' + esc(c.title) + '</div>' +
      '<p class="ask-intro">' + esc(c.intro) + '</p>' + rows +
      '<div class="ask-why"><b>Why?</b> ' + esc(c.why) + '</div>' + apps + notes + '</div>';
  }

  function ask(q){
    var box = $('#askResult');
    loadKB().then(function(kb){
      var scored = kb.map(function(c){ return {c:c, s:score(q,c)}; }).sort(function(a,b){ return b.s.s - a.s.s; });
      var best = scored[0];
      var okMatch = best && best.s.s >= 6 && best.s.strong >= 1 && (best.s.strong / best.s.n) >= 0.5;
      if (!okMatch) {
        var near = scored.slice(0,3).filter(function(x){ return x.s.s > 0; });
        box.innerHTML = '<div class="card ask-none"><b>That case is not in the knowledge base.</b>' +
          '<p>The knowledge base holds ' + kb.length + ' specific cases, and the app answers only from those: no guessing. ' +
          (near.length ? 'Closest cases:' : 'See the full list of cases below.') + '</p>' +
          (near.length ? '<div class="ask-chips">' + near.map(function(x){ return '<button class="ask-chip" data-id="'+esc(x.c.id)+'">'+esc(x.c.title)+'</button>'; }).join('') + '</div>' : '') +
          '<div class="ask-chips">' + kb.map(function(c){ return '<button class="ask-chip" data-id="'+esc(c.id)+'">'+esc(c.title)+'</button>'; }).join('') + '</div></div>';
      } else {
        box.innerHTML = renderCase(best.c) +
          (scored[1] && scored[1].s.s >= 6 && scored[1].s.strong >= 1 ? '<div class="ask-more"><div class="ask-h">Related cases</div><div class="ask-chips">' +
            scored.slice(1,4).filter(function(x){return x.s.s>=6 && x.s.strong>=1;}).map(function(x){ return '<button class="ask-chip" data-id="'+esc(x.c.id)+'">'+esc(x.c.title)+'</button>'; }).join('') + '</div></div>' : '');
      }
      bindChips();
      box.scrollIntoView({behavior:'smooth', block:'start'});
    });
  }
  function showById(id){
    loadKB().then(function(kb){
      var c = kb.filter(function(x){ return x.id === id; })[0];
      if (c) { $('#askResult').innerHTML = renderCase(c); bindChips(); }
    });
  }
  function bindChips(){
    document.querySelectorAll('.ask-chip').forEach(function(b){ b.onclick = function(){ showById(b.dataset.id); }; });
  }

  function init(){
    var form = $('#askForm'); if (!form) return;
    var g = $('#goAsk'); if (g) g.onclick = function(){ if (typeof showView === 'function') showView('ask'); };
    form.onsubmit = function(e){ e.preventDefault(); var q = $('#askInput').value.trim(); if (!q) return; ask(q); };
    document.querySelectorAll('[data-ask]').forEach(function(b){ b.onclick = function(){ $('#askInput').value = b.dataset.ask; ask(b.dataset.ask); }; });
    loadKB().then(function(kb){
      $('#askCount').textContent = kb.length;
      $('#askChips').innerHTML = kb.map(function(c){ return '<button class="ask-chip" data-id="'+esc(c.id)+'">'+esc(c.title)+'</button>'; }).join('');
      bindChips();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

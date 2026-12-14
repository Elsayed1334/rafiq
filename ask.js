/* رفيق المحاسب — «سؤالك محاسبي» (قاعدة معرفة، مش ذكاء مفتوح) */
'use strict';
(function(){
  var KB = null, $ = function(s){ return document.querySelector(s); };
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }

  function loadKB(){
    if (KB) return Promise.resolve(KB);
    return fetch('data/kb.json').then(function(r){ return r.json(); }).then(function(d){ KB = d; return d; });
  }
  function norm(s){
    return String(s||'').toLowerCase()
      .replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u0652]/g,'')
      .replace(/[^\w\u0600-\u06FF\s]/g,' ').replace(/\s+/g,' ').trim();
  }
  function score(q, c){
    var nq = norm(q); if (!nq) return 0;
    var words = nq.split(' ').filter(function(w){ return w.length > 2; });
    var hay = norm(c.title + ' ' + (c.kws||[]).join(' ') + ' ' + c.intro + ' ' + c.steps.map(function(s){return s.t+' '+s.d+' '+s.c;}).join(' '));
    var sc = 0;
    words.forEach(function(w){
      if (norm(c.title).indexOf(w) >= 0) sc += 6;
      if ((c.kws||[]).some(function(k){ return norm(k).indexOf(w) >= 0 || w.indexOf(norm(k)) >= 0; })) sc += 5;
      if (hay.indexOf(w) >= 0) sc += 1;
    });
    return sc;
  }

  function renderCase(c){
    var rows = c.steps.map(function(s,i){
      return '<div class="ask-step"><div class="ask-step-h">' + (i+1) + '. ' + esc(s.t) + '</div>' +
        '<div class="ask-entry"><div class="ask-dr"><span class="ask-lbl">مدين</span><span>' + esc(s.d) + '</span></div>' +
        '<div class="ask-cr"><span class="ask-lbl">دائن</span><span>' + esc(s.c) + '</span></div></div>' +
        (s.n ? '<div class="ask-note">' + esc(s.n) + '</div>' : '') + '</div>';
    }).join('');
    var apps = c.apps ? '<div class="ask-apps"><div class="ask-h">إزاي تسجلها في البرامج</div>' +
      '<div class="ask-app"><b>قيود</b><span>' + esc(c.apps.qioud) + '</span></div>' +
      '<div class="ask-app"><b>دفترة</b><span>' + esc(c.apps.daftara) + '</span></div>' +
      '<div class="ask-app"><b>QuickBooks</b><span>' + esc(c.apps.quickbooks) + '</span></div></div>' : '';
    var notes = (c.notes && c.notes.length) ? '<div class="ask-notes"><div class="ask-h">خد بالك</div><ul>' +
      c.notes.map(function(n){ return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div>' : '';
    return '<div class="card ask-answer"><div class="ask-title">' + esc(c.title) + '</div>' +
      '<p class="ask-intro">' + esc(c.intro) + '</p>' + rows +
      '<div class="ask-why"><b>ليه كده؟</b> ' + esc(c.why) + '</div>' + apps + notes + '</div>';
  }

  function ask(q){
    var box = $('#askResult');
    loadKB().then(function(kb){
      var scored = kb.map(function(c){ return {c:c, s:score(q,c)}; }).sort(function(a,b){ return b.s - a.s; });
      var best = scored[0];
      if (!best || best.s < 5) {
        var near = scored.slice(0,3).filter(function(x){ return x.s > 0; });
        box.innerHTML = '<div class="card ask-none"><b>الحالة دي مش موجودة في قاعدة المعرفة.</b>' +
          '<p>القاعدة فيها ' + kb.length + ' حالة محددة، ومش بجاوب من غيرها — مفيش تخمين. ' +
          (near.length ? 'أقرب حالات موجودة:' : 'شوف قائمة الحالات كلها تحت.') + '</p>' +
          (near.length ? '<div class="ask-chips">' + near.map(function(x){ return '<button class="ask-chip" data-id="'+esc(x.c.id)+'">'+esc(x.c.title)+'</button>'; }).join('') + '</div>' : '') +
          '<div class="ask-chips">' + kb.map(function(c){ return '<button class="ask-chip" data-id="'+esc(c.id)+'">'+esc(c.title)+'</button>'; }).join('') + '</div></div>';
      } else {
        box.innerHTML = renderCase(best.c) +
          (scored[1] && scored[1].s >= 5 ? '<div class="ask-more"><div class="ask-h">حالات قريبة</div><div class="ask-chips">' +
            scored.slice(1,4).filter(function(x){return x.s>=5;}).map(function(x){ return '<button class="ask-chip" data-id="'+esc(x.c.id)+'">'+esc(x.c.title)+'</button>'; }).join('') + '</div></div>' : '');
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

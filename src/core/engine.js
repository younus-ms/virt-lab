/* ============================================================
   محرّك المختبر — Lab engine
   اللغة، التوجيه، بناء الفهرس، عرض المحطة، ووضع الفحص الذاتي.
   ============================================================ */
var VL = (function () {
  var S = { lang: 'ar', list: [], cur: null, params: {} };
  var CATS = [
    { id: 'a', ar: 'أساسيات المحاكاة الافتراضية', en: 'Virtualization basics' },
    { id: 'b', ar: 'المعالج وNUMA', en: 'CPU and NUMA' },
    { id: 'c', ar: 'الذاكرة والتخزين', en: 'Memory and storage' },
    { id: 'd', ar: 'عزل الحاويات', en: 'Container isolation' },
    { id: 'e', ar: 'الصور والطبقات', en: 'Images and layers' },
    { id: 'f', ar: 'الشبكات', en: 'Networking' },
    { id: 'g', ar: 'الأوركسترا', en: 'Orchestration' },
    { id: 'h', ar: 'البدء ودورة الحياة', en: 'Startup and lifecycle' },
    { id: 'i', ar: 'الأمان', en: 'Security' },
    { id: 'j', ar: 'الاقتصاد والمقارنة', en: 'Economics and comparison' }
  ];
  var ERR = [];
  window.addEventListener('error', function (e) { ERR.push(String(e.message)); });
  window.addEventListener('unhandledrejection', function (e) { ERR.push('rejection:' + String(e.reason)); });

  function T(o) { if (o == null) return ''; if (typeof o === 'string') return o; return o[S.lang] != null ? o[S.lang] : o.en; }
  function el(tag, cls, txt) { var d = document.createElement(tag); if (cls) d.className = cls; if (txt != null) d.textContent = txt; return d; }
  function storeLang(v) { try { localStorage.setItem('vl.lang', v); } catch (e) {} }
  function readLang() { try { return localStorage.getItem('vl.lang'); } catch (e) { return null; } }
  function num(x, d) {
    if (!isFinite(x)) return '—';
    var dd = d == null ? 1 : d;
    var s = Math.abs(x) >= 1000 ? x.toLocaleString('en-US', { maximumFractionDigits: dd }) : x.toFixed(dd);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s;
  }
  function cat(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return CATS[0]; }

  /* ---- تسجيل المحطات ---- */
  function add(st) { S.list.push(st); }
  function sortList() { S.list.sort(function (a, b) { return a.id - b.id; }); }

  /* ---- عناصر مشتركة ---- */
  function chip(txt, cls) { var c = el('span', 'chip ' + (cls || ''), txt); return c; }
  /* يعزل النسب المئوية في اتجاه LTR حتى لا تسبق علامة % الرقم في النص العربي */
  function pText(txt) {
    var re = /(\d[\d.,]*\s?%)/g, last = 0, m, frag = document.createDocumentFragment();
    while ((m = re.exec(txt))) {
      if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
      frag.appendChild(el('span', 'ltr', m[1].replace(/\s+/g, '')));
      last = m.index + m[1].length;
    }
    if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
    return frag;
  }
  function ltr(txt, cls) { var s = el('span', 'ltr ' + (cls || '')); s.dir = 'ltr'; s.textContent = txt; return s; }

  function header() {
    var h = el('header', 'top');
    var brand = el('div', 'brand');
    var b1 = el('span', 'logo', '◧');
    var b2 = el('div');
    b2.appendChild(el('div', 'ttl', S.lang === 'ar' ? 'مختبر المحاكاة الافتراضية والحاويات' : 'Virtualization & Containers Lab'));
    b2.appendChild(el('div', 'sub', S.lang === 'ar' ? '100 محطة تفاعلية — كل رقم محسوب من معادلته' : '100 interactive stations — every number computed from its equation'));
    brand.appendChild(b1); brand.appendChild(b2);
    h.appendChild(brand);
    var right = el('div', 'hright');
    var tgl = el('button', 'langbtn', S.lang === 'ar' ? 'English' : 'عربي');
    tgl.onclick = function () { setLang(S.lang === 'ar' ? 'en' : 'ar'); };
    right.appendChild(tgl);
    h.appendChild(right);
    return h;
  }

  /* ---- الفهرس ---- */
  function renderIndex(q, catId) {
    var app = document.getElementById('app');
    app.innerHTML = '';
    app.appendChild(header());
    var wrap = el('div', 'wrap');
    var hero = el('div', 'hero');
    var counter = el('div', 'counter');
    var cb = el('b', null, '100/100'); cb.dir = 'ltr';
    counter.appendChild(cb);
    counter.appendChild(el('span', null, S.lang === 'ar' ? 'محطة' : 'stations'));
    hero.appendChild(counter);
    var box = el('div', 'herotext');
    box.appendChild(el('h1', null, S.lang === 'ar' ? 'المحاكاة الافتراضية والحاويات، من المعادلة إلى الرسم' : 'Virtualization and containers, from equation to drawing'));
    box.appendChild(el('p', null, S.lang === 'ar'
      ? 'كل محطة: أدوات تحكم، رقم محسوب، رسم من نفس الأرقام، المعادلة مكتوبة، وما تم تبسيطه، والخلاصة، والمصدر.'
      : 'Every station: controls, a computed number, a drawing built from the same numbers, the equation written out, what is simplified, the takeaway and the source.'));
    hero.appendChild(box);
    wrap.appendChild(hero);

    var bar = el('div', 'toolbar');
    var inp = document.createElement('input');
    inp.type = 'search'; inp.className = 'search';
    inp.placeholder = S.lang === 'ar' ? 'ابحث في المحطات…' : 'Search stations…';
    inp.value = q || '';
    inp.oninput = function () { renderIndex(inp.value, catId); var f = document.querySelector('.search'); if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); } };
    bar.appendChild(inp);
    var chips = el('div', 'chips');
    var all = chip(S.lang === 'ar' ? 'الكل' : 'All', catId ? '' : 'on');
    all.onclick = function () { renderIndex(inp.value, null); };
    chips.appendChild(all);
    CATS.forEach(function (c) {
      var ch = chip(T(c), catId === c.id ? 'on' : '');
      ch.onclick = function () { renderIndex(inp.value, c.id); };
      chips.appendChild(ch);
    });
    bar.appendChild(chips);
    wrap.appendChild(bar);

    var groups = {};
    S.list.forEach(function (st) {
      var hit = !q || (T(st.t) + ' ' + T(st.idea) + ' ' + st.id).toLowerCase().indexOf(q.toLowerCase()) >= 0;
      if (!hit) return;
      if (catId && st.cat !== catId) return;
      (groups[st.cat] = groups[st.cat] || []).push(st);
    });
    CATS.forEach(function (c) {
      var g = groups[c.id];
      if (!g || !g.length) return;
      var sec = el('section', 'cat');
      var hd = el('div', 'cathd');
      hd.appendChild(el('h2', null, T(c)));
      hd.appendChild(el('span', 'catn', String(g.length)));
      sec.appendChild(hd);
      var grid = el('div', 'grid');
      g.forEach(function (st) {
        var card = el('a', 'card');
        card.href = '#s' + st.id;
        var top = el('div', 'cardtop');
        top.appendChild(el('span', 'cnum', String(st.id).padStart(3, '0')));
        top.appendChild(el('span', 'cpill', T(cat(st.cat))));
        card.appendChild(top);
        card.appendChild(el('div', 'ctitle', T(st.t)));
        var metric;
        try { metric = st.calc(defaults(st))[0]; } catch (e) { metric = null; }
        if (metric) {
          var m = el('div', 'cmetric');
          m.appendChild(el('span', 'mlabel', T(metric.l)));
          var mv = el('span', 'mval');
          mv.appendChild(ltr(metric.v + (metric.u ? ' ' + metric.u : '')));
          m.appendChild(mv);
          card.appendChild(m);
        }
        grid.appendChild(card);
      });
      sec.appendChild(grid);
      wrap.appendChild(sec);
    });
    app.appendChild(wrap);
    app.appendChild(footer());
  }

  function footer() {
    var f = el('footer', 'bot');
    f.appendChild(el('span', null, S.lang === 'ar' ? 'ملف واحد، بدون إنترنت. الأرقام تُحسب عند العرض.' : 'One file, offline. Numbers are computed at render time.'));
    return f;
  }

  function defaults(st) {
    var p = {};
    (st.ctl || []).forEach(function (c) { p[c.k] = c.def; });
    return p;
  }

  /* ---- المحطة ---- */
  function renderStation(id) {
    var st = null;
    for (var i = 0; i < S.list.length; i++) if (S.list[i].id === id) st = S.list[i];
    if (!st) { location.hash = ''; return; }
    S.cur = st; S.params = defaults(st);
    var app = document.getElementById('app');
    app.innerHTML = '';
    app.appendChild(header());
    var wrap = el('div', 'wrap station');
    var nav = el('div', 'snav');
    var back = el('a', 'back', S.lang === 'ar' ? '→ الفهرس' : '→ Index');
    back.href = '#';
    nav.appendChild(back);
    var pid = st.id > 1 ? st.id - 1 : 1;
    var prev = el('a', 'pnav', String(pid).padStart(3, '0'));
    prev.title = S.lang === 'ar' ? 'السابق' : 'Previous';
    prev.href = '#s' + pid;
    var nid = st.id < 100 ? st.id + 1 : 100;
    var next = el('a', 'pnav', String(nid).padStart(3, '0'));
    next.title = S.lang === 'ar' ? 'التالي' : 'Next';
    next.href = '#s' + (st.id < 100 ? st.id + 1 : 100);
    nav.appendChild(prev); nav.appendChild(next);
    wrap.appendChild(nav);

    var head = el('div', 'shead');
    var meta = el('div', 'smeta');
    meta.appendChild(el('span', 'snum', String(st.id).padStart(3, '0')));
    meta.appendChild(chip(T(cat(st.cat)), 'catc'));
    head.appendChild(meta);
    head.appendChild(el('h1', null, T(st.t)));
    wrap.appendChild(head);

    var stage = el('div', 'stage');
    var cv = document.createElement('canvas');
    cv.className = 'canvas';
    cv.width = 1000; cv.height = 400;
    stage.appendChild(cv);
    wrap.appendChild(stage);
    var g = VL.draw.make(cv, S.lang);

    var tiles = el('div', 'tiles');
    wrap.appendChild(tiles);

    var ctrls = el('div', 'controls');
    wrap.appendChild(ctrls);

    var grid = el('div', 'notes');
    function note(title, body, cls) {
      var d = el('div', 'note ' + (cls || ''));
      d.appendChild(el('h3', null, title));
      if (typeof body === 'string') d.appendChild(el('p', null, body));
      else d.appendChild(body);
      return d;
    }
    grid.appendChild(note(S.lang === 'ar' ? 'الفكرة' : 'The idea', T(st.idea)));
    var pl = st.plain && (st.plain[S.lang] || st.plain.en);
    if (pl) {
      var pd = document.createElement('details');
      pd.className = 'note plainn';
      var sm = el('summary', 'psum');
      sm.appendChild(el('span', 'psumt', S.lang === 'ar' ? 'شرح مبسط' : 'Plain explanation'));
      sm.appendChild(el('span', 'psumn', S.lang === 'ar' ? 'بكلام عادي لمن لا خلفية تقنية عنده' : 'in plain words, for a reader with no technical background'));
      pd.appendChild(sm);
      var pb = el('div', 'pbody');
      (pl.p || []).forEach(function (txt) { var pe = el('p'); pe.appendChild(pText(txt)); pb.appendChild(pe); });
      if (pl.why) { var we = el('p', 'pwhy'); we.appendChild(pText(pl.why)); pb.appendChild(we); }
      pd.appendChild(pb);
      grid.appendChild(pd);
    }
    var eqd = el('div', 'eqbox');
    eqd.dir = 'ltr';
    eqd.appendChild(ltr(st.eq, 'eq'));
    grid.appendChild(note(S.lang === 'ar' ? 'المعادلة' : 'The equation', eqd, 'eqn'));
    grid.appendChild(note(S.lang === 'ar' ? 'ما تم تبسيطه هنا' : 'What is simplified here', T(st.simp), 'simp'));
    grid.appendChild(note(S.lang === 'ar' ? 'الخلاصة' : 'Takeaway', T(st.take), 'take'));
    var srcd = el('div', 'srcbox');
    srcd.dir = 'ltr';
    srcd.appendChild(ltr(st.src, 'src'));
    grid.appendChild(note(S.lang === 'ar' ? 'المصدر' : 'Source', srcd, 'srcc'));
    wrap.appendChild(grid);
    app.appendChild(wrap);
    app.appendChild(footer());

    (st.ctl || []).forEach(function (c) {
      var row = el('div', 'ctl');
      var lab = el('label', 'clab');
      lab.appendChild(el('span', 'cname', T(c.l)));
      var out = el('span', 'cval');
      out.appendChild(ltr(String(S.params[c.k]) + (c.u ? ' ' + c.u : '')));
      lab.appendChild(out);
      row.appendChild(lab);
      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = c.min; inp.max = c.max; inp.step = c.step; inp.value = S.params[c.k];
      inp.dir = 'ltr';
      inp.oninput = function () {
        S.params[c.k] = parseFloat(inp.value);
        out.innerHTML = '';
        out.appendChild(ltr(String(S.params[c.k]) + (c.u ? ' ' + c.u : '')));
        paint();
      };
      row.appendChild(inp);
      ctrls.appendChild(row);
    });

    function paint() {
      var res;
      try { res = st.calc(S.params); } catch (e) { ERR.push('calc s' + st.id + ': ' + e.message); res = [{ l: { ar: 'خطأ', en: 'error' }, v: '—' }]; }
      tiles.innerHTML = '';
      res.forEach(function (t) {
        var d = el('div', 'tile');
        d.appendChild(el('div', 'tlab', T(t.l)));
        var v = el('div', 'tval');
        v.appendChild(ltr(t.v));
        if (t.u) v.appendChild(el('span', 'tunit', t.u));
        d.appendChild(v);
        tiles.appendChild(d);
      });
      try { g.clear(); st.draw(g, S.params, res, g.w, g.h, S.lang); } catch (e) { ERR.push('draw s' + st.id + ': ' + e.message); }
    }
    paint();
    window.scrollTo(0, 0);
  }

  function route() {
    var h = location.hash.replace('#', '');
    var m = /^s(\d{1,3})$/.exec(h);
    if (m) renderStation(parseInt(m[1], 10));
    else renderIndex('', null);
  }

  function setLang(l) {
    S.lang = l; storeLang(l);
    var u = new URL(location.href); u.searchParams.set('lang', l);
    history.replaceState(null, '', u.pathname + u.search + location.hash);
    document.documentElement.lang = l === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    route();
  }

  function boot() {
    var qs = new URLSearchParams(location.search);
    var forced = qs.get('lang');
    if (forced === 'ar' || forced === 'en') S.lang = forced;
    else S.lang = readLang() === 'en' ? 'en' : 'ar';
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    sortList();
    window.addEventListener('hashchange', route);
    route();
    if (qs.get('selftest') === '1') selftest();
    if (qs.get('sheet') === '1') sheet();
  }

  /* ---- لقطة كل الرسومات في صفحة واحدة ---- */
  function sheet() {
    var app = document.getElementById('app');
    app.innerHTML = '';
    var w = el('div', 'sheet');
    S.list.forEach(function (st) {
      var box = el('div', 'sbox');
      box.appendChild(el('div', 'sbt', String(st.id) + ' · ' + T(st.t)));
      var cv = document.createElement('canvas');
      cv.width = 460; cv.height = 220;
      box.appendChild(cv);
      w.appendChild(box);
      var g = VL.draw.make(cv, S.lang, 460, 220);
      var p = defaults(st);
      try { st.draw(g, p, st.calc(p), 460, 220, S.lang); } catch (e) { ERR.push('sheet s' + st.id + ': ' + e.message); }
    });
    app.appendChild(w);
  }

  /* ---- الفحص الذاتي ---- */
  function selftest() {
    var out = { total: 0, langs: {}, errors: ERR.slice(), fails: [] };
    var cv = document.createElement('canvas'); cv.width = 900; cv.height = 420;
    var host = document.createElement('div');
    host.style.cssText = 'position:fixed;left:-9999px;top:0;width:900px';
    host.appendChild(cv); document.body.appendChild(host);
    ['ar', 'en'].forEach(function (lg) {
      S.lang = lg; document.documentElement.lang = lg; document.documentElement.dir = lg === 'ar' ? 'rtl' : 'ltr';
      var g = VL.draw.make(cv, lg);
      S.list.forEach(function (st) {
        out.total++;
        var p = defaults(st);
        var tiles;
        try { tiles = st.calc(p); } catch (e) { out.fails.push('s' + st.id + '/' + lg + ' calc ' + e.message); return; }
        tiles.forEach(function (t, i) {
          if (t.v == null || t.v === '' || /NaN|undefined|Infinity/.test(String(t.v))) out.fails.push('s' + st.id + '/' + lg + ' tile' + i + '=' + t.v);
          var lab = t.l && (t.l[lg] || t.l.en);
          if (!lab) out.fails.push('s' + st.id + '/' + lg + ' tile' + i + ' label missing');
        });
        try { g.clear(); st.draw(g, p, tiles, g.w, g.h, lg); } catch (e) { out.fails.push('s' + st.id + '/' + lg + ' draw ' + e.message); return; }
        var ctx = cv.getContext('2d');
        var d = ctx.getImageData(0, 0, cv.width, cv.height).data;
        var n = 0, first = [d[0], d[1], d[2]];
        for (var i = 0; i < d.length; i += 4 * 37) {
          if (Math.abs(d[i] - first[0]) + Math.abs(d[i + 1] - first[1]) + Math.abs(d[i + 2] - first[2]) > 18) n++;
        }
        if (n < 40) out.fails.push('s' + st.id + '/' + lg + ' canvas blank (' + n + ')');
        // فحص تسرّب اللغة: العربية يجب أن تحتوي حروفًا عربية، والإنجليزية يجب ألا تحتوي
        var arTxt = T(st.t) + ' ' + T(st.idea) + ' ' + T(st.take);
        if (lg === 'en' && /[\u0600-\u06FF]/.test(arTxt)) out.fails.push('s' + st.id + '/en arabic leak in text');
        if (lg === 'ar' && !/[\u0600-\u06FF]/.test(arTxt)) out.fails.push('s' + st.id + '/ar no arabic');
      });
    });
    out.pass = out.fails.length === 0 && ERR.length === 0;
    var pre = document.createElement('pre');
    pre.id = 'selftest';
    pre.textContent = JSON.stringify(out);
    document.body.appendChild(pre);
    document.title = (out.pass ? 'SELFTEST-PASS ' : 'SELFTEST-FAIL ') + out.total;
  }

  return { add: add, boot: boot, T: T, num: num, CATS: CATS, S: S, setLang: setLang };
})();

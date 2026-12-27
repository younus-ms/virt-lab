/* ============================================================
   مكتبة الرسم — كل رسم يُبنى من أرقام المحطة نفسها.
   قاعدة الاتجاه: في العربية تُوضع التسمية على اليمين وينمو الشريط
   يسارًا، والأرقام تُرسم في نداء LTR منفصل حتى لا يعيد المتصفح
   ترتيبها. في الإنجليزية كل شيء من اليسار.
   ============================================================ */
VL.draw = (function () {
  var PAL = {
    bg: '#0b0f14', panel: '#111823', ink: '#e6edf3', dim: '#8b98a9', line: '#243044',
    a: '#58a6ff', b: '#3fb950', c: '#d29922', d: '#f85149', e: '#bc8cff', f: '#39c5cf', g: '#ff9bce'
  };
  function defFmt(v) {
    var a = Math.abs(v);
    if (a >= 1000) return v.toLocaleString('en-US', { maximumFractionDigits: 0 });
    if (a >= 10) return String(Math.round(v * 10) / 10);
    if (a >= 1) return String(Math.round(v * 100) / 100);
    return String(Math.round(v * 1000) / 1000);
  }
  function make(cv, lang, W, H) {
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = W || 1000, h = H || 400;
    var rtl = lang === 'ar';
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cv.style.width = '100%'; cv.style.height = 'auto';
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var g = {
      ctx: ctx, w: w, h: h, lang: lang, P: PAL, rtl: rtl,
      clear: function () {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = PAL.bg; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(36,48,68,0.55)'; ctx.lineWidth = 1;
        for (var x = 40; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); ctx.stroke(); }
        for (var y = 40; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); ctx.stroke(); }
        ctx.strokeStyle = PAL.line; ctx.strokeRect(.5, .5, w - 1, h - 1);
      },
      ar: function (s, x, y, o) {
        o = o || {};
        ctx.save();
        ctx.direction = 'rtl'; ctx.textAlign = o.align || 'right'; ctx.textBaseline = o.base || 'middle';
        ctx.font = (o.bold ? '700 ' : '') + (o.size || 14) + 'px "Noto Sans Arabic","Segoe UI",sans-serif';
        ctx.fillStyle = o.color || PAL.ink;
        ctx.fillText(s, x, y);
        ctx.restore();
      },
      ltr: function (s, x, y, o) {
        o = o || {};
        ctx.save();
        ctx.direction = 'ltr'; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
        ctx.font = (o.bold ? '700 ' : '') + (o.size || 14) + 'px ' + (o.mono ? '"DejaVu Sans Mono",monospace' : '"Noto Sans","Segoe UI",sans-serif');
        ctx.fillStyle = o.color || PAL.ink;
        ctx.fillText(s, x, y);
        ctx.restore();
      },
      /* نص حسب اللغة: عربي أو لاتيني */
      tx: function (s, x, y, o) { if (rtl) this.ar(s, x, y, o); else this.ltr(s, x, y, o); },
      lab: function (o, x, y, opts) { this.tx(o[lang] || o.en, x, y, opts); },
      caption: function (o) { this.tx(o[lang] || o.en, rtl ? w - 18 : 18, h - 18, { size: 12, color: PAL.dim, align: rtl ? 'right' : 'left' }); },
      round: function (x, y, pw, ph, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y); ctx.lineTo(x + pw - r, y); ctx.quadraticCurveTo(x + pw, y, x + pw, y + r);
        ctx.lineTo(x + pw, y + ph - r); ctx.quadraticCurveTo(x + pw, y + ph, x + pw - r, y + ph);
        ctx.lineTo(x + r, y + ph); ctx.quadraticCurveTo(x, y + ph, x, y + ph - r);
        ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
      },
      /* أعمدة أفقية: التسمية على جهة البداية، والشريط ينمو في اتجاه القراءة */
      bars: function (items, o) {
        o = o || {};
        var pad = o.pad || 60, labW = o.labW || 210;
        var trackL = rtl ? pad : labW, trackR = rtl ? w - labW : w - pad;
        var rowH = o.rowH || Math.min(52, (h - 90) / Math.max(1, items.length));
        var top = o.y || Math.max(44, (h - rowH * items.length) / 2);
        var max = o.max || Math.max.apply(null, items.map(function (i) { return Math.abs(i.v); })) || 1;
        items.forEach(function (it, i) {
          var y = top + i * rowH, cy = y + rowH / 2;
          if (rtl) g.tx(it.label[lang] || it.label.en, w - labW + 14, cy, { size: 13, color: PAL.ink, align: 'left' });
          else g.tx(it.label[lang] || it.label.en, labW - 14, cy, { size: 13, color: PAL.ink, align: 'right' });
          ctx.fillStyle = 'rgba(36,48,68,0.75)';
          g.round(trackL, y + rowH * 0.24, trackR - trackL, rowH * 0.52, 4); ctx.fill();
          var wpx = (trackR - trackL) * Math.max(0.006, Math.abs(it.v) / max);
          ctx.fillStyle = it.color || PAL.a;
          var bx = rtl ? trackR - wpx : trackL;
          g.round(bx, y + rowH * 0.24, wpx, rowH * 0.52, 4); ctx.fill();
          var txt = it.text != null ? it.text : String(it.v);
          if (rtl) g.ltr(txt, trackR - wpx - 8, cy, { size: 12, color: PAL.ink, bold: true, align: 'right' });
          else g.ltr(txt, trackL + wpx + 8, cy, { size: 12, color: PAL.ink, bold: true, align: 'left' });
        });
      },
      /* شريط مكدّس */
      stack: function (segs, o) {
        o = o || {};
        var x = o.x || (rtl ? 70 : 70), sw = o.w || (w - 140), sh = o.h || 56;
        var y = o.y || Math.max(50, (h - sh - 70) / 2);
        var tot = segs.reduce(function (s, k) { return s + Math.max(0, k.v); }, 0) || 1;
        var cx = rtl ? x + sw : x;
        segs.forEach(function (k) {
          var kw = sw * Math.max(0, k.v) / tot;
          var sx = rtl ? cx - kw : cx;
          ctx.fillStyle = k.color || PAL.a; ctx.fillRect(sx, y, Math.max(1, kw), sh);
          ctx.strokeStyle = PAL.bg; ctx.lineWidth = 2; ctx.strokeRect(sx, y, Math.max(1, kw), sh);
          if (kw > 52) g.ltr(k.text != null ? k.text : '', sx + kw / 2, y + sh / 2, { size: 12, align: 'center', color: '#0b0f14', bold: true });
          cx += rtl ? -kw : kw;
        });
        var ly = y + sh + 30, perRow = rtl ? 3 : 3;
        segs.forEach(function (k, i) {
          var row = Math.floor(i / perRow), col = i % perRow;
          var lx = rtl ? x + sw - col * 240 : x + col * 240;
          ctx.fillStyle = k.color || PAL.a; ctx.fillRect(lx - (rtl ? 12 : 0), ly + row * 24 - 6, 12, 12);
          if (rtl) g.tx(k.label[lang] || k.label.en, lx - 18, ly + row * 24, { size: 12, color: PAL.ink, align: 'right' });
          else g.tx(k.label[lang] || k.label.en, lx + 18, ly + row * 24, { size: 12, color: PAL.ink, align: 'left' });
        });
      },
      /* مسارات زمنية */
      lanes: function (rows, o) {
        o = o || {};
        var labW = o.labW || 170, pad = 40;
        var x0 = rtl ? pad : labW, x1 = rtl ? w - labW : w - pad;
        var rowH = o.rowH || Math.min(60, (h - 100) / Math.max(1, rows.length));
        var top = o.y || Math.max(44, (h - rowH * rows.length) / 2);
        var max = 0;
        rows.forEach(function (r) { var s = r.segs.reduce(function (a, b) { return a + b.v; }, 0); if (s > max) max = s; });
        max = max || 1;
        rows.forEach(function (r, i) {
          var y = top + i * rowH, cy = y + rowH / 2;
          if (rtl) g.tx(r.name[lang] || r.name.en, w - labW + 12, cy, { size: 12, color: PAL.ink, align: 'left' });
          else g.tx(r.name[lang] || r.name.en, labW - 12, cy, { size: 12, color: PAL.ink, align: 'right' });
          var cx = rtl ? x1 : x0, total = 0;
          r.segs.forEach(function (s) { total += s.v; });
          r.segs.forEach(function (s) {
            var sw = (x1 - x0) * s.v / max;
            var sx = rtl ? cx - sw : cx;
            ctx.fillStyle = s.color || PAL.a; ctx.fillRect(sx, y + rowH * 0.2, Math.max(1, sw), rowH * 0.48);
            if (sw > 56) g.ltr(s.text || '', sx + sw / 2, cy, { size: 11, align: 'center', color: '#0b0f14', bold: true });
            cx += rtl ? -sw : sw;
          });
          if (o.fmt) {
            var tt = o.fmt(total);
            if (rtl) g.ltr(tt, pad - 8, cy, { size: 11, color: PAL.dim, align: 'right' });
            else g.ltr(tt, x1 + 6, cy, { size: 11, color: PAL.dim });
          }
        });
      },
      /* صناديق معمارية */
      boxes: function (nodes, edges, o) {
        o = o || {};
        var bw = o.bw || 150, bh = o.bh || 54;
        nodes.forEach(function (n) {
          var x = n.x * w - bw / 2, y = n.y * h - bh / 2;
          n._r = [x, y, bw, bh];
          ctx.fillStyle = n.color ? n.color : 'rgba(88,166,255,0.12)';
          ctx.strokeStyle = n.border || PAL.a; ctx.lineWidth = 1.5;
          g.round(x, y, bw, bh, 8); ctx.fill(); ctx.stroke();
          g.tx(n.label[lang] || n.label.en, x + bw / 2, y + bh / 2 - (n.v ? 8 : 0), { size: 12, align: 'center', color: PAL.ink });
          if (n.v) g.ltr(n.v, x + bw / 2, y + bh / 2 + 12, { size: 11, align: 'center', color: PAL.dim });
        });
        (edges || []).forEach(function (e) {
          var A = nodes[e[0]]._r, B = nodes[e[1]]._r;
          var ax = A[0] + A[2] / 2, ay = A[1] + A[3] / 2, bx = B[0] + B[2] / 2, by = B[1] + B[3] / 2;
          var dx = bx - ax, dy = by - ay;
          ctx.strokeStyle = e[2] ? PAL.dim : PAL.line; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(ax + dx * 0.3, ay + dy * 0.3); ctx.lineTo(bx - dx * 0.3, by - dy * 0.3); ctx.stroke();
          if (e[2]) g.tx(e[2][lang] || e[2].en, (ax + bx) / 2, (ay + by) / 2 - 10, { size: 10, color: PAL.dim, align: 'center' });
        });
      },
      /* منحنى دالة فوق محاور: المحور الأفقي رقمي ويبقى من اليسار دائمًا */
      plot: function (fn, o) {
        o = o || {};
        var x0 = o.x || 80, y0 = o.y || 54, pw = o.w || (w - 160), ph = o.h || (h - 140);
        var xmin = o.xmin || 0, xmax = o.xmax || 1, ymax = o.ymax || 1, ymin = o.ymin || 0;
        ctx.strokeStyle = PAL.line; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + ph); ctx.lineTo(x0 + pw, y0 + ph); ctx.stroke();
        for (var i = 0; i <= 4; i++) {
          var gy = y0 + ph - ph * i / 4, vv = ymin + (ymax - ymin) * i / 4;
          ctx.strokeStyle = 'rgba(36,48,68,0.7)'; ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(x0 + pw, gy); ctx.stroke();
          g.ltr(o.yfmt ? o.yfmt(vv) : defFmt(vv), x0 - 8, gy, { size: 11, align: 'right', color: PAL.dim });
        }
        for (var j = 0; j <= 4; j++) {
          var gx = x0 + pw * j / 4, xv = xmin + (xmax - xmin) * j / 4;
          g.ltr(o.xfmt ? o.xfmt(xv) : defFmt(xv), gx, y0 + ph + 14, { size: 11, align: 'center', color: PAL.dim });
        }
        ctx.strokeStyle = o.color || PAL.b; ctx.lineWidth = 2.4; ctx.beginPath();
        var first = true;
        for (var s = 0; s <= 200; s++) {
          var xx = xmin + (xmax - xmin) * s / 200, yy = fn(xx);
          if (!isFinite(yy)) { first = true; continue; }
          var px = x0 + pw * (xx - xmin) / (xmax - xmin);
          var py = y0 + ph - ph * (Math.max(ymin, Math.min(ymax, yy)) - ymin) / (ymax - ymin);
          if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
        }
        ctx.stroke();
        if (o.mark) {
          var mx = x0 + pw * (o.mark.x - xmin) / (xmax - xmin);
          var my = y0 + ph - ph * (Math.max(ymin, Math.min(ymax, o.mark.y)) - ymin) / (ymax - ymin);
          ctx.fillStyle = o.markColor || PAL.c; ctx.beginPath(); ctx.arc(mx, my, 5, 0, 6.29); ctx.fill();
          if (o.mark.label) g.ltr(o.mark.label, mx + 10, my - 14, { size: 11, color: o.markColor || PAL.c, bold: true });
        }
        if (o.xlab) g.tx(o.xlab[lang] || o.xlab.en, x0 + pw / 2, y0 + ph + 32, { size: 12, align: 'center', color: PAL.dim });
        if (o.ylab) g.tx(o.ylab[lang] || o.ylab.en, rtl ? x0 + pw : x0, y0 - 16, { size: 12, align: rtl ? 'right' : 'left', color: PAL.dim });
      },
      legend: function (items, x, y) {
        items.forEach(function (it, i) {
          ctx.fillStyle = it.color || PAL.a; ctx.fillRect(x, y + i * 22 - 6, 12, 12);
          g.tx(it.label[lang] || it.label.en, x + 18, y + i * 22, { size: 12, align: 'left', color: PAL.ink });
        });
      },
      big: function (txt, sub, x, y, color) {
        g.ltr(txt, x, y, { size: 28, bold: true, color: color || PAL.ink, align: 'center' });
        if (sub) g.tx(sub[lang] || sub.en, x, y + 24, { size: 12, align: 'center', color: PAL.dim });
      }
    };
    return g;
  }
  return { make: make, PAL: PAL };
})();

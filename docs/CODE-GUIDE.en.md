# Code guide — Virtualization & Containers Lab

## Tree

```
virt-lab/
  build.mjs              inlines everything into dist/virt-lab.html
  src/
    template.html        shell with /*__CSS__*/ and /*__JS__*/ slots
    styles.css           all styling
    core/engine.js       language, routing, index, station view, self-test
    core/draw.js         drawing library (bars, stack, lanes, boxes, plot)
    stations/s001.js ... s100.js   one file per station
  dist/virt-lab.html     the offline single-file output
  docs/                  this guide, the Arabic guide, station list
  SOURCES.md             per station: equation, simplification, source
```

## Station contract

Each station file exports one object:

```js
export default {
  id: 42, cat: 'e',
  t:     {ar:'…', en:'…'},          // title
  idea:  {ar:'…', en:'…'},          // the idea in two lines
  eq:    'size = sum(layer_i)',     // equation as displayed, LTR
  simp:  {ar:'…', en:'…'},          // what is simplified here
  take:  {ar:'…', en:'…'},          // takeaway
  plain: {ar:{p:['…','…','…'], why:'…'}, en:{p:['…','…','…'], why:'…'}},
                                    // collapsed plain-language explanation
  src:   'RFC 7348, VXLAN',         // source
  ctl:   [C('n','عدد الطبقات','Layers',1,30,1,8)],
  calc:  function(p){ … return [{l:{ar,en}, v:'12.5', u:'%', n:12.5}, …]; },
  draw:  function(g,p,t,W,H,lang){ … }
};
```

- `p` holds control values, `t` the tiles `calc` returned, and `n` is the raw number for drawing.
- `plain` renders as a collapsed «شرح مبسط» / Plain explanation right after the idea: three to four short paragraphs for a reader with no technical background, one concrete everyday analogy, one paragraph walking through the numbers from that station own formula, and `why` as the closing line on why it matters outside the classroom. Arabic stays at 150 words or more. It is additive text: it never changes a number, formula or drawing.
- `calc` returns two to four tiles. The first tile also appears on the index card, so its label must describe its own number.
- `draw` uses the same numbers: `t[i].n`, or the same formula over `p`.

## Drawing library

`g.clear()` paints the background and grid. Then:

- `g.bars(items, opts)` horizontal bars, each `{label:{ar,en}, v, text, color}`. In Arabic the label sits right and the bar grows left.
- `g.stack(segs, opts)` stacked bar with a legend underneath.
- `g.lanes(rows, opts)` timelines, each row `{name, segs:[{v,text,color}]}`.
- `g.boxes(nodes, edges)` boxes at fractional coordinates with connectors.
- `g.plot(fn, opts)` a curve over numeric axes, with an optional `mark`.
- `g.big(txt, sub, x, y, color)` a large centred figure.
- `g.tx / g.ar / g.ltr` for text: language-aware, RTL, and LTR.

## Direction rule

1. Never put a number or a Latin formula inside a single Arabic string. Draw the Arabic text in one call and the number with `g.ltr` in another.
2. In the DOM, every number sits in `<span class="ltr" dir="ltr">`, and equations sit in a `dir="ltr"` box.
3. In drawings, `bars`, `lanes` and `stack` know the language and flip the growth direction themselves. Do not mirror coordinates by hand.
4. Look at both languages: Arabic carries a lot of Latin, and English must contain no Arabic at all.

## Adding a station

1. Copy a nearby station file and change `id`, `cat` and every text.
2. Write `eq` first, then `calc` with no hard-coded `v`, then `draw` from the same numbers.
3. In `simp`, state what you actually dropped; in `src`, give a reference you can check.
4. `node build.mjs`, then open `dist/virt-lab.html?selftest=1`.

## Self-test

`?selftest=1` walks 100 stations in two languages (200 renders), collects console errors, checks that every tile is filled and free of NaN, that every canvas has actually painted pixels, and that English text contains no Arabic. It writes the result to `<pre id="selftest">` and to the page title.

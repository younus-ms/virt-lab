export default {
  id: 22, cat: 'c',
  t: {ar: "سلسلة اللقطات وعمق القراءة", en: "Snapshot chains and read depth"},
  idea: {ar: "كل لقطة تضيف قرصًا فرعيًا فوق الأصل. القراءة تبدأ من أحدث فرق وتنزل حتى تجد الكتلة، فيطول المسار مع كل لقطة.", en: "Each snapshot adds a delta disk above its parent. A read starts at the newest delta and walks down until the block is found, so the path grows with every snapshot."},
  plain: {
    ar: {p: [
      "اللقطة (snapshot) مش نسخة كاملة من القرص، هي صورة للحظة معينة بتتحفظ عشان ترجع لها. الطريقة الشائعة إن كل لقطة بتعمل قرص جديد فوق القرص اللي قبلها، وأي تعديل بعد اللقطة بيتكتب في القرص الجديد. لما تيجي تقرا كتلة، النظام بيبدأ من أحدث قرص وينزل قرص ورا قرص لحد ما يلاقي الكتلة اللي عايزها. الطبقة هنا هي القرص الواحد في السلسلة، والعمق هو عدد الطبقات اللي ممكن يعدي عليها القراءة.",
      "خدها بأرشيف ورق على مكتب: كل تعديل بتعمله بتحطه في ورقة جديدة فوق الكومة، ومفيش حد بيرتب. عايز تقرا الصفحة الأصلية؟ لازم تقلب الورق من الأول لتحت لحد ما تلاقيها. ورقتين مش مشكلة، تمانية بقوا مشوار.",
      "الأرقام: 8 لقطات زائد القرص الأصلي = 9 طبقات، وده الرقم الأول على الشاشة. زمن قراءة الكتلة = 9 × 0.4 مللي ثانية = 3.6 مللي ثانية، وده الرقم التاني. مقابل قرص واحد من غير لقطات = 3.6 ÷ 0.4 = 9 مرات أبطأ، وده الرقم التالت. جرّب تنزل اللقطات لـ 2 وشوف الزمن بيرجع لـ 1.2 مللي ثانية.",
      "ليه ده يهمك بره الدرس؟ السلسلة الطويلة بتخلي الاستعادة بطيئة جدًا وقت الطوارئ بالظبط، وبتخلي كل قراءة على القرص أطول، والناس بتنسى إن اللقطات مش نسخ احتياطية حقيقية."
    ], why: "الخلاصة: اللقطة بتوفر مساحة وتسجل التاريخ، لكن كل لقطة بتضيف طبقة على كل قراءة، فالدمج الدوري جزء من الشغل مش رفاهية."},
    en: {p: [
      "A snapshot is not a full copy of the disk, it is a picture of one moment kept so you can return to it. The common way is that each snapshot places a new disk above the one before, and any change after the snapshot is written into the new disk. When you read a block, the system starts at the newest disk and walks down disk after disk until it finds the block it wants. A layer here is one disk in the chain, and depth is how many layers a read may pass through.",
      "Think of paper on a desk: every edit you make goes on a new sheet on top of the pile and nobody tidies it. Need to read the original page? You flip through from the top down until you find it. Two sheets is nothing, eight is a walk.",
      "The numbers: 8 snapshots plus the original disk is 9 layers, the first figure on the screen. Read cost is 9 times 0.4 milliseconds, so 3.6 milliseconds, the second figure. Against a single disk with no snapshots it is 3.6 divided by 0.4, so 9 times slower, the third figure. Drop the snapshots to 2 and the time falls back to 1.2 milliseconds.",
      "Why this matters outside the classroom: a long chain makes recovery painfully slow exactly during an emergency, makes every read on the disk longer, and people forget that snapshots are not real backups."
    ], why: "The takeaway: a snapshot saves space and records history, but each one adds a layer to every read, so periodic consolidation is part of the job, not a luxury."}
  },
  eq: "depth = snapshots + 1\nread_cost = depth * t_io",
  simp: {ar: "يفترض أن الكتلة قد تكون في أي طبقة؛ في الواقع توجد فهارس تختصر البحث.", en: "Assumes a block may sit in any layer; real implementations keep indexes that shorten the search."},
  take: {ar: "سلسلة طويلة تعني زمن قراءة أطول لكل كتلة، وتكلفة استرجاع كبيرة عند الحاجة.", en: "A long chain means slower reads for every block and an expensive restore when you need one."},
  src: "VMware KB 1025279, snapshot performance; NetApp snapshot technology overview.",
  ctl: [{k:'s', l:{ar:"عدد اللقطات", en:"Snapshots"}, min:0, max:30, step:1, def:8, u:""},{k:'t', l:{ar:"زمن القراءة للطبقة ms", en:"Per-layer read ms"}, min:0.1, max:5, step:0.1, def:0.4, u:""}],
  calc: function(p){var d=p.s+1, c=d*p.t; return [{l:{ar:'عمق السلسلة',en:'Chain depth'},v:String(d),u:'layers',n:d},
 {l:{ar:'زمن قراءة الكتلة',en:'Read cost'},v:VL.num(c,2),u:'ms',n:c},
 {l:{ar:'مقابل قرص واحد',en:'Versus single disk'},v:'x'+VL.num(c/p.t,1),u:'',n:d}];},
  draw: function(g,p,t,W,H,lang){var segs=[]; for(var i=0;i<=p.s&&i<12;i++) segs.push({v:1,color:i===0?g.P.b:g.P.a,text:'L'+i});
 g.lanes([{name:{ar:'مسار القراءة',en:'Read path'},segs:segs}],{y:120,rowH:80,x:230});
 g.caption({ar:'الكتلة تُطلب من الأعلى، وتنزل طبقة طبقة حتى توجد',en:'the block is requested at the top and walks down until found'});}
};

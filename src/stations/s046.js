export default {
  id: 46, cat: 'e',
  t: {ar: "الضغط في السجل", en: "Compression in the registry"},
  idea: {ar: "الطبقات تُنقل مضغوطة وتُفك عند الوصول. نسبة الضغط تحدد الفرق بين ما يُنزّل وما يُخزّن.", en: "Layers travel compressed and are unpacked on arrival. The ratio sets the gap between what is downloaded and what is stored."},
  plain: {
    ar: {p: [
      "الطبقات بتسافر من السجل للجهاز مضغوطة، والضغط معناه تشفير البيانات بشكل يخليها تاخد مساحة أقل، وبتتفك تاني عند الوصول. نسبة الضغط هي عدد المرات اللي الحجم الأصلي فيها أكبر من المضغوط. يعني اللي بينزل على الشبكة أقل من اللي بيتخزن على القرص بعد الفك، والفرق ده مش عيب، هو الترتيب الطبيعي.",
      "خدها بأكياس الشفط في الشنطة: بتضغط الهدوم عشان تشيل مكان أقل، بس لما توصل البيت وتفتح الكيس، الهدوم ترجع لحجمها الأصلي. الشنطة كانت أخف في الطريق، والدولاب شايل الحجم الحقيقي.",
      "الأرقام: الطبقات 800 ميجابايت، ونسبة الضغط 2.8، فاللي بينزل = 800 ÷ 2.8 = 286 ميجابايت، وده الرقم الأول على الشاشة. اللي بيتخزن بعد الفك = 800 ميجابايت، وده الرقم التاني. والفرق = 800 − 286 = 514 ميجابايت، وده الرقم التالت. جرّب تحط النسبة 1 وشوف الرقمين بيتساووا، لأن مفيش ضغط أصلًا.",
      "ليه ده يهمك بره الدرس؟ الفرق ده بيوفر وقت على الشبكة، لكن مش بيوفر مساحة على القرص، والناس بتخلط بين الاتنين وتفتكر إن الصورة المضغوطة بقت أصغر، والحقيقة إن الحجم الحقيقي بيتحدد بالمحتوى مش بالضغط."
    ], why: "الخلاصة: الضغط بيقصّر الطريق مش المساحة، والملفات المضغوطة أصلًا مش هتستفيد منه."},
    en: {p: [
      "Layers travel from the registry to the machine compressed, and compression means encoding the data so it takes less space, with unpacking on arrival. The compression ratio is how many times larger the original is than the compressed form. So what travels the network is smaller than what sits on disk after unpacking, and that gap is not a fault, it is the normal order of things.",
      "Think of vacuum bags in a suitcase: you compress the clothes to take less room, but when you get home and open the bag the clothes return to their real size. The suitcase was lighter on the road, and the wardrobe holds the true volume.",
      "The numbers: layers of 800 megabytes with a ratio of 2.8 means 800 divided by 2.8, so 286 megabytes downloaded, the first figure on the screen. Stored after unpacking is 800 megabytes, the second figure. The difference is 800 minus 286, so 514 megabytes, the third figure. Set the ratio to 1 and the two figures become equal, because nothing is compressed.",
      "Why this matters outside the classroom: the gap saves time on the network but not space on disk, and people confuse the two, believing a compressed image has become smaller, when the real size is set by content rather than by compression."
    ], why: "The takeaway: compression shortens the road, not the space, and files already compressed gain nothing from it."}
  },
  eq: "transferred = size / ratio\nstored = size",
  simp: {ar: "نسبة الضغط تعتمد على المحتوى؛ الملفات المضغوطة مسبقًا لا تنضغط.", en: "The ratio depends on content; already-compressed files do not shrink."},
  take: {ar: "ضغط 3 أضعاف يقلّل زمن السحب بالثلث، لكنه لا يقلّل المساحة بعد الفك.", en: "Three times compression cuts pull time to a third but does not cut unpacked size."},
  src: "OCI image specification, layer media types; gzip and zstd comparisons.",
  ctl: [{k:'s', l:{ar:"حجم الطبقات MB", en:"Layer size MB"}, min:50, max:4000, step:50, def:800, u:""},{k:'r', l:{ar:"نسبة الضغط", en:"Compression ratio"}, min:1, max:6, step:0.1, def:2.8, u:""}],
  calc: function(p){var tr=p.s/p.r; return [{l:{ar:'يُنزّل',en:'Downloaded'},v:VL.num(tr,0),u:'MB',n:tr},
 {l:{ar:'يُخزّن',en:'Stored'},v:VL.num(p.s,0),u:'MB',n:p.s},
 {l:{ar:'الفارق',en:'Difference'},v:VL.num(p.s-tr,0),u:'MB',n:p.s-tr}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'حجم على القرص',en:'On disk'},v:p.s,text:VL.num(p.s,0)+' MB',color:g.P.a},
 {label:{ar:'حجم على الشبكة',en:'On the wire'},v:t[0].n,text:VL.num(t[0].n,0)+' MB',color:g.P.b}],{y:130,rowH:80,x:250,max:p.s});
 g.caption({ar:'الضغط يوفّر الشبكة لا المساحة',en:'compression saves the network, not the disk'});}
};

export default {
  id: 16, cat: 'b',
  t: {ar: "الخيوط المتزامنة SMT", en: "Simultaneous multithreading"},
  idea: {ar: "كل نواة تعرض خيطين يتشاركان وحدات التنفيذ. المكسب يأتي من الأعباء التي تنتظر الذاكرة، لا من الأعباء الحسابية الصافية.", en: "Each core exposes two threads sharing execution units. The gain comes from memory-bound work, not from pure compute."},
  plain: {
    ar: {p: [
      "كل نواة معالج فيها وحدات تنفيذ، وهي الأجزاء اللي بتعمل الحسابات فعلًا. لو خليت النواة تعرض خيطين في نفس الوقت، والخيط ده شغل مستقل، الاتنين بيتشاركوا الوحدات دي. الفايدة بتيجي لما واحد من الخيطين مستني بيانات من الذاكرة: وقتها التاني بياخد مكانه في التنفيذ، فالنواة ماتبقاش قاعدة فاضية. الحكاية دي اسمها SMT، والخيط هو الوحدة اللي نظام التشغيل بيوزعها.",
      "خدها بعامل على مكنتين: وهو بيستنى المكنة الأولى تسخن، بيشتغل على التانية. شغله بيزيد، بس هو مش بقى اتنين عاملين، لأن لما المكنتين يحتاجوا إيده في نفس اللحظة لازم يختار واحدة. المكسب حقيقي، بس مش ضعف الإنتاج.",
      "الأرقام: 32 نواة × 2 خيط = 64 خيط، وده الرقم الأول على الشاشة. المكسب الحقيقي = 1 + 25% × (2 − 1) = 1.25 مرة، مش 2، وده الرقم التاني. والمكافئ بالأنوية = 32 × 1.25 = 40 نواة، وده الرقم التالت، يعني 32 نواة بقت بتعمل شغل 40. جرّب تحط المكسب 0: هتلاقي الخيوط 64 والمكافئ 32، يعني الخيط التاني موجود بس مش بيعمل حاجة.",
      "ليه ده يهمك بره الدرس؟ لو حسبت الاتفاقية مع عميل على أساس إن 32 نواة بـ SMT معناها 64 نواة، هتوعد بحاجة مش موجودة، والعميل هيكتشفها في أول حمل حقيقي."
    ], why: "الخلاصة: SMT بيكسب من الانتظار مش من الحساب، فحسبه كثافة مش ضعف أنوية."},
    en: {p: [
      "Every processor core contains execution units, the parts that actually do the calculating. If you let a core present two threads at the same time, and a thread is independent work, the two share those units. The gain comes when one thread is waiting for data from memory: the other takes its place in the pipeline, so the core is not sitting idle. This is SMT, and a thread is the unit the operating system schedules.",
      "Think of one worker running two machines: while the first machine warms up he works on the second. His output rises, but he has not become two workers, because when both machines need his hands at the same instant he must choose one. The gain is real, it is just not double the production.",
      "The numbers: 32 cores times 2 threads is 64 threads, the first figure on the screen. The real speedup is 1 plus 25 percent times (2 minus 1), which is 1.25 times, not 2, the second figure. The core equivalent is 32 times 1.25, which is 40 cores, the third figure: 32 cores doing the work of 40. Set the gain to zero and you see 64 threads with a core equivalent of 32, meaning the second thread exists but does nothing.",
      "Why this matters outside the classroom: if you promise a customer that 32 cores with SMT means 64 cores, you are selling something that does not exist, and the customer finds out on the first real load."
    ], why: "The takeaway: SMT gains from waiting, not from computing, so count it as density, not as double the cores."}
  },
  eq: "threads = cores * tpc\nspeedup = 1 + gain * (tpc - 1)",
  simp: {ar: "نسبة المكسب قيمة نموذجية 20 إلى 30% للأعباء المختلطة؛ الأعباء الحسابية قد لا تكسب شيئًا.", en: "The gain is a typical 20 to 30 percent for mixed workloads; pure compute may gain nothing."},
  take: {ar: "فعّل SMT لكثافة أكبر، لكن لا تحسبه ضعف عدد الأنوية في اتفاقية الأداء.", en: "Enable SMT for density, but never sell it as twice the cores in a performance agreement."},
  src: "Intel Hyper-Threading Technology documentation; SPECint SMT studies.",
  ctl: [{k:'c', l:{ar:"أنوية فيزيائية", en:"Physical cores"}, min:4, max:128, step:4, def:32, u:""},{k:'t', l:{ar:"خيوط لكل نواة", en:"Threads per core"}, min:1, max:2, step:1, def:2, u:""},{k:'g', l:{ar:"مكسب الخيط الثاني %", en:"Second thread gain %"}, min:0, max:50, step:5, def:25, u:""}],
  calc: function(p){var th=p.c*p.t, sp=1+p.g/100*(p.t-1), eq=p.c*sp; return [{l:{ar:'عدد الخيوط',en:'Threads'},v:String(th),u:'',n:th},
 {l:{ar:'المكسب الفعلي',en:'Real speedup'},v:VL.num(sp,2),u:'x',n:sp},
 {l:{ar:'مكافئ بالأنوية',en:'Core equivalent'},v:VL.num(eq,1),u:'cores',n:eq}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'أنوية فيزيائية',en:'Physical cores'},v:p.c,text:String(p.c),color:g.P.b},
 {label:{ar:'خيوط معروضة',en:'Threads exposed'},v:t[0].n,text:String(t[0].n),color:g.P.a},
 {label:{ar:'مكافئ أداء',en:'Performance equivalent'},v:t[2].n,text:VL.num(t[2].n,1),color:g.P.c}],{y:110,rowH:64,x:250});
 g.caption({ar:'الخيط الثاني ليس نواة ثانية',en:'the second thread is not a second core'});}
};

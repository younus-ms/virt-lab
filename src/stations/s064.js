export default {
  id: 64, cat: 'g',
  t: {ar: "التوسع الأفقي: صيغة النسخ", en: "Horizontal scaling: the replica formula"},
  idea: {ar: "موسّع تلقائي يقيس الاستخدام مقابل هدف ويحسب عدد النسخ. الصيغة تقرّب لأعلى، لأن نصف نسخة لا تعمل.", en: "An autoscaler compares measured use against a target and computes replicas. The formula rounds up, because half a replica does not run."},
  plain: {
    ar: {p: [
      "الموسّع التلقائي بيشوف الاستخدام الحقيقي ويقارنه بهدف انت حددته، وبعدين يحسب عدد النسخ المطلوبة بقاعدة بسيطة: النسخ الحالية × (القياس الحالي ÷ الهدف)، وبعدين يقرّب لأعلى. التقريب لفوق ضروري لأن نص نسخة مش موجود، والنسخ اللي بعدها بتتوزع الحمل، فالاستخدام بينزل تحت الهدف بشوية.",
      "خدها بعدد الكاشيرين: عندك 4 كاشيرين، وكل واحد مشغول 110% من طاقته، وانت عايز الكل تحت 70%. يبقى محتاج 4 × (110 ÷ 70) = 6.3، يعني 7 كاشيرين. لما السابع يجي، كل واحد بيبقى شغال 63%، وهو ده الرقم اللي بيطمنك."
      ,"الأرقام: 4 × 110 ÷ 70 = 6.29، بنقرّب لفوق = 7 نسخ، وده الرقم الأول على الشاشة. التغيير = 7 − 4 = +3 نسخ، وده الرقم التاني. والحمل بعد التوسع = 4 × 110 ÷ 7 = 62.9%، وده الرقم التالت. جرّب تحط الهدف 50% وشوف النسخ بتطلع لـ 9.",
      "ليه ده يهمك بره الدرس؟ لو الهدف قريب جدًا من 100%، التوسع بيوصل بعد ما الزحمة تكون حصلت، ولو الهدف منخفض جدًا، بتدفع تمن نسخ عاطلة طول الشهر، والرقم اللي تختاره هو قرار تكلفة مش قرار تقني."
    ], why: "الخلاصة: الصيغة بسيطة، والهدف هو اللي بيحدد إذا كان التوسع هيلحق الزحمة ولا لأ."},
    en: {p: [
      "An autoscaler looks at actual utilisation, compares it with a target you set, then computes the replica count with a simple rule: current replicas times (current measure divided by target), rounded up. Rounding up is necessary because half a replica does not exist, and the extra replicas then share the load, so utilisation falls a little below the target.",
      "Think of cashier count: you have 4 cashiers, each running at 110 percent of capacity, and you want everyone under 70 percent. You need 4 times (110 divided by 70), which is 6.3, so 7 cashiers. When the seventh arrives each works at 63 percent, and that is the figure that reassures you.",
      "The numbers: 4 times 110 divided by 70 is 6.29, rounded up to 7 replicas, the first figure on the screen. The change is 7 minus 4, so plus 3 replicas, the second figure. Load after scaling is 4 times 110 divided by 7, so 62.9 percent, the third figure. Set the target to 50 percent and the count rises to 9.",
      "Why this matters outside the classroom: if the target sits very close to 100 percent, scaling arrives after the rush has already hit; if it is very low, you pay for idle replicas all month. The number you choose is a cost decision, not a technical one."
    ], why: "The takeaway: the formula is simple, and the target decides whether scaling arrives before the rush."}
  },
  eq: "replicas = ceil(current * current_metric / target)",
  simp: {ar: "يفترض أن كل نسخة تخدم بالتساوي وأن القياس فوري؛ كلاهما غير صحيح تمامًا.", en: "Assumes replicas share load equally and the metric is instant; neither is exactly true."},
  take: {ar: "الهدف 70% يعني هامشًا 30% لذروة مفاجئة قبل أن يلحق التوسع.", en: "A 70 percent target leaves 30 percent headroom for a burst before scaling catches up."},
  src: "Kubernetes documentation, HorizontalPodAutoscaler algorithm.",
  ctl: [{k:'c', l:{ar:"النسخ الحالية", en:"Current replicas"}, min:1, max:50, step:1, def:4, u:""},{k:'m', l:{ar:"القياس الحالي %", en:"Current metric %"}, min:10, max:200, step:5, def:110, u:""},{k:'tg', l:{ar:"الهدف %", en:"Target %"}, min:30, max:95, step:5, def:70, u:""}],
  calc: function(p){var r=Math.max(1,Math.ceil(p.c*p.m/p.tg)); return [{l:{ar:'النسخ المطلوبة',en:'Replicas needed'},v:String(r),u:'',n:r},
 {l:{ar:'التغيير',en:'Change'},v:(r-p.c>=0?'+':'')+String(r-p.c),u:'',n:r-p.c},
 {l:{ar:'الحمل بعد التوسع',en:'Load after scaling'},v:VL.num(p.c*p.m/r,1),u:'%',n:p.c*p.m/r}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'النسخ الحالية',en:'Current'},v:p.c,text:String(p.c),color:g.P.d},
 {label:{ar:'النسخ المطلوبة',en:'Needed'},v:t[0].n,text:String(t[0].n),color:g.P.b}],{y:130,rowH:80,x:250,max:Math.max(p.c,t[0].n)});
 g.caption({ar:'التقريب لأعلى يترك هامشًا دائمًا',en:'rounding up always leaves a margin'});}
};

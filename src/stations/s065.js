export default {
  id: 65, cat: 'g',
  t: {ar: "التحديث المتدرج والتوافر", en: "Rolling updates and availability"},
  idea: {ar: "التحديث المتدرج يستبدل النسخ دفعة. الحدان المسموحان يحددان كم نسخة تعمل أثناء التحديث وكم نسخة زائدة تُنشأ.", en: "A rolling update replaces replicas in batches. The two bounds set how many keep serving and how many extra are created."},
  plain: {
    ar: {p: [
      "التحديث المتدرج معناه إنك متستبدلش كل النسخ مرة واحدة، بتستبدل شوية شوية لحد ما الكل يبقى على النسخة الجديدة. فيه رقمين بتحكمهم: أقصى عدد نسخ مسموح يبقى واقف أثناء التحديث، وأقصى عدد نسخ زيادة بيتم إنشاؤها مؤقتًا. الأول بيحمي التوافر، والتاني بيحدد السرعة واستهلاك الموارد.",
      "خدها بتغيير إطارات عربية وهي ماشية: بتغير فردة واحدة، والعربية تكمل مشيها على التلاتة التانية. لو غيرت الأربعة مرة واحدة، العربية تقف. عدد النسخ الواقفة المسموح هو اللي بيحدد إذا كانت العربية هتكمّل ولا هتقف.",
      "الأرقام: 10 نسخ، وأقصى غير متاح 1، يعني أثناء التحديث 9 نسخ شغالة، وده الرقم الأول على الشاشة. الذروة = 10 + 2 = 12 نسخة في نفس الوقت، وده الرقم التاني. والتوافر = 9 ÷ 10 = 90%، وده الرقم التالت. جرّب تحط أقصى غير متاح 3 وشوف التوافر بينزل لـ 70%.",
      "ليه ده يهمك بره الدرس؟ التوافر ده هو اللي بيحدد إذا كان المستخدم هيحس بالتحديث ولا لأ، ولو النسخة الجديدة بتاخد وقت تطول لحد ما تبقى جاهزة، التوافر بيبقى أقل من الرقم المكتوب."
    ], why: "الخلاصة: التحديث المتدرج مقايضة بين السرعة والتوافر، والرقمين هما اللي بيحكموا المقايضة."},
    en: {p: [
      "A rolling update means you do not replace every replica at once, you replace a few at a time until all run the new version. Two numbers govern it: the most replicas allowed to be down during the update, and the most extra replicas created temporarily. The first protects availability, the second sets speed and resource use.",
      "Think of changing a car tyre while it is moving: you change one and the car keeps going on the other three. Change all four at once and the car stops. How many may be down at once is what decides whether the car keeps moving.",
      "The numbers: 10 replicas with at most 1 unavailable means 9 serving during the update, the first figure on the screen. Peak is 10 plus 2, so 12 pods at once, the second figure. Availability is 9 divided by 10, so 90 percent, the third figure. Set the unavailable bound to 3 and availability falls to 70 percent.",
      "Why this matters outside the classroom: availability is what decides whether the user feels the update, and if the new version takes long to become ready, availability ends up lower than the number written."
    ], why: "The takeaway: a rolling update trades speed against availability, and the two bounds are what set the trade."}
  },
  eq: "available = replicas - maxUnavailable\npeak = replicas + maxSurge",
  simp: {ar: "يفترض أن النسخة الجديدة تصبح جاهزة بسرعة؛ البطء يخفض التوافر أكثر.", en: "Assumes a new replica becomes ready quickly; slow starts lower availability further."},
  take: {ar: "تحديث بعشر نسخ مع تعطيل نسخة واحدة يبقي 90% من القدرة.", en: "A ten-replica update taking one out keeps 90 percent of capacity."},
  src: "Kubernetes documentation, Deployment rolling update strategy.",
  ctl: [{k:'n', l:{ar:"عدد النسخ", en:"Replicas"}, min:2, max:100, step:1, def:10, u:""},{k:'mu', l:{ar:"أقصى غير متاح", en:"Max unavailable"}, min:0, max:10, step:1, def:1, u:""},{k:'ms', l:{ar:"أقصى زائد", en:"Max surge"}, min:0, max:10, step:1, def:2, u:""}],
  calc: function(p){var av=Math.max(0,p.n-p.mu), pk=p.n+p.ms; return [{l:{ar:'نسخ تخدم أثناء التحديث',en:'Serving during update'},v:String(av),u:'',n:av},
 {l:{ar:'الذروة المؤقتة',en:'Peak pods'},v:String(pk),u:'',n:pk},
 {l:{ar:'التوافر',en:'Availability'},v:VL.num(100*av/p.n,1),u:'%',n:100*av/p.n}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:t[0].n,label:{ar:'جاهزة',en:'Ready'},color:g.P.b,text:String(t[0].n)},
 {v:p.mu,label:{ar:'تحت التحديث',en:'Updating'},color:g.P.c,text:String(p.mu)}],{y:110,h:70});
 g.caption({ar:'الذروة الزائدة تكلّف موارد لكنها تحفظ التوافر',en:'surge costs resources but protects availability'});}
};

export default {
  id: 78, cat: 'h',
  t: {ar: "الاستمرارية في وقت الفشل", en: "Uptime under repeated failure"},
  idea: {ar: "كل فشل يستهلك زمنًا حتى الاستعادة. الاستمرارية هي نسبة الزمن الذي عملت فيه الخدمة من إجمالي الزمن.", en: "Every failure consumes time until recovery. Uptime is the share of time the service worked out of total time."},
  plain: {
    ar: {p: [
      "الاستمرارية (uptime) هي نسبة الوقت اللي الخدمة كانت شغالة فيه من إجمالي الوقت. لو الخدمة بتفشل 8 مرات في الشهر، وكل فشل بياخد وقت لحد ما النظام يكتشفه ويقوم بتشغيله من جديد، إجمالي التوقف = عدد مرات الفشل × (زمن الاكتشاف + زمن الاستعادة). التسعات هي طريقة الكلام عن الأرقام دي: تسعة واحدة = 90%، تلات تسعات = 99.9%.",
      "خدها بحضور المدرسة: لو عندك 180 يوم دراسة وغيبت يومين، حضورك 98.9%. الرقم بيبان قريب من 100، بس الغياب موجود، والفرق بين 98.9% و99.9% هو يوم مقابل ساعتين.",
      "الأرقام: 8 مرات × (45 + 90) ثانية = 1,080 ثانية = 18 دقيقة توقف في الشهر، وده الرقم الأول على الشاشة. والاستمرارية = 100 × (1 − 1080 ÷ 2,592,000) = 99.958%، وده الرقم التاني. والتسعات = 3، وده الرقم التالت. جرّب ترفع عدد الفشل لـ 30 وشوف التوقف بيطلع لـ 67.5 دقيقة.",
      "ليه ده يهمك بره الدرس؟ لما حد يقول لك الخدمة 99.9%، ده مش صفر، ده 43 دقيقة توقف مسموح في الشهر، والقرار الحقيقي هو إذا كان العميل يقدر يستحمل الـ 43 دقيقة دي ولا لأ."
    ], why: "الخلاصة: كل تسعة زيادة بتكلف أكتر بكتير، والقرار مش تقني، هو اتفاق مع المستخدم على قد إيه التوقف مقبول."},
    en: {p: [
      "Uptime is the share of time the service was working out of total time. If the service fails 8 times a month and each failure takes time until the system detects it and restarts it, total downtime is failures times (detection plus restart). Nines are the way people talk about these figures: one nine is 90 percent, three nines is 99.9 percent.",
      "Think of school attendance: with 180 school days and two days absent your attendance is 98.9 percent. The figure looks close to 100, but the absence is real, and the difference between 98.9 and 99.9 is a day against two hours.",
      "The numbers: 8 times (45 plus 90) seconds is 1,080 seconds, so 18 minutes of downtime a month, the first figure on the screen. Uptime is 100 times (1 minus 1080 divided by 2,592,000), so 99.958 percent, the second figure. Nines are 3, the third figure. Raise failures to 30 and downtime becomes 67.5 minutes.",
      "Why this matters outside the classroom: when someone says the service is 99.9 percent, that is not zero, it is 43 minutes of allowed downtime a month, and the real decision is whether the customer can live with those 43 minutes."
    ], why: "The takeaway: each extra nine costs far more, and the decision is not technical, it is an agreement with the user on how much downtime is acceptable."}
  },
  eq: "downtime = failures * (detect + restart)\nuptime = 1 - downtime / window",
  simp: {ar: "يفترض أن كل فشل يستغرق المدة نفسها؛ في الواقع تختلف بحسب سبب الفشل.", en: "Assumes every failure takes the same time; reality varies by cause."},
  take: {ar: "ثلاث تسعات تعني 43 دقيقة توقف في الشهر، لا صفرًا.", en: "Three nines means 43 minutes down per month, not zero."},
  src: "Google SRE book, service level objectives.",
  ctl: [{k:'f', l:{ar:"فشل شهريًا", en:"Failures per month"}, min:1, max:200, step:1, def:8, u:""},{k:'d', l:{ar:"زمن الاكتشاف ثانية", en:"Detect s"}, min:1, max:300, step:1, def:45, u:""},{k:'r', l:{ar:"زمن الاستعادة ثانية", en:"Restart s"}, min:1, max:600, step:1, def:90, u:""}],
  calc: function(p){var down=p.f*(p.d+p.r), win=30*24*3600, up=100*(1-down/win), mins=down/60;
 return [{l:{ar:'توقف شهري',en:'Monthly downtime'},v:VL.num(mins,1),u:'min',n:mins},
 {l:{ar:'الاستمرارية',en:'Uptime'},v:VL.num(up,3),u:'%',n:up},
 {l:{ar:'التسعات',en:'Nines'},v:String(up>=99.999?5:up>=99.99?4:up>=99.9?3:up>=99?2:1),u:'',n:up}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'زمن الشهر',en:'Month'},v:43200,text:'43200 min',color:g.P.b},
 {label:{ar:'التوقف',en:'Downtime'},v:t[0].n,text:VL.num(t[0].n,1)+' min',color:g.P.d}],{y:130,rowH:80,x:250,max:43200});
 g.caption({ar:'المقياس نفسه لا يظهر في العمودين، انظر إلى الرقم',en:'the downtime bar is invisible at this scale, read the number'});}
};

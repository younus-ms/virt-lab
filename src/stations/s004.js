export default {
  id: 4, cat: 'a',
  t: {ar: "زمن الانتظار CPU Ready", en: "CPU ready time"},
  idea: {ar: "عندما تتزاحم الآلات على النواة، ينتظر vCPU دوره ولا يعمل. نسبة الانتظار هي الجزء من الزمن الذي طُلب فيه المعالج ولم يكن متاحًا.", en: "When machines contend for a core, a vCPU waits its turn. Ready time is the share of time the CPU was requested but not available."},
  plain: {
    ar: {p: [
      "المحطة دي بتقيس حاجة بسيطة في معناها: كام في المية من الوقت النواة كانت مطلوبة ومكانتش متاحة. الأرقام هنا بالميجاهرتز، والميجاهرتز وحدة قياس سرعة المعالج، فبنقارن إجمالي الطلب (كل اللي الآلات عايزة تشتغل عليه) بالقدرة المتاحة (اللي المعالج فعلاً يقدر يقدمه). لو الطلب أكبر من القدرة، الفرق ده هو وقت استنى فيه الشغل ومحدش شغّله، والاسم الشائع له «زمن الانتظار».",
      "خدها بطابور العيادة: عشرة مرضى على دكتور واحد. المريض اللي مستني مش بيقول إن الدكتور بطيء، هو بس مفيش مكان فيه. ولو المرضى أقل من طاقة الدكتور، الانتظار صفر مهما كان كل واحد فيهم محتاج كشف طويل. الفرق بين طابور العيادة والكمبيوتر إن الكمبيوتر بيقيس الاستنى بدقة: كل مللي ثانية من الألف جزء من الثانية بتتحسب.",
      "الأرقام: على الإعداد الافتراضي الطلب 16000 ميجاهرتز والقدرة 16000 ميجاهرتز، يعني متساويين، فالمعادلة بتطلع (16000 − 16000) ÷ 16000 = صفر، وعشان كده الشاشة بتقول 0% وحالة ok. حرّك شريط الطلب لـ 20000 من غير ما تلمس القدرة: (20000 − 16000) ÷ 20000 = 20%، وده معناه 200 مللي ثانية انتظار في كل ثانية، والحالة تتحول لـ over. وده بيفسّر ليه الرقم التاني على الشاشة مكتوب بالمللي ثانية: بيقولك من كل ثانية شغل، كام جزء ضاع في الاستنى.",
      "ليه ده يهمك بره الدرس؟ الرقم ده هو أوضح إشارة إن المضيف اتحمّل أكتر من طاقته، ولو سبته فوق 5% مدة طويلة، كل مستخدم على الجهاز ده هيقول إن النظام بقى بطيء، وأنت هتدور على سبب في مكان تاني خالص."
    ], why: "الخلاصة: زمن الانتظار مش مشكلة سرعة، دي مشكلة دور. زوّد قدرة أو قلّل أحمال، مفيش حل تالت."},
    en: {p: [
      "This station measures something simple in meaning: what percentage of the time a core was asked for and was not available. The figures are in megahertz, a unit of processor speed, so we compare total demand, everything the virtual machines want to run, against available capacity, what the chip can actually deliver. When demand is larger than capacity, that gap is time the work spent waiting with nobody running it, commonly called ready time.",
      "Think of a clinic queue. Ten patients, one doctor. The patient waiting is not saying the doctor is slow, only that there is no room at that moment. If the patients are fewer than the doctor can handle, the wait is zero no matter how long each examination takes. The difference from a clinic queue is that a computer measures the wait precisely: every millisecond, one thousandth of a second, is counted.",
      "The numbers: at the default settings demand is 16000 megahertz and capacity is 16000 megahertz, so they are equal and the equation gives (16000 minus 16000) divided by 16000, which is zero, which is why the screen shows 0 percent and the state ok. Move the demand slider to 20000 without touching capacity: (20000 minus 16000) divided by 20000 is 20 percent, which means 200 milliseconds of waiting in every second, and the state flips to over. That also explains the second figure in milliseconds: it tells you how much of each second was lost to waiting.",
      "Why this matters outside the classroom: this figure is the clearest sign that a host is carrying more than it can hold. Left above five percent for long, every user on that machine will call the system slow, and you will go looking for the cause somewhere else entirely."
    ], why: "The takeaway: ready time is not a speed problem, it is a queue problem. Add capacity or remove load, there is no third fix."}
  },
  eq: "ready = 100 * max(0, (D - C) / D)\nD = demand MHz, C = capacity MHz",
  simp: {ar: "نموذج طابور مبسّط: يعد الطلب غير المخدوم كاملًا انتظارًا، بينما في الواقع يُخدم جزء منه متأخرًا.", en: "A simplified queue model: all unserved demand counts as wait, while in reality part of it is served late."},
  take: {ar: "استمرار الانتظار فوق 5% يعني تجاوزًا حقيقيًا للنسبة، لا مجرد رقم تخطيط.", en: "Sustained ready time above 5 percent means real oversubscription, not just a planning number."},
  src: "VMware KB 2002181, CPU ready time interpretation.",
  ctl: [{k:'d', l:{ar:"إجمالي الطلب MHz", en:"Total demand MHz"}, min:2000, max:64000, step:500, def:16000, u:""},{k:'c', l:{ar:"القدرة المتاحة MHz", en:"Available capacity MHz"}, min:2000, max:64000, step:500, def:16000, u:""}],
  calc: function(p){var r=Math.max(0,(p.d-p.c)/p.d), ms=1000*r; return [{l:{ar:'نسبة الانتظار',en:'Ready time'},v:VL.num(r*100,1),u:'%',n:r*100},
 {l:{ar:'انتظار لكل ثانية',en:'Wait per second'},v:VL.num(ms,0),u:'ms',n:ms},
 {l:{ar:'الحالة',en:'State'},v:r>0.05?'over':'ok',u:'',n:r*100}];},
  draw: function(g,p,t,W,H,lang){var f=function(x){return 100*Math.max(0,(x-p.c)/x);};
 g.plot(f,{xmin:2000,xmax:64000,ymin:0,ymax:100,mark:{x:p.d,y:f(p.d),label:VL.num(f(p.d),1)+'%'},xlab:{ar:'الطلب MHz',en:'demand MHz'},ylab:{ar:'الانتظار %',en:'ready %'}});
 g.caption({ar:'خط 5% هو حد التحذير الشائع',en:'the 5 percent line is the common warning threshold'});}
};

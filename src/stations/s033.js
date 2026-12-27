export default {
  id: 33, cat: 'd',
  t: {ar: "حد الذاكرة والهامش قبل OOM", en: "Memory limit and the OOM margin"},
  idea: {ar: "الحاوية لا ترى ذاكرة المضيف، بل حدها. عند تجاوز الحد يقتل النظام أكبر عملية داخل الحاوية.", en: "A container does not see host memory, only its limit. Past the limit the kernel kills the largest process inside it."},
  plain: {
    ar: {p: [
      "الحاوية بتشوف حد ذاكرة معين، ومش شايفة ذاكرة المضيف كلها، وده مقصود عشان ما تسحبش ذاكرة غيرها. الحد ده رقم بتحدده انت. طول ما الاستخدام تحته، كل حاجة تمام. أول ما الاستخدام يعدي الحد، النواة بتدخل وتقتل أكبر عملية جوه الحاوية عشان تنقذ الباقي، والحالة دي اسمها OOM، والهامش هو المسافة بين الاستخدام والحد.",
      "خدها بشنطة سفر في المطار: فيه حد للوزن. لو الشنطة 22 كيلو والحد 24، عندك هامش 2 كيلو للهدايا. لو الشنطة 25، الشغّال مش هيرفض الشنطة كلها، هيطلع منها أثقل حاجة لحد ما ترجع تحت الحد، وده بالظبط اللي بيعمله النظام.",
      "الأرقام: الحد 1024 ميجابايت والاستخدام 860، فالهامش = 1024 − 860 = 164 ميجابايت، وده الرقم الأول على الشاشة. نسبة الاستخدام = 860 ÷ 1024 = 84%، وده الرقم التاني. والحالة safe لأن الهامش موجب، ولو رفعت الاستخدام فوق 1024 هتلاقي الحالة بقت OOM والهامش بالسالب، وده الرقم التالت. جرّب تحط 1200 وشوف اللي بيحصل.",
      "ليه ده يهمك بره الدرس؟ الحد مش هدف تستخدمه لحد آخره: البرنامج اللي بيشتغل تمام عند 84% بيقع عند 100% لأن قوايم الانتظار بتكبر مع الحمل، والهامش هو اللي بيمنحك فرصة قبل ما النظام يقتل عملية في نص الليل."
    ], why: "الخلاصة: حدّ الذاكرة سقف أمان مش مساحة متاحة، وسيب فوق الاستخدام المعتاد هامش 20 لـ 30%."},
    en: {p: [
      "A container sees a given memory limit and does not see the host memory at all, which is deliberate so it cannot drain everyone else. That limit is a number you set. While usage stays under it everything is fine. The moment usage passes it the kernel steps in and kills the largest process inside the container to save the rest, and that event is called OOM, while headroom is the distance between usage and the limit.",
      "Think of a suitcase at the airport: there is a weight limit. If the case is 22 kilograms and the limit is 24, you have 2 kilograms of headroom for gifts. If it is 25, the handler does not refuse the whole case, he takes out the heaviest item until it is back under the limit, and that is exactly what the system does.",
      "The numbers: the limit is 1024 megabytes and usage 860, so headroom is 1024 minus 860, which is 164 megabytes, the first figure on the screen. Usage share is 860 divided by 1024, so 84 percent, the second figure. The state is safe because headroom is positive, and if you push usage past 1024 the state becomes OOM and headroom turns negative, the third figure. Try 1200 and watch it happen.",
      "Why this matters outside the classroom: a limit is not a target to run up against. A program that behaves at 84 percent falls over at 100 percent because queues grow with load, and headroom is what buys you a warning before the system kills a process in the middle of the night."
    ], why: "The takeaway: a memory limit is a safety ceiling, not usable space. Leave 20 to 30 percent above normal usage."}
  },
  eq: "headroom = limit - usage\nkilled when usage > limit",
  simp: {ar: "يفترض أن الاستخدام ثابت؛ في الواقع ينمو مع الحمل وقوائم الانتظار.", en: "Assumes usage is steady; in reality it grows with load and queues."},
  take: {ar: "اترك هامشًا 20 إلى 30% فوق الاستخدام المعتاد، فحدّ الذاكرة ليس هدفًا للاستخدام.", en: "Leave 20 to 30 percent above typical use; the limit is not a usage target."},
  src: "Kubernetes documentation, memory limits and OOM; Linux kernel OOM killer.",
  ctl: [{k:'lim', l:{ar:"الحد MB", en:"Limit MB"}, min:128, max:16384, step:128, def:1024, u:""},{k:'use', l:{ar:"الاستخدام MB", en:"Usage MB"}, min:64, max:16384, step:64, def:860, u:""}],
  calc: function(p){var h=p.lim-p.use, pct=100*p.use/p.lim; return [{l:{ar:'الهامش',en:'Headroom'},v:VL.num(h,0),u:'MB',n:h},
 {l:{ar:'نسبة الاستخدام',en:'Usage'},v:VL.num(pct,1),u:'%',n:pct},
 {l:{ar:'الحالة',en:'State'},v:h<0?'OOM':'safe',u:'',n:h}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'حد الحاوية',en:'Container limit'},v:p.lim,text:p.lim+' MB',color:g.P.b},
 {label:{ar:'الاستخدام الحالي',en:'Current usage'},v:p.use,text:p.use+' MB',color:p.use>p.lim?g.P.d:g.P.a},
 {label:{ar:'الهامش',en:'Headroom'},v:Math.max(0,t[0].n),text:VL.num(Math.max(0,t[0].n),0)+' MB',color:g.P.c}],{y:110,rowH:64,x:250,max:Math.max(p.lim,p.use)});
 g.caption({ar:'عند تخطي الحد يقتل النظام أكبر عملية لا أصغرها',en:'past the limit the largest process is killed, not the smallest'});}
};

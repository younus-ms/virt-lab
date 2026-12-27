export default {
  id: 72, cat: 'h',
  t: {ar: "زمن بدء الحاوية", en: "Container start time"},
  idea: {ar: "بدء الحاوية لا يحتاج إقلاع نظام. يحتاج طبقات جاهزة وإنشاء مساحة كتابة وبدء العملية، وهذا هو سبب سرعته.", en: "Starting a container needs no OS boot. It needs layers present, a writable layer created and the process started, which is why it is fast."},
  plain: {
    ar: {p: [
      "الحاوية مش بتقلع نظام تشغيل كامل زي الآلة الافتراضية، لأن النواة مشتركة بين كل الحاويات على المضيف. اللي بيحصل عند بدء حاوية: الطبقات تكون موجودة (أو بتنزل البيانات الناقصة)، وبعدين النظام بيعمل طبقة كتابة جديدة فوقها، وبعدين بيبدأ عملية التطبيق. الزمن كله مجموع التلاتة دول، وكل واحد فيهم ليه رقم مختلف.",
      "خدها بتشغيل تطبيق على الموبايل: مش بتعمل بوت للجهاز عشان تفتح واتساب، الجهاز شغال أصلًا وانت بتفتح التطبيق بس. لو التطبيق محتاج تحميل بيانات أول مرة، ده وقت زيادة، ولو البيانات موجودة، بيفتح في ثانية.",
      "الأرقام: 40 ميجابايت ناقصة ÷ 50 ميجابايت في الثانية = 800 مللي ثانية نقل، وده الرقم التاني على الشاشة. التهيئة والعملية = 150 + 300 = 450 مللي ثانية، وده الرقم التالت. الإجمالي = 800 + 450 = 1,250 مللي ثانية، وده الرقم الأول. جرّب تحط البيانات الناقصة صفر: الزمن بينزل لـ 450 مللي ثانية بس.",
      "ليه ده يهمك بره الدرس؟ ده الفرق الحقيقي بين الحاوية والآلة في الإنتاج: مش في المعمار ولا في الحجم، في إن الحاوية مش بتدفع تمن الإقلاع، فالرقم اللي بتوع به هو اللي بيحدد قدرتك على التوسع السريع."
    ], why: "الخلاصة: الحاوية بتوفر زمن الإقلاع، بس أي سحب أو تهيئة بطيئة بترجع الزمن ده من الباب التاني."},
    en: {p: [
      "A container does not boot a whole operating system the way a virtual machine does, because the kernel is shared across every container on the host. What happens when a container starts: the layers are present (or the missing data downloads), the system creates a fresh writable layer on top, and then the application process starts. Total time is the sum of those three, and each has a different size.",
      "Think of opening an app on your phone: you do not boot the phone to open a messaging app, the phone is already running and you just open the app. If the app needs to download data the first time, that is extra time, and if the data is there it opens in a second.",
      "The numbers: 40 megabytes missing divided by 50 megabytes per second is 800 milliseconds of transfer, the second figure on the screen. Setup and process are 150 plus 300, so 450 milliseconds, the third figure. Total is 800 plus 450, so 1,250 milliseconds, the first figure. Set missing data to zero and the time falls to 450 milliseconds.",
      "Why this matters outside the classroom: this is the real difference between a container and a machine in production, not architecture or size but the fact that a container does not pay for boot, so this figure is what sets your ability to scale fast."
    ], why: "The takeaway: a container saves boot time, but any slow pull or setup takes it back through another door."}
  },
  eq: "t = missing_bytes / bw + setup + process",
  simp: {ar: "يفترض أن الطبقات محلية؛ أي سحب يحوّل الرقم إلى ثوان.", en: "Assumes local layers; any pull turns the number into seconds."},
  take: {ar: "الفرق الحقيقي بين الحاوية والآلة ليس في المعمار، بل في غياب الإقلاع.", en: "The real difference between container and VM is not architecture but the missing boot."},
  src: "Docker documentation, container lifecycle; containerd snapshotter.",
  ctl: [{k:'m', l:{ar:"بيانات ناقصة MB", en:"Missing bytes MB"}, min:0, max:2000, step:10, def:40, u:""},{k:'bw', l:{ar:"العرض MB/s", en:"Bandwidth MB/s"}, min:1, max:1000, step:1, def:50, u:""},{k:'su', l:{ar:"تهيئة ms", en:"Setup ms"}, min:20, max:1000, step:10, def:150, u:""},{k:'pr', l:{ar:"بدء العملية ms", en:"Process ms"}, min:20, max:5000, step:10, def:300, u:""}],
  calc: function(p){var t=p.m/p.bw*1000+p.su+p.pr; return [{l:{ar:'زمن البدء',en:'Start time'},v:VL.num(t,0),u:'ms',n:t},
 {l:{ar:'منه نقل بيانات',en:'Transfer'},v:VL.num(p.m/p.bw*1000,0),u:'ms',n:p.m/p.bw*1000},
 {l:{ar:'منه تهيئة وعملية',en:'Setup and process'},v:VL.num(p.su+p.pr,0),u:'ms',n:p.su+p.pr}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.m/p.bw*1000,label:{ar:'نقل',en:'Transfer'},color:g.P.c,text:VL.num(p.m/p.bw*1000,0)},
 {v:p.su,label:{ar:'تهيئة',en:'Setup'},color:g.P.a,text:String(p.su)},
 {v:p.pr,label:{ar:'عملية',en:'Process'},color:g.P.b,text:String(p.pr)}],{y:110,h:70});
 g.big(VL.num(t[0].n,0)+' ms',{ar:'من الطلب إلى التشغيل',en:'request to running'},W/2,H-56,g.P.ink);}
};

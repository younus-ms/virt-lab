export default {
  id: 73, cat: 'h',
  t: {ar: "من أين يأتي زمن إقلاع الآلة؟", en: "Where VM boot time goes"},
  idea: {ar: "الآلة الافتراضية تشغّل محمّلًا ونواة ونظام تهيئة قبل أن يبدأ التطبيق. كل مرحلة تُضاف إلى زمن الاستجابة الأول.", en: "A VM runs a loader, a kernel and an init system before the app starts. Each stage adds to the first-response time."},
  plain: {
    ar: {p: [
      "الآلة الافتراضية بتقلع زي جهاز حقيقي، وده سلسلة مراحل: البرنامج الثابت (اللي بيجهز العتاد ويشغله)، وبعده المحمّل (اللي بيحمّل النواة)، وبعده النواة (قلب نظام التشغيل اللي بيدير الذاكرة والعمليات)، وبعده نظام التهيئة (اللي بيشغل الخدمات)، وأخيرًا التطبيق بتاعك. كل مرحلة بتضيف وقت، والتطبيق آخر واحد في الطابور.",
      "خدها بفتح محل: بتحتاج تفتح البوابة وتشغل الكهربا وتظبط الكاشير وترتب الرفوف، وبعد كده تستقبل أول زبون. الزبون مش فارق معاه كل ده، هو مستني المحل يفتح، وكل خطوة في التحضير بتأخر الفتح.",
      "الأرقام: البرنامج الثابت 4 + المحمّل 1 + النواة 3 + التهيئة 5 + التطبيق 4 = 17 ثانية، وده الرقم الأول على الشاشة. قبل التطبيق = 13 ثانية، وده الرقم التاني. ونصيب التطبيق = 4 ÷ 17 = 23.5%، وده الرقم التالت. جرّب تخلي التهيئة 15 ثانية وشوف نصيب التطبيق بينزل لـ 14%.",
      "ليه ده يهمك بره الدرس؟ لو التطبيق نفسه محتاج 4 ثواني عشان يشتغل، والآلة بتاخد 17، فأغلب الوقت اللي المستخدم مستنيه مش تطبيقك، هو النظام، والحل هو تقليل المراحل مش تحسين الكود."
    ], why: "الخلاصة: معظم زمن إقلاع الآلة مالوش علاقة بالتطبيق، وده بالظبط اللي الحاويات بتحذفه."},
    en: {p: [
      "A virtual machine boots like a real computer, and that is a chain of stages: firmware (which prepares and starts the hardware), then the loader (which loads the kernel), then the kernel (the heart of the operating system that manages memory and processes), then the init system (which starts services), and finally your application. Each stage adds time, and the application is last in the queue.",
      "Think of opening a shop: you open the shutter, switch on the power, set up the till and arrange the shelves, and only then serve the first customer. The customer does not care about all that, he is waiting for the shop to open, and every preparation step delays the opening.",
      "The numbers: firmware 4 plus loader 1 plus kernel 3 plus init 5 plus app 4 is 17 seconds, the first figure on the screen. Before the app is 13 seconds, the second figure. The app share is 4 divided by 17, so 23.5 percent, the third figure. Set init to 15 seconds and the app share falls to 14 percent.",
      "Why this matters outside the classroom: if your application needs 4 seconds to start and the machine takes 17, most of the time the user waits is not your application but the system, and the fix is fewer stages rather than better code."
    ], why: "The takeaway: most of a machine boot time has nothing to do with the application, and that is exactly what containers remove."}
  },
  eq: "boot = firmware + loader + kernel + init + app",
  simp: {ar: "الأزمنة توضيحية؛ التخزين البطيء والتحقق من التوقيع يطيلان المراحل.", en: "Times are illustrative; slow storage and signature checks lengthen stages."},
  take: {ar: "ثمانون في المائة من زمن الإقلاع لا علاقة له بالتطبيق، وهذا ما تحذفه الحاويات.", en: "Most of the boot has nothing to do with the app, and that is what containers remove."},
  src: "QEMU documentation, boot process; Linux kernel boot time analysis.",
  ctl: [{k:'f', l:{ar:"البرنامج الثابت ثانية", en:"Firmware s"}, min:0.5, max:20, step:0.5, def:4, u:""},{k:'l', l:{ar:"المحمّل ثانية", en:"Loader s"}, min:0, max:10, step:0.5, def:1, u:""},{k:'k', l:{ar:"النواة ثانية", en:"Kernel s"}, min:0.5, max:20, step:0.5, def:3, u:""},{k:'i', l:{ar:"نظام التهيئة ثانية", en:"Init s"}, min:0.5, max:30, step:0.5, def:5, u:""},{k:'a', l:{ar:"التطبيق ثانية", en:"App s"}, min:0.2, max:60, step:0.2, def:4, u:""}],
  calc: function(p){var t=p.f+p.l+p.k+p.i+p.a; return [{l:{ar:'زمن الإقلاع',en:'Boot time'},v:VL.num(t,1),u:'s',n:t},
 {l:{ar:'قبل التطبيق',en:'Before the app'},v:VL.num(t-p.a,1),u:'s',n:t-p.a},
 {l:{ar:'نصيب التطبيق',en:'App share'},v:VL.num(100*p.a/t,1),u:'%',n:100*p.a/t}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.f,label:{ar:'برنامج ثابت',en:'Firmware'},color:g.P.d,text:VL.num(p.f,0)},
 {v:p.l,label:{ar:'محمّل',en:'Loader'},color:g.P.c,text:VL.num(p.l,0)},
 {v:p.k,label:{ar:'نواة',en:'Kernel'},color:g.P.a,text:VL.num(p.k,0)},
 {v:p.i,label:{ar:'تهيئة',en:'Init'},color:g.P.e,text:VL.num(p.i,0)},
 {v:p.a,label:{ar:'تطبيق',en:'App'},color:g.P.b,text:VL.num(p.a,0)}],{y:110,h:70});
 g.caption({ar:'آخر مقطع فقط هو ما يهم المستخدم',en:'only the last segment matters to the user'});}
};

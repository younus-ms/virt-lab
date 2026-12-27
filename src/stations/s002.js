export default {
  id: 2, cat: 'a',
  t: {ar: "هايبرفايزور نوع 1 مقابل نوع 2", en: "Type 1 versus type 2 hypervisor"},
  idea: {ar: "النوع الأول يعمل فوق العتاد مباشرة، والنوع الثاني يعمل كتطبيق فوق نظام تشغيل مضيف. كل طبقة إضافية في المسار تضيف زمنًا لكل عملية حساسة.", en: "A type 1 hypervisor runs directly on the hardware; a type 2 runs as an application on a host OS. Every extra layer in the path adds latency to sensitive operations."},
  plain: {
    ar: {p: [
      "الهايبرفايزر هو البرنامج اللي بيقسّم جهاز كمبيوتر واحد قوي لعدد آلات وهمية، كل واحدة بتفتكر إنها جهاز لوحدها. فيه نوعين. النوع الأول (type 1) بيتنصب على العتاد مباشرة، يعني هو أول برنامج بيشتغل على الجهاز ومفيش نظام تشغيل تحته. والنوع الثاني (type 2) برنامج عادي بتشغّله جوّه ويندوز أو لينكس، فبينه وبين العتاد نظام تشغيل كامل. المحطة بتحسب طول المسار: كل طبقة زيادة بين الآلة الوهمية والعتاد بتضيف وقت لكل عملية حساسة.",
      "خدها بالمكتب: لو الموظف نفسه هو اللي بيمضي الورقة، الورقة تخلص في ثانية. لكن لو كل ورقة لازم تعدي الأول على سكرتير يسجلها وياخد توقيع المدير ويرجعها، كل ورقة بتاخد وقت زيادة، والورقة نفسها ما اتغيرتش ولا المحتوى اتغير. النوع التاني هو السكرتير ده: نظام تشغيل كامل واقف في نص الطريق بياخد وقت في كل مرة.",
      "الأرقام: الطبقة الواحدة في المعادلة مكتوب لها 2 ميكروثانية (الميكروثانية جزء من مليون جزء من الثانية). النوع الأول مساره طبقتين: 2 × 2 = 4 ميكروثانية. النوع التاني مساره تلات طبقات: 3 × 2 = 6 ميكروثانية. الفرق اللي على الشاشة +2 ميكروثانية، يعني النوع التاني بياخد 50% وقت أكتر في كل عملية من النوع ده. جرّب ترفع شريط زمن الطبقة لـ 6 وشوف المسارين بيطولوا مع بعض.",
      "ليه ده يهمك بره الدرس؟ الفرق مش إن النوع التاني أضعف، الفرق إنه بيستغل نظام تشغيل جاهز فبتنصبه في خمس دقايق على لابتوبك للتجربة، بينما النوع الأول بياخد جهاز كامل ومتخصص ومش بيشارك حاجة مع أي برنامج تاني."
    ], why: "الخلاصة: نفس الفكرة، طريق أطول. اختار النوع التاني للتجربة والنوع الأول للشغل الجدي."},
    en: {p: [
      "A hypervisor is the program that splits one powerful computer into several virtual machines, each of which believes it is a computer of its own. There are two kinds. A type 1 hypervisor is installed straight onto the hardware: it is the first program running on the machine, with no operating system underneath it. A type 2 hypervisor is an ordinary program you launch inside Windows or Linux, so a full operating system sits between it and the hardware. This station measures the length of that path: every extra layer between the virtual machine and the hardware adds time to each sensitive operation.",
      "Think of an office. If the employee signs the paper himself, the paper is done in a second. If every paper must first pass a clerk who logs it, walks it to the manager for a signature and brings it back, every paper takes extra time, and the paper itself did not change and neither did its content. The type 2 hypervisor is that clerk: a whole operating system standing in the middle of the road, costing time on every pass.",
      "The numbers: the equation gives one layer a cost of 2 microseconds, a microsecond being one millionth of a second. The type 1 path is two layers, so 2 times 2 equals 4 microseconds. The type 2 path is three layers, so 3 times 2 equals 6 microseconds. The difference shown on the screen is plus 2 microseconds, meaning the type 2 path spends fifty percent more time on every operation of this kind. Raise the per-layer slider to 6 and both paths stretch together.",
      "Why this matters outside the classroom: the point is not that type 2 is weaker. The point is that it borrows an operating system you already have, so you install it on a laptop in five minutes to learn, while type 1 wants a dedicated machine that shares nothing with anything else."
    ], why: "The takeaway: same job, longer road. Pick type 2 to learn on and type 1 for real work."}
  },
  eq: "T1 = 2 * L\nT2 = 3 * L\nratio = T2 / T1",
  simp: {ar: "زمن الطبقة L قيمة توضيحية قابلة للضبط وليس قياسًا معمليًا؛ لا يحسب الرسم ذاكرة الترجمة ولا التخزين المؤقت.", en: "The per-layer cost L is an adjustable illustration, not a lab measurement; translation caches and I/O are not modelled."},
  take: {ar: "الفرق ليس في الوظيفة بل في طول المسار: النوع الثاني يضيف نظام تشغيل كاملًا بين الضيف والعتاد.", en: "The difference is not capability but path length: type 2 inserts a whole host OS between guest and hardware."},
  src: "VMware vSphere documentation, hypervisor architecture; IBM Redbook Introduction to Virtualization.",
  ctl: [{k:'l', l:{ar:"زمن الطبقة الواحدة ميكروثانية", en:"Cost per layer, microseconds"}, min:0.5, max:6, step:0.5, def:2, u:""}],
  calc: function(p){var a=2*p.l, b=3*p.l; return [{l:{ar:'نوع 1: زمن المسار',en:'Type 1 path'},v:VL.num(a,1),u:'us',n:a},
 {l:{ar:'نوع 2: زمن المسار',en:'Type 2 path'},v:VL.num(b,1),u:'us',n:b},
 {l:{ar:'الفرق',en:'Extra cost'},v:'+'+VL.num(b-a,1),u:'us',n:b-a}];},
  draw: function(g,p,t,W,H,lang){g.lanes([
 {name:{ar:'نوع 1',en:'Type 1'},segs:[{v:p.l,color:g.P.b,text:'HW'},{v:p.l,color:g.P.a,text:'HV'},{v:p.l,color:g.P.f,text:'guest'}]},
 {name:{ar:'نوع 2',en:'Type 2'},segs:[{v:p.l,color:g.P.b,text:'HW'},{v:p.l,color:g.P.c,text:'host OS'},{v:p.l,color:g.P.a,text:'HV'},{v:p.l,color:g.P.f,text:'guest'}]}],{y:120,rowH:90,x:200});
 g.caption({ar:'كل مقطع طبقة واحدة في مسار العملية',en:'each segment is one layer in the operation path'});}
};

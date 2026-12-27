export default {
  id: 29, cat: 'c',
  t: {ar: "التبديل على القرص", en: "Swapping to disk"},
  idea: {ar: "عندما تنفد الذاكرة الحقيقية، تُنقل صفحات إلى القرص. كل وصول إلى صفحة مُبدّلة يصبح عملية إدخال وإخراج بدل قراءة من الذاكرة.", en: "When real memory runs out, pages move to disk. Every access to a swapped page becomes an I/O instead of a memory read."},
  plain: {
    ar: {p: [
      "الذاكرة الحقيقية في الجهاز محدودة، ولما تخلص، نظام التشغيل بياخد صفحات من الذاكرة ويحطها على القرص في مكان اسمه ملف التبديل، عشان يفضى مكان لصفحات تانية. العملية دي اسمها التبديل. المشكلة إن القرص أبطأ من الذاكرة بمرات ضخمة، فأي وصول لصفحة اتحطت على القرص بيبقى مشوار طويل بدل ما كان قراءة سريعة.",
      "خدها بمكتب أوراقه كتير: المكتب امتلي، فبتطلع الملفات القديمة للمخزن اللي في الدور الأرضي. لما تحتاج ملف من دول، بتنزل السلم وترجع، وده مش وقت قراية، ده وقت مشوار. لو كل شغل النهاردة على الملفات اللي في المخزن، يومك كله مشاوير.",
      "الأرقام: الزمن الفعلي = (85% × 90 نانوثانية) + (15% × 10 مللي ثانية). الـ 10 مللي ثانية = 10,000,000 نانوثانية، فالناتج ≈ 1,500,076 نانوثانية، يعني 1.5 مللي ثانية، وده الرقم الأول على الشاشة. البطء مقابل الذاكرة = 1.5 مللي ثانية ÷ 90 نانوثانية ≈ 16,668 مرة، وده الرقم التاني. والرقم التالت بيقول إن 15% من الوصولات بتروح للقرص. جرّب تحط نسبة الإصابة 99% وشوف البطء بينزل لـ 112 مرة بس.",
      "ليه ده يهمك بره الدرس؟ ده اللي بيفسر انهيار الأداء المفاجئ: الجهاز كان كويس، وفجأة بقى بطيء جدًا، ومحدش لمس حاجة، والسبب إن الذاكرة خلصت والصفحات بدأت تنزل على القرص."
    ], why: "الخلاصة: التبديل مش تخزين إضافي، هو عقوبة، والفرق بين الذاكرة والقرص مش نسبة، هو أضعاف مضروبة في أضعاف."},
    en: {p: [
      "Real memory in a machine is limited, and when it runs out the operating system takes pages out of memory and puts them on disk in a file called swap, to free room for other pages. This is swapping. The trouble is that disk is enormously slower than memory, so any access to a page that was moved to disk becomes a long trip instead of a quick read.",
      "Think of an office with too much paper: the desk fills up, so you move old files to the storeroom downstairs. When you need one of those files you go down the stairs and back, and that is not reading time, that is travel time. If all of today work is on the files in the storeroom, your day is all travel.",
      "The numbers: effective latency is (85 percent times 90 nanoseconds) plus (15 percent times 10 milliseconds). The 10 milliseconds is 10,000,000 nanoseconds, so the result is about 1,500,076 nanoseconds, which is 1.5 milliseconds, the first figure on the screen. Slowdown against memory is 1.5 milliseconds divided by 90 nanoseconds, about 16,668 times, the second figure. The third figure says 15 percent of accesses go to disk. Set the hit share to 99 percent and the slowdown falls to 112 times.",
      "Why this matters outside the classroom: this explains the sudden collapse in performance. The machine was fine, then became very slow, nobody touched anything, and the cause is that memory ran out and pages started moving to disk."
    ], why: "The takeaway: swapping is not extra storage, it is a penalty, and the gap between memory and disk is not a percentage, it is orders of magnitude."}
  },
  eq: "slowdown = t_io / t_mem",
  simp: {ar: "يفترض أن كل وصول يذهب للقرص؛ نسبة الوصول للصفحات المُبدّلة هي المتغير الحقيقي.", en: "Assumes every access goes to disk; the real variable is how often swapped pages are touched."},
  take: {ar: "الفرق بين 100 نانوثانية و10 مللي ثانية هو 100 ألف ضعف، ولهذا ينهار الأداء فجأة.", en: "The gap between 100 nanoseconds and 10 milliseconds is a hundred thousand times, which is why performance collapses suddenly."},
  src: "Linux kernel documentation, swap; VMware KB on hypervisor swapping.",
  ctl: [{k:'io', l:{ar:"زمن الإدخال والإخراج ms", en:"I/O latency ms"}, min:0.2, max:50, step:0.2, def:10, u:""},{k:'mem', l:{ar:"زمن الذاكرة ns", en:"Memory ns"}, min:60, max:200, step:10, def:90, u:""},{k:'h', l:{ar:"نسبة إصابة الصفحات %", en:"Hit share %"}, min:0, max:100, step:5, def:85, u:""}],
  calc: function(p){var eff=(p.h/100)*p.mem/1e6+(1-p.h/100)*p.io, slow=eff*1e6/p.mem; return [{l:{ar:'الزمن الفعلي',en:'Effective latency'},v:VL.num(eff,2),u:'ms',n:eff},
 {l:{ar:'البطء مقابل الذاكرة',en:'Slowdown'},v:'x'+VL.num(slow,0),u:'',n:slow},
 {l:{ar:'وصولات تذهب للقرص',en:'Accesses hitting disk'},v:VL.num(100-p.h,0),u:'%',n:100-p.h}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'من الذاكرة',en:'From memory'},v:p.mem/1e6,text:VL.num(p.mem/1e6,4)+' ms',color:g.P.b},
 {label:{ar:'من القرص',en:'From disk'},v:p.io,text:VL.num(p.io,2)+' ms',color:g.P.d},
 {label:{ar:'المتوسط الفعلي',en:'Effective'},v:t[0].n,text:VL.num(t[0].n,3)+' ms',color:g.P.c}],{y:110,rowH:64,x:250,max:p.io});
 g.caption({ar:'المتوسط يخفي القفزة: كل وصول للقرص يكلّف آلاف الأضعاف',en:'the average hides the cliff: each disk hit costs thousands of times more'});}
};

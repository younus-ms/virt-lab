export default {
  id: 7, cat: 'a',
  t: {ar: "الترجمة المتداخلة للصفحات مقابل جداول الظل", en: "Nested paging versus shadow page tables"},
  idea: {ar: "الآلة الافتراضية تعمل بجداول صفحات خاصة بها، والعتاد يحتاج عناوين المضيف. الترجمة المتداخلة تمشي مستويين في العتاد، وجداول الظل تبني نسخة إضافية بالبرمجيات.", en: "A guest keeps its own page tables while the hardware needs host addresses. Nested paging walks two levels in hardware; shadow tables maintain an extra copy in software."},
  plain: {
    ar: {p: [
      "فيه مشكلة عناوين: الآلة الوهمية شغالة بجداول صفحات خاصة بيها، والجدول ده ترجمة من رقم الصفحة اللي الضيف شايفه لعنوان حقيقي في ذاكرة الجهاز. المشكلة إن العتاد مش عارف إلا عناوين المضيف الحقيقية، فلازم حد يترجم مرتين: من عنوان الضيف لعنوان وسيط، ومن الوسيط لعنوان المضيف. «الترجمة المتداخلة» بتعمل الترجمة دي في العتاد نفسه، و«جداول الظل» بتبني نسخة إضافية من الجدول بالبرمجيات وبتحدّثها كل مرة الضيف يغير حاجة.",
      "خدها بالعمارة: عايز توصل لشقة ومفيش عندك غير اسم الشارع القديم بعد ما الشارع اتغير اسمه. الطريقة الأولى: لوحة رسمية واحدة على ناصية الشارع فيها التحويل، بتقراها مرة وتدخل. الطريقة التانية: واحد قاعد في الشارع بيكتب لك التحويل على ورقة كل مرة، فلازم تعدي عليه في كل زيارة وكل تعديل في الشارع معناه ورقة جديدة.",
      "الأرقام: الترجمة المتداخلة = 4 مستويات مشي × 90 نانوثانية = 360 نانوثانية، والنانوثانية جزء من مليار جزء من الثانية. جداول الظل = نفس الـ 4 × 90 × 2 مسارات = 720 نانوثانية، لأن كل وصول بيعدي على النسخة اللي بالبرمجيات الأول. الوفر على الشاشة = (1 − 360 ÷ 720) × 100 = 50%. جرّب تحط المسارات 1 وشوف الوفر بيروح فين: النسختين بيتساووا، لأن ساعتها مفيش نسخة إضافية أصلًا.",
      "ليه ده يهمك بره الدرس؟ الفرق مش بيظهر في كل تعليمة، بيظهر لما الجدول يتغير كتير، وده اللي بيحصل في قواعد البيانات والأعباء اللي بتلمس ذاكرة كتير، وهناك بتفرق الـ 50% في فاتورة السيرفر."
    ], why: "الخلاصة: الشغل في العتاد أرخص من الشغل في البرمجيات، وده اللي خلّى EPT وNPT هما الافتراضي في كل معالج حديث."},
    en: {p: [
      "There is an addressing problem here. A virtual machine runs on page tables of its own, and a page table is the translation from the page number the guest sees to a real address in the machine memory. The trouble is that the hardware knows only real host addresses, so something must translate twice: guest address to intermediate address, then intermediate to host address. Nested paging does that translation inside the hardware, while shadow tables build an extra copy of the table in software and update it every time the guest changes something.",
      "Think of finding a flat when the only street name you have is the old one, after the street was renamed. The first way: one official sign at the corner carries the mapping, you read it once and walk in. The second way: a man sits on the corner and writes you the mapping on a slip every time, so you must pass him on every visit, and every change to the street means a new slip.",
      "The numbers: nested paging is 4 walk levels times 90 nanoseconds, which is 360 nanoseconds, a nanosecond being one billionth of a second. Shadow tables are the same 4 times 90 times 2 walks, which is 720 nanoseconds, because each access first goes through the software copy. The saving on screen is (1 minus 360 divided by 720) times 100, which is 50 percent. Set the walks to 1 and watch the saving disappear: the two become equal, because then there is no extra copy at all.",
      "Why this matters outside the classroom: the gap does not show on every instruction, it shows when the table changes often, which is what databases and memory-hungry workloads do, and there the 50 percent shows up on the server bill."
    ], why: "The takeaway: work done in hardware is cheaper than work done in software, which is why EPT and NPT are the default on every modern processor."}
  },
  eq: "T_ept = L * t_mem\nT_shadow = L * t_mem * W\nW = walks per access",
  simp: {ar: "عدد المسارات W قيمة قابلة للضبط؛ الواقع يعتمد على معدل إخفاق TLB وحجم صفحات الذاكرة.", en: "The number of walks W is adjustable; reality depends on TLB miss rate and page size."},
  take: {ar: "الفرق يظهر عند إخفاق TLB: كل إخفاق يتحول إلى مشية أطول، وهذا ما يجعل EPT أسرع.", en: "The difference shows on TLB misses: each miss becomes a longer walk, which is why EPT is faster."},
  src: "Intel SDM Vol 3, EPT; AMD APM Vol 2, NPT; VMware whitepaper on nested paging performance.",
  ctl: [{k:'l', l:{ar:"مستويات المشي", en:"Walk levels"}, min:2, max:5, step:1, def:4, u:""},{k:'t', l:{ar:"زمن الوصول للذاكرة ns", en:"Memory latency ns"}, min:40, max:200, step:5, def:90, u:""},{k:'w', l:{ar:"مسارات جداول الظل", en:"Shadow walks"}, min:1, max:4, step:1, def:2, u:""}],
  calc: function(p){var e=p.l*p.t, s=p.l*p.t*p.w, d=100*(1-e/s); return [{l:{ar:'ترجمة متداخلة',en:'Nested paging'},v:VL.num(e,0),u:'ns',n:e},
 {l:{ar:'جداول الظل',en:'Shadow tables'},v:VL.num(s,0),u:'ns',n:s},
 {l:{ar:'الوفر',en:'Saving'},v:VL.num(d,1),u:'%',n:d}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'ترجمة متداخلة',en:'Nested paging'},v:t[0].n,text:VL.num(t[0].n,0)+' ns',color:g.P.b},
 {label:{ar:'جداول الظل',en:'Shadow tables'},v:t[1].n,text:VL.num(t[1].n,0)+' ns',color:g.P.c}],{y:130,rowH:80,x:250});
 g.caption({ar:'الزمن لإخفاق TLB واحد',en:'cost of one TLB miss'});}
};

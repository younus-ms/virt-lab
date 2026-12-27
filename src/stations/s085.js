export default {
  id: 85, cat: 'i',
  t: {ar: "الأسرار في البيئة مقابل ملف", en: "Secrets in env versus a mounted file"},
  idea: {ar: "المتغيرات البيئية تظهر في أوامر التشخيص وتُورّث لكل عملية فرعية. الملف الموصول يقرأه من يحتاجه فقط ويُحدّث بلا إعادة بناء.", en: "Environment variables appear in diagnostic commands and are inherited by every child. A mounted file is read only by what needs it and updates without a rebuild."},
  plain: {
    ar: {p: [
      "السر هو كلمة مرور أو مفتاح. فيه طريقتين توصله للتطبيق: متغير بيئي، وهو قيمة بتتحدد للتطبيق وقت التشغيل وتفضل موجودة في بيئته، أو ملف بتحطه في مسار ويقرا منه التطبيق لما يحتاجه. الفرق إن المتغير البيئي بيتورّث لكل عملية فرعية، وبيظهر في أوامر التشخيص اللي أي حد بيدخل الحاوية بيشغلها، والملف بيتقرا بس من اللي محتاجه.",
      "خدها بسر مكتوب: لو كتبته على ورقة في جيب كل واحد في الفريق، كلهم شايلينه ولو حد طلع جيبه حد شافه. لو حطيته في درج مقفول، اللي محتاجه بس هو اللي يفتح الدرج ويقرا، والباقي مش شايلين حاجة.",
      "الأرقام: 20 حاوية × 8 مضيفين × (1 + 4 عمليات فرعية) = 800 عملية شايلة السر في البيئة، وده الرقم الأول على الشاشة. الملف: 20 × 8 = 160 عملية بس عندها وصول، وده الرقم التاني. والفرق ×5، وده الرقم التالت. جرّب ترفع العمليات الفرعية لـ 10 وشوف الفرق بيبقى ×11.",
      "ليه ده يهمك بره الدرس؟ السر في البيئة بيفضل في ذاكرة عمليات كتير حتى اللي مش محتاجاه، وأي أداة تشخيص أو سجل أخطاء ممكن يطبعه من غير ما حد يقصد، والملف الموصول بيتحدث من غير إعادة بناء."
    ], why: "الخلاصة: السر في البيئة بيتوزع بالوراثة، والملف بيتقرا بالحاجة، وده الفرق بين سر محصور وسر منتشر."},
    en: {p: [
      "A secret is a password or a key. There are two ways to give it to the application: an environment variable, a value set for the application at run time that stays in its environment, or a file placed at a path that the application reads when it needs it. The difference is that an environment variable is inherited by every child process and shows up in diagnostic commands anyone inside the container can run, while a file is read only by whatever needs it.",
      "Think of a written secret: write it on a slip in every team member pocket and they all carry it, and if one takes it out someone sees. Put it in a locked drawer and only whoever needs it opens the drawer, and the rest carry nothing.",
      "The numbers: 20 containers times 8 hosts times (1 plus 4 child processes) is 800 processes holding the secret in the environment, the first figure on the screen. A file gives 20 times 8, so 160 processes with access, the second figure. The difference is times 5, the third figure. Raise child processes to 10 and the difference becomes times 11.",
      "Why this matters outside the classroom: a secret in the environment stays in the memory of many processes, including those that do not need it, and any diagnostic tool or error log can print it by accident, while a mounted file updates without a rebuild."
    ], why: "The takeaway: a secret in the environment spreads by inheritance and a file is read on demand, which is the difference between a contained secret and a spread one."}
  },
  eq: "exposed = processes_inheriting * hosts",
  simp: {ar: "يفترض أن الملف الموصول محمي بصلاحيات صحيحة؛ خطأ في الصلاحيات يلغي الميزة.", en: "Assumes the mounted file has correct permissions; a mistake removes the benefit."},
  take: {ar: "السر في البيئة يبقى في ذاكرة كل عملية فرعية، حتى التي لا تحتاجه.", en: "A secret in the environment stays in every child process memory, even those that never need it."},
  src: "Kubernetes documentation, Secrets and environment variables; CNCF secrets management guidance.",
  ctl: [{k:'c', l:{ar:"حاويات", en:"Containers"}, min:1, max:200, step:1, def:20, u:""},{k:'p', l:{ar:"عمليات فرعية لكل حاوية", en:"Child processes each"}, min:0, max:20, step:1, def:4, u:""},{k:'h', l:{ar:"مضيفون", en:"Hosts"}, min:1, max:100, step:1, def:8, u:""}],
  calc: function(p){var env=p.c*p.h*(1+p.p), file=p.c*p.h; return [{l:{ar:'عمليات تحمل السر في البيئة',en:'Processes holding it in env'},v:VL.num(env,0),u:'',n:env},
 {l:{ar:'عمليات تقرأ الملف',en:'Processes reading the file'},v:VL.num(file,0),u:'',n:file},
 {l:{ar:'الفرق',en:'Difference'},v:'x'+VL.num(1+p.p,1),u:'',n:1+p.p}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'في البيئة',en:'In env'},v:t[0].n,text:VL.num(t[0].n,0),color:g.P.d},
 {label:{ar:'في ملف موصول',en:'Mounted file'},v:p.c*p.h,text:VL.num(p.c*p.h,0),color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'الملف يقرأه من يحتاجه فقط',en:'only the process that needs the file reads it'});}
};

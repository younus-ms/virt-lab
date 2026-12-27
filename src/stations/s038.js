export default {
  id: 38, cat: 'd',
  t: {ar: "إعادة تربية الأيتام و PID 1", en: "Reaping orphans and PID 1"},
  idea: {ar: "كل عملية يتيمة تُعلّق على العملية 1. إن كانت العملية 1 تطبيقًا لا ينتظر أبناءه، بقيت العمليات الميتة معلّقة تستهلك أرقامًا وذاكرة.", en: "Every orphan reparents to PID 1. If PID 1 is an app that never waits on its children, dead processes stay as zombies holding PIDs and memory."},
  plain: {
    ar: {p: [
      "لما عملية بتبدأ عملية فرعية وبعدين الأب يموت، الابن بيبقى يتيم، والنظام بيلحقه بأول عملية في الجهاز، ودي العملية رقم 1. في الحاوية، العملية رقم 1 هي تطبيقك انت، مش نظام تشغيل كامل. فلما العمليات الصغيرة تخلص، محتاج حد «يستقبل» خبر موتها ويفضى مكانها في الجدول، والعملية دي اسمها إعادة التربية. لو محدش عمل كده، العملية تفضل محجوزة في الجدول كأنها ميتة واقفة، ودي اللي اسمها زومبي.",
      "خدها بموظف استقبال: الشكاوى بتتسلم له، ولو هو ما بيفتحش الشكاوى ويقفلها، الأوراق بتتكدس على مكتبه لحد ما المكتب مبقاش فيه مكان. الورق نفسه مش شغل حقيقي، بس بياخد مكان.",
      "الأرقام: 60 عملية بتنتهي في الدقيقة، ونسبة التربية 100%، فعدد الزومبي = 60 × (1 − 1) × 60 دقيقة = صفر، وده الرقم الأول على الشاشة، والأرقام التانية والتالتة أصفار برضه لأن مفيش تسريب. جرّب تنزل نسبة التربية لـ 0%: يبقى 60 × 1 × 60 = 3,600 عملية معلقة بعد ساعة، ومعدل التسريب 60 في الدقيقة. ده رقم كافٍ إنه يخنق الحاوية.",
      "ليه ده يهمك بره الدرس؟ ده سبب كلاسيكي لإن حاوية تشتغل تمام أسبوع وتقف فجأة، والسبب مش البرنامج، السبب إن جدول العمليات امتلي، والحل سطر واحد في الإعدادات بيحط عملية 1 صغيرة بتقوم بالشغل ده."
    ], why: "الخلاصة: الحاوية محتاجة عملية 1 بتنطر أولادها، ولو التطبيق نفسه هو 1 ومش بيعمل كده، الزومبي بتتراكم."},
    en: {p: [
      "When a process starts a child and then the parent dies, the child becomes an orphan, and the system attaches it to the first process on the machine, process number 1. Inside a container, process 1 is your application, not a full operating system. So when small processes finish, someone must receive the news of their death and free their slot in the table, and that job is called reaping. Without it the process stays reserved in the table as if dead but standing, and that is a zombie.",
      "Think of a reception clerk: complaints are handed to him, and if he never opens and closes them the papers pile up on his desk until the desk has no room left. The paper is not real work, but it takes space.",
      "The numbers: 60 processes exit per minute, the reap rate is 100 percent, so zombies are 60 times (1 minus 1) times 60 minutes, which is zero, the first figure on the screen, and the other two figures are zero because nothing leaks. Set the reap rate to 0 and you get 60 times 1 times 60, so 3,600 stuck processes after an hour, with a leak rate of 60 a minute. That is enough to choke the container.",
      "Why this matters outside the classroom: this is a classic reason a container runs perfectly for a week and then stops, and the cause is not the program but a full process table, and the fix is one line of configuration that puts a small process 1 in charge of the job."
    ], why: "The takeaway: a container needs a process 1 that waits on its children, and if your app is process 1 and does not, zombies accumulate."}
  },
  eq: "zombies = exits * (1 - reap_rate)",
  simp: {ar: "يفترض معدلًا ثابتًا؛ في الواقع تعتمد المشكلة على التطبيق نفسه.", en: "Assumes a fixed rate; the real problem depends on the app itself."},
  take: {ar: "لهذا تحتاج الحاويات إلى عملية 1 تنتظر أبناءها، مثل tini أو خيار init في Kubernetes.", en: "That is why containers need a PID 1 that reaps, such as tini or the init option in Kubernetes."},
  src: "Kubernetes documentation, shareProcessNamespace and init containers; tini project.",
  ctl: [{k:'ex', l:{ar:"عمليات تنتهي في الدقيقة", en:"Exits per minute"}, min:1, max:500, step:1, def:60, u:""},{k:'rr', l:{ar:"نسبة من تُربّى %", en:"Reap rate %"}, min:0, max:100, step:5, def:100, u:""},{k:'min', l:{ar:"مدة التشغيل دقيقة", en:"Runtime minutes"}, min:1, max:1440, step:1, def:60, u:""}],
  calc: function(p){var z=p.ex*(1-p.rr/100)*p.min; return [{l:{ar:'عمليات معلّقة',en:'Zombies'},v:VL.num(z,0),u:'',n:z},
 {l:{ar:'أرقام عمليات محجوزة',en:'PIDs held'},v:VL.num(z,0),u:'',n:z},
 {l:{ar:'معدل التعليق',en:'Leak rate'},v:VL.num(p.ex*(1-p.rr/100),1),u:'/min',n:p.ex*(1-p.rr/100)}];},
  draw: function(g,p,t,W,H,lang){var f=function(x){return p.ex*(1-x/100)*p.min;};
 g.plot(f,{xmin:0,xmax:100,ymin:0,ymax:Math.max(1,p.ex*p.min),mark:{x:p.rr,y:f(p.rr),label:VL.num(f(p.rr),0)},xlab:{ar:'نسبة التربية %',en:'reap rate %'},ylab:{ar:'معلّقة',en:'zombies'}});
 g.caption({ar:'التربية الكاملة تصفّر الخط',en:'full reaping flattens the line to zero'});}
};

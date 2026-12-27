export default {
  id: 95, cat: 'j',
  t: {ar: "زمن البدء بين الاثنين", en: "Start time, side by side"},
  idea: {ar: "الآلة تقلع نظامًا، والحاوية تبدأ عملية. النسبة بين الزمنين تشرح لماذا صار التوسع السريع ممكنًا.", en: "A VM boots an OS; a container starts a process. The ratio between the two explains why fast scaling became possible."},
  plain: {
    ar: {p: [
      "الآلة الافتراضية بتقلع نظام تشغيل كامل قبل ما خدمتك تشتغل، والحاوية بتعمل حاجة واحدة: بتشغل العملية. النسبة بين الزمنين هي اللي بتشرح ليه التوسع السريع بقى ممكن: لو الزحمة بتحصل في ثواني، محتاج حاجة تستجيب في ثواني، والآلة مش هتلحق.",
      "خدها بفتح لابتوب مقابل فتح تطبيق: اللابتوب بيقلع نظامه ويجهز كل حاجة، والتطبيق بيفتح في ثانية لأنه بيلاقي كل حاجة جاهزة. لو انت مستني تفتح صفحة، الفرق ده هو كل حاجة.",
      "الأرقام: إقلاع الآلة 45 ثانية، وده الرقم الأول على الشاشة. بدء الحاوية 1.5 ثانية، وده الرقم التاني. والنسبة = 45 ÷ 1.5 = ×30، وده الرقم التالت. جرّب تخلي البدء 3 ثواني وشوف النسبة بتنزل لـ ×15.",
      "ليه ده يهمك بره الدرس؟ الفرق ده مش رقم على ورق، هو الفرق بين إن المستخدم يحس ببطء وقت الزحمة وإنه ما يحسش، وهو كمان الفرق بين إن النشر يكون كل أسبوع وكل ساعة."
    ], why: "الخلاصة: فرق بعشرات الأضعاف معناه إن التوسع يمكن يحصل جوّه الطلب نفسه، وده اللي بيغير طريقة بناء الأنظمة."},
    en: {p: [
      "A virtual machine boots a whole operating system before your service runs, and a container does one thing: starts the process. The ratio between the two times is what explains why fast scaling became possible: if the rush arrives in seconds you need something that responds in seconds, and a machine will not keep up.",
      "Think of opening a laptop against opening an app: the laptop boots its system and sets everything up, the app opens in a second because everything is already there. If you are waiting for a page to open, that difference is everything.",
      "The numbers: machine boot 45 seconds, the first figure on the screen. Container start 1.5 seconds, the second figure. The ratio is 45 divided by 1.5, so times 30, the third figure. Set the start to 3 seconds and the ratio falls to times 15.",
      "Why this matters outside the classroom: this gap is not a number on paper, it is the difference between the user feeling slowness at the rush and feeling nothing, and it is also the difference between deploying weekly and deploying hourly."
    ], why: "The takeaway: a gap of tens of times means scaling can happen inside the request itself, and that changes how systems are built."}
  },
  eq: "ratio = vm_boot / container_start",
  simp: {ar: "أزمنة نموذجية؛ الآلة على تخزين سريع أسرع، والحاوية الباردة أبطأ.", en: "Typical times; a VM on fast storage is quicker, a cold container slower."},
  take: {ar: "فرق بمقدار عشرات الأضعاف يعني أن التوسع يمكن أن يحدث داخل الطلب نفسه.", en: "A difference of tens of times means scaling can happen inside the request."},
  src: "Kubernetes documentation, pod startup; Firecracker microVM paper (boot latency).",
  ctl: [{k:'vb', l:{ar:"إقلاع آلة ثانية", en:"VM boot s"}, min:3, max:180, step:1, def:45, u:""},{k:'cs', l:{ar:"بدء حاوية ثانية", en:"Container start s"}, min:0.2, max:20, step:0.2, def:1.5, u:""}],
  calc: function(p){var r=p.vb/p.cs; return [{l:{ar:'إقلاع آلة',en:'VM boot'},v:VL.num(p.vb,1),u:'s',n:p.vb},
 {l:{ar:'بدء حاوية',en:'Container start'},v:VL.num(p.cs,2),u:'s',n:p.cs},
 {l:{ar:'النسبة',en:'Ratio'},v:'x'+VL.num(r,0),u:'',n:r}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'آلة افتراضية',en:'VM'},v:p.vb,text:VL.num(p.vb,0)+' s',color:g.P.c},
 {label:{ar:'حاوية',en:'Container'},v:p.cs,text:VL.num(p.cs,2)+' s',color:g.P.b}],{y:130,rowH:80,x:250,max:p.vb});
 g.caption({ar:'الفرق في الإقلاع لا في المعمار',en:'the gap is boot, not architecture'});}
};

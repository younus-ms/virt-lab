export default {
  id: 37, cat: 'd',
  t: {ar: "كثافة الحاويات على المضيف", en: "Container density on a host"},
  idea: {ar: "الحاوية لا تحمل نواة، فكل ذاكرتها للتطبيق. الكثافة تحسب من الحد المخصص لكل حاوية مع هيكل صغير، لا من حجم نظام كامل.", en: "A container carries no kernel, so its memory goes to the app. Density comes from the per-container limit plus a small overhead, not a whole OS."},
  plain: {
    ar: {p: [
      "الحاوية مش جهاز كامل، هي عملية أو أكتر على نفس نظام التشغيل، فمش بتحمل نواة ولا نظام كامل في الذاكرة. عشان كده الذاكرة اللي بتاخدها = الحد اللي حددته ليها + هيكل صغير لحاجات زي مساحة العمل والملفات المؤقتة. الكثافة هي عدد الحاويات اللي تقدر تشغلها على مضيف واحد، وبتتحسب من الذاكرة المتاحة بعد ما تخصم منها اللي محجوز للنظام.",
      "خدها بجراج للعربيات: الجراج اللي بيشيل عربيات ملاكي بيشيل عدد كبير، لأن كل واحدة بتاخد مساحة صغيرة ومش محتاجة مساحة لدوران عربية نقل. الجراج نفسه هو المضيف، والعربيات الملاكي هي الحاويات، والمساحة اللي مش محتاجها دي هي نظام التشغيل اللي الحاوية مش شايلته.",
      "الأرقام: الذاكرة 128 جيجابايت ناقص 4 محجوزة للنظام = 124 جيجابايت = 126,976 ميجابايت. كل حاوية بتاخد 512 + 20 = 532 ميجابايت، وده الرقم التاني على الشاشة. الكثافة = 126,976 ÷ 532 = 238 حاوية، وده الرقم الأول. ومقارنة بالآلات الافتراضية اللي بتاخد 4 أضعاف الذاكرة زائد 2 جيجابايت للنظام = 126,976 ÷ 4,096 = 31 آلة، فالنسبة = 238 ÷ 31 = 7.7 مرة، وده الرقم التالت.",
      "ليه ده يهمك بره الدرس؟ الكثافة العالية دي مكسب حقيقي في الفلوس، بس هي نفسها الخطر: 238 حاوية على مضيف واحد يعني إن عطل واحد أو حاوية شريرة تقدر تأثر على جيرانها كلهم، ولهذا الحدود والمحاذير مش رفاهية."
    ], why: "الخلاصة: الكثافة بتطلع من إن الحاوية مش شايلة نظام، ومن غير حدود ذاكرة الكثافة دي بتتحول لزحام."},
    en: {p: [
      "A container is not a full machine, it is one process or more on the same operating system, so it carries no kernel and no whole system in memory. Its memory is therefore the limit you set plus a small overhead for things like working space and temporary files. Density is how many containers a single host can run, and it comes from available memory after subtracting what is reserved for the system.",
      "Think of a car park: a car park for private cars holds a large number, because each takes a small space and none needs room to turn a lorry. The car park is the host, the private cars are the containers, and the space they do not need is the operating system a container does not carry.",
      "The numbers: 128 gigabytes minus 4 reserved for the system is 124 gigabytes, so 126,976 megabytes. Each container takes 512 plus 20, so 532 megabytes, the second figure on the screen. Density is 126,976 divided by 532, which is 238 containers, the first figure. Against virtual machines that take four times the memory plus 2 gigabytes for the system, 126,976 divided by 4,096 is 31 machines, so the ratio is 238 divided by 31, which is 7.7 times, the third figure.",
      "Why this matters outside the classroom: that density is real money saved, and it is also the risk: 238 containers on one host means one fault or one hostile container can affect all its neighbours, which is why limits and guardrails are not a luxury."
    ], why: "The takeaway: density comes from a container carrying no system, and without memory limits that density turns into congestion."}
  },
  eq: "n = floor((host_mem - reserve) / (limit + overhead))",
  simp: {ar: "يفترض أن كل الحاويات تصل إلى حدها معًا، وهو أسوأ حالة.", en: "Assumes every container reaches its limit at once, which is the worst case."},
  take: {ar: "الكثافة العالية بلا حدود ذاكرة تعني أن أول حاوية مشغولة تزاحم الجميع.", en: "High density without memory limits means the first busy container competes with all."},
  src: "Kubernetes documentation, node allocatable and pod density.",
  ctl: [{k:'hm', l:{ar:"ذاكرة المضيف GB", en:"Host memory GB"}, min:16, max:1024, step:16, def:128, u:""},{k:'rv', l:{ar:"محجوز للنظام GB", en:"System reserve GB"}, min:1, max:32, step:1, def:4, u:""},{k:'lim', l:{ar:"حد الحاوية MB", en:"Limit MB"}, min:64, max:4096, step:64, def:512, u:""},{k:'ov', l:{ar:"هيكل MB", en:"Overhead MB"}, min:5, max:100, step:5, def:20, u:""}],
  calc: function(p){var n=Math.floor((p.hm-p.rv)*1024/(p.lim+p.ov)); return [{l:{ar:'حاويات على المضيف',en:'Containers per host'},v:String(n),u:'',n:n},
 {l:{ar:'ذاكرة لكل حاوية',en:'Memory each'},v:String(p.lim+p.ov),u:'MB',n:p.lim+p.ov},
 {l:{ar:'مقابل آلات افتراضية بنفس الذاكرة',en:'Versus VMs at same memory'},v:VL.num(n/Math.max(1,Math.floor((p.hm-p.rv)*1024/(p.lim*4+2048))),1),u:'x',n:n}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'حد الحاوية',en:'Container limit'},v:p.lim,text:p.lim+' MB',color:g.P.b},
 {label:{ar:'مع الهيكل',en:'With overhead'},v:p.lim+p.ov,text:(p.lim+p.ov)+' MB',color:g.P.a}],{y:130,rowH:80,x:250,max:p.lim+p.ov});
 g.big(String(t[0].n),{ar:'حاوية على هذا المضيف',en:'containers on this host'},W/2,H-56,g.P.b);}
};

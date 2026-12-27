export default {
  id: 94, cat: 'j',
  t: {ar: "كثافة الآلات مقابل الحاويات", en: "VM versus container density"},
  idea: {ar: "الآلة تحمل نظامًا كاملًا لكل خدمة. الحاوية تحمل العملية وحدها. الفرق في الذاكرة هو الفرق في الكثافة.", en: "A VM carries a full OS per service. A container carries the process alone. The memory difference is the density difference."},
  plain: {
    ar: {p: [
      "الآلة الافتراضية بتحمل نظام تشغيل كامل لكل خدمة، والنظام ده بياكل ذاكرة حتى لو الخدمة صغيرة. الحاوية بتحمل العملية بس، لأن النواة مشتركة. الفرق في الذاكرة هو اللي بيفرق في الكثافة: نفس المضيف بيشيل عدد أكبر بكتير من الحاويات، والكثافة النسبية هي النسبة بين العددين.",
      "خدها بسكن الطلبة: الأوضة المفروشة فيها سرير ومكتب ومطبخ صغير، وبتشيل طالب واحد. السرير في سكن مشترك بيشيل واحد كمان، بس المساحة المشتركة بتخدم عشرين. نفس الغرض، مساحة مختلفة لكل واحد.",
      "الأرقام: الذاكرة المتاحة = 256 − 16 محجوزة = 240 جيجابايت. الآلات = 240 ÷ 16 = 15 آلة، وده الرقم الأول على الشاشة. الحاويات = 240 ÷ 0.5 = 480 حاوية، وده الرقم التاني. والكثافة النسبية = 480 ÷ 15 = ×32، وده الرقم التالت. جرّب ترفع ذاكرة الحاوية لـ 2 جيجابايت وشوف النسبة بتنزل لـ ×8.",
      "ليه ده يهمك بره الدرس؟ الفرق في الكثافة حقيقي، بس معناه عزل أقل: 480 حاوية على نواة واحدة بتتشارك الخطر، والآلات بتشتري عزلًا أكمل بذاكرة أكبر، والقرار بيعتمد على حساسية الشغل مش على الرقم."
    ], why: "الخلاصة: الكثافة بتيجي من غياب النظام، والعزل بتيجي من وجوده، وانت بتختار واحد منهم في كل خدمة."},
    en: {p: [
      "A virtual machine carries a whole operating system for every service, and that system eats memory even when the service is small. A container carries the process alone, because the kernel is shared. The memory difference is the density difference: the same host holds far more containers, and the relative density is the ratio between the two counts.",
      "Think of student housing: a furnished room has a bed, a desk and a small kitchen and houses one student. A bed in a shared dorm also houses one, but the shared space serves twenty. Same purpose, different space per person.",
      "The numbers: available memory is 256 minus 16 reserved, so 240 gigabytes. Machines are 240 divided by 16, so 15, the first figure on the screen. Containers are 240 divided by 0.5, so 480, the second figure. Relative density is 480 divided by 15, so times 32, the third figure. Raise container memory to 2 gigabytes and the ratio falls to times 8.",
      "Why this matters outside the classroom: the density gap is real, but it means less isolation: 480 containers on one kernel share the risk, and machines buy fuller isolation with more memory, and the decision follows the sensitivity of the work rather than the number."
    ], why: "The takeaway: density comes from the missing system and isolation from its presence, and you choose one per service."}
  },
  eq: "n = floor((host - reserve) / per_unit)",
  simp: {ar: "يفترض نفس الحد الأمني لكل وحدة؛ حاويات بلا حدود تتفوق على الورق فقط.", en: "Assumes the same safety margin per unit; containers without limits win only on paper."},
  take: {ar: "الفرق في الكثافة لا يعني أن الحاويات أفضل دائمًا؛ العزل ثمنه معروف.", en: "Higher density does not make containers always better; isolation has a known price."},
  src: "Kubernetes documentation, node capacity; VMware consolidation guidance.",
  ctl: [{k:'hm', l:{ar:"ذاكرة المضيف GB", en:"Host memory GB"}, min:32, max:2048, step:16, def:256, u:""},{k:'rv', l:{ar:"محجوز GB", en:"Reserve GB"}, min:1, max:64, step:1, def:16, u:""},{k:'vm', l:{ar:"ذاكرة الآلة GB", en:"VM memory GB"}, min:2, max:128, step:2, def:16, u:""},{k:'ct', l:{ar:"ذاكرة الحاوية GB", en:"Container memory GB"}, min:0.1, max:16, step:0.1, def:0.5, u:""}],
  calc: function(p){var v=Math.floor((p.hm-p.rv)/p.vm), c=Math.floor((p.hm-p.rv)/p.ct); return [{l:{ar:'آلات',en:'VMs'},v:String(v),u:'',n:v},
 {l:{ar:'حاويات',en:'Containers'},v:String(c),u:'',n:c},
 {l:{ar:'الكثافة النسبية',en:'Density ratio'},v:'x'+VL.num(c/v,1),u:'',n:c/v}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'آلات افتراضية',en:'VMs'},v:t[0].n,text:String(t[0].n),color:g.P.c},
 {label:{ar:'حاويات',en:'Containers'},v:t[1].n,text:String(t[1].n),color:g.P.b}],{y:130,rowH:80,x:250,max:t[1].n});
 g.caption({ar:'نفس الذاكرة، وحدات مختلفة',en:'same memory, different units'});}
};

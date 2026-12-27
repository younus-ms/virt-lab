export default {
  id: 99, cat: 'j',
  t: {ar: "نقطة التعادل بين العزل والكثافة", en: "Break-even between isolation and density"},
  idea: {ar: "الآلة تعطي عزلًا أكمل بكلفة ذاكرة أكبر. الحاوية تعطي كثافة أعلى بعزل أقل. نقطة التعادل هي حيث يتساوى الاثنان في الكلفة.", en: "A VM gives fuller isolation at higher memory cost. A container gives higher density with less isolation. The break-even is where the two cost the same."},
  plain: {
    ar: {p: [
      "الآلة الافتراضية بتدي عزلًا أكمل، والثمن إن كل آلة بتشيل نظام تشغيل كامل في الذاكرة، وده بيقلل عدد الخدمات اللي تقدر تشغلها. الحاوية بتدي كثافة أعلى لأنها مش شايلة نظام، بس عزل أقل. نقطة التعادل هي النقطة اللي الكلفتين فيها بيتساووا، والفرق بينهم اسمه فارق العزل، وهو اللي بتدفعه مقابل الطمأنينة.",
      "خدها بأوضة فندق لوحدك مقابل سرير في سكن مشترك: الاتنين بيوفروا مكان تنام فيه، بس الأوضة بتديك خصوصية أكبر وبتحجز مساحة أكبر، والسرير بيوفر مساحة ومش بيديك نفس الخصوصية. مفيش اختيار صح لكل الناس، فيه اختيار مناسب لكل حالة.",
      "الأرقام: 40 خدمة × (2 جيجابايت نظام + 0.5 تطبيق) = 100 جيجابايت لو آلات، وده الرقم الأول على الشاشة. ولو حاويات: 40 × 0.5 = 20 جيجابايت، وده الرقم التاني. وفارق العزل = 40 × 2 = 80 جيجابايت، وده الرقم التالت، يعني انت بتدفع 80 جيجابايت ذاكرة مقابل العزل.",
      "ليه ده يهمك بره الدرس؟ القرار مش بين حاجة أحسن وحاجة أوحش، هو بين كلفة ذاكرة وكلفة خطر، ومستأجرين غرب عن بعض أو بيانات حساسة بيفضلوا الآلة، وخدمات داخلية عادية بتفضل الحاوية."
    ], why: "الخلاصة: العزل بيتمن ذاكرة، والسؤال الصح هو قد إيه تستاهل الطمأنينة عندك."},
    en: {p: [
      "A virtual machine gives fuller isolation, and the price is that every machine carries a whole operating system in memory, which cuts the number of services you can run. A container gives higher density because it carries no system, but less isolation. The break-even is where the two costs are equal, and the gap between them is the isolation premium, the price you pay for peace of mind.",
      "Think of a hotel room alone against a bed in a shared dorm: both give you somewhere to sleep, but the room gives more privacy and reserves more space, and the bed saves space without the same privacy. There is no right choice for everyone, only a fitting choice for each case.",
      "The numbers: 40 services times (2 gigabytes system plus 0.5 application) is 100 gigabytes with machines, the first figure on the screen. With containers, 40 times 0.5 is 20 gigabytes, the second figure. The isolation premium is 40 times 2, so 80 gigabytes, the third figure: you pay 80 gigabytes of memory for the isolation.",
      "Why this matters outside the classroom: the decision is not between better and worse, it is between a memory cost and a risk cost, and tenants who are strangers or data that is sensitive favour the machine, while ordinary internal services favour the container."
    ], why: "The takeaway: isolation is priced in memory, and the right question is how much peace of mind is worth to you."}
  },
  eq: "vm_cost = (os + app) / isolation\ncontainer_cost = app / isolation",
  simp: {ar: "نموذج خطي بسيط؛ قيمة العزل نفسها غير قابلة للقياس بوحدة واحدة.", en: "A simple linear model; the value of isolation itself is not measurable in one unit."},
  take: {ar: "لا توجد إجابة عامة: القرار يتبع حساسية البيانات وعدد المستأجرين.", en: "There is no general answer: the decision follows data sensitivity and tenant count."},
  src: "NIST SP 800-190; CNCF multi-tenancy white paper.",
  ctl: [{k:'os', l:{ar:"كلفة النظام GB", en:"OS cost GB"}, min:0.5, max:8, step:0.5, def:2, u:""},{k:'ap', l:{ar:"كلفة التطبيق GB", en:"App GB"}, min:0.1, max:8, step:0.1, def:0.5, u:""},{k:'n', l:{ar:"عدد الخدمات", en:"Services"}, min:1, max:300, step:1, def:40, u:""}],
  calc: function(p){var vms=p.n*(p.os+p.ap), cts=p.n*p.ap, per=p.n*p.os; return [{l:{ar:'كلفة الآلات',en:'VM memory'},v:VL.num(vms,0),u:'GB',n:vms},
 {l:{ar:'كلفة الحاويات',en:'Container memory'},v:VL.num(cts,0),u:'GB',n:cts},
 {l:{ar:'فارق العزل',en:'Isolation premium'},v:VL.num(per,0),u:'GB',n:per}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'آلات',en:'VMs'},v:t[0].n,text:VL.num(t[0].n,0)+' GB',color:g.P.c},
 {label:{ar:'حاويات',en:'Containers'},v:t[1].n,text:VL.num(t[1].n,0)+' GB',color:g.P.b},
 {label:{ar:'ثمن العزل',en:'Isolation premium'},v:t[2].n,text:VL.num(t[2].n,0)+' GB',color:g.P.d}],{y:110,rowH:64,x:250,max:t[0].n});
 g.caption({ar:'العمود الثالث هو ما تدفعه مقابل العزل',en:'the third bar is what isolation costs you'});}
};

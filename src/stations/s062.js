export default {
  id: 62, cat: 'g',
  t: {ar: "القابل للتخصيص ليس السعة", en: "Allocatable is not capacity"},
  idea: {ar: "العقدة تعلن سعتها، لكن النظام يحجز لنفسه وللطرد قبل أن يقبل حاويات. ما يقبله المجدول هو الفارق.", en: "A node advertises its capacity, but the system reserves some for itself and for eviction before accepting pods. The scheduler sees the difference."},
  plain: {
    ar: {p: [
      "لما العقدة تقول إن عندها 64 نواة، الرقم ده اسمه السعة، وهو اللي في ورقة المواصفات. لكن المجدول مش بيشوف السعة، بيشوف رقم أقل اسمه القابل للتخصيص، لأن النظام بيحجز جزءًا لنفسه (عمليات النظام وخدمات العقدة) وجزءًا تاني هامش للطرد، وهو المساحة اللي بتسمح للنظام يطلع حاويات لما العقدة تضيق. الفرق بين الرقمين هو الحقيقة اللي بتخطط عليها.",
      "خدها بخزان مية في العمارة: مكتوب عليه 1000 لتر، بس فيه جزء محجوز للطوارئ وجزء للتنظيف ومش بينزل للشقق. اللي تقدر تستخدمه فعلًا أقل من الرقم المكتوب، ولو حسبت على 1000 هتلاقي الشقق بتخلص مية وانت مش فاهم.",
      "الأرقام: 64 نواة، 8% محجوزة للنظام و5% هامش طرد، يعني 13% مش متاحة. القابل للتخصيص = 64 × (1 − 0.13) = 55.7 نواة، وده الرقم الأول على الشاشة. المحجوز = 64 − 55.7 = 8.3 نواة، وده الرقم التاني. والنسبة من السعة = 13%، وده الرقم التالت. جرّب ترفع المحجوز لـ 20% وشوف القابل للتخصيص بينزل لـ 48.",
      "ليه ده يهمك بره الدرس؟ كل حساب كثافة بيبدأ من السعة الخام بيطلع متفائل، والفرق بيظهر في يوم الزحمة لما العقدة تبدأ تطرد حاويات وهي لسه «فيها مكان» على الورق."
    ], why: "الخلاصة: السعة إعلان والقابل للتخصيص واقع، والتخطيط يبدأ من التاني."},
    en: {p: [
      "When a node says it has 64 cores, that figure is capacity, what the specification sheet says. But the scheduler does not see capacity, it sees a smaller figure called allocatable, because the system reserves part for itself (system processes and node services) and another part as an eviction margin, the room that lets the system push containers out when the node tightens. The gap between the two figures is what you plan on.",
      "Think of a building water tank: it says 1000 litres, but part is reserved for emergencies and cleaning and never reaches the flats. What you can actually use is less than the printed number, and planning on 1000 leaves flats dry with no explanation.",
      "The numbers: 64 cores with 8 percent reserved for the system and 5 percent eviction margin means 13 percent unavailable. Allocatable is 64 times (1 minus 0.13), so 55.7 cores, the first figure on the screen. Reserved is 64 minus 55.7, so 8.3 cores, the second figure. The share of capacity is 13 percent, the third figure. Raise the reservation to 20 percent and allocatable falls to 48.",
      "Why this matters outside the classroom: every density calculation that starts from raw capacity comes out optimistic, and the gap shows on the busy day when the node starts evicting containers while the paper still says there is room."
    ], why: "The takeaway: capacity is a claim and allocatable is the reality, and planning starts from the second."},
  },
  eq: "allocatable = capacity - kube_reserved - eviction",
  simp: {ar: "القيم الافتراضية تعتمد على الموزع والإصدار؛ هنا نسب قابلة للضبط.", en: "Defaults depend on distribution and version; shares here are adjustable."},
  take: {ar: "مقارنة السعة الخام بعدد الحاويات تعطي أرقامًا متفائلة دائمًا.", en: "Sizing from raw capacity always gives optimistic pod counts."},
  src: "Kubernetes documentation, node allocatable and kube-reserved.",
  ctl: [{k:'c', l:{ar:"سعة العقدة أنوية", en:"Node capacity cores"}, min:4, max:256, step:1, def:64, u:""},{k:'k', l:{ar:"محجوز للنظام %", en:"System reserved %"}, min:0, max:30, step:1, def:8, u:""},{k:'e', l:{ar:"هامش الطرد %", en:"Eviction threshold %"}, min:0, max:20, step:1, def:5, u:""}],
  calc: function(p){var a=p.c*(1-p.k/100-p.e/100); return [{l:{ar:'قابل للتخصيص',en:'Allocatable'},v:VL.num(a,1),u:'cores',n:a},
 {l:{ar:'المحجوز',en:'Reserved'},v:VL.num(p.c-a,1),u:'cores',n:p.c-a},
 {l:{ar:'من السعة',en:'Of capacity'},v:VL.num(100*(1-a/p.c),1),u:'%',n:100*(1-a/p.c)}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:t[0].n,label:{ar:'قابل للتخصيص',en:'Allocatable'},color:g.P.b,text:VL.num(t[0].n,1)},
 {v:t[1].n,label:{ar:'محجوز',en:'Reserved'},color:g.P.c,text:VL.num(t[1].n,1)}],{y:110,h:70});
 g.caption({ar:'المجدول لا يرى السعة الخام، بل هذا الفارق',en:'the scheduler never sees raw capacity, only this difference'});}
};

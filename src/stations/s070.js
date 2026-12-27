export default {
  id: 70, cat: 'g',
  t: {ar: "حصة المساحة الاسمية", en: "Namespace quota"},
  idea: {ar: "الحصة تحدّ مجموع ما يمكن لحاويات مساحة اسمية أن تطلبه. الطلبات التي تتجاوز الحصة تُرفض عند الإنشاء لا عند التشغيل.", en: "A quota caps the total a namespace may request. Pods beyond it are rejected at creation, not at runtime."},
  plain: {
    ar: {p: [
      "مساحة الاسم في كوبرنيتس هي تقسيم منطقي للعنقود، زي قسم في شركة، فيه حاوياته وقواعده. الحصة هي سقف لمجموع الطلبات اللي مساحة الاسم دي مسموح لها تطلبها. الفرق المهم إن الحصة بتتنفذ وقت الإنشاء مش وقت التشغيل: الحاوية اللي هتعدي الحصة بتترفض من الأول، ومش بتتنشأ أصلًا.",
      "خدها بميزانية قسم: القسم بياخد مبلغ شهري محدد، وكل طلب شراء بيدخل في الحساب. لو الميزانية خلصت، الطلب الجديد بيترفض قبل ما يتنفذ، ومش بيصرف وبعدين يقولك تجاوزت.",
      "الأرقام: 20 حاوية × 1.5 نواة = 30 نواة مطلوبة، وده الرقم الأول على الشاشة. الحصة 40 نواة، فالمتبقي = 10 نواة، وده الرقم التاني. والاستخدام = 30 ÷ 40 = 75%، وده الرقم التالت. جرّب ترفع الحاويات لـ 30 وشوف الطلبات بقت 45، يعني تعدت الحصة بـ 5 نواة والإنشاء بيترفض.",
      "ليه ده يهمك بره الدرس؟ الحصة هي أرخص حماية من الجار المزعج: فريق بيشغل حاويات كتير بالغلط مش هيقدر ياكل سعة العنقود كله ويأثر على الباقي، وده بيفرق بين حادثة صغيرة وحادثة على مستوى الشركة."
    ], why: "الخلاصة: الحصة سقف طلبات بيتنفذ عند الإنشاء، فهي تمنع المشكلة قبل ما تحصل مش بعدها."},
    en: {p: [
      "A namespace in Kubernetes is a logical division of the cluster, like a department in a company, with its own containers and rules. A quota is a ceiling on the total requests that namespace may make. The important difference is that a quota is enforced at creation, not at run time: a container that would exceed it is refused up front and never created.",
      "Think of a department budget: the department gets a fixed monthly amount and every purchase order counts against it. When the budget runs out the new order is refused before it is executed, not paid first with a note saying you overspent.",
      "The numbers: 20 containers times 1.5 cores is 30 cores requested, the first figure on the screen. The quota is 40 cores, so remaining is 10 cores, the second figure. Usage is 30 divided by 40, so 75 percent, the third figure. Raise the containers to 30 and requests become 45, exceeding the quota by 5 cores, and creation is refused.",
      "Why this matters outside the classroom: a quota is the cheapest protection against the noisy neighbour. A team that starts too many containers by mistake cannot eat the whole cluster and affect everyone else, which is the difference between a small incident and a company-wide one."
    ], why: "The takeaway: a quota is a request ceiling enforced at creation, so it prevents the problem rather than reporting it afterwards."}
  },
  eq: "used = sum(requests)\nremaining = quota - used",
  simp: {ar: "يفترض أن كل حاوية تطلب الحد الأعلى؛ الطلبات الفعلية قد تكون أقل.", en: "Assumes every pod requests the maximum; actual requests may be lower."},
  take: {ar: "حصة صغيرة تمنع جارًا مزعجًا من ابتلاع العنقود كله.", en: "A small quota stops one noisy neighbour from eating the whole cluster."},
  src: "Kubernetes documentation, ResourceQuota.",
  ctl: [{k:'q', l:{ar:"الحصة أنوية", en:"Quota cores"}, min:1, max:500, step:1, def:40, u:""},{k:'n', l:{ar:"عدد الحاويات", en:"Pods"}, min:1, max:200, step:1, def:20, u:""},{k:'rq', l:{ar:"طلب الحاوية أنوية", en:"Pod request cores"}, min:0.1, max:16, step:0.1, def:1.5, u:""}],
  calc: function(p){var used=p.n*p.rq, rem=p.q-used; return [{l:{ar:'المطلوب',en:'Requested'},v:VL.num(used,1),u:'cores',n:used},
 {l:{ar:'المتبقي',en:'Remaining'},v:VL.num(rem,1),u:'cores',n:rem},
 {l:{ar:'الاستخدام',en:'Quota used'},v:VL.num(100*used/p.q,1),u:'%',n:100*used/p.q}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:Math.min(p.q,t[0].n),label:{ar:'مستخدم',en:'Used'},color:t[0].n>p.q?g.P.d:g.P.b,text:VL.num(Math.min(p.q,t[0].n),1)},
 {v:Math.max(0,t[1].n),label:{ar:'متبقٍ',en:'Free'},color:g.P.line,text:VL.num(Math.max(0,t[1].n),1)}],{y:110,h:70});
 g.caption({ar:'عند تخطي الحصة تُرفض الحاويات الجديدة',en:'past the quota new pods are rejected'});}
};

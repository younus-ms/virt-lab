export default {
  id: 55, cat: 'f',
  t: {ar: "توزيع الحمل على النسخ", en: "Load balancing across replicas"},
  idea: {ar: "الموازن يوزّع الطلبات على نسخ متساوية. النصيب يعتمد على عدد النسخ وعلى نسبة الطلبات التي تصل إليه.", en: "A balancer spreads requests across equal replicas. Each share depends on replica count and the traffic that reaches it."},
  plain: {
    ar: {p: [
      "لما الخدمة بتشتغل على أكتر من نسخة، فيه موزّع بياخد الطلبات ويوزعها عليهم بالتساوي. المحطة بتحسب نصيب كل نسخة: عدد الطلبات في الثانية ÷ عدد النسخ، ونسبة الاستخدام = النصيب ÷ قدرة النسخة الواحدة. لو النسبة قربت من 100%، النسخة بتبقى على الحافة، وأي زيادة صغيرة بتخليها تبطأ أو تفشل.",
      "خدها بكاشيرين في سوبرماركت: 3000 زبون في الساعة، وكل كاشير بيخلص 700 زبون في الساعة. لازم على الأقل 5 كاشير، ولو عايز كل واحد مرتاح تحت 70% من طاقته، تحتاج 7. الكاشير الزيادة بياخد نفس الراتب، بس بيوفر طابور طويل.",
      "الأرقام: 3000 طلب ÷ 6 نسخ = 500 طلب لكل نسخة، وده الرقم الأول على الشاشة. الاستخدام = 500 ÷ 700 = 71.4%، وده الرقم التاني. والنسخ اللازمة للحد الآمن 70% = 3000 ÷ (700 × 0.7) = 6.12، بنقرّب لفوق = 7 نسخ، وده الرقم التالت. جرّب تخلي القدرة 1000 وشوف النسخ اللازمة بتنزل لـ 5.",
      "ليه ده يهمك بره الدرس؟ التوسع الأفقي مش مجرد زيادة نسخ: كل نسخة ليها قدرة محددة، والاستخدام فوق 70% معناه إن أي عطل صغير في نسخة بتحمل الباقي فوق طاقته."
    ], why: "الخلاصة: العدد الصح بيتحسب من الطلبات والقدرة، ومفيش عدد نسخ صحيح دائمًا."},
    en: {p: [
      "When a service runs on more than one replica, a balancer takes requests and spreads them evenly. This station computes each replica share: requests per second divided by replica count, with utilisation being that share divided by one replica capacity. As utilisation approaches 100 percent the replica sits on the edge, and any small rise makes it slow or fail.",
      "Think of two cashiers in a supermarket: 3000 customers an hour and each cashier handles 700. You need at least 5, and if you want each under 70 percent of capacity you need 7. The extra cashier costs the same wage but removes a long queue.",
      "The numbers: 3000 requests divided by 6 replicas is 500 per replica, the first figure on the screen. Utilisation is 500 divided by 700, so 71.4 percent, the second figure. Replicas for the 70 percent line is 3000 divided by (700 times 0.7), which is 6.12, rounded up to 7, the third figure. Set capacity to 1000 and the count falls to 5.",
      "Why this matters outside the classroom: horizontal scaling is not just adding replicas. Each replica has a set capacity, and utilisation above 70 percent means any small failure leaves the rest carrying more than they can."
    ], why: "The takeaway: the right count comes from requests and capacity, and no replica count is right forever."}
  },
  eq: "per = rate / replicas\nutilisation = per / capacity",
  simp: {ar: "يفترض نسخًا متساوية وقدرة متطابقة؛ في الواقع تختلف الاستجابة والزمن.", en: "Assumes equal replicas and equal capacity; response time and latency actually vary."},
  take: {ar: "إضافة نسخة لا تنقص الزمن إلى النصف إن كانت قاعدة البيانات هي العنق.", en: "Adding a replica does not halve latency if the database is the bottleneck."},
  src: "Kubernetes documentation, Service and EndpointSlice; NGINX load balancing guide.",
  ctl: [{k:'r', l:{ar:"طلبات في الثانية", en:"Requests per second"}, min:50, max:50000, step:50, def:3000, u:""},{k:'n', l:{ar:"عدد النسخ", en:"Replicas"}, min:1, max:50, step:1, def:6, u:""},{k:'c', l:{ar:"قدرة النسخة طلب/ث", en:"Capacity per replica"}, min:50, max:5000, step:50, def:700, u:""}],
  calc: function(p){var per=p.r/p.n, u=100*per/p.c; return [{l:{ar:'نصيب النسخة',en:'Per replica'},v:VL.num(per,0),u:'req/s',n:per},
 {l:{ar:'استخدام النسخة',en:'Utilisation'},v:VL.num(u,1),u:'%',n:u},
 {l:{ar:'نسخ لازمة للحد الآمن',en:'Replicas for 70%'},v:String(Math.ceil(p.r/(p.c*0.7))),u:'',n:Math.ceil(p.r/(p.c*0.7))}];},
  draw: function(g,p,t,W,H,lang){var bars=[]; for(var i=1;i<=p.n;i++) bars.push({label:{ar:'نسخة '+i,en:'Replica '+i},v:t[0].n,text:VL.num(t[0].n,0),color:g.P.a});
 g.bars(bars,{y:90,rowH:Math.min(36,(H-140)/p.n),x:250,max:p.c});
 g.caption({ar:'الخط المرجعي هو قدرة النسخة الواحدة',en:'the reference line is one replica capacity'});}
};

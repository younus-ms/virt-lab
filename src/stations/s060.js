export default {
  id: 60, cat: 'f',
  t: {ar: "سياسة الشبكة: ما يُسمح", en: "Network policy: what is allowed"},
  idea: {ar: "بلا سياسة، كل حاوية تتحدث مع كل حاوية. السياسة تحدد الأزواج المسموحة، وسطح الاتصال ينكمش من مربع العدد إلى الأزواج المعلنة.", en: "Without policy every container talks to every container. A policy names allowed pairs, shrinking the surface from the square of the count to declared pairs."},
  plain: {
    ar: {p: [
      "بلا سياسة شبكة، كل حاوية تقدر تتكلم مع كل حاوية تانية في العنقود، وده معناه إن أي حاوية اتخترقت تقدر توصل لكل الخدمات. سياسة الشبكة هي مجموعة قواعد بتقول: الحاوية دي مسموح لها تكلم مين، والباقي ممنوع. الفرق بين الحالتين كبير لأنه بيكبر مع مربع عدد الخدمات، مش مع العدد نفسه.",
      "خدها بمبنى فيه أبواب: بلا سياسة، كل باب مفتوح لأي حد، وأي واحد دخل من أي باب يقدر يوصل لأي أوضة. بالسياسة، كل باب ليه لستة أسماء، واللي مش في اللستة ما يدخلش، فحتى لو حد دخل بالغلط، الطريق مقفول.",
      "الأرقام: 20 خدمة بلا سياسة = 20 × 19 = 380 زوج محتمل، وده الرقم الأول على الشاشة. بسياسة بتسمح باتصالين لكل خدمة = 20 × 2 = 40 زوج، وده الرقم التاني. وسطح الاتصال = 40 ÷ 380 = 10.5%، وده الرقم التالت. جرّب ترفع الخدمات لـ 50 وشوف الأزواج بتقفز لـ 2,450.",
      "ليه ده يهمك بره الدرس؟ الحركة بين الخدمات مش حاجة المستخدم بيشوفها، لكنها المكان اللي الحركة الجانبية فيه بتحصل، والسياسة هي أرخص حاجز تقدر تحطه من غير ما تلمس الكود."
    ], why: "الخلاصة: بلا سياسة كل زوج ممكن، والسياسة بتقصص السطح من مربع العدد لأرقام معلنة."},
    en: {p: [
      "Without a network policy, every container can talk to every other container in the cluster, which means any container that is compromised can reach every service. A network policy is a set of rules saying this container may talk to these and nothing else. The difference between the two cases is large because it grows with the square of the service count, not with the count.",
      "Think of a building with doors: with no policy every door is open to anyone, and whoever enters by any door can reach any room. With a policy each door has a list of names, and anyone not on the list does not enter, so even a wrong entry finds the path closed.",
      "The numbers: 20 services with no policy is 20 times 19, so 380 possible pairs, the first figure on the screen. With a policy allowing two peers each it is 20 times 2, so 40 pairs, the second figure. The reachable surface is 40 divided by 380, so 10.5 percent, the third figure. Raise services to 50 and the pairs jump to 2,450.",
      "Why this matters outside the classroom: traffic between services is not something the user sees, but it is where lateral movement happens, and a policy is the cheapest wall you can put up without touching the code."
    ], why: "The takeaway: without a policy every pair is possible, and a policy cuts the surface from the square of the count to declared pairs."}
  },
  eq: "all_pairs = n * (n - 1)\nallowed = n * k",
  simp: {ar: "يفترض اتصالًا ثنائي الاتجاه ومتساويًا؛ الاتجاه الواحد يقلّص أكثر.", en: "Assumes bidirectional symmetric traffic; one-way rules shrink it further."},
  take: {ar: "عشرون خدمة بلا سياسة تعني 380 زوجًا محتملًا، وبسياسة تعني 40.", en: "Twenty services without policy means 380 possible pairs; with policy, 40."},
  src: "Kubernetes documentation, NetworkPolicy; Cilium policy enforcement.",
  ctl: [{k:'n', l:{ar:"عدد الخدمات", en:"Services"}, min:2, max:200, step:1, def:20, u:""},{k:'k', l:{ar:"اتصالات مسموحة لكل خدمة", en:"Allowed peers each"}, min:0, max:50, step:1, def:2, u:""}],
  calc: function(p){var all=p.n*(p.n-1), al=p.n*p.k, pct=100*al/Math.max(1,all); return [{l:{ar:'أزواج بلا سياسة',en:'Pairs without policy'},v:VL.num(all,0),u:'',n:all},
 {l:{ar:'أزواج مسموحة',en:'Allowed pairs'},v:VL.num(al,0),u:'',n:al},
 {l:{ar:'سطح الاتصال',en:'Reachable surface'},v:VL.num(pct,1),u:'%',n:pct}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'كل الأزواج',en:'All pairs'},v:t[0].n,text:VL.num(t[0].n,0),color:g.P.d},
 {label:{ar:'المسموح',en:'Allowed'},v:t[1].n,text:VL.num(t[1].n,0),color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'النمو مربّع: ضعف الخدمات يعني أربعة أضعاف الأزواج',en:'growth is quadratic: double the services, four times the pairs'});}
};

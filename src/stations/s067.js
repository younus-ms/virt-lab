export default {
  id: 67, cat: 'g',
  t: {ar: "الموسّع التلقائي للعنقود", en: "Cluster autoscaler"},
  idea: {ar: "عندما لا تجد الحاويات مكانًا، يضيف الموسّع عقدة. العدد المطلوب هو مجموع الطلبات مقسومًا على القابل للتخصيص في العقدة.", en: "When pods find no room, the autoscaler adds a node. The count is total requests divided by node allocatable."},
  plain: {
    ar: {p: [
      "لما الحاويات متلاقيش مكان في العنقود، فيه برنامج اسمه الموسّع التلقائي للعنقود بيضيف سيرفر جديد. المحطة بتحسب العدد المطلوب: مجموع طلبات كل الحاويات ÷ ما تستوعبه العقدة الواحدة بعد الحجز. النتيجة بتتقرب لفوق، لأنك مش هتقدر تشتري نص عقدة، والعقدة الزيادة دي بتفضل فيها مساحة مش مستخدمة على طول.",
      "خدها بأتوبيسات لنقل موظفين: عندك 120 موظف، وكل أتوبيس بياخد 30. محتاج 4 أتوبيسات، بس لو عدد الموظفين 125 هتحتاج 5، والخامس هيمشي نصه فاضي كل يوم. مفيش أتوبيس بيتقسم.",
      "الأرقام: 120 حاوية × 0.8 نواة = 96 نواة إجمالي طلبات، وده الرقم التاني على الشاشة. العقد القابلة للتخصيص 30 نواة، فالعقد المطلوبة = 96 ÷ 30 = 3.2، بنقرّب لفوق = 4 عقد، وده الرقم الأول. واستخدام العنقود = 96 ÷ (4 × 30) = 80%، وده الرقم التالت، والـ 20% الفاضية دي هي ثمن التقريب.",
      "ليه ده يهمك بره الدرس؟ كل عقدة زيادة بتحمل تكلفة ثابتة شهرية، وكل ما الحاويات تكون صغيرة ومتنوعة، الفراغ في العقد بيزيد، والتوسع التلقائي بيتحول لمصدر تكلفة صامت."
    ], why: "الخلاصة: التوسع بيتقرب لفوق، والفراغ الناتج جزء من التكلفة، فحجم العقدة قرار اقتصادي."},
    en: {p: [
      "When containers find no room in the cluster, a program called the cluster autoscaler adds a new server. This station computes the count: the sum of all container requests divided by what one node holds after reservation. The result rounds up, because you cannot buy half a node, and that extra node keeps unused space permanently.",
      "Think of buses for staff: 120 employees and each bus takes 30. You need 4 buses, but at 125 employees you need 5, and the fifth runs half empty every day. No bus can be split.",
      "The numbers: 120 containers times 0.8 cores is 96 cores of total requests, the second figure on the screen. A node allocates 30 cores, so nodes needed is 96 divided by 30, which is 3.2, rounded up to 4, the first figure. Cluster use is 96 divided by (4 times 30), so 80 percent, the third figure, and that idle 20 percent is the price of rounding.",
      "Why this matters outside the classroom: every extra node carries a fixed monthly cost, and the smaller and more varied your containers, the more empty space each node holds, turning autoscaling into a quiet cost."
    ], why: "The takeaway: scaling rounds up, the leftover space is part of the cost, so node size is an economic decision."}
  },
  eq: "nodes = ceil(total_request / allocatable)",
  simp: {ar: "يفترض أن الحاويات تُحزم بلا فاقد؛ في الواقع تترك كل عقدة فراغًا.", en: "Assumes perfect packing; in reality every node keeps some slack."},
  take: {ar: "الإضافات تُقرّب لأعلى، فكل عقدة إضافية تحمل فراغًا دائمًا.", en: "Additions round up, so every extra node carries permanent slack."},
  src: "Kubernetes documentation, cluster autoscaler; Karpenter concepts.",
  ctl: [{k:'p', l:{ar:"عدد الحاويات", en:"Pods"}, min:5, max:2000, step:5, def:120, u:""},{k:'rq', l:{ar:"طلب الحاوية أنوية", en:"Pod request cores"}, min:0.1, max:8, step:0.1, def:0.8, u:""},{k:'a', l:{ar:"قابل للتخصيص أنوية", en:"Node allocatable cores"}, min:1, max:128, step:1, def:30, u:""}],
  calc: function(p){var tot=p.p*p.rq, n=Math.ceil(tot/p.a), used=tot/(n*p.a)*100; return [{l:{ar:'عقد مطلوبة',en:'Nodes needed'},v:String(n),u:'',n:n},
 {l:{ar:'إجمالي الطلبات',en:'Total requests'},v:VL.num(tot,1),u:'cores',n:tot},
 {l:{ar:'استخدام العنقود',en:'Cluster use'},v:VL.num(used,1),u:'%',n:used}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'الطلبات',en:'Requests'},v:t[1].n,text:VL.num(t[1].n,1),color:g.P.a},
 {label:{ar:'السعة المضافة',en:'Added capacity'},v:t[0].n*p.a,text:VL.num(t[0].n*p.a,1),color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n*p.a});
 g.caption({ar:'الفارق بين العمودين هو الفراغ الذي تدفعه',en:'the gap is slack you pay for'});}
};

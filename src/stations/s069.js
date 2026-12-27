export default {
  id: 69, cat: 'g',
  t: {ar: "التباعد بين النسخ", en: "Spreading replicas"},
  idea: {ar: "قاعدة التباعد تمنع وضع نسختين على عقدة واحدة. السقف لكل عقدة هو عدد النسخ مقسومًا على العقد، مقرّبًا لأعلى.", en: "An anti-affinity rule keeps two replicas off one node. The per-node ceiling is replicas divided by nodes, rounded up."},
  plain: {
    ar: {p: [
      "لما الخدمة بتشتغل على أكتر من نسخة، النسخ دي بتتوزع على العقد. فيه قاعدة اسمها التباعد بتمنع إن نسختين من نفس الخدمة يقعدوا على نفس العقدة، عشان لو العقدة وقعت ما يقعش الخدمة كلها. السقف لكل عقدة هو عدد النسخ ÷ عدد العقد، مقرّب لأعلى، والتقرير لفوق ده معناه إن ممكن يكون فيه فراغ.",
      "خدها بنسخ من مفتاح البيت: لو كل النسخ في جيب واحد، وضاع الجيب، خلصت. لو وزعتهم على تلات جيوب، ضياع جيب واحد بيسيبك بتقدر تدخل. بس لو عندك 4 نسخ و3 جيوب، جيب واحد هيبقى فيه نسختين، وضياعه بيخسرك نص النسخ.",
      "الأرقام: 6 نسخ ÷ 3 عقد = 2 نسخة كحد أقصى لكل عقدة، وده الرقم الأول على الشاشة. الأماكن المحجوزة = 2 × 3 = 6، وده الرقم التاني. وخسارة عقدة واحدة = 2 ÷ 6 = 33.3% من القدرة، وده الرقم التالت. جرّب ترفع النسخ لـ 10 وشوف خسارة العقدة بتنزل لـ 25%."
      ,"ليه ده يهمك بره الدرس؟ التباعد هو اللي بيفرق بين عطل في عقدة وعطل في الخدمة كلها، ومن غيره التوزيع بيفضل شكليًا حتى لو الأرقام كلها تمام."
    ], why: "الخلاصة: التباعد بيحمي من فقدان عقدة، لكن كل عقدة زيادة أو نسخة زيادة بتحسن الرقم، فحسب الاتنين مع بعض."},
    en: {p: [
      "When a service runs several replicas, those replicas spread across nodes. A rule called anti-affinity stops two replicas of the same service sitting on one node, so that if the node fails the whole service does not fail with it. The per-node ceiling is replicas divided by nodes, rounded up, and rounding up means there may be empty space.",
      "Think of copies of your house key: keep them all in one pocket and losing that pocket leaves you locked out. Spread them across three pockets and losing one still lets you in. But with four copies and three pockets, one pocket holds two, and losing it costs you half the copies.",
      "The numbers: 6 replicas divided by 3 nodes gives at most 2 per node, the first figure on the screen. Slots reserved are 2 times 3, so 6, the second figure. Losing one node costs 2 divided by 6, so 33.3 percent of capacity, the third figure. Raise replicas to 10 and the loss per node falls to 25 percent.",
      "Why this matters outside the classroom: spreading is what separates a failure in one node from a failure of the whole service, and without it the distribution stays decorative even when all the numbers look right."
    ], why: "The takeaway: spreading protects against losing a node, and each extra node or replica improves the figure, so count both together."}
  },
  eq: "per_node = ceil(replicas / nodes)",
  simp: {ar: "يفترض أن كل العقد متساوية ومتاحة؛ عقدة ممتلئة تفرض خرق القاعدة.", en: "Assumes all nodes equal and free; a full node forces a soft rule to break."},
  take: {ar: "ست نسخ على ثلاث عقد تعني نسختين لكل عقدة، فخسارة عقدة تفقد ثلث القدرة.", en: "Six replicas on three nodes means two each, so losing a node loses a third of capacity."},
  src: "Kubernetes documentation, pod anti-affinity and topology spread constraints.",
  ctl: [{k:'r', l:{ar:"عدد النسخ", en:"Replicas"}, min:2, max:60, step:1, def:6, u:""},{k:'n', l:{ar:"عدد العقد", en:"Nodes"}, min:1, max:20, step:1, def:3, u:""}],
  calc: function(p){var per=Math.ceil(p.r/p.n), used=per*p.n; return [{l:{ar:'أقصى نسخ لكل عقدة',en:'Max per node'},v:String(per),u:'',n:per},
 {l:{ar:'أماكن محجوزة',en:'Slots reserved'},v:String(used),u:'',n:used},
 {l:{ar:'فقدان عقدة',en:'Losing one node'},v:VL.num(100*per/p.r,1),u:'%',n:100*per/p.r}];},
  draw: function(g,p,t,W,H,lang){var rows=[]; for(var i=1;i<=Math.min(p.n,6);i++) rows.push({name:{ar:'عقدة '+i,en:'Node '+i},segs:[{v:t[0].n,color:g.P.a,text:String(t[0].n)}]});
 g.lanes(rows,{y:100,rowH:Math.min(40,(H-140)/Math.min(p.n,6)),x:200});
 g.caption({ar:'كل صف عقدة، والمقاطع نسخها',en:'one row per node, segments are replicas'});}
};

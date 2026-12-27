export default {
  id: 59, cat: 'f',
  t: {ar: "زمن الحاوية عبر العقد", en: "Pod to pod across nodes"},
  idea: {ar: "حاويتان على العقدة نفسها تتحادثان عبر جسر محلي. وعلى عقدتين تمرّ الحزمة بجسر ثم تغليف ثم شبكة ثم فك تغليف.", en: "Two pods on one node talk over a local bridge. Across nodes the packet crosses a bridge, gets encapsulated, crosses the network and is decapsulated."},
  plain: {
    ar: {p: [
      "لما حاويتين على نفس السيرفر بيتكلموا، الحزمة بتعدي على جسر محلي جوّه الجهاز، ومشوارها قصير. لما يكونوا على سيرفرين مختلفين، الحزمة بتعدي على جسر، تتحط جوّه حزمة تانية (تغليف)، تعدي على الشبكة بين السيرفرين، وتتفك في الطرف التاني (فك تغليف)، وبعدين توصل للحاوية. كل خطوة من دول بتضيف زمن.",
      "خدها بمشوار جوّه العمارة نفسها مقابل مشوار لمبنى تاني: الأول سلم ودقيقة، والتاني لازم تنزل وتاخد عربية وتستنى إشارات وتوصل. نفس الشخص ونفس الغرض، بس الطريق أطول.",
      "الأرقام: على العقدة نفسها 60 ميكروثانية، وده الرقم التاني على الشاشة. عبر العقد = 60 + (20 × 2) + 120 = 220 ميكروثانية، وده الرقم الأول، لأن التغليف بيتحسب مرتين (تحط وتفك). والمضاعف = 220 ÷ 60 = 3.7 مرة، وده الرقم التالت. جرّب ترفع زمن الشبكة لـ 300 وشوف المضاعف بيطلع لـ 6.7.",
      "ليه ده يهمك بره الدرس؟ في نظام فيه 50 خدمة بتتكلم مع بعضها بآلاف الطلبات الصغيرة في الثانية، الفرق بين 60 و220 ميكروثانية بيتحول لتأخير محسوس، ولهذا التصميم الجيد بيحاول يخلي الخدمات اللي بتتكلم كتير على نفس العقدة."
    ], why: "الخلاصة: المسافة بين الحاويات بتتحول لزمن، فالتصميم الصح يبدأ من مين بيكلم مين."},
    en: {p: [
      "When two containers sit on the same server, the packet crosses a local bridge inside the machine and its journey is short. When they are on different servers, the packet crosses a bridge, is placed inside another packet (encapsulation), crosses the network between servers and is unwrapped at the far end (decapsulation), then reaches the container. Each step adds time.",
      "Think of a trip inside the same building versus a trip to another building: the first is stairs and a minute, the second needs going down, taking a car, waiting at lights and arriving. Same person and same purpose, longer road.",
      "The numbers: 60 microseconds on the same node, the second figure on the screen. Across nodes it is 60 plus (20 times 2) plus 120, so 220 microseconds, the first figure, because encapsulation counts twice, in and out. The multiplier is 220 divided by 60, so 3.7 times, the third figure. Raise network time to 300 and the multiplier climbs to 6.7.",
      "Why this matters outside the classroom: in a system where fifty services call each other with thousands of small requests a second, the gap between 60 and 220 microseconds becomes felt delay, which is why good design keeps the chatty services on the same node."
    ], why: "The takeaway: distance between containers turns into time, so good design starts from who talks to whom."}
  },
  eq: "t_cross = t_same + encap + net + decap",
  simp: {ar: "قيم الزمن توضيحية؛ لا تحسب الازدحام ولا إعادة الترتيب.", en: "Latency values are illustrative; congestion and reordering are not modelled."},
  take: {ar: "الفارق يظهر في الأعباء التي تصنع آلاف الطلبات الصغيرة بين الخدمات.", en: "The gap shows in workloads making thousands of small service calls."},
  src: "Kubernetes documentation, cluster networking; Cilium benchmark reports.",
  ctl: [{k:'s', l:{ar:"زمن نفس العقدة us", en:"Same node us"}, min:20, max:300, step:5, def:60, u:""},{k:'e', l:{ar:"تغليف us", en:"Encap us"}, min:5, max:100, step:1, def:20, u:""},{k:'n', l:{ar:"شبكة us", en:"Network us"}, min:10, max:500, step:5, def:120, u:""}],
  calc: function(p){var c=p.s+p.e*2+p.n, r=c/p.s; return [{l:{ar:'عبر العقد',en:'Across nodes'},v:VL.num(c,0),u:'us',n:c},
 {l:{ar:'على العقدة نفسها',en:'Same node'},v:VL.num(p.s,0),u:'us',n:p.s},
 {l:{ar:'المضاعف',en:'Multiplier'},v:'x'+VL.num(r,1),u:'',n:r}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'على العقدة',en:'Same node'},v:p.s,text:VL.num(p.s,0)+' us',color:g.P.b},
 {label:{ar:'تغليف',en:'Encap'},v:p.e*2,text:VL.num(p.e*2,0)+' us',color:g.P.c},
 {label:{ar:'شبكة',en:'Network'},v:p.n,text:VL.num(p.n,0)+' us',color:g.P.a}],{y:110,rowH:64,x:250,max:t[0].n});
 g.caption({ar:'مجموع المقاطع هو زمن العبور بين العقدتين',en:'the segments add up to the cross-node time'});}
};

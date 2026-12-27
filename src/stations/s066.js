export default {
  id: 66, cat: 'g',
  t: {ar: "أصناف الجودة: طلبات وحدود", en: "Quality of service: requests and limits"},
  idea: {ar: "الطلب هو ما يضمنه المجدول، والحد هو ما يسمح به. تساوي الاثنين يعطي ضمانًا كاملًا، واختلافهما يعطي صنفًا وسطًا.", en: "A request is what the scheduler guarantees; a limit is what the container may use. Equal values give full guarantee; different values give a middle class."},
  plain: {
    ar: {p: [
      "في كوبرنيتس كل حاوية ليها رقمين للمعالج: الطلب والحد. الطلب هو اللي المجدول بيضمنه ويحسبه وقت التوزيع، والحد هو أقصى اللي الحاوية مسموح لها تستخدمه لو فيه مكان. لما الطلب يساوي الحد، الحاوية بتاخد صنف اسمه Guaranteed، يعني مضمونة بالكامل. لما يكون فيه طلب وحد مختلفين، الصنف Burstable. ولما مفيش طلب ولا حد، الصنف BestEffort، ودي أول اللي بتطرد.",
      "خدها بحجز كرسي في قاعة: الطلب هو الكرسي المكتوب باسمك، والحد هو أقصى عدد كراسي تقدر تستخدمه لو القاعة فيها مكان فاضي. لو الكرسي المحجوز والحد واحد، محدش هيقدر ياخد مكانك، ولو الحد أكبر من المحجوز، بتقعد على كرسي وتقدر تفتح كرسي جنبه وقت الخلو بس.",
      "الأرقام: الطلب 0.5 والحد 2، فالصنف Burstable، وده الرقم الأول على الشاشة. نسبة الحد للطلب = 2 ÷ 0.5 = 4 أضعاف، وده الرقم التاني، يعني الحاوية ممكن تاخد أربع أضعاف اللي حجزته لو العقدة فاضية. والمضمون = 0.5 نواة بس، وده الرقم التالت. جرّب تخلي الحد 0.5 زي الطلب وشوف الصنف بيتحول لـ Guaranteed.",
      "ليه ده يهمك بره الدرس؟ الصنف مش بيحمي من القتل عند تجاوز الحد، هو بيحدد ترتيب الطرد، فالحاوية اللي بلا طلبات ولا حدود بتطرد الأولى لأنها محجزة والا حاجة."
    ], why: "الخلاصة: الطلب حماية والحد سقف، وتخليهم متساويين هو الطريقة الوحيدة للضمان الحقيقي."},
    en: {p: [
      "In Kubernetes every container has two processor numbers: the request and the limit. The request is what the scheduler guarantees and counts when placing, and the limit is the most the container may use if there is room. When request equals limit the container gets the class Guaranteed, meaning fully protected. When there is a request and a different limit the class is Burstable. When there is neither, the class is BestEffort, and those are evicted first.",
      "Think of booking a seat in a hall: the request is the seat with your name on it, and the limit is the most seats you may use if the hall has space. If your booked seat and your limit are the same, nobody can take your place, and if the limit is larger, you sit in one seat and may open another beside it only when the hall is quiet.",
      "The numbers: request 0.5 and limit 2, so the class is Burstable, the first figure on the screen. Limit to request is 2 divided by 0.5, so four times, the second figure: the container may take four times what it reserved if the node is quiet. Guaranteed is only 0.5 cores, the third figure. Set the limit to 0.5 like the request and the class becomes Guaranteed.",
      "Why this matters outside the classroom: the class does not protect against being killed at the limit, it sets the eviction order, so a container with no requests and no limits is evicted first because it reserved nothing."
    ], why: "The takeaway: the request is protection and the limit is a ceiling, and making them equal is the only way to real guarantee."}
  },
  eq: "guaranteed if requests == limits for all",
  simp: {ar: "الصنف لا يمنع القتل عند تجاوز الحد؛ يحدد ترتيب الطرد فقط.", en: "The class does not prevent a kill at the limit; it only sets eviction order."},
  take: {ar: "حاوية بلا طلبات ولا حدود تُطرد أولًا، لأنها لا تحجز شيئًا.", en: "A container with no requests or limits is evicted first because it reserves nothing."},
  src: "Kubernetes documentation, pod quality of service classes.",
  ctl: [{k:'rq', l:{ar:"الطلب أنوية", en:"Request cores"}, min:0, max:8, step:0.1, def:0.5, u:""},{k:'lm', l:{ar:"الحد أنوية", en:"Limit cores"}, min:0.1, max:16, step:0.1, def:2, u:""}],
  calc: function(p){var cls=p.rq===0?'BestEffort':(p.rq===p.lm?'Guaranteed':'Burstable'), ratio=p.rq>0?p.lm/p.rq:0;
 return [{l:{ar:'الصنف',en:'Class'},v:cls,u:'',n:ratio},
 {l:{ar:'نسبة الحد إلى الطلب',en:'Limit to request'},v:p.rq>0?VL.num(ratio,2):'—',u:'x',n:ratio},
 {l:{ar:'المضمون',en:'Guaranteed'},v:VL.num(p.rq,2),u:'cores',n:p.rq}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'الطلب المضمون',en:'Guaranteed'},v:p.rq,text:VL.num(p.rq,2),color:g.P.b},
 {label:{ar:'الحد الأقصى',en:'Limit'},v:p.lm,text:VL.num(p.lm,2),color:g.P.a}],{y:130,rowH:80,x:250,max:Math.max(p.lm,0.1)});
 g.caption({ar:'المسافة بينهما هي ما يمكن استخدامه بلا ضمان',en:'the gap is usable but not guaranteed'});}
};

export default {
  id: 68, cat: 'g',
  t: {ar: "ترتيب الطرد عند الضغط", en: "Eviction order under pressure"},
  idea: {ar: "عندما تضيق العقدة، يطرد النظام الحاويات التي تتجاوز طلباتها أكثر من غيرها، وتبدأ الأقل ضمانًا.", en: "When a node runs short, the system evicts the pods furthest above their requests, least guaranteed first."},
  plain: {
    ar: {p: [
      "لما العقدة تضيق في الذاكرة، النظام لازم يطلع حاويات عشان يفضل شغال، والعملية دي اسمها الطرد. الترتيب مش عشوائي: بيبدأ بالحاويات اللي بتستهلك أكتر من اللي حجزته بفارق كبير، لأن دي هي اللي بتاخد مساحة مش محجوزة لها. يعني الحاوية اللي طلبت 1 جيجابايت وبتستهلك 6 هي أولى بالطرد من حاوية طلبت 10 وبتستهلك 12.",
      "خدها بمصعد مكتوب عليه حد أقصى للوزن: لما الوزن يعدي، النظام بيطلب من اللي زايد عن حجزه إنه ينزل الأول، حتى لو فيه ناس تانية في المصعد وزنها أكبر في المطلق، لأنهم داخلين في حدود اللي مسموح لهم.",
      "الأرقام: الحاوية الأولى بتستهلك 6 وطلبت 1، فالتجاوز = 5 جيجابايت، وده الرقم الأول على الشاشة. التانية بتستهلك 12 وطلبت 10، فالتجاوز = 2 جيجابايت، وده الرقم التاني. فالأولى هي اللي تتطرد، وده الرقم التالت. جرّب تخلي طلب الأولى 4 وشوف الترتيب بيتعكس.",
      "ليه ده يهمك بره الدرس؟ الطرد بيحصل في أسوأ لحظة، واللي بيتطرد هو اللي كتب طلبات صغيرة عشان يحشر حاويات، فالغلط في الطلب بيظهر بعد شهور في صورة عطل مفاجئ."
    ], why: "الخلاصة: الطرد بيقيس الفرق بين الاستهلاك والطلب، فالطلب الصادق هو اللي بيحميك."},
    en: {p: [
      "When a node tightens on memory the system must push containers out to keep running, and that is eviction. The order is not random: it starts with the containers consuming far more than they reserved, because those are the ones taking space not reserved for them. A container that requested 1 gigabyte and uses 6 is evicted before one that requested 10 and uses 12.",
      "Think of a lift with a maximum weight: when it is exceeded, the system asks whoever is over their allowance to step out first, even if others inside weigh more in absolute terms, because they are within what they were allowed.",
      "The numbers: the first container uses 6 and requested 1, so excess is 5 gigabytes, the first figure on the screen. The second uses 12 and requested 10, so excess is 2 gigabytes, the second figure. So the first is evicted, the third figure. Set the first request to 4 and the order flips.",
      "Why this matters outside the classroom: eviction happens at the worst possible moment, and the one evicted is the one that wrote small requests to cram in containers, so a wrong request shows up months later as a sudden outage."
    ], why: "The takeaway: eviction measures the gap between usage and request, so an honest request is what protects you."},
  },
  eq: "excess = usage - request",
  simp: {ar: "يفترض أن الترتيب يحسب من الطلب فقط؛ الأولوية والفئة يعدّلانه.", en: "Assumes ordering uses requests alone; priority and class modify it."},
  take: {ar: "حاوية تستهلك ضعف طلبها تُطرد قبل حاوية تستهلك ضعف حجمها بطلب صادق.", en: "A pod using twice its request is evicted before one using twice the size with an honest request."},
  src: "Kubernetes documentation, node-pressure eviction ranking.",
  ctl: [{k:'a', l:{ar:"استهلاك الحاوية الأولى GB", en:"Pod one usage GB"}, min:0.5, max:64, step:0.5, def:6, u:""},{k:'ra', l:{ar:"طلب الحاوية الأولى GB", en:"Pod one request GB"}, min:0.1, max:64, step:0.1, def:1, u:""},{k:'b', l:{ar:"استهلاك الحاوية الثانية GB", en:"Pod two usage GB"}, min:0.5, max:64, step:0.5, def:12, u:""},{k:'rb', l:{ar:"طلب الحاوية الثانية GB", en:"Pod two request GB"}, min:0.1, max:64, step:0.1, def:10, u:""}],
  calc: function(p){var ea=p.a-p.ra, eb=p.b-p.rb, first=ea>eb?'one':'two'; return [{l:{ar:'تجاوز الأولى',en:'Excess one'},v:VL.num(ea,1),u:'GB',n:ea},
 {l:{ar:'تجاوز الثانية',en:'Excess two'},v:VL.num(eb,1),u:'GB',n:eb},
 {l:{ar:'تُطرد أولًا',en:'Evicted first'},v:first,u:'',n:Math.max(ea,eb)}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'تجاوز الأولى',en:'Excess one'},v:Math.max(0,t[0].n),text:VL.num(Math.max(0,t[0].n),1)+' GB',color:g.P.a},
 {label:{ar:'تجاوز الثانية',en:'Excess two'},v:Math.max(0,t[1].n),text:VL.num(Math.max(0,t[1].n),1)+' GB',color:g.P.b}],{y:130,rowH:80,x:250,max:Math.max(t[0].n,t[1].n,0.1)});
 g.caption({ar:'العمود الأطول هو أول من يخرج',en:'the longer bar leaves first'});}
};

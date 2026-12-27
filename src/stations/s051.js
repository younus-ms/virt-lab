export default {
  id: 51, cat: 'f',
  t: {ar: "الجسر مقابل الترجمة", en: "Bridge versus NAT"},
  idea: {ar: "الجسر يمرّر الحزم بلا تغيير عنوان، والترجمة تعيد كتابة العنوان لكل اتصال وتحتاج جدول حالات. الثانية أثقل على المعالج وأبطأ في الاتصال.", en: "A bridge forwards frames unchanged; NAT rewrites the address for every connection and keeps a state table. NAT costs more CPU and more connection setup."},
  plain: {
    ar: {p: [
      "لما حاويات على نفس الشبكة تتكلم، فيه طريقتين. الجسر بيمرّر الحزمة زي ما هي من غير ما يغيّر حاجة، فهو مجرد ممر سريع. والترجمة، ودي اللي بنستخدمها عشان نخرج للإنترنت، بتحتاج تعيد كتابة العنوان في كل اتصال، وتحتفظ بجدول بتتذكر فيه مين كان بيتكلم مع مين، فبتشتغل أكتر على المعالج وبتاخد وقت أطول في بداية كل اتصال.",
      "خدها ببريد الشركة: الخطاب اللي رايح للقسم اللي جنبك بيسلم زي ما هو. الخطاب اللي رايح لشركة برا لازم يتكتب عليه عنوان جديد ويسجل في دفتر الصادر، وكل خطاب ياخد وقت تسجيل. نفس الورقة، بس شغل زيادة.",
      "الأرقام: زمن المعالجة للحزمة 900 نانوثانية = 0.9 ميكروثانية للجسر، وده الرقم الأول على الشاشة. الترجمة 900 × 2.1 = 1.89 ميكروثانية، وده الرقم التاني، لأنها بتعمل شغل الضعف وتحتاج الجدول. وعدد الحزم اللي نواة واحدة تقدر تخدمها = 1,000,000 ÷ 1,890 = 529 حزمة في الثانية، وده الرقم التالت. جرّب ترفع زمن المعالجة وشوف الرقم بينزل.",
      "ليه ده يهمك بره الدرس؟ في شبكة حاويات فيها ملايين الاتصالات الصغيرة، الفرق بين 0.9 و1.89 ميكروثانية بيتحول لحمل حقيقي على المعالج، وعشان كده الاتصال الداخلي بيسيب جسر والاتصال الخارجي بيعدي على ترجمة."
    ], why: "الخلاصة: الترجمة أداة للخروج للإنترنت مش للحوار الداخلي، وكل وظيفة ليها مكانها."},
    en: {p: [
      "When containers on the same network talk, there are two ways. A bridge forwards the packet unchanged, so it is a fast corridor. Network address translation, which we use to reach the internet, must rewrite the address on every connection and keep a state table remembering who was talking to whom, so it does more work on the processor and takes longer at the start of each connection.",
      "Think of company mail: a letter going to the department next door is handed over as it is. A letter going to a company outside must be addressed again and logged in the outbox, and every letter costs logging time. Same paper, extra work.",
      "The numbers: processing cost of 900 nanoseconds, so 0.9 microseconds for the bridge, the first figure on the screen. Translation is 900 times 2.1, so 1.89 microseconds, the second figure, because it does double the work and needs the table. Packets one core can serve is 1,000,000 divided by 1,890, so 529 packets per second, the third figure. Raise the processing cost and watch the figure fall.",
      "Why this matters outside the classroom: in a container network with millions of small connections, the gap between 0.9 and 1.89 microseconds turns into real processor load, which is why internal traffic keeps a bridge and external traffic goes through translation."
    ], why: "The takeaway: translation is a tool for reaching the internet, not for internal conversation, and each job has its place."}
  },
  eq: "t_nat = t_bridge + lookup + rewrite",
  simp: {ar: "الفرق قيمة توضيحية؛ في الواقع يعتمد على تسريع العتاد وحجم الحزمة.", en: "The difference is illustrative; reality depends on hardware offload and packet size."},
  take: {ar: "الترجمة مناسبة للخروج للإنترنت، والجسر للاتصال بين الحاويات على شبكة واحدة.", en: "NAT suits outbound internet access; bridging suits container-to-container traffic on one network."},
  src: "Docker documentation, bridge networking; Linux netfilter NAT overview.",
  ctl: [{k:'p', l:{ar:"حزم في الثانية", en:"Packets per second"}, min:1000, max:2000000, step:1000, def:200000, u:""},{k:'c', l:{ar:"زمن المعالجة نانوثانية", en:"Processing ns"}, min:200, max:5000, step:50, def:900, u:""}],
  calc: function(p){var tb=p.c/1000, tn=(p.c*2.1)/1000; return [{l:{ar:'زمن الجسر',en:'Bridge cost'},v:VL.num(tb,2),u:'us',n:tb},
 {l:{ar:'زمن الترجمة',en:'NAT cost'},v:VL.num(tn,2),u:'us',n:tn},
 {l:{ar:'حزم ممكنة على نواة واحدة',en:'Packets on one core'},v:VL.num(1e6/(p.c*2.1),0),u:'',n:1e6/(p.c*2.1)}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'جسر',en:'Bridge'},v:t[0].n,text:VL.num(t[0].n,2)+' us',color:g.P.b},
 {label:{ar:'ترجمة',en:'NAT'},v:t[1].n,text:VL.num(t[1].n,2)+' us',color:g.P.c}],{y:130,rowH:80,x:250});
 g.caption({ar:'زمن لكل حزمة، لا زمن الاتصال الأول',en:'per packet, not per connection setup'});}
};

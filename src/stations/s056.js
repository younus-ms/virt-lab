export default {
  id: 56, cat: 'f',
  t: {ar: "كلفة الوكيل الجانبي", en: "The sidecar cost"},
  idea: {ar: "شبكة الخدمات تضيف وكيلًا بجانب كل حاوية يمرّ منه كل طلب. كل قفزة إضافية تضيف زمنًا ثابتًا مهما كان الطلب صغيرًا.", en: "A service mesh adds a proxy beside each container and every request passes through it. Each extra hop adds fixed latency, however small the request."},
  plain: {
    ar: {p: [
      "شبكة الخدمات هي طبقة بتضيف برنامج صغير جنب كل حاوية، اسمه وكيل جانبي، وكل طلب داخل أو خارج بيمرّ عليه. الوكيل ده بيوفر حاجات مفيدة: تشفير، ومراقبة، وإعادة المحاولة. بس كل مرة الطلب يعدي عليه بتتحسب قفزة، وكل قفزة بتضيف زمن ثابت، ومع طلب صغير الزمن الثابت ده بيبقى نسبة كبيرة من الوقت الكلي.",
      "خدها ببواب في عمارة: كل ما حد يدخل أو يطلع، البواب بيسجل اسمه في الدفتر. التسجيل ثانية واحدة، ومش مشكلة لو الداخلين قليلين. بس لو العمارة فيها شركة وكل شوية حد داخل خارج، الثواني دي بتتجمع وتحوّل الدخول لعملية بطيئة.",
      "الأرقام: 2 قفزات × 1.2 مللي ثانية = 2.4 مللي ثانية، زائد زمن التطبيق 20 = 22.4 مللي ثانية، وده الرقم الأول على الشاشة. نصيب الوكيل = 2.4 ÷ 22.4 = 10.7%، وده الرقم التاني. وضريبة كل قفزة 1.2 مللي ثانية، وده الرقم التالت. جرّب تحط 6 قفزات وشوف النصيب بيطلع لـ 26.5%.",
      "ليه ده يهمك بره الدرس؟ الوكيل مفيد جدًا في المراقبة والأمان، بس في الأعباء اللي بتكلم خدمات تانية بآلاف الطلبات الصغيرة، الزمن الثابت بيتحول لتأخير محسوس، وممكن تخسر مكسب الوكيل كله من سرعة التطبيق."
    ], why: "الخلاصة: كل قفزة ليها ضريبة ثابتة، والضريبة دي بتكبر نسبيًا كل ما الطلب يصغر."},
    en: {p: [
      "A service mesh is a layer that places a small program beside every container, called a sidecar proxy, and every request in or out passes through it. The proxy brings useful things: encryption, monitoring, retries. But every pass counts as a hop, and each hop adds fixed time, and with a small request that fixed time becomes a large share of the total.",
      "Think of a doorman in a building: everyone entering or leaving is written in the book. Logging takes one second, no problem when few people come and go. But if the building holds a company where people move constantly, those seconds add up and turn entering into a slow process.",
      "The numbers: 2 hops times 1.2 milliseconds is 2.4 milliseconds, plus 20 milliseconds of application time, so 22.4 milliseconds, the first figure on the screen. The proxy share is 2.4 divided by 22.4, so 10.7 percent, the second figure. The tax per hop is 1.2 milliseconds, the third figure. Set 6 hops and the share rises to 26.5 percent.",
      "Why this matters outside the classroom: the proxy is genuinely useful for monitoring and security, but in workloads that call other services with thousands of small requests the fixed time becomes felt delay, and you can lose all the proxy gain in application speed."
    ], why: "The takeaway: every hop carries a fixed tax, and that tax grows proportionally as the request shrinks."}
  },
  eq: "t = hops * per_hop + t_app",
  simp: {ar: "يفترض زمنًا ثابتًا للقفزة؛ التشفير وحجم الطلب يزيدانه.", en: "Assumes fixed per-hop cost; encryption and payload size raise it."},
  take: {ar: "مائة قفزة في الثانية بخمسة مللي ثانية تصبح نصف ثانية، وهذا يظهر في الأعباء الحساسة.", en: "A hundred calls a second at five ms becomes half a second, which shows in latency-sensitive work."},
  src: "Istio documentation, sidecar injection and latency; Linkerd benchmarks.",
  ctl: [{k:'h', l:{ar:"عدد القفزات", en:"Hops"}, min:1, max:8, step:1, def:2, u:""},{k:'l', l:{ar:"زمن القفزة ms", en:"Per hop ms"}, min:0.1, max:10, step:0.1, def:1.2, u:""},{k:'a', l:{ar:"زمن التطبيق ms", en:"App time ms"}, min:1, max:200, step:1, def:20, u:""}],
  calc: function(p){var t=p.h*p.l+p.a; return [{l:{ar:'الزمن الكلي',en:'Total latency'},v:VL.num(t,1),u:'ms',n:t},
 {l:{ar:'من الوكيل',en:'Proxy share'},v:VL.num(100*p.h*p.l/t,1),u:'%',n:100*p.h*p.l/t},
 {l:{ar:'ضريبة كل قفزة',en:'Per hop tax'},v:VL.num(p.l,1),u:'ms',n:p.l}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.a,label:{ar:'التطبيق',en:'App'},color:g.P.b,text:VL.num(p.a,0)},
 {v:p.h*p.l,label:{ar:'الوكلاء',en:'Proxies'},color:g.P.c,text:VL.num(p.h*p.l,1)}],{y:110,h:70});
 g.big(VL.num(t[1].n,1)+'%',{ar:'من الزمن يذهب للوكلاء',en:'of latency goes to proxies'},W/2,H-56,g.P.c);}
};

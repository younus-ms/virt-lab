export default {
  id: 83, cat: 'i',
  t: {ar: "تعيين المستخدم في فضاء الأسماء", en: "User namespace ID mapping"},
  idea: {ar: "بدون فضاء أسماء المستخدمين، الجذر داخل الحاوية هو الجذر على المضيف. معه، الجذر داخل الحاوية يصبح مستخدمًا عاديًا خارجه.", en: "Without a user namespace, root inside the container is root on the host. With one, container root becomes an unprivileged user outside."},
  plain: {
    ar: {p: [
      "كل مستخدم في لينكس ليه رقم، والجذر (root) رقمه صفر وليه كل الصلاحيات. من غير فضاء أسماء المستخدمين، الجذر جوّه الحاوية هو نفسه الجذر على المضيف، فأي ثغرة بتطلعك للجذر جوه الحاوية معناها جذر على السيرفر كله. مع فضاء أسماء المستخدمين، الجذر جوّه الحاوية بيتم تعيينه على مستخدم عادي على المضيف (رقم 1000 في المثال)، فالصلاحيات بتتحد تلقائيًا.",
      "خدها بشارة زائر: جوّه المكتب انت مكتوب على شارحتك «مدير»، والشارة دي بتسمح لك تدخل الاجتماعات وتستخدم الطابعة. لكن على بوابة المبنى، الشارة دي متسجلة كزائر، فمش هتفتح المخزن ولا غرفة السيرفرات. نفس الشارة، صلاحيات مختلفة حسب المكان.",
      "الأرقام: مستخدمون داخل الحاوية 1000، ومعيّن على المضيف 1000، فالنسبة 1 : 1، وده الرقم التاني على الشاشة. وجذر الحاوية على المضيف بقى uid 1000، وده الرقم الأول، يعني مستخدم عادي مش جذر. والصلاحيات على المضيف none، وده الرقم التالت. جرّب تخلي المعيّن 0: ساعتها جذر الحاوية يبقى جذر حقيقي على المضيف.",
      "ليه ده يهمك بره الدرس؟ السطر ده وحده بيحوّل أخطر خطأ إعداد (حاوية بتشتغل بالجذر) إلى خطأ محدود الأثر، ومن غيره أي ثغرة في التطبيق بتبقى ثغرة في السيرفر كله."
    ], why: "الخلاصة: فضاء أسماء المستخدمين بيحوّل الجذر الداخلي لمستخدم عادي برا، وده أرخص حماية كبيرة في الحاويات."},
    en: {p: [
      "Every user in Linux has a number, and root is zero with every privilege. Without a user namespace, root inside the container is the same root on the host, so any flaw that gets you root inside the container means root on the whole server. With a user namespace, container root is mapped to an ordinary user on the host (number 1000 in the example), so privileges are capped automatically.",
      "Think of a visitor badge: inside the office your badge reads manager, and it lets you into meetings and the printer. At the building gate that badge is registered as a visitor, so it opens neither the store nor the server room. Same badge, different rights by place.",
      "The numbers: 1000 users inside the container mapped to 1000 on the host gives a ratio of 1 to 1, the second figure on the screen. Container root on the host becomes uid 1000, the first figure, an ordinary user rather than root. Host privileges are none, the third figure. Set the mapping to 0 and container root becomes real root on the host.",
      "Why this matters outside the classroom: this single line turns the most dangerous misconfiguration (a container running as root) into a limited one, and without it any application flaw becomes a flaw in the whole server."
    ], why: "The takeaway: a user namespace turns inner root into an ordinary user outside, and that is the cheapest large protection in containers."}
  },
  eq: "mapped = 1 user\nhost_privilege = none",
  simp: {ar: "يفترض تعيينًا كاملًا؛ التعيين الجزئي يترك ثغرات عند أرقام غير معيّنة.", en: "Assumes a complete mapping; partial mapping leaves gaps at unmapped IDs."},
  take: {ar: "هذا السطر وحده يحوّل أخطر خطأ إعداد إلى خطأ محدود الأثر.", en: "This single setting turns the most dangerous misconfiguration into a limited one."},
  src: "Linux user_namespaces(7); Docker rootless mode documentation.",
  ctl: [{k:'u', l:{ar:"مستخدمون داخل الحاوية", en:"Users inside"}, min:1, max:65536, step:1, def:1000, u:""},{k:'m', l:{ar:"معيّن على المضيف", en:"Mapped on host"}, min:1, max:65536, step:1, def:1000, u:""}],
  calc: function(p){var ratio=p.u/p.m; return [{l:{ar:'جذر الحاوية على المضيف',en:'Container root on host'},v:'uid '+p.m,u:'',n:p.m},
 {l:{ar:'نسبة التعيين',en:'Mapping ratio'},v:VL.num(ratio,0),u:': 1',n:ratio},
 {l:{ar:'صلاحيات على المضيف',en:'Host privileges'},v:'none',u:'',n:0}];},
  draw: function(g,p,t,W,H,lang){g.boxes([{x:0.28,y:0.35,label:{ar:'داخل الحاوية',en:'Inside'},v:'uid 0',color:'rgba(248,81,73,0.15)',border:g.P.d},
 {x:0.28,y:0.75,label:{ar:'على المضيف',en:'On host'},v:'uid '+p.m,color:'rgba(63,185,80,0.12)',border:g.P.b},
 {x:0.72,y:0.55,label:{ar:'تعيين',en:'Mapping'},v:'userns',color:'rgba(88,166,255,0.12)',border:g.P.a}],[[0,2,''],[2,1,'']]);
 g.caption({ar:'الرقم 0 داخلها لا يعني 0 خارجها',en:'id 0 inside does not mean 0 outside'});}
};

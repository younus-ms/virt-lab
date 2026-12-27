export default {
  id: 57, cat: 'f',
  t: {ar: "ذاكرة أسماء النطاقات", en: "DNS caching"},
  idea: {ar: "كل طلب يبدأ بترجمة الاسم إلى عنوان. الذاكرة تختصر الترجمة حتى انتهاء مدة الصلاحية، وبعدها يعود السؤال.", en: "Every request starts by resolving a name to an address. The cache shortens that until the TTL expires, then the question returns."},
  plain: {
    ar: {p: [
      "قبل أي اتصال، لازم الاسم يتحول لعنوان رقمي، والشغل ده اسمه ترجمة الأسماء، والجهاز المسؤول عنه اسمه خادم الأسماء. لو كل طلب سأل خادم الأسماء، الخادم ده يبقى عنق زجاجة. عشان كده فيه ذاكرة مؤقتة بتحفظ الإجابة مدة اسمها الصلاحية، وأي طلب جديد بيلاقي الاسم جاهز وما بيسألش تاني.",
      "خدها بدفتر أرقام تليفونات: بدل ما تسأل بدالة كل مرة، بتكتب الرقم مرة وتستخدمه. بس لو الرقم اتغير وانت لسه بتستخدم اللي في الدفتر، المكالمة بتضيع، ولازم تحدّث الدفتر كل فترة.",
      "الأرقام: 2000 طلب في الثانية، ونسبة الإصابة 90%، فالاستعلامات = 2000 × (1 − 0.9) = 200 في الثانية، وده الرقم الأول على الشاشة. حمل خادم الأسماء = 200 ÷ 5000 = 4%، وده الرقم التاني. وبدون ذاكرة = 2000 استعلام في الثانية، وده الرقم التالت. جرّب تنزل الإصابة لـ 50% وشوف الحمل بيرتفع لـ 20%.",
      "ليه ده يهمك بره الدرس؟ مدة الصلاحية الطويلة بتقلل الحمل وبتحمي الخادم، بس بتخلي التغيير ياخد وقت لحد ما يوصل للناس، ومدة قصيرة بتعكس المشكلة، والاختيار بينهم قرار متابعة مش قرار تقني بحت."
    ], why: "الخلاصة: الذاكرة بتوفر استعلامات وبتقدم في المقابل احتمال عنوان قديم، ومدة الصلاحية هي المقايضة."},
    en: {p: [
      "Before any connection, a name must be turned into a numeric address, and that work is name resolution, handled by a machine called the DNS server. If every request asked the DNS server, that server becomes the bottleneck. So a cache keeps the answer for a period called its time to live, and a new request finds the name ready and does not ask again.",
      "Think of a phone book: instead of calling the operator every time, you write the number once and use it. But if the number changed and you still use the book, the call goes nowhere, and you must refresh the book now and then.",
      "The numbers: 2000 requests per second with a 90 percent hit rate means 2000 times (1 minus 0.9), so 200 queries per second, the first figure on the screen. DNS server load is 200 divided by 5000, so 4 percent, the second figure. Without a cache it is 2000 queries per second, the third figure. Set the hit rate to 50 percent and the load rises to 20 percent.",
      "Why this matters outside the classroom: a long time to live cuts load and protects the server, but it delays a change reaching people, and a short one reverses the problem. Choosing between them is an operational decision, not a purely technical one."
    ], why: "The takeaway: the cache saves queries and buys the risk of a stale address, and the time to live is the trade."}
  },
  eq: "queries = rate * (1 - cache_hit)\nttl_hit = min(1, ttl * rate / unique)",
  simp: {ar: "يفترض أن الأسماء لا تتغير؛ في الواقع تغيّر العنوان مع ذاكرة قديمة يسبب أعطالًا.", en: "Assumes names do not change; in reality an address change with a stale cache causes outages."},
  take: {ar: "مدة صلاحية طويلة تقلل الأسئلة وتزيد خطر العنوان القديم، والعكس صحيح.", en: "A long TTL cuts queries and raises the stale-address risk, and the reverse."},
  src: "RFC 1034, domain names; Kubernetes DNS documentation (CoreDNS).",
  ctl: [{k:'r', l:{ar:"طلبات في الثانية", en:"Requests per second"}, min:10, max:20000, step:10, def:2000, u:""},{k:'h', l:{ar:"نسبة الإصابة %", en:"Hit rate %"}, min:0, max:99, step:1, def:90, u:""},{k:'c', l:{ar:"سعة خادم الأسماء استعلام/ث", en:"DNS capacity per second"}, min:100, max:50000, step:100, def:5000, u:""}],
  calc: function(p){var q=p.r*(1-p.h/100), u=100*q/p.c; return [{l:{ar:'استعلامات في الثانية',en:'Queries per second'},v:VL.num(q,0),u:'',n:q},
 {l:{ar:'حمل خادم الأسماء',en:'DNS server load'},v:VL.num(u,1),u:'%',n:u},
 {l:{ar:'بدون ذاكرة',en:'Without cache'},v:VL.num(p.r,0),u:'q/s',n:p.r}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'بدون ذاكرة',en:'No cache'},v:p.r,text:VL.num(p.r,0),color:g.P.d},
 {label:{ar:'مع الذاكرة',en:'With cache'},v:t[0].n,text:VL.num(t[0].n,0),color:g.P.b}],{y:130,rowH:80,x:250,max:p.r});
 g.caption({ar:'كل إصابة توفّر استعلامًا كاملًا',en:'every hit removes a full query'});}
};

export default {
  id: 45, cat: 'e',
  t: {ar: "إصابة ذاكرة السجل", en: "Registry cache hits"},
  idea: {ar: "الطبقات المشتركة تُخزّن على العقدة. عند سحب صورة جديدة، الطبقات الموجودة لا تنزل مرة أخرى.", en: "Shared layers are cached on the node. When a new image is pulled, layers already present are not downloaded again."},
  plain: {
    ar: {p: [
      "كل عقدة في العنقود بتحتفظ بنسخة من الطبقات اللي نزلتها قبل كده. لما تجي تسحب صورة جديدة، النظام بيقارن الطبقات اللي فيها باللي عنده، والموجود مش بينزل تاني. النتيجة إن كمية البيانات اللي بتتحرك على الشبكة مش حجم الصورة مضروب في عدد السحبات، لكن أقل بكتير، وده اللي اسمه إصابة الذاكرة المؤقتة.",
      "خدها بأفلام على فلاشة: صاحبك نزّل فيلم، وانت عايزه. مش منطقي تنزّله من النت تاني وتدفع تمنه في الباقة، انت بتاخده منه على فلاشة. الفيلم اتحمل مرة واحدة في البيت، والباقي نسخ.",
      "الأرقام: 60 سحب في اليوم لصورة 700 ميجابايت = 41 جيجابايت لو مفيش ذاكرة مؤقتة، وده الرقم الأول على الشاشة. مع 55% موجودين أصلًا = 700 × 0.45 × 60 ÷ 1024 = 18.5 جيجابايت، وده الرقم التاني. والوفر = 55%، وده الرقم التالت. جرّب ترفع السحبات لـ 200 في اليوم وشوف الفرق بيبقى أكبر بكتير.",
      "ليه ده يهمك بره الدرس؟ ده اللي بيخلي النشر في العنقود الكبير يبقى معقول: العقدة بتدفع تمن الطبقة المشتركة مرة واحدة، وبعدها كل السحبات بتبقى رخيصة، ولهذا السبب كمان بتحط الطبقات الثابتة تحت والمتغيرة فوق."
    ], why: "الخلاصة: الطبقة المشتركة بتتدفع مرة واحدة لكل عقدة مش لكل صورة، والذاكرة المؤقتة هي اللي بتخلي النشر السريع ممكن."},
    en: {p: [
      "Every node in a cluster keeps a copy of the layers it downloaded before. When you pull a new image, the system compares its layers with what it already holds, and what is present does not download again. The result is that the data moving over the network is not image size times number of pulls, but far less, and that is the cache hit.",
      "Think of films on a memory stick: your friend downloaded a film and you want it. It makes no sense to download it again from the internet and pay for it twice on your data plan, you copy it from his stick. The film was downloaded once at home and the rest are copies.",
      "The numbers: 60 pulls a day of a 700 megabyte image is 41 gigabytes with no cache, the first figure on the screen. With 55 percent already present it is 700 times 0.45 times 60 divided by 1024, so 18.5 gigabytes, the second figure. The saving is 55 percent, the third figure. Raise the pulls to 200 a day and the difference becomes far larger.",
      "Why this matters outside the classroom: this is what makes deployment in a large cluster affordable. A node pays for the shared layer once, after which every pull is cheap, which is also why stable layers go at the bottom and changing ones at the top."
    ], why: "The takeaway: a shared layer is paid once per node, not once per image, and the cache is what makes fast deployment possible."}
  },
  eq: "pulled = size * (1 - hit)\ntime_saved = pulled_old - pulled_new",
  simp: {ar: "يفترض أن الطبقة إما موجودة كاملة أو غائبة؛ لا حساب للتحميل الجزئي.", en: "Assumes a layer is either fully present or absent; partial downloads are not modelled."},
  take: {ar: "القاعدة المشتركة الكبيرة تُدفع مرة واحدة لكل عقدة، لا لكل صورة.", en: "A large shared base is paid once per node, not once per image."},
  src: "Kubernetes documentation, image pull policy and node cache.",
  ctl: [{k:'s', l:{ar:"حجم الصورة MB", en:"Image MB"}, min:20, max:4000, step:20, def:700, u:""},{k:'h', l:{ar:"نسبة الطبقات الموجودة %", en:"Cached share %"}, min:0, max:95, step:5, def:55, u:""},{k:'n', l:{ar:"عمليات سحب يوميًا", en:"Pulls per day"}, min:1, max:500, step:1, def:60, u:""}],
  calc: function(p){var full=p.s*p.n/1024, real=p.s*(1-p.h/100)*p.n/1024; return [{l:{ar:'بيانات بلا ذاكرة',en:'Data without cache'},v:VL.num(full,1),u:'GB',n:full},
 {l:{ar:'بيانات فعلية',en:'Actual data'},v:VL.num(real,1),u:'GB',n:real},
 {l:{ar:'الوفر',en:'Saved'},v:VL.num(100*p.h/100,1),u:'%',n:p.h}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'بلا ذاكرة',en:'No cache'},v:t[0].n,text:VL.num(t[0].n,1)+' GB',color:g.P.d},
 {label:{ar:'مع الذاكرة',en:'With cache'},v:t[1].n,text:VL.num(t[1].n,1)+' GB',color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'الوفر يأتي من الطبقات المتطابقة فقط',en:'savings come only from identical layers'});}
};

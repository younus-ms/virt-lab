export default {
  id: 34, cat: 'd',
  t: {ar: "قراءة الملف عبر طبقات OverlayFS", en: "Reading a file through overlay layers"},
  idea: {ar: "نظام الملفات المتراكب يبحث عن الملف من أعلى طبقة إلى أسفلها. الملفات المعدّلة في الطبقة العليا تُوجد فورًا، والقديمة تحتاج نزولًا.", en: "An overlay filesystem looks for a file from the top layer down. Files changed in the top layer are found at once; older ones need a walk."},
  plain: {
    ar: {p: [
      "صورة الحاوية مش ملف واحد، هي طبقات فوق بعض، كل طبقة فيها تغيير. نظام الملفات اللي بيجمعهم اسمه OverlayFS، وشغلته إنه يخليك تشوفهم كأنهم مجلد واحد. لما تفتح ملف، النظام بيدور عليه من الطبقة العليا وينزل طبقة ورا طبقة لحد ما يلاقيه. الطبقة العليا هي آخر تعديل، فملفاتها بتتلاقى فورًا، والملفات القديمة محتاجة نزول.",
      "خدها بدولاب أدراج: بتدور على قميص. بتفتح الدرج اللي فوق، مش موجود، بتفتح اللي تحته، وهكذا لحد ما تلاقيه. لو حطيت القميص في الدرج اللي فوق خالص، بتلاقيه من أول مرة، ولو حطيته في آخر درج، كل مرة بتفتح الدولاب كله.",
      "الأرقام: الملف موجود في الطبقة رقم 11، فالطبقات المفحوصة = 11، وده الرقم الأول على الشاشة. زمن الفتح = 11 × 6 ميكروثانية = 66 ميكروثانية، وده الرقم التاني. ولو كان الملف في الطبقة العليا = 6 ميكروثانية بس، وده الرقم التالت، يعني فرق 11 ضعف. جرّب تحط الملف في الطبقة 3 وشوف الزمن بينزل لـ 18 ميكروثانية.",
      "ليه ده يهمك بره الدرس؟ الصورة اللي فيها طبقات كتير مش بس أكبر في الحجم، هي كمان أبطأ في فتح الملفات القديمة اللي محدش عدلها، وده بيفسر إحساس إن الحاوية بقت بطيئة بعد شهور من البناء المتكرر."
    ], why: "الخلاصة: كل طبقة بتضيف خطوة بحث، والملفات اللي فوق بتفتح أسرع من اللي تحت، فترتيب الطبقات قرار أداء."},
    en: {p: [
      "A container image is not one file, it is layers stacked on each other, each layer holding a change. The filesystem that joins them is called OverlayFS, and its job is to make you see them as a single folder. When you open a file, the system looks for it in the top layer and walks down layer by layer until it finds it. The top layer is the last change, so files there are found at once while older files need the walk.",
      "Think of a chest of drawers: you are looking for a shirt. Open the top drawer, not there, open the one below, and so on until you find it. Put the shirt in the very top drawer and you find it first time; put it in the bottom drawer and every search opens the whole chest.",
      "The numbers: the file sits in layer 11, so layers searched is 11, the first figure on the screen. Open cost is 11 times 6 microseconds, so 66 microseconds, the second figure. If it were on the top layer it would be 6 microseconds, the third figure, an eleven-fold difference. Put the file in layer 3 and the cost falls to 18 microseconds.",
      "Why this matters outside the classroom: an image with many layers is not only larger, it is slower to open old files nobody has touched, which explains why a container feels slow after months of repeated builds."
    ], why: "The takeaway: every layer adds a search step, and files near the top open faster than files near the bottom, so layer order is a performance decision."}
  },
  eq: "cost = layers_searched * t_lookup",
  simp: {ar: "يفترض أن البحث خطي؛ التنفيذ الحقيقي يستخدم فهارس في الذاكرة تجعل الخطوة أرخص.", en: "Assumes a linear search; real implementations keep in-memory indexes that make each step cheaper."},
  take: {ar: "الصورة ذات الطبقات الكثيرة تدفع ثمن البحث في كل فتح ملف لم يُعدّل.", en: "An image with many layers pays the search cost on every unmodified file open."},
  src: "Linux kernel documentation, OverlayFS; Docker documentation on storage drivers.",
  ctl: [{k:'l', l:{ar:"عدد الطبقات", en:"Layers"}, min:1, max:30, step:1, def:12, u:""},{k:'d', l:{ar:"الطبقة التي يوجد فيها الملف", en:"Layer holding the file"}, min:1, max:30, step:1, def:11, u:""},{k:'t', l:{ar:"زمن البحث في طبقة ميكروثانية", en:"Lookup us"}, min:1, max:50, step:1, def:6, u:""}],
  calc: function(p){var d=Math.min(p.d,p.l), c=d*p.t; return [{l:{ar:'طبقات مفحوصة',en:'Layers searched'},v:String(d),u:'',n:d},
 {l:{ar:'زمن الفتح',en:'Open cost'},v:VL.num(c,1),u:'us',n:c},
 {l:{ar:'لو كان في الطبقة العليا',en:'If it were on top'},v:VL.num(p.t,1),u:'us',n:p.t}];},
  draw: function(g,p,t,W,H,lang){var segs=[]; for(var i=1;i<=p.l&&i<=14;i++) segs.push({v:1,color:i<=Math.min(p.d,p.l)?g.P.a:g.P.line,text:String(i)});
 g.lanes([{name:{ar:'بحث من الأعلى',en:'Top-down search'},segs:segs}],{y:120,rowH:80,x:230});
 g.caption({ar:'المقاطع الملوّنة هي الطبقات التي فُحصت قبل الوصول',en:'coloured segments are layers checked before the hit'});}
};

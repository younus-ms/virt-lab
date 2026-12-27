export default {
  id: 71, cat: 'h',
  t: {ar: "البدء البارد مقابل الدافئ", en: "Cold versus warm start"},
  idea: {ar: "البدء البارد يجلب الصورة من السجل ثم يشغّل العملية. الدافئ يجد الطبقات على العقدة فيبدأ من التشغيل فقط.", en: "A cold start pulls the image from the registry then runs the process. A warm start finds the layers on the node and begins at process start."},
  plain: {
    ar: {p: [
      "البدء البارد معناه إن العقدة بتشغل حاوية لأول مرة ومفيش عندها طبقات صورتها، فلازم تنزلها من السجل الأول وبعدين تشغل العملية. البدء الدافئ معناه إن الطبقات موجودة على العقدة من تشغيل سابق، فبتعدي مرحلة السحب وتشغل العملية مباشرة. الفرق بين الحالتين مش في التطبيق، هو في المسافة اللي البيانات بتقطعها.",
      "خدها بقهوة الصبح: أول كوب بتحتاج تسخن الماية وتطحن البن وتجهز المكنة، والكوب التاني بتلاقي المكنة سخنة والبن مطحون، فبتعمله في ثواني. نفس الكوب، بس التحضير اللي قبله مختلف.",
      "الأرقام: الصورة 450 ميجابايت، والعرض 300 ميجابت = 37.5 ميجابايت في الثانية، فالسحب = 450 ÷ 37.5 = 12 ثانية. البدء البارد = 12 + 3 = 15 ثانية، وده الرقم الأول على الشاشة. والدافئ = 3 ثواني بس، وده الرقم التاني. والمضاعف = 15 ÷ 3 = 5 أضعاف، وده الرقم التالت. جرّب ترفع العرض لـ 1000 وشوف السحب بينزل والفرق بيقل.",
      "ليه ده يهمك بره الدرس؟ وقت الاستجابة الأول هو أول انطباع عند المستخدم، وفي الأنظمة اللي بتوسع تلقائيًا كل حاوية جديدة بتدفع التمن ده، وعشان كده الناس بتحفظ الصور على العقد مقدمًا."
    ], why: "الخلاصة: الفرق كله في السحب، فكل ما الطبقات تكون موجودة على العقدة، البدء بيبقى سريع."},
    en: {p: [
      "A cold start means the node runs a container for the first time and has none of its image layers, so it must download them from the registry first and then start the process. A warm start means the layers are already on the node from an earlier run, so it skips the pull and starts the process directly. The difference between the two is not in the application, it is in the distance the data travels.",
      "Think of morning coffee: the first cup needs water heated, beans ground and the machine warmed up, and the second cup finds the machine hot and the beans ground, so it is made in seconds. Same cup, different preparation before it.",
      "The numbers: image 450 megabytes at 300 megabits, which is 37.5 megabytes per second, so the pull is 450 divided by 37.5, which is 12 seconds. Cold start is 12 plus 3, so 15 seconds, the first figure on the screen. Warm is 3 seconds, the second figure. The multiplier is 15 divided by 3, so 5 times, the third figure. Raise bandwidth to 1000 and the pull shrinks and the gap closes.",
      "Why this matters outside the classroom: first response time is the user first impression, and in systems that scale automatically every new container pays this bill, which is why people pre-load images onto nodes."
    ], why: "The takeaway: the whole difference is the pull, so the more layers already on the node the faster the start."}
  },
  eq: "cold = pull + start\nwarm = start\nratio = cold / warm",
  simp: {ar: "يفترض أن الطبقات غير موجودة في البارد وموجودة كاملة في الدافئ؛ الحالة الوسطى شائعة.", en: "Assumes no layers cached in cold and all cached in warm; the middle case is common."},
  take: {ar: "الفارق كله في السحب: نفس العملية تبدأ في الزمن نفسه بعد وجود الطبقات.", en: "The whole gap is the pull: the same process starts in the same time once layers exist."},
  src: "Kubernetes documentation, image pull policy; containerd snapshotter behaviour.",
  ctl: [{k:'s', l:{ar:"حجم الصورة MB", en:"Image MB"}, min:20, max:3000, step:20, def:450, u:""},{k:'bw', l:{ar:"العرض Mbps", en:"Bandwidth Mbps"}, min:10, max:2000, step:10, def:300, u:""},{k:'st', l:{ar:"زمن تشغيل العملية ثانية", en:"Process start s"}, min:0.2, max:60, step:0.2, def:3, u:""}],
  calc: function(p){var pull=p.s/(p.bw/8), cold=pull+p.st; return [{l:{ar:'بدء بارد',en:'Cold'},v:VL.num(cold,1),u:'s',n:cold},
 {l:{ar:'بدء دافئ',en:'Warm'},v:VL.num(p.st,1),u:'s',n:p.st},
 {l:{ar:'المضاعف',en:'Multiplier'},v:'x'+VL.num(cold/p.st,1),u:'',n:cold/p.st}];},
  draw: function(g,p,t,W,H,lang){g.lanes([{name:{ar:'بارد',en:'Cold'},segs:[{v:p.s/(p.bw/8),color:g.P.c,text:'pull'},{v:p.st,color:g.P.b,text:'start'}]},
 {name:{ar:'دافئ',en:'Warm'},segs:[{v:p.st,color:g.P.b,text:'start'}]}],{y:120,rowH:80,x:200});
 g.caption({ar:'المقطع الرمادي في البارد هو ما يختفي في الدافئ',en:'the pull segment is what disappears when warm'});}
};

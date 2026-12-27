export default {
  id: 84, cat: 'i',
  t: {ar: "ثغرات الصورة الأساسية", en: "Vulnerabilities in the base image"},
  idea: {ar: "كل حزمة في الصورة الأساسية تحمل احتمال ثغرة. القاعدة الكبيرة تحمل حزمًا أكثر، ومعظمها لا يستخدمه تطبيقك.", en: "Every package in the base image carries a chance of a flaw. A large base carries more packages, most of which your app never uses."},
  plain: {
    ar: {p: [
      "الصورة الأساسية فيها حزم برامج، والحزمة هي برنامج صغير مركّب على النظام. كل حزمة ممكن يكون فيها ثغرة معروفة، فعدد الحزم بيحدد عدد الثغرات المتوقعة. المشكلة إن معظم الحزم في القاعدة الكبيرة مش تطبيقك بيستخدمها، فهي بتزود الخطر من غير أي فايدة. القاعدة الصغيرة (slim) فيها حزم أقل، فثغرات أقل.",
      "خدها بشنطة أدوات: لو سافرت ومعاك 180 أداة، منهم 30 بس بتستخدمهم، الباقي وزن ومكان وكل واحدة ليها احتمال إنها تتكسر أو تضيع. شنطة فيها 30 أداة أخف وأسهل في المتابعة.",
      "الأرقام: 180 حزمة × 4 ثغرات لكل 100 حزمة = 7.2 ثغرة متوقعة، وده الرقم الأول على الشاشة. القاعدة الصغيرة 30 × 4 ÷ 100 = 1.2، وده الرقم التاني. والمحذوف = 7.2 − 1.2 = 6 ثغرات، وده الرقم التالت. جرّب ترفع معدل الثغرات لـ 10 وشوف الفرق بيكبر لـ 15.",
      "ليه ده يهمك بره الدرس؟ كل ثغرة في صورة إنتاج معناها تنبيه ومراجعة وترقية، والاختيار بين قاعدة كبيرة وصغيرة مش قرار حجم بس، هو قرار عبء عمل شهري على الفريق."
    ], why: "الخلاصة: كل حزمة مش مستخدمة هي ثغرة محتملة بلا فايدة، والقاعدة الصغيرة بتحذف الاتنين مع بعض."},
    en: {p: [
      "A base image contains packages, a package being a small program installed on the system. Any package may carry a known flaw, so the package count sets the expected number of flaws. The trouble is that most packages in a large base are not used by your application, so they add risk with no benefit. A slim base has fewer packages and therefore fewer flaws.",
      "Think of a tool bag: travel with 180 tools of which you use 30, and the rest are weight and space with a chance each of breaking or being lost. A bag of 30 is lighter and easier to keep track of.",
      "The numbers: 180 packages times 4 flaws per 100 packages is 7.2 expected flaws, the first figure on the screen. The slim base gives 30 times 4 divided by 100, so 1.2, the second figure. Removed is 7.2 minus 1.2, so 6 flaws, the third figure. Raise the flaw rate to 10 and the difference grows to 15.",
      "Why this matters outside the classroom: every flaw in a production image means an alert, a review and an upgrade, and choosing a large or small base is not only a size decision, it is a monthly workload decision for the team."
    ], why: "The takeaway: every unused package is a possible flaw with no benefit, and a slim base removes both."}
  },
  eq: "expected = packages * rate\nremoved = 1 - small/large",
  simp: {ar: "معدل الثغرات رقم توضيحي؛ المسح الحقيقي يعتمد على قاعدة البيانات والتاريخ.", en: "The rate is illustrative; a real scan depends on the database and the date."},
  take: {ar: "القاعدة الأصغر تحذف حزمًا كاملة، وهذا يحذف ثغراتها بلا عمل إضافي.", en: "A smaller base deletes whole packages, and with them their flaws, at no extra work."},
  src: "NIST SP 800-190; distroless image project documentation.",
  ctl: [{k:'pk', l:{ar:"حزم في القاعدة", en:"Packages"}, min:10, max:600, step:10, def:180, u:""},{k:'r', l:{ar:"ثغرة لكل 100 حزمة", en:"Flaws per 100 packages"}, min:0.5, max:20, step:0.5, def:4, u:""},{k:'sm', l:{ar:"حزم في القاعدة الصغيرة", en:"Packages in slim base"}, min:5, max:200, step:5, def:30, u:""}],
  calc: function(p){var a=p.pk*p.r/100, b=p.sm*p.r/100; return [{l:{ar:'ثغرات متوقعة',en:'Expected flaws'},v:VL.num(a,1),u:'',n:a},
 {l:{ar:'في القاعدة الصغيرة',en:'In slim base'},v:VL.num(b,1),u:'',n:b},
 {l:{ar:'المحذوف',en:'Removed'},v:VL.num(a-b,1),u:'',n:a-b}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'قاعدة كبيرة',en:'Large base'},v:p.pk,text:p.pk+' pkgs',color:g.P.d},
 {label:{ar:'قاعدة صغيرة',en:'Slim base'},v:p.sm,text:p.sm+' pkgs',color:g.P.b}],{y:130,rowH:80,x:250,max:p.pk});
 g.caption({ar:'ما لا تشحنه لا يمكن أن يُستغل',en:'what you do not ship cannot be exploited'});}
};

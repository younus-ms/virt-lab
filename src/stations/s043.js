export default {
  id: 43, cat: 'e',
  t: {ar: "البناء متعدد المراحل", en: "Multi-stage builds"},
  idea: {ar: "بناء البرنامج يحتاج مترجمات ومكتبات ضخمة، والتشغيل لا يحتاجها. المراحل تفصل بيئة البناء عن الصورة النهائية.", en: "Building needs compilers and heavy libraries; running does not. Stages separate the build environment from the final image."},
  plain: {
    ar: {p: [
      "عشان تبني برنامج، محتاج مترجم وأدوات ومكتبات تطوير، ودي حاجات كبيرة. عشان تشغله، محتاج بس الملف الناتج والمكتبات اللي بيستخدمها وقت التشغيل، ودي حاجات صغيرة. البناء متعدد المراحل معناه إنك تعمل مرحلتين في نفس ملف البناء: مرحلة فيها كل الأدوات بتنتج الملف، ومرحلة تانية صغيرة بتاخد الملف بس، والصورة النهائية بتطلع من التانية.",
      "خدها بسقالة العمارة: السقالة لازم تبني بيها، بس مش منطقي تسيبها متثبتة حول العمارة بعد ما تخلص. بتشيلها وترميها، والعمارة تستخدم عادي. اللي بيسيب السقالة في صورة الإنتاج هو اللي بيسيب المترجم في السيرفر.",
      "الأرقام: مرحلة واحدة بتحمل صورة البناء كلها = 1,200 ميجابايت، وده الرقم الأول على الشاشة. المرحلتين: صورة التشغيل 80 + الملف الناتج 25 = 105 ميجابايت، وده الرقم التاني. والوفر = (1 − 105 ÷ 1200) × 100 = 91.3%، وده الرقم التالت. جرّب ترفع حجم الأثر لـ 300 وشوف الوفر بينزل لـ 68%.",
      "ليه ده يهمك بره الدرس؟ المترجم في صورة الإنتاج مش بس مساحة ضايعة، هو كمان أدوات ممكن يستخدمها اللي بيدخل، فأقل عدد أدوات = أقل عدد أبواب، والصورة الأصغر بتسحب أسرع وبتقلل تكلفة النقل."
    ], why: "الخلاصة: افصل اللي بيبني عن اللي بيشتغل، والصورة النهائية متاخدش غير الأثر وبيئة التشغيل."},
    en: {p: [
      "To build a program you need a compiler, tools and development libraries, and those are large. To run it you need only the produced file and the libraries it uses at run time, and those are small. A multi-stage build means two stages in the same build file: one stage holding all the tools produces the file, a second small stage takes only the file, and the final image comes from the second.",
      "Think of scaffolding on a building: you need it to build, but leaving it bolted around the building afterwards makes no sense. You take it down and throw it away and the building works fine. Whoever leaves the scaffolding in the production image is leaving the compiler on the server.",
      "The numbers: a single stage carries the whole build image, 1,200 megabytes, the first figure on the screen. Two stages give runtime 80 plus artifact 25, so 105 megabytes, the second figure. The saving is (1 minus 105 divided by 1200) times 100, which is 91.3 percent, the third figure. Raise the artifact to 300 megabytes and the saving falls to 68 percent.",
      "Why this matters outside the classroom: a compiler in a production image is not just wasted space, it is tools an intruder can use. Fewer tools means fewer doors, and a smaller image pulls faster and costs less to move."
    ], why: "The takeaway: separate what builds from what runs, and let the final image take only the artifact and the runtime."}
  },
  eq: "final = base_runtime + artifact\nsaving = 1 - final / single",
  simp: {ar: "يفترض أن الأثر الناتج صغير؛ بعض الأثر يحمل مكتبات مشتركة كبيرة.", en: "Assumes the artifact is small; some artifacts carry large shared libraries."},
  take: {ar: "المرحلة الواحدة تحمل المترجم إلى الإنتاج، وهذا سطح هجوم لا داعي له.", en: "A single stage ships the compiler to production, an unnecessary attack surface."},
  src: "Docker documentation, multi-stage builds.",
  ctl: [{k:'bd', l:{ar:"صورة البناء MB", en:"Build image MB"}, min:200, max:3000, step:50, def:1200, u:""},{k:'rt', l:{ar:"صورة التشغيل MB", en:"Runtime base MB"}, min:5, max:800, step:5, def:80, u:""},{k:'ar', l:{ar:"حجم الأثر MB", en:"Artifact MB"}, min:1, max:300, step:1, def:25, u:""}],
  calc: function(p){var one=p.bd, fin=p.rt+p.ar, sv=100*(1-fin/one); return [{l:{ar:'بناء بمرحلة واحدة',en:'Single stage'},v:VL.num(one,0),u:'MB',n:one},
 {l:{ar:'الصورة النهائية',en:'Final image'},v:VL.num(fin,0),u:'MB',n:fin},
 {l:{ar:'الوفر',en:'Saving'},v:VL.num(sv,1),u:'%',n:sv}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'مرحلة واحدة',en:'Single stage'},v:t[0].n,text:VL.num(t[0].n,0)+' MB',color:g.P.d},
 {label:{ar:'متعدد المراحل',en:'Multi-stage'},v:t[1].n,text:VL.num(t[1].n,0)+' MB',color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'ما يخرج من مرحلة البناء هو الأثر فقط',en:'only the artifact leaves the build stage'});}
};

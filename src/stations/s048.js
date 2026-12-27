export default {
  id: 48, cat: 'e',
  t: {ar: "اختيار الصورة الأساسية", en: "Choosing the base image"},
  idea: {ar: "القاعدة الأصغر تعني سحبًا أسرع ومساحة أقل وسطحًا أصغر. لكن الأصغر قد يفتقد أدوات تحتاجها، فتضيفها وتضيّع الفرق.", en: "A smaller base means faster pulls, less space and a smaller surface. But the smallest may lack tools you need, and adding them erases the gain."},
  plain: {
    ar: {p: [
      "أول قرار في أي صورة هو الأساس اللي بتبني عليه. فيه أساس كامل فيه أدوات كتير، وفيه أساس صغير فيه أقل حاجة. الأساس الصغير معناه سحب أسرع ومساحة أقل وأدوات أقل يقدر المخترق يستخدمها. بس الأساس الصغير ممكن يكون ناقص حاجات، فبتضيفها انت، وكل حاجة تضيفها بترجع جزء من الحجم اللي كنت وفرته.",
      "خدها بعربية: عربية نقل محملة بورشة كاملة، وعربية صغيرة فيها مفتاح ومفك. لو شغلك كله في المفتاح والمفك، العربية الصغيرة أسرع وأرخص. لكن لو كل يوم تحتاج حاجة جديدة وتشتريها وانت في الطريق، هتوصل إنك دافعت أكتر من تمن الورشة.",
      "الأرقام: القاعدة 80 ميجابايت ومفيش أدوات مضافة، فالصورة 80 ميجابايت، وده الرقم الأول على الشاشة. البديل الكبير 900 ميجابايت، وده الرقم التاني. والوفر = (1 − 80 ÷ 900) × 100 = 91.1%، وده الرقم التالت. جرّب تضيف 400 ميجابايت أدوات وشوف الوفر بينزل لـ 53.3%.",
      "ليه ده يهمك بره الدرس؟ القاعدة الصغيرة بلا مدير حزم بتبقى أنضف من ناحية الأمان، بس بتكلف سطور بناء أكتر وممكن تكسر البناء لما تحتاج تحديث مكتبة، والقرار الصح بيتوقف على نوع التطبيق مش على الرقم لوحده."
    ], why: "الخلاصة: الأساس الأصغر مش دايمًا الأوفر، احسب اللي هتضيفه فوقه قبل ما تختاره."},
    en: {p: [
      "The first decision in any image is the base you build on. There is a full base with many tools and a small base with the bare minimum. A small base means faster pulls, less space and fewer tools an intruder can use. But a small base may lack things you need, so you add them, and everything you add takes back part of the saving.",
      "Think of a vehicle: a lorry loaded with a whole workshop, and a small car with a key and a screwdriver. If your work is the key and the screwdriver, the small car is faster and cheaper. But if every day you need something new and buy it on the road, you end up paying more than the workshop.",
      "The numbers: base 80 megabytes with no added tools gives an image of 80 megabytes, the first figure on the screen. The large alternative is 900 megabytes, the second figure. The saving is (1 minus 80 divided by 900) times 100, which is 91.1 percent, the third figure. Add 400 megabytes of tools and the saving falls to 53.3 percent.",
      "Why this matters outside the classroom: a small base without a package manager is cleaner for security, but it costs more build lines and can break the build when you need to update a library, and the right call depends on the kind of application rather than on the number alone."
    ], why: "The takeaway: the smallest base is not always the cheapest, count what you will add on top before choosing it."}
  },
  eq: "total = base + added\nvs = 1 - total / alternative",
  simp: {ar: "الأحجام أرقام تقريبية للصور الرسمية وقت الكتابة؛ راجع السجل للحجم الحالي.", en: "Sizes are approximate for the official images at writing time; check the registry for current size."},
  take: {ar: "قاعدة صغيرة بلا مدير حزم قد تكلفك سطور بناء أكثر مما توفّر.", en: "A tiny base without a package manager can cost more build lines than it saves."},
  src: "Docker Hub official image sizes; Alpine Linux documentation (musl libc).",
  ctl: [{k:'b', l:{ar:"حجم القاعدة MB", en:"Base MB"}, min:5, max:1000, step:5, def:80, u:""},{k:'a', l:{ar:"أدوات مضافة MB", en:"Added tools MB"}, min:0, max:800, step:5, def:0, u:""},{k:'alt', l:{ar:"القاعدة البديلة MB", en:"Alternative base MB"}, min:50, max:1500, step:50, def:900, u:""}],
  calc: function(p){var tot=p.b+p.a, sv=100*(1-tot/p.alt); return [{l:{ar:'الصورة النهائية',en:'Final image'},v:VL.num(tot,0),u:'MB',n:tot},
 {l:{ar:'البديل',en:'Alternative'},v:VL.num(p.alt,0),u:'MB',n:p.alt},
 {l:{ar:'الوفر',en:'Saving'},v:VL.num(sv,1),u:'%',n:sv}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'القاعدة المختارة',en:'Chosen base'},v:p.b,text:p.b+' MB',color:g.P.b},
 {label:{ar:'مع الأدوات المضافة',en:'Plus added tools'},v:t[0].n,text:VL.num(t[0].n,0)+' MB',color:g.P.a},
 {label:{ar:'البديل',en:'Alternative'},v:p.alt,text:p.alt+' MB',color:g.P.d}],{y:110,rowH:64,x:250,max:p.alt});
 g.caption({ar:'المقارنة تصح فقط بعد إضافة ما تحتاجه فعلًا',en:'the comparison holds only after adding what you actually need'});}
};

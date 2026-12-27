export default {
  id: 36, cat: 'd',
  t: {ar: "الطبقات المشتركة بين الصور", en: "Shared layers across images"},
  idea: {ar: "الصور التي تبدأ من الصورة الأساسية نفسها تتشارك طبقاتها. المساحة الكلية ليست مجموع الأحجام بل مجموع الطبقات الفريدة.", en: "Images built from the same base share its layers. Total disk is not the sum of sizes but the sum of unique layers."},
  plain: {
    ar: {p: [
      "الصورة بتتبني من صورة أساس، زي نسخة لينكس صغيرة أو نسخة بايثون، وفوقها بتضيف انت اللي عايزه. الطبقات اللي جاية من الأساس مش بتتكرر على القرص لكل صورة، لأنها متطابقة بالبايت، فالسان بيخزنها مرة واحدة وكل الصور تشاور عليها. يعني المساحة الفعلية = طبقة الأساس مرة واحدة + طبقاتك انت لكل صورة، مش مجموع أحجام الصور.",
      "خدها بالكتب المدرسية: كل طالب عنده نفس الكتاب الأساسي، وده مطبوع مرة واحدة ومخزون في المخزن. اللي بيختلف هو الكراسة اللي كل طالب بيكتب فيها. لو حسبت وزن الشنطة بجمع كل كتاب لكل طالب هتطلع أرقام خرافية، والواقع إن الكتاب الأساسي واحد.",
      "الأرقام: 40 صورة × (600 + 180) ميجابايت = 31,200 ميجابايت = 30.5 جيجابايت لو كل صورة خدت نسخة كاملة، وده الرقم الأول على الشاشة. المساحة الفعلية = 600 + (40 × 180) = 7,800 ميجابايت = 7.6 جيجابايت، وده الرقم التاني. والوفر = (31,200 − 7,800) ÷ 31,200 = 75%، وده الرقم التالت. جرّب ترفع عدد الصور لـ 100 وشوف الوفر بيقرب من 85%.",
      "ليه ده يهمك بره الدرس؟ كل ما تختار أساس شايع ومشترك، فاتورة التخزين بتقل، والعكس صحيح: كل اختلاف صغير في الأساس بينتج طبقة جديدة ويمسح المكسب كله."
    ], why: "الخلاصة: التخزين بيتحسب بالطبقات الفريدة مش بالصور، فالتشابه في الأساس هو اللي بيدفع الفاتورة."},
    en: {p: [
      "An image is built from a base image, such as a small Linux or a Python release, and you add your own layers on top. Layers that come from the base are not duplicated on disk for every image, because they are identical byte for byte, so the array stores them once and every image points at them. Actual space is therefore the base layer once, plus your own layers per image, not the sum of image sizes.",
      "Think of school textbooks: every pupil has the same base book, printed once and kept in the store. What differs is the notebook each pupil writes in. Count the weight of every book for every pupil and you get absurd numbers, when in reality the base book is one.",
      "The numbers: 40 images times (600 plus 180) megabytes is 31,200 megabytes, so 30.5 gigabytes if each image took a full copy, the first figure on the screen. Actual space is 600 plus (40 times 180), so 7,800 megabytes, or 7.6 gigabytes, the second figure. The saving is (31,200 minus 7,800) divided by 31,200, so 75 percent, the third figure. Raise the image count to 100 and the saving approaches 85 percent.",
      "Why this matters outside the classroom: the more you choose a popular shared base, the smaller the storage bill, and the reverse is true: every small difference in the base produces a new layer and wipes out the gain."
    ], why: "The takeaway: storage is counted in unique layers, not in images, so similarity in the base is what pays the bill."}
  },
  eq: "disk = sum(unique layers)\nnaive = sum(images)",
  simp: {ar: "يفترض أن الطبقات متطابقة بايت ببايت؛ أي اختلاف في البناء ينتج طبقة جديدة.", en: "Assumes layers match byte for byte; any build difference produces a new layer."},
  take: {ar: "خمسون صورة من قاعدة واحدة تكلّف مساحة قاعدة واحدة زائد فروقها.", en: "Fifty images on one base cost one base plus their differences."},
  src: "Docker documentation, image layers and the content-addressable store.",
  ctl: [{k:'n', l:{ar:"عدد الصور", en:"Images"}, min:2, max:200, step:2, def:40, u:""},{k:'base', l:{ar:"حجم القاعدة MB", en:"Base MB"}, min:50, max:2000, step:50, def:600, u:""},{k:'own', l:{ar:"طبقة كل صورة MB", en:"Per-image layer MB"}, min:20, max:1500, step:20, def:180, u:""}],
  calc: function(p){var naive=p.n*(p.base+p.own), real=p.base+p.n*p.own, sv=naive-real; return [{l:{ar:'مجموع الأحجام',en:'Sum of images'},v:VL.num(naive/1024,1),u:'GB',n:naive/1024},
 {l:{ar:'مساحة فعلية',en:'Actual disk'},v:VL.num(real/1024,1),u:'GB',n:real/1024},
 {l:{ar:'الوفر',en:'Saved'},v:VL.num(100*sv/naive,1),u:'%',n:100*sv/naive}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.base,label:{ar:'القاعدة المشتركة',en:'Shared base'},color:g.P.b,text:VL.num(p.base,0)},
 {v:p.n*p.own,label:{ar:'طبقات خاصة',en:'Per-image layers'},color:g.P.a,text:VL.num(p.n*p.own,0)}],{y:110,h:70});
 g.big(VL.num(t[2].n,1)+'%',{ar:'من المساحة الموفرة بالمشاركة',en:'of space saved by sharing'},W/2,H-56,g.P.b);}
};

export default {
  id: 79, cat: 'h',
  t: {ar: "إعادة البناء مقابل الترقيع", en: "Rebuild versus patch in place"},
  idea: {ar: "البنية غير القابلة للتغيير تُعاد من الصورة عند كل تغيير. الترقيع داخل الحاوية يجعل الحالة غير قابلة للتكرار.", en: "Immutable infrastructure is rebuilt from the image on every change. Patching inside a container makes the state unreproducible."},
  plain: {
    ar: {p: [
      "فيه طريقتين للتعامل مع حاوية محتاجة تعديل: تدخل فيها وتصلح بإيدك، أو تبني صورة جديدة من الأول وتنشرها. الطريقة التانية اسمها البنية غير القابلة للتغيير، ومعناها إن الحاوية ما تتعدلش بعد ما اشتغلت، وأي تغيير بيبدأ من الصورة. الطريقة الأولى بتخلي كل حاوية حالة خاصة بيها، ومحدش يقدر يعيد إنتاجها، والانحراف هو مجموع التعديلات اليدوية وخطرها.",
      "خدها بكيكة: لو الكيكة طلعت مش تمام، فيه اللي بيحط عليها سكر ويعالجها، وفيه اللي بيعيد العجين من الأول بالوصفة. الترميم بينفع مرة، بس الشكل بيختلف في كل مرة، ومحدش يقدر يعيد نفس الكيكة.",
      "الأرقام: 20 تعديل يدوي × 2% خطر لكل تعديل = 40% انحراف متوقع، وده الرقم الأول على الشاشة. وزمن إعادة البناء = 12 دقيقة بناء + 4 نشر = 16 دقيقة، وده الرقم التاني. وعدد التعديلات غير القابلة للتكرار = 20، وده الرقم التالت. جرّب تنزل التعديلات لـ 5 وشوف الانحراف بينزل لـ 10%.",
      "ليه ده يهمك بره الدرس؟ أي تعديل يدوي جوّه حاوية هيتشال في أول استبدال، والناس بتبقى فاكرة إنها حلّت مشكلة، والحقيقة إنها أصلحت حاجة مؤقتة هترجع تاني في أول تحديث."
    ], why: "الخلاصة: لو التغيير مش في الصورة، هو مش موجود، والقابلية للتكرار هي اللي بتخلي الأعطال قابلة للتشخيص."},
    en: {p: [
      "There are two ways to handle a container that needs a change: go inside and fix it by hand, or build a new image from the start and deploy it. The second is called immutable infrastructure, meaning the container is not modified after it runs and every change starts from the image. The first leaves every container in a state of its own that nobody can reproduce, and drift is the sum of manual changes and their risk.",
      "Think of a cake: if it comes out wrong, some people add sugar and patch it, others remake the batter from the recipe. Patching works once, but the result differs every time and nobody can reproduce the same cake.",
      "The numbers: 20 manual changes times 2 percent risk each is 40 percent expected drift, the first figure on the screen. Rebuild time is 12 minutes build plus 4 deploy, so 16 minutes, the second figure. Unreproducible changes are 20, the third figure. Cut the changes to 5 and drift falls to 10 percent.",
      "Why this matters outside the classroom: any manual change inside a container is wiped on the first replacement, and people believe they solved a problem when in fact they patched something temporary that returns on the next update."
    ], why: "The takeaway: if the change is not in the image it does not exist, and reproducibility is what makes faults diagnosable."}
  },
  eq: "drift = manual_changes * risk_each\nrebuild = build + deploy",
  simp: {ar: "يفترض أن إعادة البناء تمر بخط أنابيب جاهز؛ بدون ذلك تصبح أبطأ بكثير.", en: "Assumes a ready pipeline; without one a rebuild is far slower."},
  take: {ar: "أي تعديل يدوي داخل حاوية سيمحوه أول استبدال، وهو سبب أعطال متكرر.", en: "Any manual change inside a container is erased by the next replacement, a recurring cause of outages."},
  src: "Kubernetes documentation, immutable infrastructure; Docker best practices.",
  ctl: [{k:'m', l:{ar:"تعديلات يدوية شهريًا", en:"Manual changes per month"}, min:1, max:200, step:1, def:20, u:""},{k:'r', l:{ar:"خطر كل تعديل %", en:"Risk each %"}, min:0.1, max:20, step:0.1, def:2, u:""},{k:'b', l:{ar:"زمن البناء دقيقة", en:"Build min"}, min:1, max:120, step:1, def:12, u:""},{k:'d', l:{ar:"زمن النشر دقيقة", en:"Deploy min"}, min:0.5, max:60, step:0.5, def:4, u:""}],
  calc: function(p){var drift=p.m*p.r, rb=p.b+p.d; return [{l:{ar:'انحراف متوقع',en:'Expected drift'},v:VL.num(drift,1),u:'%',n:drift},
 {l:{ar:'زمن إعادة البناء',en:'Rebuild time'},v:VL.num(rb,1),u:'min',n:rb},
 {l:{ar:'تعديلات غير قابلة للتكرار',en:'Unreproducible changes'},v:String(p.m),u:'',n:p.m}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'تعديلات يدوية',en:'Manual changes'},v:p.m,text:String(p.m),color:g.P.d},
 {label:{ar:'انحراف متوقع %',en:'Expected drift %'},v:t[0].n,text:VL.num(t[0].n,1)+'%',color:g.P.c}],{y:130,rowH:80,x:250,max:Math.max(p.m,t[0].n)});
 g.caption({ar:'كل تعديل يدوي يختفي عند أول استبدال',en:'every manual change vanishes at the next replacement'});}
};

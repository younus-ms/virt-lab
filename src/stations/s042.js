export default {
  id: 42, cat: 'e',
  t: {ar: "كل سطر RUN طبقة", en: "Every RUN line is a layer"},
  idea: {ar: "كل تعليمة في ملف البناء تنشئ طبقة. الطبقة تحمل نسخة كاملة من التغيير، فالسطور الكثيرة تكبّر الصورة حتى لو حذفت الملفات لاحقًا.", en: "Every build instruction creates a layer. A layer keeps the full change, so many lines grow the image even if you delete files later."},
  plain: {
    ar: {p: [
      "ملف بناء الصورة بيتكتب سطور، وكل سطر تعليمة. كل تعليمة بتعمل طبقة جديدة، والطبقة بتحتفظ بكل اللي السطر عمله، حتى لو السطر اللي بعده مسح الملفات دي. يعني الحذف في طبقة متأخرة مش بيمسح الحاجة من الطبقة القديمة، هو بس بيضيف طبقة صغيرة بتقول إنها اتشالت، والحجم القديم لسه محسوب في الصورة اللي بتنزل.",
      "خدها بمحضر اجتماع: كل تعديل بيتحفظ في ورقة جديدة، ومحدش بيرجع يعدل في الورقة القديمة. لو في الورقة الخمسة مسحت فقرة، الفقرة لسه موجودة في الورقة الرابعة، والورق اللي في الملف كله لسه محسوب. عشان كده الملف يبقى تقيل حتى لو المحضر النهائي صفحتين.",
      "الأرقام: القاعدة 120 ميجابايت، و10 سطور كل واحد بيعمل طبقة بـ 25 ميجابايت، يبقى الحجم = 120 + 250 = 370 ميجابايت، وده الرقم الأول على الشاشة. عدد الطبقات = 10 + 1 للقاعدة = 11، وده الرقم التاني. والـ 80 ميجابايت اللي اتحذفت في طبقة تالية لسه محمولة جوّه الصورة، وده الرقم التالت. جرّب ترفع المحذوف لـ 300 وشوف الحجم ما اتغيرش.",
      "ليه ده يهمك بره الدرس؟ ده أشهر سبب لصورة تكون 2 جيجابايت وانت فاكرها 200: الملفات المؤقتة اللي اتحذفت في الآخر لسه مسجلة في الطبقات، والحل إنك تنزلها وتحذفها في نفس السطر، أو تفصل البناء عن التشغيل."
    ], why: "الخلاصة: الحذف في طبقة جديدة بيخفي الملف من العرض مش من الحجم، فالحجم الحقيقي هو مجموع الطبقات."},
    en: {p: [
      "A build file is written in lines, and every line is an instruction. Each instruction creates a new layer, and a layer keeps everything that line did, even if a later line deletes those files. So deleting in a later layer does not remove anything from the older layer, it only adds a small layer saying they were removed, and the old size is still counted in the image that downloads.",
      "Think of meeting minutes: every edit is saved on a new sheet and nobody goes back to change the old sheet. If sheet five deletes a paragraph, the paragraph is still on sheet four, and the paper in the file is still counted. That is why the file is heavy even when the final minutes are two pages.",
      "The numbers: base 120 megabytes and 10 lines each creating a 25 megabyte layer, so size is 120 plus 250, which is 370 megabytes, the first figure on the screen. Layers are 10 plus 1 for the base, so 11, the second figure. The 80 megabytes deleted in a later layer are still carried inside the image, the third figure. Raise the deleted amount to 300 and the size does not move.",
      "Why this matters outside the classroom: this is the most common reason an image is 2 gigabytes when you think it is 200. Temporary files deleted at the end are still recorded in the layers, and the fix is to download and delete in the same line, or to separate build from run."
    ], why: "The takeaway: deleting in a new layer hides the file from view, not from the size, so real size is the sum of layers."}
  },
  eq: "size = base + runs * avg_layer\nwaste = deleted_in_later_layer",
  simp: {ar: "يفترض أن الطبقات لا تُدمج؛ الدمج اليدوي أو البناء متعدد المراحل يغيّر الناتج.", en: "Assumes layers are not squashed; manual squashing or multi-stage builds change the result."},
  take: {ar: "حذف ملف في طبقة تالية لا يمحوه من الطبقة السابقة، بل يضيف طبقة أخرى.", en: "Deleting a file in a later layer does not erase it from the earlier one, it adds another layer."},
  src: "Docker documentation, best practices for writing Dockerfiles.",
  ctl: [{k:'b', l:{ar:"حجم القاعدة MB", en:"Base MB"}, min:5, max:1000, step:5, def:120, u:""},{k:'r', l:{ar:"عدد سطور RUN", en:"RUN lines"}, min:1, max:40, step:1, def:10, u:""},{k:'s', l:{ar:"متوسط حجم الطبقة MB", en:"Average layer MB"}, min:1, max:200, step:1, def:25, u:""},{k:'d', l:{ar:"محذوف في طبقة تالية MB", en:"Deleted later MB"}, min:0, max:500, step:5, def:80, u:""}],
  calc: function(p){var tot=p.b+p.r*p.s; return [{l:{ar:'حجم الصورة',en:'Image size'},v:VL.num(tot,0),u:'MB',n:tot},
 {l:{ar:'طبقات',en:'Layers'},v:String(p.r+1),u:'',n:p.r+1},
 {l:{ar:'محذوف لكنه محمول',en:'Deleted but shipped'},v:VL.num(p.d,0),u:'MB',n:p.d}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.b,label:{ar:'القاعدة',en:'Base'},color:g.P.b,text:VL.num(p.b,0)},
 {v:p.r*p.s,label:{ar:'طبقات البناء',en:'Build layers'},color:g.P.a,text:VL.num(p.r*p.s,0)},
 {v:p.d,label:{ar:'محذوف ومحمول',en:'Deleted, still shipped'},color:g.P.d,text:VL.num(p.d,0)}],{y:110,h:70});
 g.caption({ar:'الطبقة الأخيرة تضيف ولا تطرح',en:'the last layer adds, it does not subtract'});}
};

export default {
  id: 35, cat: 'd',
  t: {ar: "النسخ للأعلى عند أول كتابة", en: "Copy-up on the first write"},
  idea: {ar: "الطبقات السفلية للقراءة فقط. عند أول تعديل، ينسخ النظام الملف كاملًا إلى الطبقة العليا قبل أن يكتب فيه.", en: "Lower layers are read-only. On the first change the system copies the whole file up to the top layer before writing."},
  plain: {
    ar: {p: [
      "الطبقات اللي تحت في الصورة للقراءة بس، محدش يقدر يكتب فيها. فلما حاوية تعمل أول تعديل على ملف جاي من طبقة تحت، النظام مش بيعدل الطبقة الأصلية، بينسخ الملف كله للطبقة العليا وبعدين يكتب فيه. الحركة دي اسمها النسخ للأعلى، وثمنها إن تعديل بايت واحد في ملف كبير بيكلف نسخة من الملف كله.",
      "خدها بنسخة من عقد إيجار: عايز تكتب ملاحظة على البند الخامس. مسموح لك تكتب، بس مش على نسخة المحامي. لازم تصور العقد كله الأول وتكتب على تصويرتك، ولو العقد 40 صفحة والملاحظة سطر واحد، انت صورت 40 صفحة.",
      "الأرقام: الملف 500 ميجابايت، فالنظام بينسخ 500 ميجابايت، وده الرقم الأول على الشاشة. التضخيم = 500 ميجابايت ÷ 4 كيلوبايت = 128,000 مرة، وده الرقم التاني، يعني كل بايت بتكتبه بيكلف 128 ألف ضعف حجمه. والرقم التالت بيأكد إن كل كتابة صغيرة بتكلف 500 ميجابايت. جرّب تصغر الملف لـ 10 ميجابايت وشوف التضخيم بينزل لـ 2,560 مرة.",
      "ليه ده يهمك بره الدرس؟ ده السبب اللي بيخلي كتابة السجلات جوّه الحاوية تبطّئ القرص، والسبب اللي بيخلي الناس تحط الملفات اللي بتتكتب كتير على قرص منفصل بدل ما تفضل جوه الطبقة."
    ], why: "الخلاصة: الكتابة على ملف كبير جاي من طبقة تحت بتدفع تمن الملف كله، فالملفات اللي بتتكتب كتير ما تسكنش الطبقات."},
    en: {p: [
      "Layers underneath in an image are read-only, nobody can write to them. So when a container makes its first change to a file that came from a lower layer, the system does not edit the original layer: it copies the whole file up to the top layer and writes there. That move is called copy-up, and it costs a full copy of the file for a one-byte change.",
      "Think of a copy of a lease: you want to write a note against clause five. You may write, but not on the lawyer copy. You must photocopy the whole contract first and write on your copy, and if it runs to 40 pages and the note is one line, you photocopied 40 pages.",
      "The numbers: the file is 500 megabytes, so the system copies 500 megabytes, the first figure on the screen. Amplification is 500 megabytes divided by 4 kilobytes, so 128,000 times, the second figure: every byte you write costs 128 thousand times its size. The third figure confirms that each small write costs 500 megabytes. Shrink the file to 10 megabytes and amplification falls to 2,560 times.",
      "Why this matters outside the classroom: this is why writing logs inside a container slows the disk, and why people put files that are written often on a separate volume instead of leaving them in the layer."
    ], why: "The takeaway: writing to a large file from a lower layer pays for the whole file, so files that are written often should not live in the layers."},
  },
  eq: "copy = file_size\namplification = file_size / write_size",
  simp: {ar: "يفترض أن الملف كامل ينسخ؛ بعض الأنظمة تنسخ على مستوى الكتلة.", en: "Assumes the whole file is copied; some systems copy at block granularity."},
  take: {ar: "تعديل بايت واحد في ملف 500 ميجابايت يكلّف 500 ميجابايت من الكتابة والمساحة.", en: "Changing one byte in a 500 MB file costs 500 MB of writes and space."},
  src: "Linux kernel documentation, OverlayFS copy-up.",
  ctl: [{k:'f', l:{ar:"حجم الملف MB", en:"File size MB"}, min:1, max:4096, step:1, def:500, u:""},{k:'w', l:{ar:"حجم الكتابة KB", en:"Write size KB"}, min:1, max:4096, step:1, def:4, u:""}],
  calc: function(p){var a=p.f*1024/p.w; return [{l:{ar:'بيانات منسوخة',en:'Copied'},v:VL.num(p.f,0),u:'MB',n:p.f},
 {l:{ar:'تضخيم',en:'Amplification'},v:VL.num(a,0),u:'x',n:a},
 {l:{ar:'لكل كتابة صغيرة',en:'Per small write'},v:VL.num(p.f,0),u:'MB',n:p.f}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'الكتابة المطلوبة',en:'Requested write'},v:p.w/1024,text:VL.num(p.w/1024,3)+' MB',color:g.P.b},
 {label:{ar:'النسخ الفعلي',en:'Actual copy-up'},v:p.f,text:p.f+' MB',color:g.P.d}],{y:130,rowH:80,x:250,max:p.f});
 g.caption({ar:'الملف يُنسخ كاملًا لأن الطبقة السفلية لا تُكتب',en:'the file is copied whole because the lower layer cannot be written'});}
};

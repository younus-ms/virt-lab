export default {
  id: 41, cat: 'e',
  t: {ar: "حجم الصورة: مجموع الطبقات", en: "Image size: the sum of layers"},
  idea: {ar: "الصورة ليست ملفًا واحدًا بل قائمة طبقات. حجمها المنزّل هو مجموع الطبقات التي لا توجد على الجهاز بعد.", en: "An image is not one file but a list of layers. The downloaded size is the sum of layers the machine does not already have."},
  plain: {
    ar: {p: [
      "الصورة مش ملف واحد بيجي مرة واحدة، هي قايمة طبقات، والطبقة قطعة من نظام الملفات فيها تغيير واحد. حجم الصورة على الشاشة هو مجموع أحجام الطبقات. لكن اللي بينزل على جهازك مش بالضرورة المجموع ده: لو الطبقات موجودة عنده من صورة تانية، مش هتنزل تاني، فاللي بينزل فعلًا هو الطبقات الناقصة بس.",
      "خدها بموسوعة بتشتريها جزء جزء: عندك 40 جزء، وانت عندك منهم 24. لما تطلب الموسوعة كلها، البايع مش هيبعتلك الأجزاء اللي عندك، هيبعت الـ 16 الناقصة بس. الحجم الكلي للموسوعة 40 جزء، لكن اللي وصل البيت النهاردة 16.",
      "الأرقام: 8 طبقات × 60 ميجابايت = 480 ميجابايت، وده الرقم الأول على الشاشة. لو 60% من الطبقات موجودة عندك أصلًا، فاللي بينزل = 480 × (1 − 0.6) = 192 ميجابايت، وده الرقم التاني. والموفر = 480 − 192 = 288 ميجابايت، وده الرقم التالت. جرّب تنزل النسبة الموجودة لـ 0 وشوف السحب بقى 480 كاملة.",
      "ليه ده يهمك بره الدرس؟ ترتيب الطبقات هو اللي بيحدد إيه اللي يتشارك، مش حجمها: طبقة أساس موجودة على كل العقد بتوفر في كل سحب، وطبقة كبيرة خاصة بصورة واحدة بتتحمل تمنها كل مرة."
    ], why: "الخلاصة: اللي بتدفعه في السحب هو الطبقات الناقصة مش حجم الصورة، فالتشابه مع اللي عندك هو اللي بيوفر."},
    en: {p: [
      "An image is not a single file arriving in one go, it is a list of layers, a layer being a slice of the filesystem holding one change. The image size on screen is the sum of layer sizes. But what lands on your machine is not necessarily that sum: layers you already have from another image do not download again, so only the missing layers travel.",
      "Think of buying an encyclopedia volume by volume: forty volumes in total and you already own twenty-four. Order the whole set and the seller does not ship the ones you have, only the sixteen missing. The set is forty volumes, but what arrived at the house today is sixteen.",
      "The numbers: 8 layers times 60 megabytes is 480 megabytes, the first figure on the screen. If 60 percent of the layers are already present, what downloads is 480 times (1 minus 0.6), so 192 megabytes, the second figure. Saved is 480 minus 192, so 288 megabytes, the third figure. Set the present share to zero and the pull becomes the full 480.",
      "Why this matters outside the classroom: the order of layers decides what can be shared, not their size. A base layer present on every node saves on every pull, while a large layer private to one image pays for itself every time."
    ], why: "The takeaway: what you pay for in a pull is the missing layers, not the image size, so similarity with what you already have is what saves."}
  },
  eq: "size = sum(layer_i)\nnew = size * (1 - cached_share)",
  simp: {ar: "يفترض أن الطبقات غير مضغوطة هنا؛ السجل يضغطها فعليًا ويوفّر أكثر.", en: "Assumes layers are uncompressed here; registries compress them and save more."},
  take: {ar: "ترتيب الطبقات يحدد ما يمكن مشاركته، وليس حجمها فقط.", en: "Layer order decides what can be shared, not size alone."},
  src: "Docker documentation, image layers; OCI image specification.",
  ctl: [{k:'n', l:{ar:"عدد الطبقات", en:"Layers"}, min:1, max:30, step:1, def:8, u:""},{k:'s', l:{ar:"متوسط حجم الطبقة MB", en:"Average layer MB"}, min:5, max:500, step:5, def:60, u:""},{k:'c', l:{ar:"موجود مسبقًا %", en:"Already present %"}, min:0, max:95, step:5, def:60, u:""}],
  calc: function(p){var tot=p.n*p.s, nw=tot*(1-p.c/100); return [{l:{ar:'حجم الصورة',en:'Image size'},v:VL.num(tot,0),u:'MB',n:tot},
 {l:{ar:'يُنزّل فعليًا',en:'Actually pulled'},v:VL.num(nw,0),u:'MB',n:nw},
 {l:{ar:'موفور من الجهاز',en:'Saved by cache'},v:VL.num(tot-nw,0),u:'MB',n:tot-nw}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:t[1].n,label:{ar:'يُنزّل',en:'Pulled'},color:g.P.a,text:VL.num(t[1].n,0)},
 {v:t[2].n,label:{ar:'موجود',en:'Cached'},color:g.P.b,text:VL.num(t[2].n,0)}],{y:110,h:70});
 g.big(VL.num(t[0].n,0)+' MB',{ar:'حجم الصورة الكامل',en:'full image size'},W/2,H-56,g.P.ink);}
};

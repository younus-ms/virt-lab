export default {
  id: 49, cat: 'e',
  t: {ar: "دمج الطبقات: مكسب وحجم", en: "Squashing layers: gain and cost"},
  idea: {ar: "دمج الطبقات يزيل الطبقات الوسيطة والملفات المحذوفة. المكسب مساحة، والثمن فقدان إعادة الاستخدام والتخزين المؤقت.", en: "Squashing removes intermediate layers and deleted files. The gain is space; the cost is losing reuse and cache hits."},
  plain: {
    ar: {p: [
      "دمج الطبقات معناه إنك تجمع كل الطبقات في طبقة واحدة نهائية، فالملفات اللي اتحذفت في طبقة متأخرة بتختفي فعلًا من الحجم، والطبقات الوسيطة اللي مالهاش لازمة بتتشال. المكسب مساحة، والثمن إن الطبقة المدموجة بقت جديدة ببصمة جديدة، فمش هتتشارك مع حد، وكل عقدة هتنزلها كاملة.",
      "خدها بمسودة مقال: بتعدل وتعدل لحد ما توصل للنسخة النهائية، وبعدين بتطبع نسخة واحدة نضيفة وتحتفظ بيها. النسخة النهائية أنضف وأصغر، بس مش هتقدر ترجع لنسخة قديمة، ومش هتقدر تقارن بينهم بعد كده.",
      "الأرقام: 14 طبقة × 40 ميجابايت = 560 ميجابايت، وده الرقم الأول على الشاشة. بعد الدمج، المحذوف 300 ميجابايت بيتشال، فالباقي = 560 − 300 = 260 ميجابايت، وده الرقم التاني. والوفر = 300 ÷ 560 = 53.6%، وده الرقم التالت. جرّب تنزل المحذوف لـ 50 وشوف الوفر بينزل لـ 8.9% بس.",
      "ليه ده يهمك بره الدرس؟ الدمج بيحل مشكلة صورة الإنتاج اللي بقت تقيلة، بس لو عملته على صورة وسيطة بيبني عليها فريق تاني، بتخلي كل بنائهم جديد وبتضيع ميزة الذاكرة المؤقتة."
    ], why: "الخلاصة: الدمج بيوفر مساحة ويضيع مشاركة، فاستخدمه في آخر خطوة قبل النشر بس."},
    en: {p: [
      "Squashing layers means gathering all of them into one final layer, so files deleted in a later layer really disappear from the size and pointless intermediate layers are removed. The gain is space, and the cost is that the squashed layer is new with a new fingerprint, so it shares with nobody and every node downloads it in full.",
      "Think of a draft article: you edit and edit until you reach the final version, then print one clean copy and keep that. The final copy is cleaner and smaller, but you can no longer go back to an old version, and you cannot compare them afterwards.",
      "The numbers: 14 layers times 40 megabytes is 560 megabytes, the first figure on the screen. After squashing, the 300 megabytes deleted are removed, so what remains is 560 minus 300, which is 260 megabytes, the second figure. The saving is 300 divided by 560, so 53.6 percent, the third figure. Drop the deleted amount to 50 and the saving falls to 8.9 percent.",
      "Why this matters outside the classroom: squashing solves the problem of a production image that grew heavy, but doing it on an intermediate image another team builds on makes all their builds new and wipes out the cache benefit."
    ], why: "The takeaway: squashing saves space and loses sharing, so use it only at the last step before release."}
  },
  eq: "squashed = unique_bytes + overhead\nsaving = 1 - squashed / total",
  simp: {ar: "يفترض أن كل المحذوف كان كبيرًا؛ الدمج لا يوفّر شيئًا إن لم تحذف.", en: "Assumes the deletions were large; squashing saves nothing if nothing was deleted."},
  take: {ar: "الدمج يصلح للصورة النهائية فقط، لا لصورة وسيطة تُبنى عليها.", en: "Squash only the final image, never an intermediate one others build on."},
  src: "Docker documentation, squashing images; OCI image spec on layer reuse.",
  ctl: [{k:'l', l:{ar:"عدد الطبقات", en:"Layers"}, min:2, max:40, step:1, def:14, u:""},{k:'s', l:{ar:"متوسط الحجم MB", en:"Average size MB"}, min:5, max:300, step:5, def:40, u:""},{k:'d', l:{ar:"محذوف MB", en:"Deleted MB"}, min:0, max:2000, step:10, def:300, u:""}],
  calc: function(p){var tot=p.l*p.s, sq=tot-p.d; return [{l:{ar:'قبل الدمج',en:'Before'},v:VL.num(tot,0),u:'MB',n:tot},
 {l:{ar:'بعد الدمج',en:'After'},v:VL.num(sq,0),u:'MB',n:sq},
 {l:{ar:'الوفر',en:'Saving'},v:VL.num(100*p.d/tot,1),u:'%',n:100*p.d/tot}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'قبل الدمج',en:'Before'},v:t[0].n,text:VL.num(t[0].n,0)+' MB',color:g.P.a},
 {label:{ar:'بعد الدمج',en:'After'},v:t[1].n,text:VL.num(t[1].n,0)+' MB',color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'ما يُوفَّر هو المحذوف فقط، لا أكثر',en:'only the deleted bytes are saved, nothing more'});}
};

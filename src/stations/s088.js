export default {
  id: 88, cat: 'i',
  t: {ar: "تثبيت البصمة مقابل الوسم", en: "Digest pinning versus tags"},
  idea: {ar: "الوسم مثل latest يمكن أن يشير إلى صورة مختلفة غدًا. البصمة تشير إلى محتوى واحد لا يتغير، فتصبح النشرة قابلة للتكرار.", en: "A tag like latest may point to a different image tomorrow. A digest points to one unchanging content, making deployment reproducible."},
  plain: {
    ar: {p: [
      "الصورة ليها اسم وليها بصمة. الاسم زي latest أو v1 هو وسم، والوسم ممكن يتحرك: النهاردة بيشير لصورة، وبكرة حد ينشر صورة جديدة بنفس الوسم، فانت بتسحب حاجة تانية وانت فاكرها نفس الحاجة. البصمة بقى رقم طويل بيتحسب من محتوى الصورة، ولو بايت واحد اتغير البصمة بتتغير، فالبصمة بتشير لمحتوى واحد ثابت.",
      "خدها بعنوان البيت مقابل اسم صاحب البيت: لو رحت على العنوان، انت متأكد إنك في المكان الصح. لو رحت على اسم الشخص، ممكن تلاقيه انتقل لبيت تاني وانت مش عارف، والنتيجة إن اللي وصلك مش اللي كنت مستنيه.",
      "الأرقام: 200 عملية سحب في الشهر × 8% احتمال تغير الوسم = 16 عملية سحب بوسم متغير، وده الرقم الأول على الشاشة. والخدمات اللي ممكن تتغير من غير ما حد ياخد باله = 20، وده الرقم التاني. وبالبصمة = صفر انحراف، وده الرقم التالت. جرّب ترفع النسبة لـ 25% وشوف السحبات المتغيرة بتطلع لـ 50.",
      "ليه ده يهمك بره الدرس؟ لو اختبرت صورة وشغلت صورة تانية، كل نتائج الاختبار مالهاش معنى، وأول ما تحصل مشكلة في الإنتاج مش هتعرف ترجع لنسخة معروفة، وده اللي بيخلي البصمة شرط أساسي لأي نشر جدي."
    ], why: "الخلاصة: الوسم عنوان متغير والبصمة محتوى ثابت، والنشر القابل للتكرار بيبدأ من البصمة."},
    en: {p: [
      "An image has a name and a fingerprint. The name, such as latest or v1, is a tag, and a tag can move: today it points at one image and tomorrow someone publishes a new image with the same tag, so you pull something different while believing it is the same. A digest is a long number computed from the image content, and if a single byte changes the digest changes, so a digest points at one fixed content.",
      "Think of a house address against the owner name: go to the address and you are certain you are in the right place. Go to the person name and he may have moved to another house without telling you, and what you find is not what you expected.",
      "The numbers: 200 pulls a month times an 8 percent chance the tag changed is 16 floating pulls, the first figure on the screen. Services that may change silently are 20, the second figure. With a digest there is zero drift, the third figure. Raise the chance to 25 percent and floating pulls become 50.",
      "Why this matters outside the classroom: if you tested one image and ran another, every test result is meaningless, and when production breaks you cannot return to a known version, which is why a digest is a condition for any serious deployment."
    ], why: "The takeaway: a tag is a moving address and a digest is fixed content, and reproducible deployment starts from the digest."}
  },
  eq: "risk = pulls * change_rate",
  simp: {ar: "يفترض أن تغيّر الوسم مستقل عن عملك؛ في الواقع قد يحدث في أسوأ لحظة.", en: "Assumes tag changes are independent of your work; they may land at the worst moment."},
  take: {ar: "صورة بوسم متغير تعني أن ما اختبرته ليس ما شغّلته.", en: "A floating tag means what you tested is not what you ran."},
  src: "OCI image specification, digests; Kubernetes documentation, image pull policy.",
  ctl: [{k:'p', l:{ar:"عمليات سحب شهريًا", en:"Pulls per month"}, min:1, max:5000, step:1, def:200, u:""},{k:'c', l:{ar:"احتمال تغيّر الوسم %", en:"Tag change chance %"}, min:0, max:50, step:1, def:8, u:""},{k:'h', l:{ar:"خدمات متأثرة", en:"Services affected"}, min:1, max:200, step:1, def:20, u:""}],
  calc: function(p){var risky=p.p*p.c/100, nodes=p.h; return [{l:{ar:'عمليات سحب بوسم متغير',en:'Floating pulls'},v:VL.num(risky,0),u:'',n:risky},
 {l:{ar:'خدمات قد تتغير صامتة',en:'Services that may change silently'},v:String(p.h),u:'',n:p.h},
 {l:{ar:'بالبصمة',en:'With digest'},v:'0',u:'drift',n:0}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'وسم متغير',en:'Floating tag'},v:t[0].n,text:VL.num(t[0].n,0),color:g.P.d},
 {label:{ar:'بصمة مثبتة',en:'Pinned digest'},v:0.01,text:'0',color:g.P.b}],{y:130,rowH:80,x:250,max:Math.max(1,t[0].n)});
 g.caption({ar:'الصفر ليس دقة حسابية بل غياب للتغير',en:'the zero is absence of drift, not arithmetic precision'});}
};

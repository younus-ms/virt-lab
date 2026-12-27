export default {
  id: 75, cat: 'h',
  t: {ar: "مهلة الإيقاف اللطيف", en: "Graceful shutdown period"},
  idea: {ar: "عند حذف حاوية، يُرسل إشارة إيقاف ثم تُمنح مهلة قبل القتل. المهلة القصيرة تقطع العمل، والطويلة تؤخر التحديث.", en: "Deleting a container sends a stop signal then grants a grace period before killing it. Too short cuts work; too long delays rollouts."},
  plain: {
    ar: {p: [
      "لما حاوية بتتشال (تحديث أو تقليل نسخ)، النظام مش بيقتلها فورًا. بيبعت لها إشارة إيقاف، ودي رسالة بتقولها قفل الشغل الجديد وخلص اللي في إيدك، وبعدين بيديها مدة اسمها المهلة، ولو ما خلصتش في المدة دي بيقتلها بالقوة. المهلة القصيرة بتقطع شغل نصه، والطويلة بتأخر التحديث وتخلي المستخدمين يستنوا.",
      "خدها بمكتبة عامة قبل الإغلاق: البواب بينادي إن المكتبة هتقفل، وبيسيب الناس تخلص الصفحة اللي في إيدها، وبعد خمس دقايق بيطفي النور. لو طفي النور على طول، الناس تسيب كتبها مفتوحة وتخرج وهي متضايقة؛ ولو ساب النور شغال بعد ما قفل، الناس تفضل قاعدة بلا فايدة.",
      "الأرقام: المهلة 30 ثانية زائد وقت القتل 2 = 32 ثانية إجمالي، وده الرقم الأول على الشاشة. زمن المعالجة اللي التطبيق محتاجه 12 ثانية، وده الرقم التاني. وبما إن 12 أصغر من 30، النتيجة clean، وده الرقم التالت. جرّب ترفع زمن المعالجة لـ 40 وشوف النتيجة بتبقى cut.",
      "ليه ده يهمك بره الدرس؟ الافتراضي 30 ثانية، وكتير من التطبيقات محتاجة أكتر (رفع ملف، إنهاء معاملة)، فبتتقفل في نص الشغل من غير ما حد ياخد باله، والنتيجة بيانات ناقصة بتظهر بعد كده."
    ], why: "الخلاصة: المهلة لازم تتناسب مع أطول عملية عندك، والافتراضي مش رقم مقدس."},
    en: {p: [
      "When a container is removed (an update or scaling down) the system does not kill it at once. It sends a stop signal, a message telling it to close new work and finish what is in hand, then grants a period called the grace period, and if it has not finished by then it is killed by force. Too short a grace cuts work in half; too long delays the update and keeps users waiting.",
      "Think of a public library at closing time: the guard announces the library is closing, lets people finish the page in hand, and after five minutes turns the lights off. Cut the lights at once and people leave annoyed with books left open; leave them on after closing and people sit there for nothing.",
      "The numbers: grace 30 seconds plus kill wait 2 gives 32 seconds total, the first figure on the screen. The handler time the application needs is 12 seconds, the second figure. Since 12 is less than 30 the outcome is clean, the third figure. Raise the handler time to 40 and the outcome becomes cut.",
      "Why this matters outside the classroom: the default is 30 seconds, and many applications need more (uploading a file, finishing a transaction), so they are cut mid-work with nobody noticing, and the missing data appears later."
    ], why: "The takeaway: the grace period must fit your longest operation, and the default is not a sacred number."},
  },
  eq: "total = grace + kill_wait",
  simp: {ar: "يفترض أن التطبيق ينهي عمله فورًا عند الإشارة؛ كثير من التطبيقات لا تسمعها.", en: "Assumes the app finishes at once on the signal; many apps never listen for it."},
  take: {ar: "المهلة الافتراضية ثلاثون ثانية؛ إن كانت معالجتك تحتاج دقيقة فحدّدها صراحة.", en: "The default is thirty seconds; if your handler needs a minute, set it explicitly."},
  src: "Kubernetes documentation, pod termination lifecycle.",
  ctl: [{k:'g', l:{ar:"المهلة ثانية", en:"Grace seconds"}, min:1, max:300, step:1, def:30, u:""},{k:'w', l:{ar:"زمن القتل ثانية", en:"Kill wait s"}, min:0, max:20, step:0.5, def:2, u:""},{k:'h', l:{ar:"زمن المعالجة ثانية", en:"Handler s"}, min:0.5, max:200, step:0.5, def:12, u:""}],
  calc: function(p){var t=p.g+p.w, fits=p.h<=p.g; return [{l:{ar:'الزمن الكلي',en:'Total'},v:VL.num(t,1),u:'s',n:t},
 {l:{ar:'زمن المعالجة',en:'Handler time'},v:VL.num(p.h,1),u:'s',n:p.h},
 {l:{ar:'النتيجة',en:'Outcome'},v:fits?'clean':'cut',u:'',n:t}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:Math.min(p.g,p.h),label:{ar:'معالجة',en:'Handling'},color:g.P.b,text:VL.num(Math.min(p.g,p.h),1)},
 {v:Math.max(0,p.g-p.h),label:{ar:'مهلة غير مستخدمة',en:'Idle grace'},color:g.P.line,text:VL.num(Math.max(0,p.g-p.h),1)}],{y:110,h:70});
 g.caption({ar:'المقطع الأحمر يظهر عند تجاوز المعالجة للمهلة',en:'a red overflow appears when handling exceeds grace'});}
};

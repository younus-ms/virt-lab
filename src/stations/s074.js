export default {
  id: 74, cat: 'h',
  t: {ar: "الاستعادة من لقطة مقابل الإقلاع", en: "Restoring a snapshot versus booting"},
  idea: {ar: "الاستعادة تعيد حالة الذاكرة والقرص كما كانت، بلا إقلاع. الإقلاع يبني الحالة من جديد.", en: "A restore brings back memory and disk state as they were, with no boot. A boot rebuilds the state from scratch."},
  plain: {
    ar: {p: [
      "اللقطة هي صورة كاملة لحالة الآلة: الذاكرة والقرص كما كانوا في لحظة معينة. الاستعادة من لقطة معناه إنك تقرا الحالة دي من التخزين وترجعها للذاكرة، والآلة تكمّل من النقطة دي من غير ما تقلع. الإقلاع العادي بقى بيمشي السلسلة من الأول: برنامج ثابت ونواة وتهيئة وتطبيق. الاتنين بيوصلوا لنفس النتيجة، بس واحد بيفتح ملف، والتاني بيبني كل حاجة من جديد.",
      "خدها بفيلم على التلفزيون: الاستعادة زي ما تكمّل الفيلم من المكان اللي وقفت فيه، والإقلاع زي ما ترجع الفيلم من أول خالص. نفس الفيلم، بس واحد بياخد ثواني والتاني بياخد وقت حسب طوله.",
      "الأرقام: الحالة 16 جيجابايت، وسرعة القرص 1.5 جيجابايت في الثانية، فالقراءة = 16 ÷ 1.5 = 10.67 ثانية، زائد 10% من زمن الإقلاع (4.5 ثانية) لتجهيز الآلة = 15.2 ثانية، وده الرقم الأول على الشاشة. الإقلاع الكامل 45 ثانية، وده الرقم التاني. والفرق = 45 ÷ 15.2 = 3 مرات أسرع، وده الرقم التالت.",
      "ليه ده يهمك بره الدرس؟ الاستعادة مفيدة لما تحتاج سعة بسرعة أو ترجع نسخة اختبار لحالتها، لكنها مش بديل عن الإقلاع في التحديثات اللي بتغير النواة، لأن الحالة القديمة مش هتتوافق مع الجديد."
    ], why: "الخلاصة: الاستعادة بتشتري وقت بسعر التوافق، والإقلاع بيشتري توافق بسعر الوقت."},
    en: {p: [
      "A snapshot is a full picture of a machine state: memory and disk as they were at a given moment. Restoring from a snapshot means reading that state from storage and putting it back into memory, and the machine continues from that point without booting. A normal boot walks the chain from the start: firmware, kernel, init, application. Both reach the same result, but one opens a file and the other rebuilds everything.",
      "Think of a film on television: restoring is resuming from where you stopped, booting is starting the film from the very beginning. Same film, but one takes seconds and the other takes time in proportion to its length.",
      "The numbers: state 16 gigabytes at 1.5 gigabytes per second gives 16 divided by 1.5, so 10.67 seconds, plus 10 percent of boot time (4.5 seconds) to prepare the machine, so 15.2 seconds, the first figure on the screen. A full boot is 45 seconds, the second figure. The difference is 45 divided by 15.2, so 3 times faster, the third figure.",
      "Why this matters outside the classroom: restoring is useful when you need capacity fast or want a test copy back at its old state, but it is no substitute for booting when an update changes the kernel, because the old state will not match the new one."
    ], why: "The takeaway: restore buys time at the price of compatibility, and boot buys compatibility at the price of time."}
  },
  eq: "restore = read_state / bw + resume\nboot = firmware + kernel + init + app",
  simp: {ar: "الاستعادة تفترض لقطة سليمة ومتوافقة مع العتاد؛ عدم التوافق يفرض إقلاعًا.", en: "Assumes a valid snapshot compatible with the hardware; mismatch forces a boot."},
  take: {ar: "الاستعادة تناسب التوسع السريع، والإقلاع يناسب التحديثات التي تغيّر النواة.", en: "Restore suits fast scale-out; boot suits updates that change the kernel."},
  src: "VMware vSphere documentation, snapshots and instant clones.",
  ctl: [{k:'sz', l:{ar:"حجم الحالة GB", en:"State size GB"}, min:1, max:128, step:1, def:16, u:""},{k:'bw', l:{ar:"عرض القراءة GB/s", en:"Read GB/s"}, min:0.1, max:10, step:0.1, def:1.5, u:""},{k:'bt', l:{ar:"زمن الإقلاع ثانية", en:"Boot s"}, min:5, max:180, step:5, def:45, u:""}],
  calc: function(p){var r=p.sz/p.bw, tot=r+p.bt*0.1; return [{l:{ar:'زمن الاستعادة',en:'Restore'},v:VL.num(tot,1),u:'s',n:tot},
 {l:{ar:'زمن الإقلاع',en:'Boot'},v:VL.num(p.bt,1),u:'s',n:p.bt},
 {l:{ar:'الفرق',en:'Difference'},v:'x'+VL.num(p.bt/tot,1),u:'',n:p.bt/tot}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'استعادة',en:'Restore'},v:t[0].n,text:VL.num(t[0].n,1)+' s',color:g.P.b},
 {label:{ar:'إقلاع',en:'Boot'},v:p.bt,text:VL.num(p.bt,0)+' s',color:g.P.c}],{y:130,rowH:80,x:250,max:p.bt});
 g.caption({ar:'الاستعادة تقرأ حالة، لا تبنيها',en:'restore reads state, it does not build it'});}
};

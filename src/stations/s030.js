export default {
  id: 30, cat: 'c',
  t: {ar: "القرص السميك مقابل الرقيق", en: "Thick versus thin virtual disk"},
  idea: {ar: "القرص السميك يحجز كل حجمه من أول يوم. الرقيق ينمو مع الكتابة. الاختيار يحدد المساحة المهدورة والتجاوز المسموح.", en: "A thick disk reserves its full size on day one; thin grows with writes. The choice sets wasted space and allowed overcommit."},
  plain: {
    ar: {p: [
      "لما بتعمل قرص لآلة، فيه قرار بسيط وأثره كبير: القرص السميك بيحجز الحجم كله من أول يوم على السان، سواء الآلة استخدمته أو لأ، فالمساحة اللي مش مستخدمة بتقعد محجوزة ومحدش يقدر يستعملها. القرص الرقيق بيحجز بس اللي بيتكتب فعلًا، والآلة بتشوف الحجم الكامل وتقدر تكبر لحد ما توصل له. السان هو جهاز التخزين المشترك اللي كل الأقراص بتقعد عليه.",
      "خدها بحجز أماكن في جراج: لو حجزت 10 أماكن كل يوم وجيت بعربية واحدة، الجراج بيخسر 9 أماكن كل يوم ومحدش واقف فيهم. لو حجزت مكان واحد وقلت للجراج كل ما أحتاج أكتر أبلغكم، الجراج بيكسب، بس فيه خطر إن يوم الزحمة الأماكن تكون محجوزة لحد تاني.",
      "الأرقام: 100 قرص × 600 جيجابايت = 60000 جيجابايت = 58.6 تيرابايت، وده الحجم المحجوز في الطريقة السميكة والرقم الأول على الشاشة. الرقيق بيستهلك 58.6 × 40% = 23.4 تيرابايت، وده الرقم التاني. والوفر = 58.6 − 23.4 = 35.2 تيرابايت، وده الرقم التالت. جرّب ترفع نسبة الكتابة لـ 80% وشوف الوفر بينزل للنص.",
      "ليه ده يهمك بره الدرس؟ الوفر ده بيمثل فلوس حقيقية في فاتورة التخزين، بس هو نفس الوفر اللي بيخليك تفقد مساحة في يوم الزحمة لو ماراقبتش المجمع، والقرار الحقيقي هو مين يراقب إيه وكل قد إيه."
    ], why: "الخلاصة: السميك بيدفع تمن الأمان من أول يوم، والرقيق بيدفع تمن المراقبة كل يوم، واختار اللي تقدر تلتزم بيه."},
    en: {p: [
      "When you create a disk for a machine there is a simple decision with a large effect. A thick disk reserves its full size on the storage array from day one whether the machine uses it or not, so unused space sits reserved and nobody else can have it. A thin disk reserves only what is written, while the machine sees the full size and can grow up to it. The array is the shared storage device all the disks sit on.",
      "Think of booking spaces in a car park: book ten every day and arrive with one car, and the car park loses nine spaces a day with nobody parked in them. Book one and tell them you will call when you need more, and the car park gains, but on the busy day those spaces may already belong to someone else.",
      "The numbers: 100 disks times 600 gigabytes is 60000 gigabytes, or 58.6 terabytes, the size reserved by the thick method and the first figure on the screen. Thin consumes 58.6 times 40 percent, so 23.4 terabytes, the second figure. The saving is 58.6 minus 23.4, so 35.2 terabytes, the third figure. Raise the written share to 80 percent and the saving halves.",
      "Why this matters outside the classroom: that saving is real money on the storage bill, but it is the same saving that leaves you without space on the busy day if nobody watches the pool, and the real decision is who watches what and how often."
    ], why: "The takeaway: thick pays for safety on day one, thin pays for monitoring every day. Choose the one you will actually keep up with."},
  },
  eq: "thick = n * size\nthin = n * size * used\nsaved = thick - thin",
  simp: {ar: "يفترض أن النمو لا يتجاوز النسبة المعطاة؛ في الواقع ينمو مع البيانات ولا يعود للوراء.", en: "Assumes growth stays within the given share; in reality it follows the data and never shrinks."},
  take: {ar: "الرقيق يوفّر اليوم ويخفي الخطر غدًا؛ راقب المجمع لا الأقراص.", en: "Thin saves today and hides risk tomorrow; watch the pool, not the disks."},
  src: "VMware vSphere Storage documentation, virtual disk provisioning types.",
  ctl: [{k:'n', l:{ar:"عدد الأقراص", en:"Disks"}, min:10, max:500, step:10, def:100, u:""},{k:'sz', l:{ar:"حجم القرص GB", en:"Disk size GB"}, min:50, max:4096, step:50, def:600, u:""},{k:'u', l:{ar:"نسبة الكتابة %", en:"Written share %"}, min:5, max:100, step:5, def:40, u:""}],
  calc: function(p){var th=p.n*p.sz/1024, tn=th*p.u/100; return [{l:{ar:'سميك: محجوز',en:'Thick reserved'},v:VL.num(th,1),u:'TB',n:th},
 {l:{ar:'رقيق: مستهلك',en:'Thin consumed'},v:VL.num(tn,1),u:'TB',n:tn},
 {l:{ar:'الوفر',en:'Saved'},v:VL.num(th-tn,1),u:'TB',n:th-tn}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:t[1].n,label:{ar:'مكتوب',en:'Written'},color:g.P.b,text:VL.num(t[1].n,1)},
 {v:t[2].n,label:{ar:'محجوز وغير مكتوب',en:'Reserved, unwritten'},color:g.P.c,text:VL.num(t[2].n,1)}],{y:110,h:70});
 g.big(VL.num(t[2].n,1)+' TB',{ar:'مساحة مدفوعة وغير مستخدمة في السميك',en:'paid for and unused in thick provisioning'},W/2,H-56,g.P.c);}
};

export default {
  id: 80, cat: 'h',
  t: {ar: "من الطلب إلى الجاهزية", en: "From request to ready"},
  idea: {ar: "التوسع ليس لحظة واحدة: جدولة، ثم سحب، ثم بدء، ثم اجتياز الفحص. الزمن الكلي هو مجموع المراحل.", en: "Scaling is not instant: schedule, pull, start, then pass the probe. Total time is the sum of stages."},
  plain: {
    ar: {p: [
      "لما النظام يقرر يوسع ويضيف حاوية، العملية مش لحظة واحدة: المجدول بيختار عقدة، وبعدها الصورة بتنسحب، وبعدها العملية بتبدأ، وبعدها لازم الحاوية تعدي الفحص الدوري (يعني تجاوب على سؤال: انت جاهزة تستقبل طلبات؟) قبل ما تدخل الخدمة. الزمن الكلي هو مجموع المراحل، وكل مرحلة ليها سببها.",
      "خدها بطلب أونلاين من غير مخزون: البايع بيتأكد من المخزن، وبعدين يشحن، وبعدين يوصلك، وبعدين تجربه وتلاقيه سليم. لو أي مرحلة اتأخرت، الطلب كله بيتأخر، ومفيش معنى إن باقي المراحل كانت سريعة.",
      "الأرقام: 3 جدولة + 45 سحب + 4 بدء + 10 فحص = 62 ثانية، وده الرقم الأول على الشاشة. أطول مرحلة هي السحب، وده الرقم التاني. وحصة السحب = 45 ÷ 62 = 72.6%، وده الرقم التالت، يعني تقريبًا تلات أرباع الزمن رايح في تنزيل بيانات. جرّب تحط السحب صفر (طبقات موجودة) وشوف الإجمالي بينزل لـ 17 ثانية.",
      "ليه ده يهمك بره الدرس؟ لما التوسع يتأخر، المستخدم بيحس ببطء أو أخطاء، وعشان كده الناس بتخزن الصور على العقد وبتظبط الفحص، لأن أكتر مرحلة بتاكل الوقت هي اللي تستاهل التحسين."
    ], why: "الخلاصة: التوسع سلسلة مش خطوة، وأطول حلقة في السلسلة هي اللي بتحدد سرعة ردك على الزحمة."},
    en: {p: [
      "When the system decides to scale and add a container, the process is not instant: the scheduler picks a node, then the image is pulled, then the process starts, then the container must pass the periodic probe (answering the question: are you ready to take requests?) before it joins the service. Total time is the sum of stages, and each stage has its reason.",
      "Think of an online order with no stock: the seller checks the warehouse, then ships, then it reaches you, then you test it and find it sound. If any stage is slow the whole order is slow, and it does not matter that the other stages were quick.",
      "The numbers: 3 schedule plus 45 pull plus 4 start plus 10 probe is 62 seconds, the first figure on the screen. The longest stage is the pull, the second figure. The pull share is 45 divided by 62, so 72.6 percent, the third figure: nearly three quarters of the time goes on downloading data. Set the pull to zero (layers present) and the total falls to 17 seconds.",
      "Why this matters outside the classroom: when scaling lags, the user feels slowness or errors, which is why people cache images on nodes and tune the probe, because the stage that eats the most time is the one worth improving."
    ], why: "The takeaway: scaling is a chain, not a step, and the longest link sets how fast you answer a rush."}
  },
  eq: "t = schedule + pull + start + probe",
  simp: {ar: "يفترض أن المراحل متتابعة؛ بعضها يتوازى في الواقع فيقل الزمن.", en: "Assumes stages are sequential; some run in parallel in reality, lowering the total."},
  take: {ar: "السحب هو أطول مرحلة عادة، ولهذا تُحفظ الصور على العقد مسبقًا.", en: "Pulling is usually the longest stage, which is why images are pre-cached on nodes."},
  src: "Kubernetes documentation, pod lifecycle and scheduling.",
  ctl: [{k:'s', l:{ar:"الجدولة ثانية", en:"Schedule s"}, min:0, max:60, step:1, def:3, u:""},{k:'p', l:{ar:"السحب ثانية", en:"Pull s"}, min:0, max:300, step:5, def:45, u:""},{k:'st', l:{ar:"البدء ثانية", en:"Start s"}, min:0.2, max:60, step:0.2, def:4, u:""},{k:'pr', l:{ar:"الفحص ثانية", en:"Probe s"}, min:0, max:120, step:1, def:10, u:""}],
  calc: function(p){var t=p.s+p.p+p.st+p.pr; return [{l:{ar:'الزمن الكلي',en:'Total'},v:VL.num(t,1),u:'s',n:t},
 {l:{ar:'أطول مرحلة',en:'Longest stage'},v:p.p>=p.pr&&p.p>=p.st&&p.p>=p.s?'pull':(p.pr>=p.st?'probe':'start'),u:'',n:Math.max(p.s,p.p,p.st,p.pr)},
 {l:{ar:'حصة السحب',en:'Pull share'},v:VL.num(100*p.p/t,1),u:'%',n:100*p.p/t}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.s,label:{ar:'جدولة',en:'Schedule'},color:g.P.d,text:VL.num(p.s,0)},
 {v:p.p,label:{ar:'سحب',en:'Pull'},color:g.P.c,text:VL.num(p.p,0)},
 {v:p.st,label:{ar:'بدء',en:'Start'},color:g.P.a,text:VL.num(p.st,0)},
 {v:p.pr,label:{ar:'فحص',en:'Probe'},color:g.P.b,text:VL.num(p.pr,0)}],{y:110,h:70});
 g.big(VL.num(t[0].n,1)+' s',{ar:'حتى الجاهزية',en:'to ready'},W/2,H-56,g.P.ink);}
};

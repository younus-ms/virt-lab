export default {
  id: 21, cat: 'c',
  t: {ar: "التخصيص الرقيق والتجاوز في التخزين", en: "Thin provisioning overcommit"},
  idea: {ar: "التخصيص الرقيق يعطي القرص حجمًا منطقيًا كبيرًا ويستهلك من المساحة الفعلية ما يُكتب فقط. الفارق بين المنطقي والفعلي هو تجاوز يجب مراقبته.", en: "Thin provisioning hands out a large logical disk while consuming only what is written. The gap between logical and physical is an overcommit to watch."},
  plain: {
    ar: {p: [
      "لما بتدي آلة قرص بحجم 500 جيجابايت، فيه طريقتين. السميك بيحجز الـ 500 كلهم من أول يوم على السان، وهو ما يستخدمهمش، فالمساحة اللي مش مستخدمة بتقعد محجوزة ومحدش يقدر يستعملها. الرقيق بيكتب 500 جيجابايت على القرص بس ما يحجزش غير اللي بيتكتب فعلًا، ويعطي مساحة زيادة في أول يوم. الفرق بين الحجم المنطقي (اللي الوهمي بيشوفه) والحجم الفيزيائي (اللي موجود فعلًا) اسمه تجاوز، وده رقم لازم تراقبه.",
      "خدها بكراتين في مخزن: بتكتب على كل كرتونة إن وزنها 500 كيلو وهي فاضية، وتوعد الناس بالوزن ده. طول ما الناس بتحط حاجات بالقطارة، المخزن شايل؛ أول ما الكل يحط حمولته الكاملة في نفس الأسبوع، تلاقي نفسك واقف على رجل واحدة.",
      "الأرقام: 120 قرص × 500 جيجابايت = 60000 جيجابايت، وبما إن التيرابايت 1024 جيجابايت تبقى 58.6 تيرابايت حجم منطقي، وده الرقم الأول. المستهلك فعلًا = 58.6 × 35% = 20.5 تيرابايت، وده الرقم التاني. والتجاوز المنطقي = (58.6 ÷ 40 − 1) × 100 = 46.5%، يعني وعدت بـ 46.5% أكتر من سعة المجمع اللي هي 40 تيرابايت.",
      "ليه ده يهمك بره الدرس؟ التجاوز في التخزين مش زي الذاكرة، لأنه مش بيظهر في لوحة المتابعة يوميًا؛ بيظهر في اليوم اللي المجمع يمتلي فيه، ووقتها كل الآلات بتقف مع بعض، مش واحدة واحدة."
    ], why: "الخلاصة: الرقيق بيسهّل الشغل ويأجل المشكلة، والرقم اللي تستاهل تراقبه هو المتبقي في المجمع مش حجم الأقراص."},
    en: {p: [
      "When you give a machine a 500 gigabyte disk there are two ways. A thick disk reserves all 500 on the storage from day one whether or not the machine uses them, so unused space sits reserved and nobody else can have it. A thin disk presents 500 gigabytes but reserves only what is actually written, handing out more space than it owns on day one. The gap between the logical size, what the machine sees, and the physical size, what really exists, is called overcommit, and it is a figure you must watch.",
      "Think of boxes in a warehouse: you label every box as holding 500 kilograms while it sits empty, and you promise customers that weight. While people fill them slowly the warehouse copes; the week everyone loads them fully at once you are standing on one leg.",
      "The numbers: 120 disks times 500 gigabytes is 60000 gigabytes, and since a terabyte is 1024 gigabytes that is 58.6 terabytes of logical size, the first figure. Actually consumed is 58.6 times 35 percent, so 20.5 terabytes, the second figure. Logical overcommit is (58.6 divided by 40 minus 1) times 100, which is 46.5 percent: you promised 46.5 percent more than the 40 terabyte pool holds.",
      "Why this matters outside the classroom: storage overcommit is not like memory, because it does not show on the daily dashboard. It shows on the day the pool fills, and then every machine stops at once rather than one at a time."
    ], why: "The takeaway: thin provisioning makes the work easy and delays the problem. Watch the free space left in the pool, not the size of the disks."}
  },
  eq: "over = 100 * (logical / physical - 1)\nconsumed = logical * used_share",
  simp: {ar: "يفترض أن كل آلة تستهلك النسبة نفسها من مساحتها؛ لا يحسب اللقطات ولا المساحة المحجوزة للكتابة.", en: "Assumes every VM consumes the same share of its disk; snapshots and write reserves are excluded."},
  take: {ar: "التجاوز في التخزين لا يظهر إلا عند امتلاء المجمع، وعندها تتوقف كل الآلات معًا.", en: "Storage overcommit appears only when the pool fills, and then every VM stops together."},
  src: "VMware vSphere Storage documentation, thin provisioning; Microsoft Storage Spaces guidance.",
  ctl: [{k:'n', l:{ar:"عدد الأقراص", en:"Disks"}, min:10, max:500, step:10, def:120, u:""},{k:'sz', l:{ar:"الحجم المنطقي GB", en:"Logical size GB"}, min:50, max:2048, step:50, def:500, u:""},{k:'u', l:{ar:"المستهلك فعليًا %", en:"Actually used %"}, min:5, max:100, step:5, def:35, u:""},{k:'cap', l:{ar:"سعة المجمع TB", en:"Pool capacity TB"}, min:1, max:200, step:1, def:40, u:""}],
  calc: function(p){var log=p.n*p.sz/1024, con=log*p.u/100, ov=100*(log/p.cap-1), ovr=100*(con/p.cap);
 return [{l:{ar:'حجم منطقي كلي',en:'Total logical'},v:VL.num(log,1),u:'TB',n:log},
 {l:{ar:'مستهلك فعليًا',en:'Actually consumed'},v:VL.num(con,1),u:'TB',n:con},
 {l:{ar:'تجاوز منطقي',en:'Logical overcommit'},v:VL.num(ov,1),u:'%',n:ov}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'سعة المجمع',en:'Pool capacity'},v:p.cap,text:VL.num(p.cap,1),color:g.P.b},
 {label:{ar:'مستهلك فعليًا',en:'Consumed'},v:t[1].n,text:VL.num(t[1].n,1),color:g.P.a},
 {label:{ar:'حجم منطقي معلن',en:'Promised logical'},v:t[0].n,text:VL.num(t[0].n,1),color:g.P.d}],{y:110,rowH:64,x:250});
 g.caption({ar:'الفارق بين الثاني والثالث هو الوعد الذي لا أرض له',en:'the gap between the last two bars is a promise with no floor'});}
};

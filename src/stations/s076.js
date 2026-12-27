export default {
  id: 76, cat: 'h',
  t: {ar: "كم يستغرق اكتشاف فشل؟", en: "How long until a failure is noticed?"},
  idea: {ar: "الفحص الدوري لا يكتشف الخطأ فورًا. الزمن يساوي عدد المحاولات الفاشلة مضروبًا في الفترة، مضافًا إليه زمن كل محاولة.", en: "A periodic probe does not notice at once. Detection time is failures times the period, plus the timeout of each attempt."},
  plain: {
    ar: {p: [
      "النظام بيعرف إن حاوية وقعت عن طريق فحص دوري: بيسألها كل فترة إذا كانت شغالة، ولو مردتش في مدة معينة بيعتبر المحاولة فاشلة. ومش بيعتبرها ميتة من أول مرة، لازم عدد محاولات فاشلة متتالية، والزمن اللي بيعدي لحد القرار = عدد المحاولات × الفترة بينها + زمن المحاولة الواحدة.",
      "خدها ببواب بيتفقّد العمارة كل عشر دقايق: لو حصلت مشكلة بعد تفقده بدقيقة، هو مش هيعرف غير في التفقّد الجاي، يعني بعد تسع دقايق. لو زوّدت التفقّد كل دقيقة، هيعرف أسرع، بس هيتعب نفسه في التفقّدات اللي ملهاش لزوم.",
      "الأرقام: 3 محاولات × 10 ثواني فترة = 30 ثانية، زائد زمن المحاولة 2 ثانية = 32 ثانية، وده الرقم الأول على الشاشة. عدد المحاولات 3، وده الرقم التاني. والمتوسط = 32 − (10 ÷ 2) = 27 ثانية، وده الرقم التالت، لأن الفشل ممكن يبدأ في أي لحظة خلال الفترة، فمتوسطه نص الفترة.",
      "ليه ده يهمك بره الدرس؟ ده الرقم اللي بيحدد كام مستخدم هيشوف خطأ قبل ما النظام يتصرف، وضبطه غلط (فترة طويلة أو محاولات كتير) بيعني تعافي بطيء، وضبطه على العكس بيعني إنذارات كاذبة."
    ], why: "الخلاصة: زمن الاكتشاف = محاولات × فترة + مهلة، وكل رقم فيهم مقايضة بين سرعة وضجيج."},
    en: {p: [
      "The system learns that a container fell over through a periodic probe: it asks every so often whether it is alive, and if there is no answer within a set time the attempt counts as failed. It does not call it dead on the first try, it needs a number of consecutive failures, and the time until the decision is attempts times the period between them plus the timeout of one attempt.",
      "Think of a doorman checking the building every ten minutes: if something breaks a minute after his check he will not know until the next one, nine minutes later. Check every minute and he knows sooner, but wears himself out on checks that were not needed.",
      "The numbers: 3 attempts times a 10 second period is 30 seconds, plus a 2 second timeout gives 32 seconds, the first figure on the screen. Attempts before the decision are 3, the second figure. The average case is 32 minus (10 divided by 2), so 27 seconds, the third figure, because a failure can begin at any moment in the period, so on average halfway through.",
      "Why this matters outside the classroom: this is the figure that sets how many users see an error before the system reacts, and getting it wrong (a long period or too many attempts) means slow recovery, while the opposite means false alarms."
    ], why: "The takeaway: detection time is attempts times period plus timeout, and each number trades speed against noise."}
  },
  eq: "detect = failures * period + timeout",
  simp: {ar: "يفترض أن الفشل يبدأ بعد الفحص الأخير؛ المتوسط نصف الفترة.", en: "Assumes the failure starts just after the last probe; on average it is half a period."},
  take: {ar: "فترة قصيرة تكتشف أسرع لكنها تستهلك موارد وتزيد الإنذارات الكاذبة.", en: "A short period detects sooner but costs resources and raises false alarms."},
  src: "Kubernetes documentation, liveness and readiness probes.",
  ctl: [{k:'f', l:{ar:"محاولات فاشلة", en:"Failures"}, min:1, max:10, step:1, def:3, u:""},{k:'p', l:{ar:"الفترة ثانية", en:"Period s"}, min:1, max:60, step:1, def:10, u:""},{k:'t', l:{ar:"زمن المحاولة ثانية", en:"Timeout s"}, min:1, max:30, step:1, def:2, u:""}],
  calc: function(p){var d=p.f*p.p+p.t; return [{l:{ar:'زمن الاكتشاف',en:'Detection'},v:VL.num(d,1),u:'s',n:d},
 {l:{ar:'محاولات قبل القرار',en:'Attempts'},v:String(p.f),u:'',n:p.f},
 {l:{ar:'متوسط الحالة',en:'Average case'},v:VL.num(d-p.p/2,1),u:'s',n:d-p.p/2}];},
  draw: function(g,p,t,W,H,lang){var segs=[]; for(var i=0;i<p.f;i++) segs.push({v:p.p,color:g.P.c,text:'fail'});
 segs.push({v:p.t,color:g.P.d,text:'timeout'});
 g.lanes([{name:{ar:'خط زمن الاكتشاف',en:'Detection timeline'},segs:segs}],{y:120,rowH:80,x:230});
 g.caption({ar:'كل مقطع محاولة كاملة، لا نصفها',en:'each segment is a whole attempt, not half'});}
};

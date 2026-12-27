export default {
  id: 13, cat: 'b',
  t: {ar: "عرض النطاق بين العقد", en: "Cross-node bandwidth"},
  idea: {ar: "الرابط بين المقابس ليس بسرعة الذاكرة المحلية. عند اختلاط الوصول، عرض النطاق الفعلي هو المتوسط التوافقي بين المسارين.", en: "The inter-socket link is not as fast as local memory. With mixed access, effective bandwidth is the weighted harmonic mean of both paths."},
  plain: {
    ar: {p: [
      "الرابط اللي بين المقبسين مش بس أبطأ في الزمن، هو كمان أضيق في كمية البيانات اللي بيقدر يعديها في الثانية، ودي اسمها عرض النطاق. لما بعض الطلبات تروح للذاكرة المحلية وبعضها يروح للبعيدة، العرض الفعلي اللي بتشوفه مش متوسط حسابي عادي، لأن الطلبات البطيئة بتستهلك وقت أكتر من الطلبات السريعة، والمتوسط اللي بيعكس ده اسمه المتوسط التوافقي.",
      "خدها بطريقين للبيت: طريق سريع قدام البيت بيمشي 120 عربية في الدقيقة، وطريق زحمة بيمشي 40. لو نص مشاويرك في السريع ونص في الزحمة، سرعتك الكلية مش 80، لأن كل مشوار في الزحمة بياكل وقت أكبر، فالمعدل الحقيقي أقل من كده. ده بالظبط اللي بيحصل لما نص الذاكرة بعيدة.",
      "الأرقام: 80% من الطلبات محلية بعرض 120 جيجابايت في الثانية، و20% بعيدة بعرض 40. العرض الفعلي = 1 ÷ (0.8 ÷ 120 + 0.2 ÷ 40) = 1 ÷ (0.00667 + 0.005) = 85.7 جيجابايت في الثانية، وده الرقم الأول على الشاشة. مقابل لو كل الوصول محلي = 85.7 ÷ 120 = 71.4%، وده الرقم التاني. الفاقد = 120 − 85.7 = 34.3 جيجابايت في الثانية، وده الرقم التالت.",
      "ليه ده يهمك بره الدرس؟ لما تخطط لمضيف وتقول إنه بيعرض 120 جيجابايت، الرقم ده مش اللي هتحصل عليه فعلًا إلا لو كل الوصول محلي، والفرق ده بيظهر في قواعد البيانات الكبيرة وأي شغل بيمسح ذاكرة كتير."
    ], why: "الخلاصة: العرض الكلي بيتأثر بنسبة الوصول البعيد بشكل مش خطي، وكل زيادة صغيرة في النسبة بتاكل جزء كبير من العرض."},
    en: {p: [
      "The link between sockets is not only slower in time, it is also narrower in how much data it can carry per second, which is called bandwidth. When some requests go to local memory and some go remote, the effective bandwidth you see is not a plain arithmetic average, because the slow requests consume more of the time than the fast ones, and the average that reflects this is the harmonic mean.",
      "Think of two roads home: a motorway beside the house moving 120 cars a minute and a jammed road moving 40. If half your trips take the motorway and half the jam, your overall rate is not 80, because every jammed trip eats more time, so the real rate is lower. That is exactly what happens when half your memory is far away.",
      "The numbers: 80 percent of requests are local at 120 gigabytes per second and 20 percent are remote at 40. Effective bandwidth is 1 divided by (0.8 divided by 120 plus 0.2 divided by 40), which is 1 divided by (0.00667 plus 0.005), so 85.7 gigabytes per second, the first figure on the screen. Against an all-local path it is 85.7 divided by 120, so 71.4 percent, the second figure. What is lost is 120 minus 85.7, which is 34.3 gigabytes per second, the third figure.",
      "Why this matters outside the classroom: when you size a host and say it offers 120 gigabytes per second, that is not what you will get unless every access is local, and the gap shows up in large databases and anything that sweeps through memory."
    ], why: "The takeaway: total bandwidth reacts to the remote share in a non-linear way, and every small rise in that share eats a large slice of it."}
  },
  eq: "BW_eff = 1 / (L / BW_local + (1 - L) / BW_remote)",
  simp: {ar: "المتوسط التوافقي يفترض أن الطلبات تتوزع بالنسب المعطاة، ولا يحسب الازدحام على الرابط.", en: "The harmonic mean assumes requests split by the given shares and ignores link congestion."},
  take: {ar: "كل زيادة في نسبة الوصول البعيد تخفض العرض الكلي بمقدار غير خطي.", en: "Every rise in remote share cuts total bandwidth non-linearly."},
  src: "Intel UPILink documentation; AMD Infinity Fabric overview.",
  ctl: [{k:'l', l:{ar:"نسبة الوصول المحلي %", en:"Local share %"}, min:0, max:100, step:5, def:80, u:""},{k:'bl', l:{ar:"عرض محلي GB/s", en:"Local GB/s"}, min:20, max:400, step:10, def:120, u:""},{k:'br', l:{ar:"عرض بعيد GB/s", en:"Remote GB/s"}, min:5, max:200, step:5, def:40, u:""}],
  calc: function(p){var l=p.l/100, eff=1/(l/p.bl+(1-l)/p.br); return [{l:{ar:'العرض الفعلي',en:'Effective bandwidth'},v:VL.num(eff,1),u:'GB/s',n:eff},
 {l:{ar:'مقابل محلي بالكامل',en:'Versus all-local'},v:VL.num(100*eff/p.bl,1),u:'%',n:100*eff/p.bl},
 {l:{ar:'الفاقد',en:'Lost'},v:VL.num(p.bl-eff,1),u:'GB/s',n:p.bl-eff}];},
  draw: function(g,p,t,W,H,lang){var l=p.l/100, f=function(x){return 1/((x/100)/p.bl+((100-x)/100)/p.br);};
 g.plot(f,{xmin:0,xmax:100,ymin:0,ymax:p.bl*1.1,mark:{x:p.l,y:f(p.l),label:VL.num(f(p.l),1)},xlab:{ar:'نسبة الوصول المحلي %',en:'local share %'},ylab:{ar:'GB/s',en:'GB/s'}});
 g.caption({ar:'المنحنى مقعّر: النصف البعيد يكلّف أكثر من نصف الأداء',en:'concave: the remote half costs more than half the bandwidth'});}
};

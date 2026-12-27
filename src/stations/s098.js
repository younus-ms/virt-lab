export default {
  id: 98, cat: 'j',
  t: {ar: "الطاقة لكل وحدة عمل", en: "Energy per unit of work"},
  idea: {ar: "ما يهم هو الطاقة لكل خدمة مقدمة، لا الطاقة الكلية. الدمج يخفض الأولى أكثر من الثانية.", en: "What matters is energy per service delivered, not total energy. Consolidation cuts the former more than the latter."},
  plain: {
    ar: {p: [
      "الطاقة الكلية بتقولك فاتورتك، لكن مش بتقولك كفاءتك. الرقم اللي بيفرق هو الطاقة لكل وحدة عمل: لو بتستهلك 60 كيلوواط وبتخدم 4000 وحدة في الساعة، كل وحدة بتاخد جزءًا صغيرًا من الكيلوواط. الوحدة هنا أي حاجة بتقدمها للعميل: طلب، معاملة، صفحة. الدمج بيقلل الطاقة الكلية وبيزود عدد الوحدات في نفس الوقت.",
      "خدها بفاتورة الكهربا مقابل عدد الغسلات: الأهم مش فاتورة الشهر، الأهم تمن الغسلة الواحدة. لو الغسالة بتشتغل نص حمولة، كل غسلة بتكلفك ضعف، حتى لو الفاتورة الشهرية ما اتغيرتش.",
      "الأرقام: 60 كيلوواط × 720 ساعة = 43,200 كيلوواط ساعة، وده الرقم الأول على الشاشة. الوحدات = 4000 × 720 = 2,880,000 وحدة، وده الرقم التالت. والطاقة لكل وحدة = 43,200 ÷ 2,880,000 = 0.015 كيلوواط ساعة = 15 واط ساعة، وده الرقم التاني. جرّب تخلي القدرة 30 وشوف الرقم بينزل لـ 7.5 واط ساعة.",
      "ليه ده يهمك بره الدرس؟ الرقم ده هو اللي بيظهر في تقارير الاستدامة وفي مقارنة الموردين، وهو اللي بيمنعك من إنك تفتخر بتوفير في الطاقة الكلية وانت في الحقيقة بتبدأ تخدم وحدات أقل."
    ], why: "الخلاصة: الكفاءة مش في الطاقة الكلية، هي في الطاقة لكل خدمة قدمتها، وده الرقم اللي يستاهل المتابعة."},
    en: {p: [
      "Total energy tells you your bill, not your efficiency. The figure that matters is energy per unit of work: if you draw 60 kilowatts and serve 4000 units an hour, each unit takes a small slice of the kilowatt. A unit here is anything you deliver to a customer: a request, a transaction, a page. Consolidation lowers total energy and raises the unit count at the same time.",
      "Think of the electricity bill against the number of washes: what matters is not the monthly bill but the price of one wash. If the machine runs half loaded, every wash costs you double, even when the monthly bill did not move.",
      "The numbers: 60 kilowatts times 720 hours is 43,200 kilowatt hours, the first figure on the screen. Units are 4000 times 720, so 2,880,000, the third figure. Energy per unit is 43,200 divided by 2,880,000, so 0.015 kilowatt hours, or 15 watt hours, the second figure. Set power to 30 and the figure falls to 7.5 watt hours.",
      "Why this matters outside the classroom: this is the number that appears in sustainability reports and in supplier comparisons, and it is what stops you celebrating a cut in total energy while you quietly started serving fewer units."
    ], why: "The takeaway: efficiency is not total energy, it is energy per service delivered, and that is the number worth tracking."}
  },
  eq: "kwh_per_unit = (power_kw * hours) / units",
  simp: {ar: "يفترض أن الأداء لا يتغير بالدمج؛ في الواقع قد يزيد الزمن قليلًا.", en: "Assumes performance is unchanged by consolidation; latency may rise slightly."},
  take: {ar: "خفض الطاقة لكل وحدة عمل هو المقياس الذي يظهر في الفاتورة والتقارير البيئية.", en: "Energy per unit of work is the figure that shows in the bill and the sustainability report."},
  src: "IEA data centre energy estimates; Uptime Institute efficiency reports.",
  ctl: [{k:'kw', l:{ar:"القدرة kW", en:"Power kW"}, min:1, max:500, step:1, def:60, u:""},{k:'u', l:{ar:"وحدات في الساعة", en:"Units per hour"}, min:10, max:50000, step:10, def:4000, u:""},{k:'h', l:{ar:"ساعات التشغيل", en:"Hours"}, min:1, max:8760, step:1, def:720, u:""}],
  calc: function(p){var kwh=p.kw*p.h, per=kwh/(p.u*p.h); return [{l:{ar:'طاقة الفترة',en:'Energy'},v:VL.num(kwh,0),u:'kWh',n:kwh},
 {l:{ar:'لكل وحدة',en:'Per unit'},v:VL.num(per*1000,3),u:'Wh',n:per*1000},
 {l:{ar:'وحدات الفترة',en:'Units'},v:VL.num(p.u*p.h,0),u:'',n:p.u*p.h}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'القدرة',en:'Power'},v:p.kw,text:VL.num(p.kw,0)+' kW',color:g.P.c},
 {label:{ar:'طاقة الفترة',en:'Energy'},v:t[0].n,text:VL.num(t[0].n,0)+' kWh',color:g.P.a}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'الرقم الثاني هو ما يظهر في الفاتورة',en:'the second bar is what the bill shows'});}
};

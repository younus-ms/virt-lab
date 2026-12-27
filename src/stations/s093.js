export default {
  id: 93, cat: 'j',
  t: {ar: "الطاقة وPUE", en: "Power and PUE"},
  idea: {ar: "كل واط يستهلكه العتاد يحتاج تبريدًا وإمدادًا. معامل PUE يقيس الفرق، والدمج يخفض الاثنين معًا.", en: "Every watt the hardware draws needs cooling and delivery. PUE measures that gap, and consolidation lowers both at once."},
  plain: {
    ar: {p: [
      "العتاد في غرفة الخدمات بيسحب كهربا، والكهربا دي بتحتاج كمان تبريد وإمداد، فكل واط بيستهلكه السيرفر بيبقى في الحقيقة أكتر من واط. النسبة بين إجمالي الطاقة الداخلة للغرفة والطاقة اللي وصلت للعتاد اسمها PUE، ومعامل 1.4 معناه إن كل واط للعتاد بيكلف 1.4 واط على الفاتورة. الدمج بيخفض العتاد، فبيخفض الاتنين مع بعض.",
      "خدها بتكييف البيت: كل واط كهربا بتستهلكه في الغرفة بيسحب معاه شغل تكييف ومواسير ومحولات. لو قللت عدد الأجهزة اللي بتسخن، بتوفر كهربا الجهاز وكهربا تبريده في نفس الوقت.",
      "الأرقام: 40 مضيف × 450 واط × 1.4 = 25.2 كيلوواط قبل الدمج، وده الرقم الأول على الشاشة. وبعد الدمج 12 × 450 × 1.4 = 7.6 كيلوواط، وده الرقم التاني. والتوفير السنوي = (25.2 − 7.6) × 8760 ساعة = 154,526 كيلوواط ساعة، وده الرقم التالت. جرّب ترفع PUE لـ 2 وشوف التوفير بيكبر مع إن العتاد نفسه.",
      "ليه ده يهمك بره الدرس؟ الكهربا بند متكرر كل شهر، والتوفير فيها بيمسك في الميزانية وفي تقارير الاستدامة كمان، والـ PUE هو الرقم اللي بيشرح ليه مركز بيانات قديم بيدفع أكتر من حديث بنفس العتاد."
    ], why: "الخلاصة: كل واط توفر في العتاد بيتضاعف بمعامل الموقع، فالدمج بيوفر كهربا وتبريد مرة واحدة."},
    en: {p: [
      "Hardware in a server room draws electricity, and that electricity also needs cooling and delivery, so every watt the server consumes is really more than a watt. The ratio between total power entering the room and power reaching the hardware is called PUE, and a factor of 1.4 means every watt for hardware costs 1.4 watts on the bill. Consolidation lowers the hardware and therefore lowers both at once.",
      "Think of air conditioning at home: every watt you consume in the room drags along cooling work, ducts and transformers. Fewer devices generating heat saves both the device power and the cooling power.",
      "The numbers: 40 hosts times 450 watts times 1.4 is 25.2 kilowatts before consolidation, the first figure on the screen. After, 12 times 450 times 1.4 is 7.6 kilowatts, the second figure. The annual saving is (25.2 minus 7.6) times 8760 hours, so 154,526 kilowatt hours, the third figure. Raise PUE to 2 and the saving grows with the same hardware.",
      "Why this matters outside the classroom: electricity is a recurring monthly line, and saving it lands in the budget and in sustainability reports, and PUE is the figure that explains why an old data centre pays more than a new one with the same hardware."
    ], why: "The takeaway: every watt saved on hardware is multiplied by the site factor, so consolidation saves power and cooling at once."}
  },
  eq: "facility = it_power * pue\nsaved = (old - new) * pue",
  simp: {ar: "PUE قيمة موقعية؛ 1.1 للمراكز الحديثة و1.6 للقديمة، وهي هنا قابلة للضبط.", en: "PUE is site specific, about 1.1 for modern halls and 1.6 for older ones, adjustable here."},
  take: {ar: "خفض عشرين كيلوواط من العتاد يوفّر أكثر من عشرين عند الحساب بالـPUE.", en: "Cutting twenty kilowatts of hardware saves more than twenty once PUE is applied."},
  src: "Uptime Institute global PUE survey; EPA data centre efficiency report.",
  ctl: [{k:'h', l:{ar:"مضيفون قبل الدمج", en:"Hosts before"}, min:2, max:500, step:1, def:40, u:""},{k:'n', l:{ar:"مضيفون بعد الدمج", en:"Hosts after"}, min:1, max:500, step:1, def:12, u:""},{k:'w', l:{ar:"واط لكل مضيف", en:"Watts per host"}, min:150, max:2000, step:50, def:450, u:""},{k:'pue', l:{ar:"معامل PUE", en:"PUE"}, min:1.1, max:2.2, step:0.05, def:1.4, u:""}],
  calc: function(p){var old=p.h*p.w*p.pue/1000, nw=p.n*p.w*p.pue/1000; return [{l:{ar:'الطاقة قبل',en:'Power before'},v:VL.num(old,1),u:'kW',n:old},
 {l:{ar:'الطاقة بعد',en:'Power after'},v:VL.num(nw,1),u:'kW',n:nw},
 {l:{ar:'التوفير السنوي',en:'Annual saving'},v:VL.num((old-nw)*8760,0),u:'kWh',n:(old-nw)*8760}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'قبل الدمج',en:'Before'},v:t[0].n,text:VL.num(t[0].n,1)+' kW',color:g.P.d},
 {label:{ar:'بعد الدمج',en:'After'},v:t[1].n,text:VL.num(t[1].n,1)+' kW',color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'الرقم يشمل التبريد عبر PUE',en:'the figure includes cooling through PUE'});}
};

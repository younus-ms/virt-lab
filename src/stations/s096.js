export default {
  id: 96, cat: 'j',
  t: {ar: "التراخيص لكل نواة", en: "Licensing per core"},
  idea: {ar: "بعض التراخيص تُحسب لكل مقبس أو لكل نواة. تقليل عدد الأنوية في المضيف يخفض الترخيص، وقد يرفع الكثافة على حساب الأداء.", en: "Some licences are counted per socket or per core. Fewer cores per host lowers the licence and may raise density at a performance cost."},
  plain: {
    ar: {p: [
      "بعض البرامج التجارية مش بتتباع بالجهاز، بتتباع بعدد الأنوية أو المقابس. يعني كل نواة في كل مضيف ليها تمن ترخيص سنوي. لما تقلل عدد المضيفين أو عدد الأنوية اللي البرنامج بيشوفها، الترخيص بيقل، وأحيانًا التوفير في الترخيص بيكبر أكتر من توفير العتاد نفسه.",
      "خدها بتأمين على عدد الكراسي في مكتب: الشركة بتأمّن على كل كرسي موجود، حتى لو الكرسي فاضي. لو قللت عدد الكراسي (أو عدد اللي بيقعدوا عليه) البوليصة بتقل، ونفس الشغل يتعمل بكراسي أقل.",
      "الأرقام: 12 مضيف × 32 نواة × 60 سنويًا = 23,040، وده الترخيص الكامل والرقم الأول على الشاشة. بعد الدمج بخصم 20% = 23,040 × 0.8 = 18,432، وده الرقم التاني. والتوفير = 4,608، وده الرقم التالت. جرّب ترفع الخصم لـ 40% وشوف التوفير بيبقى 9,216.",
      "ليه ده يهمك بره الدرس؟ التراخيص بند بيكبر مع عدد الأنوية، وممكن قرار تقني بسيط (تقليل الأنوية أو المضيفين) يوفر أكتر من مفاوضة شراء كاملة، ولهذا قرار التسعير بيتاخد مع قرار التصميم مش بعده."
    ], why: "الخلاصة: بعض التكاليف مربوطة بالأنوية مش بالخدمة، فتخفيض الأنوية بيوفر مرتين: عتاد وترخيص."},
    en: {p: [
      "Some commercial software is not sold per machine but per core or per socket. That means every core on every host carries an annual licence price. Cut the number of hosts or the number of cores the software sees, and the licence falls, and sometimes the licence saving is larger than the hardware saving.",
      "Think of insuring the number of chairs in an office: the company insures every chair present, even empty ones. Fewer chairs means a smaller policy, and the same work gets done with fewer chairs.",
      "The numbers: 12 hosts times 32 cores times 60 a year is 23,040, the full licence and the first figure on the screen. After consolidation with a 20 percent discount it is 23,040 times 0.8, so 18,432, the second figure. The saving is 4,608, the third figure. Raise the discount to 40 percent and the saving becomes 9,216.",
      "Why this matters outside the classroom: licences are a line that grows with core count, and a simple technical decision (fewer cores or fewer hosts) can save more than a whole purchasing negotiation, which is why the pricing decision belongs with the design decision rather than after it."
    ], why: "The takeaway: some costs are tied to cores rather than services, so cutting cores saves twice, hardware and licence."}
  },
  eq: "cost = hosts * cores_per_host * price_per_core",
  simp: {ar: "يفترض تسعيرًا خطيًا بلا حدود دنيا؛ كثير من العقود لها حد أدنى.", en: "Assumes linear pricing without floors; many contracts have minimums."},
  take: {ar: "تخفيض الأنوية قد يوفّر ترخيصًا أكثر مما يوفّر العتاد، وهذا قرار شرائي لا تقني.", en: "Cutting cores can save more licence than hardware, a purchasing decision rather than a technical one."},
  src: "Microsoft Windows Server per-core licensing; Oracle processor core factor tables.",
  ctl: [{k:'h', l:{ar:"عدد المضيفين", en:"Hosts"}, min:1, max:200, step:1, def:12, u:""},{k:'c', l:{ar:"أنوية لكل مضيف", en:"Cores per host"}, min:4, max:128, step:1, def:32, u:""},{k:'p', l:{ar:"سعر النواة سنويًا", en:"Price per core per year"}, min:5, max:500, step:5, def:60, u:""},{k:'r', l:{ar:"نسبة الخصم بالدمج %", en:"Consolidation discount %"}, min:0, max:60, step:5, def:20, u:""}],
  calc: function(p){var full=p.h*p.c*p.p, real=full*(1-p.r/100); return [{l:{ar:'ترخيص كامل',en:'Full licence'},v:VL.num(full,0),u:'',n:full},
 {l:{ar:'بعد الدمج',en:'After consolidation'},v:VL.num(real,0),u:'',n:real},
 {l:{ar:'التوفير',en:'Saved'},v:VL.num(full-real,0),u:'',n:full-real}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'كامل',en:'Full'},v:t[0].n,text:VL.num(t[0].n,0),color:g.P.d},
 {label:{ar:'بعد الدمج',en:'Consolidated'},v:t[1].n,text:VL.num(t[1].n,0),color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'الترخيص يتبع الأنوية لا الحمل',en:'the licence follows cores, not load'});}
};

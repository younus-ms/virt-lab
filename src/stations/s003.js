export default {
  id: 3, cat: 'a',
  t: {ar: "نسبة vCPU إلى pCPU", en: "vCPU to pCPU ratio"},
  idea: {ar: "المضيف يوزّع أنوية فيزيائية على أنوية افتراضية. النسبة تحدد كم آلة افتراضية تتقاسم نواة واحدة، وهي أول ما يُسأل عنه عند التخطيط.", en: "A host shares physical cores among virtual cores. The ratio sets how many virtual machines share one core, and it is the first number in any sizing plan."},
  plain: {
    ar: {p: [
      "عندك معالج فيه عدد أنوية حقيقية، والنواة هي الوحدة اللي بتفذّغ الشغل فعلًا جوه المعالج. الهايبرفايزر بيبيع لكل آلة وهمية نوى وهمية اسمها vCPU، والنواة الوهمية مش قطعة معدن، دي حصة من وقت نواة حقيقية. النسبة بينهم هي «نسبة التجاوز»: كام نواة وهمية بتتقاسم نواة حقيقية واحدة. نسبة 4:1 معناها أربع آلات وهمية بتستنى دورها على نفس النواة الحقيقية.",
      "خدها بماكينات الصراف في بنك: فيه 32 ماكينة حقيقية، وكل ماكينة بيستخدمها 4 موظفين بالتبادل. طول ما الأربعة مش بيسحبوا في نفس الدقيقة، محدش حاسس بحاجة؛ لكن لو الأربعة جم في نفس اللحظة، تلاتة هيستنوا في الطابور، والاستنى ده هو اللي بيظهر في محطة تانية اسمه زمن الانتظار.",
      "الأرقام: 32 نواة حقيقية × 4 = 128 نواة وهمية، وده الرقم الأول على الشاشة. الرقم التاني بيقول 4 : 1، وده نفس نسبة التجاوز مكتوبة بشكل النسبة. الرقم التالت هو التحذير: لو كل نواة وهمية من الـ 128 احتاجت نواة حقيقية كاملة في نفس اللحظة، هيبقى ناقصك 128 − 32 = 96 نواة، يعني المحطة بتقولك إن الرقم اللي بعته مش سعة مضمونة، ده وعد مبني على إن الأعباء مش هتشتغل مع بعض.",
      "ليه ده يهمك بره الدرس؟ نسبة 4:1 شائعة لأعباء المكتب، و8:1 فأكثر للأعباء الخفيفة زي موقع صغير، لكن مفيش نسبة آمنة لكل حاجة، والنسبة اللي تظبط في الشتاء ممكن تقع في موسم الذروة."
    ], why: "الخلاصة: النسبة قرار تجاري مقنّع في صورة رقم تقني، وكل ما ترفعها بتكسب فلوس وبتخسر استقرار."},
    en: {p: [
      "A processor contains a number of physical cores, a core being the unit that actually executes work inside the chip. The hypervisor sells each virtual machine virtual cores called vCPUs, and a vCPU is not a piece of metal, it is a share of time on a physical core. The ratio between them is the oversubscription ratio: how many virtual cores share one physical core. A 4 to 1 ratio means four virtual machines take turns on the same physical core.",
      "Think of cash machines in a bank: 32 real machines and four staff using each in turn. While the four do not withdraw in the same minute nobody notices; but if all four arrive at once, three queue, and that waiting is what another station shows as ready time.",
      "The numbers: 32 physical cores times 4 gives 128 vCPUs, which is the first figure on the screen. The second figure reads 4 to 1, the same oversubscription ratio written as a ratio. The third figure is the warning: if all 128 vCPUs demanded a full physical core at the same instant, you would be 128 minus 32, so 96 cores short. The station is telling you the number you sold is not guaranteed capacity, it is a promise that the workloads will not all run at once.",
      "Why this matters outside the classroom: 4 to 1 is common for office work and 8 to 1 or more for light work such as a small website, but no ratio is safe for everything, and a ratio that holds in a quiet month can collapse in the busy season."
    ], why: "The takeaway: the ratio is a business decision dressed as a technical number. Every step up buys money and sells stability."},
  },
  eq: "vCPU = pCPU * ratio\nper_core = ratio",
  simp: {ar: "يعامل الأنوية كمتساوية ولا يميز بين نوى الأداء ونوى الكفاءة في المعالجات الهجينة.", en: "Treats all cores as equal and ignores performance and efficiency cores on hybrid CPUs."},
  take: {ar: "نسبة 4:1 شائعة لأعباء الأعمال المكتبية، و8:1 فأكثر للأعباء الخفيفة؛ لا توجد نسبة آمنة عامة.", en: "A 4:1 ratio is common for office workloads and 8:1 or more for light ones; there is no universally safe ratio."},
  src: "VMware vSphere Resource Management, virtual CPU to physical core guidance.",
  ctl: [{k:'p', l:{ar:"عدد الأنوية الفيزيائية", en:"Physical cores"}, min:4, max:256, step:4, def:32, u:""},{k:'r', l:{ar:"نسبة التجاوز", en:"Oversubscription ratio"}, min:1, max:16, step:1, def:4, u:""}],
  calc: function(p){var v=p.p*p.r; return [{l:{ar:'إجمالي vCPU',en:'Total vCPU'},v:VL.num(v,0),u:'',n:v},
 {l:{ar:'آلات لكل نواة',en:'VMs per core'},v:VL.num(p.r,1),u:': 1',n:p.r},
 {l:{ar:'لو استهلك كل vCPU نواة كاملة',en:'If every vCPU needed a full core'},v:VL.num(v-p.p,0),u:'core short',n:v-p.p}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'أنوية فيزيائية',en:'Physical cores'},v:p.p,text:String(p.p),color:g.P.b},
 {label:{ar:'vCPU مخصّصة',en:'vCPU assigned'},v:t[0].n,text:String(t[0].n),color:g.P.a}],{y:120,rowH:74,x:250});
 g.caption({ar:'النسبة ليست وعدًا بالأداء، بل حدًا أعلى للتوزيع',en:'the ratio is a scheduling ceiling, not a performance promise'});}
};

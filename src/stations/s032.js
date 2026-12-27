export default {
  id: 32, cat: 'd',
  t: {ar: "وزن المعالج في cgroups v2", en: "CPU weight in cgroups v2"},
  idea: {ar: "بدل الحصص الصلبة، يعطي الإصدار الثاني وزنًا نسبيًا لكل مجموعة. عند الزحام يُقسم المعالج بنسبة الأوزان، وعند الخلو يأخذ من يعمل كل شيء.", en: "Instead of hard quotas, v2 gives each group a relative weight. Under contention the CPU splits by weight; when idle, whoever works takes all."},
  plain: {
    ar: {p: [
      "في الإصدار التاني من cgroups، وهي أداة لينكس اللي بتقسم الموارد بين المجموعات، مش بتدي الحاوية حصة ثابتة من المعالج، بتديها «وزن»، والوزن رقم نسبي معناه مين يستحق أكتر لما الكل عايز يشتغل. لما المعالج يبقى مزحوم، بيتقسم بين الحاويات بنسبة أوزانهم، ولما يبقى فاضي، الحاوية اللي شغالة بتاخد اللي هي عايزاه من غير حد.",
      "خدها بتقسيم إيجار شقة بين ساكنين: لو واحد داخل بـ 400 جنيه والتاني بـ 100، مش معناه إن الأول هياخد أوضة والتاني حاجة صغيرة، معناه إنهم لما يتخانقوا على المطبخ، الأول له أربع أضعاف حق التاني. لو التاني لوحده في البيت، بيستخدم المطبخ كله.",
      "الأرقام: الوزنين 400 و100، والمجموع 500، والمعالج 4 أنوية. نصيب الأولى = 4 × 400 ÷ 500 = 3.2 نواة، وده الرقم الأول على الشاشة. ونصيب التانية = 4 × 100 ÷ 500 = 0.8 نواة، وده الرقم التاني. والنسبة بينهم = 400 ÷ 100 = 4 : 1، وده الرقم التالت، ولاحظ إن 3.2 ÷ 0.8 = 4 برضه. جرّب تخلي الوزنين متساويين وشوف النصيبين بيبقوا 2 و2.",
      "ليه ده يهمك بره الدرس؟ الوزن أداة عدالة مش أداة ضمان: مش بيضمن للحاوية حاجة في وقت الخلو، ومش بيمنعها من استهلاك كل المعالج لوحدها، وده بيخلي الأرقام في التقارير مختلفة عن اللي اتوقعه اللي كتب الإعدادات."
    ], why: "الخلاصة: الوزن بيحكم وقت الزحام بس، ولو عايز حد أعلى مضمون فده شغل الحصة مش الوزن."},
    en: {p: [
      "In version two of cgroups, the Linux tool that divides resources between groups, a container is not given a fixed share of the processor but a weight, and a weight is a relative number meaning who deserves more when everyone wants to run. When the processor is contended it splits between containers by their weights, and when it is idle the running container takes what it needs with no limit.",
      "Think of splitting rent in a shared flat: if one tenant puts in 400 and the other 100, that does not mean the first gets a room and the second a cupboard, it means that when they argue over the kitchen the first has four times the claim. If the second is alone in the flat, he uses the whole kitchen.",
      "The numbers: the weights are 400 and 100, totalling 500, and the processor has 4 cores. The first share is 4 times 400 divided by 500, so 3.2 cores, the first figure on the screen. The second share is 4 times 100 divided by 500, so 0.8 cores, the second figure. The ratio between them is 400 divided by 100, so 4 to 1, the third figure, and notice that 3.2 divided by 0.8 is also 4. Set equal weights and both shares become 2.",
      "Why this matters outside the classroom: a weight is a fairness tool, not a guarantee. It promises nothing in the quiet hours and does not stop one container using the whole processor alone, which is why the numbers in reports differ from what the person who wrote the settings expected."
    ], why: "The takeaway: weight governs contention only. If you want a guaranteed ceiling, that is a quota, not a weight."}
  },
  eq: "share_i = w_i / sum(w) * cores",
  simp: {ar: "يفترض أن كل الحاويات تطلب المعالج في الوقت نفسه؛ الوزن لا يضمن شيئًا في الخلو.", en: "Assumes all containers want CPU at the same moment; a weight guarantees nothing when idle."},
  take: {ar: "الوزن نسبة لا حصة: حاوية بوزن 400 مقابل 100 تحصل على أربعة أضعاف عند الزحام فقط.", en: "Weight is a ratio, not a quota: 400 against 100 gives four times only under contention."},
  src: "Linux kernel documentation, Control Group v2, cpu.weight.",
  ctl: [{k:'w1', l:{ar:"وزن الحاوية الأولى", en:"Weight one"}, min:1, max:1000, step:1, def:400, u:""},{k:'w2', l:{ar:"وزن الحاوية الثانية", en:"Weight two"}, min:1, max:1000, step:1, def:100, u:""},{k:'c', l:{ar:"أنوية متاحة", en:"Cores"}, min:1, max:64, step:1, def:4, u:""}],
  calc: function(p){var s=p.w1+p.w2, a=p.c*p.w1/s, b=p.c*p.w2/s; return [{l:{ar:'نصيب الأولى',en:'Share one'},v:VL.num(a,2),u:'cores',n:a},
 {l:{ar:'نصيب الثانية',en:'Share two'},v:VL.num(b,2),u:'cores',n:b},
 {l:{ar:'النسبة',en:'Ratio'},v:VL.num(p.w1/p.w2,1),u:': 1',n:p.w1/p.w2}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:t[0].n,label:{ar:'الحاوية الأولى',en:'Container one'},color:g.P.a,text:VL.num(t[0].n,2)},
 {v:t[1].n,label:{ar:'الحاوية الثانية',en:'Container two'},color:g.P.b,text:VL.num(t[1].n,2)}],{y:110,h:70});
 g.caption({ar:'المجموع يساوي الأنوية المتاحة عند الزحام الكامل',en:'the total equals available cores only at full contention'});}
};

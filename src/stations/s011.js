export default {
  id: 11, cat: 'b',
  t: {ar: "NUMA: متوسط زمن الوصول للذاكرة", en: "NUMA: average memory latency"},
  idea: {ar: "في الأنظمة متعددة المقابس، ذاكرة كل مقبس قريبة من أنويته وبعيدة عن الآخر. كل قراءة بعيدة تدفع ضريبة عبور الرابط.", en: "In multi-socket systems each socket memory is close to its own cores and far from the other. Every remote read pays a link crossing."},
  plain: {
    ar: {p: [
      "في السيرفرات الكبيرة فيه أكتر من معالج، وكل معالج اسمه «مقبس»، وكل مقبس ليه ذاكرة قريبة منه على نفس اللوحة. القراءة من الذاكرة القريبة سريعة، والقراءة من ذاكرة مقبس تاني لازم تعدي على رابط بين المقبسين، فالوقت بيطول. ده اللي اسمه NUMA: الذاكرة مش كلها على نفس المسافة. المحطة بتحسب متوسط زمن الوصول على أساس نسبة القراءات المحلية والباقي بعيد.",
      "خدها بمطبخ كبير فيه شيفين وكل شيف جنبه تلاجة. الشيف الأول عايز طماطم، لو خدها من تلاجته خلص في ثانية. لو التلاجة فاضية وراح تلاجة الشيف التاني، هيمشي مشوار في الممر ويرجع. نفس الطماطم، بس المشوار وقت. وكل ما القراءات البعيدة تزيد، متوسط الوقت بيطلع.",
      "الأرقام: 70% من القراءات محلية بزمن 90 نانوثانية، و30% بعيدة بزمن 150 نانوثانية. المتوسط = 0.7 × 90 + 0.3 × 150 = 63 + 45 = 108 نانوثانية، وده الرقم الأول على الشاشة. الضريبة مقابل لو كل القراءات محلية = 108 ÷ 90 = 1.2، يعني +20%، والرقم التالت بيقولك إن من كل 100 قراءة فيه 30 بعيدة. جرّب تحرك النسبة لـ 90% وشوف الـ 108 بتنزل قد إيه.",
      "ليه ده يهمك بره الدرس؟ سيرفر بمقبسين ممكن يبقى أبطأ من سيرفر بمقبس واحد في شغل معين، مش لأن معالجه أضعف، بل لأن نص الذاكرة بعيدة عن نص الأنوية، والحل هو إنك تخلي كل آلة تشتغل على الذاكرة القريبة منها."
    ], why: "الخلاصة: كل قراءة بعيدة ضريبة بتتدفع في كل مرة، فتقليلها بيوفر أكتر من زيادة سرعة المعالج."},
    en: {p: [
      "Large servers contain more than one processor, each called a socket, and each socket has memory close to it on the same board. Reading from nearby memory is fast; reading from another socket memory must cross the link between them, so it takes longer. This is what NUMA means: not all memory is the same distance away. This station computes the average access time from the share of local reads and the rest that go remote.",
      "Think of a large kitchen with two chefs, each with a fridge beside him. The first chef wants tomatoes: from his own fridge it takes a second. If his fridge is empty and he walks to the other chef fridge, he walks the corridor and back. Same tomatoes, but the walk costs time. The more remote reads you have, the higher the average time climbs.",
      "The numbers: 70 percent of reads are local at 90 nanoseconds, and 30 percent are remote at 150 nanoseconds. The average is 0.7 times 90 plus 0.3 times 150, so 63 plus 45, which is 108 nanoseconds, the first figure on the screen. The penalty against an all-local machine is 108 divided by 90, which is 1.2, so plus 20 percent, and the third figure tells you that of every 100 reads, 30 go remote. Move the share to 90 percent and watch the 108 fall.",
      "Why this matters outside the classroom: a two-socket server can be slower than a single-socket one on some work, not because its processor is weaker but because half its memory sits far from half its cores, and the fix is to keep each machine working on the memory near it."
    ], why: "The takeaway: every remote read pays a toll every time, so cutting them saves more than adding processor speed."}
  },
  eq: "t_avg = L * t_local + (1 - L) * t_remote\npenalty = t_avg / t_local",
  simp: {ar: "أزمنة الوصول قيم نموذجية لا قياسًا لجهاز بعينه؛ لا يحسب الرسم التخزين المؤقت ولا الجلب المسبق.", en: "Latencies are typical values, not a measurement of a specific machine; caches and prefetch are not modelled."},
  take: {ar: "خفض نسبة الوصول البعيد من 40% إلى 10% يوفّر أكثر من إضافة نواة، لأنه يمس كل قراءة.", en: "Cutting remote access from 40 to 10 percent saves more than adding a core, because it touches every read."},
  src: "Intel Xeon scalable memory architecture documentation; Linux kernel NUMA documentation.",
  ctl: [{k:'l', l:{ar:"نسبة الوصول المحلي %", en:"Local access share %"}, min:0, max:100, step:5, def:70, u:""},{k:'tl', l:{ar:"زمن محلي ns", en:"Local ns"}, min:50, max:150, step:5, def:90, u:""},{k:'tr', l:{ar:"زمن بعيد ns", en:"Remote ns"}, min:100, max:400, step:10, def:150, u:""}],
  calc: function(p){var l=p.l/100, avg=l*p.tl+(1-l)*p.tr, pen=avg/p.tl; return [{l:{ar:'متوسط زمن الوصول',en:'Average latency'},v:VL.num(avg,1),u:'ns',n:avg},
 {l:{ar:'الضريبة مقابل محلي بالكامل',en:'Penalty versus all-local'},v:'+'+VL.num((pen-1)*100,1),u:'%',n:(pen-1)*100},
 {l:{ar:'قراءات بعيدة من كل 100',en:'Remote reads per 100'},v:VL.num(100-p.l,0),u:'',n:100-p.l}];},
  draw: function(g,p,t,W,H,lang){var l=p.l/100; g.stack([{v:l*100,label:{ar:'وصول محلي',en:'Local'},color:g.P.b,text:VL.num(p.l,0)+'%'},
 {v:(1-l)*100,label:{ar:'وصول بعيد',en:'Remote'},color:g.P.c,text:VL.num(100-p.l,0)+'%'}],{y:110,h:70});
 g.big(VL.num(t[0].n,1)+' ns',{ar:'متوسط زمن الوصول',en:'average latency'},W/2,H-56,g.P.a);}
};

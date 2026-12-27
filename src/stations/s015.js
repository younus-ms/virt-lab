export default {
  id: 15, cat: 'b',
  t: {ar: "تثبيت الأنوية", en: "CPU pinning"},
  idea: {ar: "التثبيت يربط vCPU بنواة محددة فلا يهاجر بينها. المكسب ثبات في الزمن، والثمن أن النواة المحجوزة لا يشاركها أحد.", en: "Pinning ties a vCPU to a named core so it stops migrating. The gain is steady latency; the cost is that the reserved core is shared with nobody."},
  plain: {
    ar: {p: [
      "المعالج بيدّي كل آلة وقت، ولو الآلة سايبة، نظام التشغيل ممكن ينقل شغلها من نواة لنواة تانية عشان يوازن الحمل. النقل ده مفيد في المتوسط، بس بيضيع حاجة اسمها الذاكرة المؤقتة، وهي نسخة سريعة من البيانات جنب النواة، ولما الشغل ينقل لنواة تانية بتبقى النسخة دي مش موجودة. «التثبيت» معناه إنك تربط الآلة بنواة معينة وماتسيبهاش تتنقل، وبكده الزمن بيبقى ثابت.",
      "خدها بكرسي محجوز في كافيه: لو كل يوم تقعد على نفس الترابيزة، الجرسون عارف طلبك والملعقة والسكرية جنبك. لو كل يوم تقعد في مكان، كل مرة تشرح من الأول وتستنى الطلب. بس الكرسي المحجوز معناه إن محدش تاني يقدر يقعد عليه وانت مش موجود، فالمكان بيبقى ضايع في الأوقات الفاضية.",
      "الأرقام: المضيف 64 نواة، و4 منها محجوزة للنظام نفسه ومش بتتوزع على الآلات، يبقى المتاح 60. كل آلة عايزة 4 أنوية، فعدد الآلات اللي تقدر تثبتها = 60 ÷ 4 = 15 آلة، وده الرقم الأول على الشاشة. الأنوية المستخدمة = 15 × 4 = 60، وده الرقم التاني. والأنوية العاطلة = 60 − 60 = صفر، وده الرقم التالت، لأن الـ 60 قابلة للقسمة بالظبط. جرّب تحط 5 أنوية للآلة: تبقى 12 آلة و48 نواة شغالة، و12 نواة عاطلة.",
      "ليه ده يهمك بره الدرس؟ التثبيت بيتبعت للأعباء اللي بتقيس الزمن بدقة، زي التداول والألعاب وخدمات الصوت، لأنها بتخسر لما تتأخر نص مللي ثانية، ومش بيتبعت للأعباء العادية اللي بتاكل فلوس كثافة بلا فايدة."
    ], why: "الخلاصة: التثبيت بيشتري ثبات في الزمن وبيدفع تمنه من الكثافة، فمش بيستحق غير للأعباء الحساسة."},
    en: {p: [
      "The processor gives every machine time, and when a machine is idle the operating system may move its work from one core to another to balance the load. That moving helps on average, but it throws away something called cache, a fast copy of data kept beside the core, and when work lands on a different core that copy is not there. Pinning means tying a machine to a named core and not letting it move, so its timing becomes steady.",
      "Think of a reserved chair in a cafe. Sit at the same table every day and the waiter knows your order, with the spoon and the sugar bowl beside you. Sit somewhere different each day and every visit starts with explaining everything and waiting for the order. But the reserved chair means nobody else may sit there while you are away, so the seat is wasted in the quiet hours.",
      "The numbers: the host has 64 cores, of which 4 are reserved for the system itself and are not handed to machines, leaving 60. Each machine wants 4 cores, so the machines you can pin come to 60 divided by 4, which is 15, the first figure on the screen. Cores used is 15 times 4, so 60, the second figure. Idle cores is 60 minus 60, which is zero, the third figure, because 60 divides exactly. Set 5 cores per machine and you get 12 machines, 48 cores busy and 12 idle.",
      "Why this matters outside the classroom: pinning is for work that measures time precisely, such as trading, games and voice services, because they lose when they are half a millisecond late. For ordinary work it only spends density for nothing."
    ], why: "The takeaway: pinning buys steady timing and pays for it in density, so it is only worth it for time-sensitive work."}
  },
  eq: "hosts = floor(pCPU / (vCPU_per_VM + reserved))\nwaste = 100 * (pCPU - hosts * per) / pCPU",
  simp: {ar: "يفترض أن كل آلة تحتاج العدد نفسه، ولا يحسب توزيع الأنوية على عقد NUMA.", en: "Assumes every VM needs the same count and ignores NUMA placement of cores."},
  take: {ar: "التثبيت لأعباء حساسة للزمن فقط؛ للأعباء العادية يخسر كثافة بلا مقابل.", en: "Pin only latency-sensitive workloads; ordinary ones lose density for nothing."},
  src: "Red Hat Enterprise Linux Virtualization Tuning Guide, CPU pinning.",
  ctl: [{k:'pc', l:{ar:"أنوية المضيف", en:"Host cores"}, min:8, max:256, step:8, def:64, u:""},{k:'v', l:{ar:"vCPU لكل آلة", en:"vCPU per VM"}, min:1, max:16, step:1, def:4, u:""},{k:'rv', l:{ar:"أنوية محجوزة للمضيف", en:"Cores reserved"}, min:0, max:16, step:1, def:4, u:""}],
  calc: function(p){var per=p.v, usable=p.pc-p.rv, hosts=Math.max(0,Math.floor(usable/per)), used=hosts*per, waste=100*(usable-used)/p.pc;
 return [{l:{ar:'آلات يمكن تثبيتها',en:'VMs that can be pinned'},v:String(hosts),u:'',n:hosts},
 {l:{ar:'أنوية مستخدمة',en:'Cores used'},v:String(used),u:'',n:used},
 {l:{ar:'أنوية عاطلة',en:'Idle cores'},v:String(usable-used),u:'',n:usable-used}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:t[1].n,label:{ar:'مثبتة',en:'Pinned'},color:g.P.b,text:String(t[1].n)},
 {v:p.rv,label:{ar:'محجوزة',en:'Reserved'},color:g.P.c,text:String(p.rv)},
 {v:t[2].n,label:{ar:'عاطلة',en:'Idle'},color:g.P.d,text:String(t[2].n)}],{y:110,h:70});
 g.caption({ar:'الباقي من الأنوية لا يكفي لآلة كاملة، فيبقى عاطلًا',en:'leftover cores cannot host a whole VM, so they idle'});}
};

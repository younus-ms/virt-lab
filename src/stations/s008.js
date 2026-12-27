export default {
  id: 8, cat: 'a',
  t: {ar: "الفخ والمحاكاة", en: "Trap and emulate"},
  idea: {ar: "التعليمة الحساسة في الضيف لا تُنفذ مباشرة، بل تُحدث فخًا يوقف الضيف ويسلّم التحكم للهايبرفايزور. كل فخ ثمنه زمن.", en: "A privileged guest instruction is not executed directly: it traps, pausing the guest and handing control to the hypervisor. Each trap costs time."},
  plain: {
    ar: {p: [
      "فيه تعليمات في المعالج ممنوعة على أي برنامج عادي لأنها بتتحكم في الجهاز كله، ودي اسمها تعليمات حساسة. الآلة الوهمية مش مسموح لها تنفذها مباشرة، فلما تحاول، المعالج بيوقفها في اللحظة دي ويبعت إشارة اسمها «فخ» للهايبرفايزر، والهايبرفايزر بيقرر يعمل إيه وبعدين يرجّع الضيف يكمل. الفخ ده مش خطأ، هو الطريقة الرسمية للإشراف، بس كل فخ بياخد وقت من الضيف.",
      "خدها ببوابة أمن: كل ما حد عايز يفتح باب مقفول لازم يتصل بالاستقبال ويستنى الموافقة. عشر مرات في اليوم مش مشكلة، لكن لو ستين ألف مرة في الثانية، الوقت اللي بيضيع في الاتصالات بيبقى شغل حقيقي ضاع. ومش مهم كل فخ يكون طويل، المهم عدد المرات.",
      "الأرقام: 60000 فخ في الثانية × 1.2 ميكروثانية للفخ = 72000 ميكروثانية في الثانية، والـ 72000 ميكروثانية دي 72 مللي ثانية. يعني من كل ألف مللي ثانية في الثانية، 72 مللي ثانية راحت في الفخاخ، وده 7.2%، وده الرقم التاني على الشاشة. الرقم التالت 60 فخ لكل مللي ثانية، وهو نفس المعدل مقسوم على 1000، ومكتوب عشان يوريك إن الفخاخ بتحصل أسرع مما تتخيل. حرّك شريط عدد الفخاخ وشوف الـ 7.2% بتطلع بسرعة.",
      "ليه ده يهمك بره الدرس؟ في أجهزة قديمة، الأعباء اللي بتسأل الساعة كتير أو بتستخدم تعليمات تشفير قديمة كانت بتدفع التمن ده كله، والنتيجة إن آلة وهمية تبدو أبطأ من جهاز حقيقي بنفس السرعة."
    ], why: "الخلاصة: الفخ أداة إشراف مش عيب، بس عدده هو اللي بيحدد فاتورته."},
    en: {p: [
      "Some instructions in a processor are forbidden to ordinary programs because they control the whole machine, and these are called sensitive instructions. A virtual machine is not allowed to execute them directly, so when it tries, the processor stops it at that instant and raises a signal called a trap to the hypervisor, which decides what to do and then lets the guest continue. The trap is not a bug, it is the official way to supervise, but every trap costs the guest time.",
      "Think of a security gate. Anyone who wants to open a locked door must call reception and wait for approval. Ten times a day is fine, but sixty thousand times a second means the time spent on calls is real work lost. It does not matter that each call is short, what matters is how many there are.",
      "The numbers: 60000 traps per second times 1.2 microseconds per trap is 72000 microseconds per second, and 72000 microseconds is 72 milliseconds. So of every thousand milliseconds in a second, 72 went into traps, which is 7.2 percent, the second figure on the screen. The third figure, 60 traps per millisecond, is the same rate divided by a thousand, shown so you see how fast they arrive. Move the trap-rate slider and watch the 7.2 percent climb quickly.",
      "Why this matters outside the classroom: on older hardware, workloads that read the clock constantly or used old encryption instructions paid this bill in full, and the result was a virtual machine that looked slower than a real one of the same speed."
    ], why: "The takeaway: the trap is a supervision tool, not a defect, and its count sets the price."}
  },
  eq: "overhead = traps_per_sec * cost_per_trap / 10^6 * 100",
  simp: {ar: "يفترض ثمنًا ثابتًا للفخ، بينما يعتمد على المعالج وعلى حالة التخزين المؤقت.", en: "Assumes a fixed trap cost, while it depends on the CPU and cache state."},
  take: {ar: "الأعباء التي تكثر فيها التعليمات الحساسة، كالزمن والتشفير القديم، تدفع الثمن أكثر من غيرها.", en: "Workloads heavy in privileged instructions, such as timekeeping and older crypto, pay the price most."},
  src: "VMware whitepaper, trap and emulate; Intel VT-x overview.",
  ctl: [{k:'tr', l:{ar:"فخاخ في الثانية", en:"Traps per second"}, min:1000, max:500000, step:1000, def:60000, u:""},{k:'c', l:{ar:"زمن الفخ ميكروثانية", en:"Cost per trap, us"}, min:0.3, max:5, step:0.1, def:1.2, u:""}],
  calc: function(p){var ov=p.tr*p.c/1e6*100; return [{l:{ar:'زمن مهدور لكل ثانية',en:'Time lost per second'},v:VL.num(p.tr*p.c/1e3,1),u:'ms',n:p.tr*p.c/1e3},
 {l:{ar:'نسبة الهدر',en:'Overhead'},v:VL.num(ov,2),u:'%',n:ov},
 {l:{ar:'فخاخ لكل مللي ثانية',en:'Traps per ms'},v:VL.num(p.tr/1000,1),u:'',n:p.tr/1000}];},
  draw: function(g,p,t,W,H,lang){var f=function(x){return x*p.c/1e6*100;};
 g.plot(f,{xmin:1000,xmax:500000,ymin:0,ymax:250,mark:{x:p.tr,y:f(p.tr),label:VL.num(f(p.tr),2)+'%'},xlab:{ar:'فخاخ في الثانية',en:'traps per second'},ylab:{ar:'الهدر %',en:'overhead %'}});
 g.caption({ar:'المنحنى خطي: الهدر يتبع عدد الفخاخ مباشرة',en:'linear: overhead tracks the trap count'});}
};

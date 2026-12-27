export default {
  id: 86, cat: 'i',
  t: {ar: "صندوق رمل النواة: gVisor وKata", en: "Kernel sandboxes: gVisor and Kata"},
  idea: {ar: "gVisor يعترض نداءات النظام وينفذها في نواة مستخدم، وKata يشغّل نواة داخل آلة خفيفة. كلاهما يضيف زمنًا لكل نداء.", en: "gVisor intercepts system calls and serves them in a user-space kernel; Kata runs a kernel inside a light VM. Both add cost to every call."},
  plain: {
    ar: {p: [
      "فيه حلول بتزود العزل أكتر من الحاوية العادية. gVisor بيعترض نداءات النظام ويخدمها في نواة مكتوبة بلغة أأمن وبتشتغل في مساحة المستخدم، فالحاوية مش بتوصل لنواة المضيف مباشرة. وKata بيشغّل كل حاوية جوّه آلة خفيفة ليها نواة خاصة. الاتنين بيدوا عزل أقوى، وكل واحد فيهم بيضيف زمن على كل نداء نظام.",
      "خدها بموظف استقبال بياخد كل طلب ويروح ينفذه بنفسه: أمان أعلى لأن محدش بيدخل المخزن لوحده، بس كل طلب بياخد وقت زيادة، والناس اللي طلباتهم كتير هي اللي هتحس بالفرق أكتر.",
      "الأرقام: 300,000 نداء نظام في الثانية × 3 ميكروثانية لكل نداء = 900,000 ميكروثانية = 900 مللي ثانية في كل ثانية، وده الرقم الأول على الشاشة. والهدر = 900 ÷ 1000 = 90%، وده الرقم التاني، يعني المعالج بيصرف معظم وقته في العزل مش في الشغل. وعدد النداءات 300,000، وده الرقم التالت. جرّب تنزل النداءات لـ 50,000 وشوف الهدر بينزل لـ 15%."
      ,"ليه ده يهمك بره الدرس؟ العزل الإضافي ده مش مناسب لكل حاجة: تطبيق ويب عادي بيتحمل التكلفة، وخادم ملفات بيعمل ملايين النداءات مش هيتحملها، والقرار بيعتمد على نوع الشغل مش على سمعة الأداة."
    ], why: "الخلاصة: العزل الأقوى بيتدفع بالزمن، واللي بيحدد إذا كان يستاهل هو عدد نداءات النظام في الثانية عندك."},
    en: {p: [
      "Some solutions add more isolation than an ordinary container. gVisor intercepts system calls and serves them in a kernel written in a safer language running in user space, so the container never reaches the host kernel directly. Kata runs each container inside a light virtual machine with a kernel of its own. Both give stronger isolation, and each adds time to every system call.",
      "Think of a receptionist who takes every request and goes to carry it out himself: more security because nobody walks into the store alone, but every request takes longer, and the people with many requests feel the difference most.",
      "The numbers: 300,000 system calls per second times 3 microseconds each is 900,000 microseconds, so 900 milliseconds in every second, the first figure on the screen. Overhead is 900 divided by 1000, so 90 percent, the second figure: the processor spends most of its time on isolation rather than work. System calls are 300,000, the third figure. Cut the calls to 50,000 and overhead falls to 15 percent.",
      "Why this matters outside the classroom: extra isolation does not suit everything. A normal web application can carry the cost, a file server making millions of calls cannot, and the decision depends on the kind of work rather than on the tool reputation."
    ], why: "The takeaway: stronger isolation is paid for in time, and what decides whether it is worth it is your system calls per second."}
  },
  eq: "overhead = calls_per_sec * extra_us / 10^6 * 100",
  simp: {ar: "الكلفة تختلف كثيرًا بحسب نوع النداء؛ الأرقام هنا متوسطات توضيحية.", en: "Cost varies widely by call type; figures here are illustrative averages."},
  take: {ar: "العزل الأقوى له ثمن في الأعباء التي تكثر فيها نداءات النظام، كخوادم الملفات.", en: "Stronger isolation costs in syscall-heavy workloads, such as file servers."},
  src: "gVisor documentation, performance guide; Kata Containers architecture.",
  ctl: [{k:'c', l:{ar:"نداءات نظام في الثانية", en:"Syscalls per second"}, min:10000, max:2000000, step:10000, def:300000, u:""},{k:'e', l:{ar:"زمن إضافي ميكروثانية", en:"Extra us per call"}, min:0.5, max:20, step:0.5, def:3, u:""}],
  calc: function(p){var ov=p.c*p.e/1e6*100, ms=p.c*p.e/1e3; return [{l:{ar:'زمن مضاف',en:'Added time'},v:VL.num(ms,0),u:'ms/s',n:ms},
 {l:{ar:'الهدر',en:'Overhead'},v:VL.num(ov,1),u:'%',n:ov},
 {l:{ar:'نداءات في الثانية',en:'Syscalls'},v:VL.num(p.c,0),u:'',n:p.c}];},
  draw: function(g,p,t,W,H,lang){var f=function(x){return x*p.e/1e6*100;};
 g.plot(f,{xmin:10000,xmax:2000000,ymin:0,ymax:Math.max(5,f(2000000)),mark:{x:p.c,y:f(p.c),label:VL.num(f(p.c),1)+'%'},xlab:{ar:'نداءات في الثانية',en:'syscalls per second'},ylab:{ar:'هدر %',en:'overhead %'}});
 g.caption({ar:'الخط مستقيم: كل نداء يدفع الثمن نفسه في هذا النموذج',en:'linear: each call pays the same in this model'});}
};

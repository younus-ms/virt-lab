export default {
  id: 81, cat: 'i',
  t: {ar: "النواة المشتركة: سطح الهجوم", en: "The shared kernel surface"},
  idea: {ar: "الحاويات على مضيف واحد تتشارك نواة واحدة. أي ثغرة في تلك النواة تخص كل الحاويات، بخلاف الآلات الافتراضية التي لكل منها نواة.", en: "Containers on one host share a single kernel. A flaw in that kernel concerns every container, unlike VMs which each carry their own kernel."},
  plain: {
    ar: {p: [
      "الحاويات على نفس المضيف بتتشارك نواة واحدة، والنواة هي قلب نظام التشغيل اللي بتنفذ كل الأوامر. وده معناه إن أي ثغرة في النواة دي بتخص كل الحاويات اللي فوقها، لأنهم كلهم بيسألوا نفس النواة. الآلة الافتراضية بقى ليها نواة خاصة بيها، فالثغرة في نواة واحدة مش بتوصل للتانية.",
      "خدها بعمارة سكن مشترك: البوابة واحدة، ومفتاح البوابة مع كل السكان. لو حد قدر ينسخ المفتاح، كل الشقق في الخطر، مهما كان باب شقتك محكم. الفيلا المنفصلة بقى ليها بوابة لوحدها، والعطل فيها ما بيعديش للجار.",
      "الأرقام: 40 حاوية على المضيف بتتشارك نفس النواة، وده الرقم الأول على الشاشة. وكل واحدة منهم بتقدر توصل لـ 350 نداء نظام، وده الرقم التاني، والنداء هو الطلب اللي البرنامج بيبعته للنواة. والمقارنة بآلة افتراضية واحدة = ×40، وده الرقم التالت، يعني سطح مشترك واحد لكل الأربعين.",
      "ليه ده يهمك بره الدرس؟ ده الفرق اللي لازم تعرفه قبل ما تحط مستأجرين ما بيثقوش في بعض على نفس المضيف: الحاوية عزل موارد وأسماء، مش عزل نواة، والعزل الحقيقي بيحتاج آلة أو عتاد."
    ], why: "الخلاصة: اللي بيتشارك في النواة بيتشارك في الخطر، والعزل بالحاوية مفيد لكنه مش عزل كامل."},
    en: {p: [
      "Containers on the same host share one kernel, and the kernel is the heart of the operating system that carries out every command. That means a flaw in that kernel concerns every container above it, because they all ask the same kernel. A virtual machine has a kernel of its own, so a flaw in one kernel does not reach another.",
      "Think of a shared apartment building: one gate, and the gate key with every resident. If someone copies the key, every flat is at risk, however solid your own door. A detached house has its own gate, and a fault there does not cross to the neighbour.",
      "The numbers: 40 containers on the host share the same kernel, the first figure on the screen. Each of them can reach 350 system calls, the second figure, a system call being the request a program sends to the kernel. Against one virtual machine that is times 40, the third figure: one shared surface for all forty.",
      "Why this matters outside the classroom: this is what you must know before putting tenants who do not trust each other on the same host. A container isolates resources and names, not the kernel, and real isolation needs a machine or separate hardware."
    ], why: "The takeaway: whoever shares the kernel shares the risk, and container isolation is useful but not full isolation."}
  },
  eq: "affected = containers_on_host\nexposed_calls = host_syscalls",
  simp: {ar: "العدد التقريبي لنداءات النظام يعتمد على الإصدار والمعمارية؛ الأرقام نموذجية.", en: "The approximate syscall count depends on version and architecture; figures are typical."},
  take: {ar: "العزل بالحاوية عزل موارد واسم، وليس عزل نواة. هذا فرق جوهري لا يُخفى.", en: "Container isolation is of resources and names, not of the kernel. That difference is fundamental."},
  src: "NIST SP 800-190, application container security guide; Linux namespaces(7).",
  ctl: [{k:'c', l:{ar:"حاويات على المضيف", en:"Containers on host"}, min:1, max:500, step:1, def:40, u:""},{k:'s', l:{ar:"نداءات نظام مكشوفة", en:"Exposed syscalls"}, min:100, max:400, step:10, def:350, u:""}],
  calc: function(p){var vm=1; return [{l:{ar:'حاويات تتشارك النواة',en:'Containers sharing a kernel'},v:String(p.c),u:'',n:p.c},
 {l:{ar:'نداءات مكشوفة لكل حاوية',en:'Calls exposed each'},v:String(p.s),u:'',n:p.s},
 {l:{ar:'مقابل آلة افتراضية',en:'Versus one VM'},v:'x'+VL.num(p.c,0),u:'',n:p.c}];},
  draw: function(g,p,t,W,H,lang){g.boxes([{x:0.3,y:0.3,label:{ar:'النواة',en:'Kernel'},v:'one',color:'rgba(248,81,73,0.15)',border:g.P.d},
 {x:0.3,y:0.72,label:{ar:'العتاد',en:'Hardware'},v:'',color:'rgba(63,185,80,0.12)',border:g.P.b},
 {x:0.7,y:0.3,label:{ar:'حاويات',en:'Containers'},v:String(p.c),color:'rgba(88,166,255,0.12)',border:g.P.a}],[[2,0,{ar:'تشارك',en:'share'}],[0,1,'']]);
 g.caption({ar:'ثغرة واحدة في النواة تعني كل الحاويات فوقها',en:'one kernel flaw means every container above it'});}
};

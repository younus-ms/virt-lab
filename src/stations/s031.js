export default {
  id: 31, cat: 'd',
  t: {ar: "فضاء أسماء العمليات", en: "The PID namespace"},
  idea: {ar: "الحاوية لا ترى إلا عملياتها. أول عملية داخلها تحمل الرقم 1، وكل ما بعدها أبناء لها، بينما المضيف يرى الأرقام الحقيقية لكل الحاويات.", en: "A container sees only its own processes. The first process inside is number 1 and the rest descend from it, while the host sees the real numbers for every container."},
  plain: {
    ar: {p: [
      "كل برنامج شغال على لينكس اسمه عملية، وكل عملية ليها رقم اسمه PID، وهو اللي النظام بيستخدمه عشان يتابعها. الحاوية بتحط العمليات بتاعتها في «فضاء أسماء» جديد، يعني جدول أرقام خاص بيها، فالعملية اللي شغلتها انت جوه الحاوية بتاخد الرقم 1، واللي بعدها 2 و3 وهكذا. أما المضيف، فهو شايف الأرقام الحقيقية بتاعة كل الحاويات، ومفيش تعارض بينهم.",
      "خدها بأرقام الموظفين في شركة: كل قسم بيدّي موظفيه أرقام داخلية تبدأ من 1، فممكن تلاقي موظف رقمه 1 في قسم المحاسبة وموظف رقمه 1 في قسم المخازن. لما تروح للإدارة المركزية، لكل واحد رقم موحد مختلف. نفس الأشخاص، جدولين أرقام.",
      "الأرقام: 6 عمليات فرعية زائد العملية الأولى = 7 أرقام يراها كل حاوية، وده الرقم الأول على الشاشة. المضيف عنده 8 حاويات، فيشوف 8 × 7 = 56 عملية، وده الرقم التاني. ونسبة ما تراه الحاوية من إجمالي المضيف = 1 ÷ 8 = 12.5%، وده الرقم التالت. جرّب تزوّد الحاويات لـ 20 وشوف نسبة الـ 12.5% بتنزل لـ 5%.",
      "ليه ده يهمك بره الدرس؟ لما حد يدخل على الحاوية ويشوف العملية رقم 1، ممكن يفتكر إنه شايف النظام كله، وفي الحقيقة هو شايف 7 عمليات بس، وده اللي بيخلي الحاوية تحس إنها جهاز مستقل وهي مش كده."
    ], why: "الخلاصة: الرقم 1 في الحاوية هو أول عملية فيها، مش نواة ولا نظام تشغيل، ولو ماتت الحاوية بتقف."},
    en: {p: [
      "Every running program on Linux is a process, and each process has a number called a PID that the system uses to track it. A container puts its processes in a new namespace, meaning a table of numbers of its own, so the process you start inside the container takes number 1, and the next ones take 2, 3 and so on. The host, meanwhile, sees the real numbers for every container, and the two do not collide.",
      "Think of staff numbers in a company: each department gives its people internal numbers starting at 1, so you can find employee number 1 in accounting and employee number 1 in the warehouse. At head office everyone has a different company-wide number. Same people, two numbering schemes.",
      "The numbers: 6 child processes plus the first process gives 7 numbers each container sees, the first figure on the screen. The host runs 8 containers, so it sees 8 times 7, which is 56 processes, the second figure. The share a container sees of the host total is 1 divided by 8, so 12.5 percent, the third figure. Raise the container count to 20 and that 12.5 falls to 5 percent.",
      "Why this matters outside the classroom: when someone logs into a container and sees process number 1, they may think they are looking at the whole system, when in fact they see seven processes, and that is what makes a container feel like a separate machine when it is not."
    ], why: "The takeaway: number 1 inside a container is its first process, not a kernel or an operating system, and if it dies the container stops."}
  },
  eq: "seen = 1 + children\nhost_total = sum(seen_i)",
  simp: {ar: "يفترض شجرة عمليات واحدة بلا خيوط؛ الخيوط تضيف أرقامًا في فضاء المضيف لا في فضاء الحاوية.", en: "Assumes a single process tree without threads; threads add host-side IDs, not container-side ones."},
  take: {ar: "الرقم 1 في الحاوية ليس نواة ولا نظام تشغيل، بل العملية الأولى، وإن ماتت ماتت الحاوية.", en: "PID 1 in a container is not a kernel or an OS, just the first process, and its death ends the container."},
  src: "Linux kernel documentation, PID namespaces; Docker documentation on PID 1.",
  ctl: [{k:'c', l:{ar:"عدد العمليات الفرعية", en:"Child processes"}, min:0, max:40, step:1, def:6, u:""},{k:'n', l:{ar:"عدد الحاويات", en:"Containers"}, min:1, max:100, step:1, def:8, u:""}],
  calc: function(p){var seen=1+p.c, host=p.n*seen; return [{l:{ar:'ما تراه الحاوية',en:'Seen inside'},v:String(seen),u:'PIDs',n:seen},
 {l:{ar:'ما يراه المضيف',en:'Seen on host'},v:String(host),u:'PIDs',n:host},
 {l:{ar:'نسبة ما تراه الحاوية',en:'Container view'},v:VL.num(100/ (p.n),1),u:'%',n:100/p.n}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'داخل الحاوية',en:'Inside one container'},v:t[0].n,text:String(t[0].n),color:g.P.b},
 {label:{ar:'على المضيف لكل الحاويات',en:'Host, all containers'},v:t[1].n,text:String(t[1].n),color:g.P.a}],{y:130,rowH:80,x:250});
 g.caption({ar:'نفس العمليات، رقمان مختلفان',en:'the same processes, two different numberings'});}
};

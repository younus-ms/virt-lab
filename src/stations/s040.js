export default {
  id: 40, cat: 'd',
  t: {ar: "تصفية نداءات النظام", en: "Filtering system calls"},
  idea: {ar: "كل ما تفعله الحاوية يمر عبر نداءات نظام. تصفية seccomp تسمح بقائمة بيضاء، فتُغلق النداءات النادرة التي تُستغل عادة.", en: "Everything a container does passes through system calls. A seccomp allowlist closes the rare calls that are usually exploited."},
  plain: {
    ar: {p: [
      "أي حاجة البرنامج بيعملها، من قراية ملف لفتح اتصال شبكة، بتمر على النواة من خلال طلب اسمه نداء نظام. فيه مئات النداءات، وكل واحد فيهم باب. أدوات الأمان زي seccomp بتشتغل بقائمة بيضاء: بتقول النواة اسمح للتطبيق ده بالنداءات دي بس، وأي نداء برا القايمة يترفض ويقتل العملية. القايمة دي بتقفل النداءات النادرة اللي بيستخدمها المخترق عشان يطلع من الحاوية.",
      "خدها بقايمة طعام محددة في مطعم: المطعم عنده مطبخ كامل يقدر يعمل أي حاجة، بس القايمة اللي قدامك فيها 10 أطباق. لو طلبت حاجة برا القايمة، مش هتتعمل، مهما كنت زبون مهم. المطبخ ما اتقفلش، بس اللي بيخرج منه اتحدد.",
      "الأرقام: إجمالي نداءات النظام 350، والمسموح 300، فالنسبة = 300 ÷ 350 = 85.7%، وده الرقم الأول على الشاشة. المحجوب = 350 − 300 = 50 نداء، وده الرقم التاني. وسطح الهجوم هو نفس نسبة المسموح 85.7%، وده الرقم التالت. جرّب تنزل المسموح لـ 150 وشوف النسبة بتنزل لـ 42.9% والمحجوب بيطلع 200.",
      "ليه ده يهمك بره الدرس؟ البروفايل الافتراضي في دوكر وكوبرنيتس بيحجب العشرات من النداءات من غير أي تعديل في التطبيق، يعني فيه أمان بتاخده مجانًا ومحدش بياخده لأنه مش عارف إنه موجود."
    ], why: "الخلاصة: القايمة البيضاء أأمن من القايمة السوداء، لأن اللي مش مذكور مسموح مش مغطى."},
    en: {p: [
      "Everything a program does, from reading a file to opening a network connection, passes to the kernel through a request called a system call. There are hundreds of them, and each is a door. Security tools such as seccomp work from an allowlist: you tell the kernel to permit this application only these calls, and any call outside the list is refused and the process is killed. The list closes the rare calls an attacker uses to climb out of the container.",
      "Think of a fixed menu in a restaurant: the kitchen can cook anything, but the menu in front of you lists ten dishes. Order something off the menu and it will not be made, however important a customer you are. The kitchen was not locked, only what comes out of it was fixed.",
      "The numbers: 350 system calls in total and 300 allowed, so the share is 300 divided by 350, which is 85.7 percent, the first figure on the screen. Blocked is 350 minus 300, so 50 calls, the second figure. The attack surface is the same 85.7 percent, the third figure. Cut allowed to 150 and the share falls to 42.9 percent with 200 blocked.",
      "Why this matters outside the classroom: the default profile in Docker and Kubernetes already blocks dozens of calls with no change to the application, so there is security you get for free and most people never take it because they do not know it is there."
    ], why: "The takeaway: an allowlist is safer than a blocklist, because anything not mentioned is not covered."}
  },
  eq: "allowed = n_allow / n_total * 100",
  simp: {ar: "قائمة النداءات تختلف بين المعماريات والإصدارات؛ الأرقام هنا تقريبية.", en: "The call list varies by architecture and version; the numbers here are approximate."},
  take: {ar: "بروفايل افتراضي في Docker وKubernetes يحجب العشرات من النداءات بلا تعديل في التطبيق.", en: "The default profile in Docker and Kubernetes blocks dozens of calls with no app change."},
  src: "Docker documentation, seccomp default profile; Kubernetes pod security standards.",
  ctl: [{k:'tot', l:{ar:"إجمالي نداءات النظام", en:"Total syscalls"}, min:200, max:500, step:10, def:350, u:""},{k:'al', l:{ar:"المسموح", en:"Allowed"}, min:20, max:350, step:5, def:300, u:""}],
  calc: function(p){var pct=100*p.al/p.tot; return [{l:{ar:'المسموح',en:'Allowed'},v:VL.num(pct,1),u:'%',n:pct},
 {l:{ar:'المحجوب',en:'Blocked'},v:String(p.tot-p.al),u:'calls',n:p.tot-p.al},
 {l:{ar:'سطح الهجوم',en:'Attack surface'},v:VL.num(pct,1),u:'%',n:pct}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.al,label:{ar:'مسموح',en:'Allowed'},color:g.P.b,text:String(p.al)},
 {v:p.tot-p.al,label:{ar:'محجوب',en:'Blocked'},color:g.P.d,text:String(p.tot-p.al)}],{y:110,h:70});
 g.caption({ar:'الحجب لا يحمي من نداء مسموح يُستغل، بل يقلّص ما يمكن استغلاله',en:'blocking narrows what can be exploited, it does not protect allowed calls'});}
};

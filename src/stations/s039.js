export default {
  id: 39, cat: 'd',
  t: {ar: "القدرات بدل الجذر الكامل", en: "Capabilities instead of full root"},
  idea: {ar: "الجذر التقليدي يملك كل الصلاحيات. الحاويات تقسمها إلى قدرات منفصلة، والتطبيق يأخذ ما يحتاجه فقط.", en: "Traditional root holds every privilege. Containers split them into separate capabilities, and an app takes only what it needs."},
  plain: {
    ar: {p: [
      "مستخدم الجذر (root) في لينكس عنده كل الصلاحيات: يغيّر الشبكة، يركّب أقراص، يقرا ذاكرة أي عملية، يعيد تشغيل الجهاز. الحاويات بتقسّم الصلاحيات دي لوحدات منفصلة اسمها قدرات (capabilities)، وكل وحدة بتفتح باب معين. الفكرة إنك تدي التطبيق القدرات اللي محتاجها بس، والباقي تقفله، فلو التطبيق اتخترق، اللي هيقدر يعمله محدود.",
      "خدها بسلسلة مفاتيح مبنى: بدل ما تدّي عامل النظافة المفتاح الرئيسي اللي يفتح كل الأبواب والمخازن والخزنة، تدّيه مفتاح غرفة النظافة بس. شغله زي ما هو، ولو المفتاح ضاع، اللي لاقاه مش هيقدر يدخل المكاتب.",
      "الأرقام: القدرات المتاحة 41، والممنوحة للتطبيق 14، فسطح الصلاحيات = 14 ÷ 41 = 34.1%، وده الرقم الأول على الشاشة. عدد القدرات الممنوحة 14، وده الرقم التاني. والمقارنة بجذر كامل = 100 − 34.1 = 65.9% أقل، وده الرقم التالت. جرّب تنزل الممنوح لـ 5 وشوف السطح بينزل لـ 12.2%.",
      "ليه ده يهمك بره الدرس؟ أخطر قدرة لوحدها هي SYS_ADMIN، لأنها بتفتح أبواب كتير في النواة، وإسقاطها لوحدها بيشيل أكبر خطر، وده الفرق بين تطبيق اتخترق وخد الجهاز كله، وتطبيق اتخترق وعمل ضرر محدود."
    ], why: "الخلاصة: الصلاحية الزيادة مش أمان زيادة، وكل قدرة ممنوحة هي باب مفتوح لازم يكون ليه سبب."},
    en: {p: [
      "The root user in Linux holds every privilege: change the network, mount disks, read the memory of any process, reboot the machine. Containers split those privileges into separate units called capabilities, and each unit opens one door. The idea is to give the application only the capabilities it needs and close the rest, so if the application is compromised, what the attacker can do is limited.",
      "Think of a building key ring: instead of handing the cleaner the master key that opens every office, store and safe, you hand him the cleaning room key only. His work is unchanged, and if the key is lost, whoever finds it cannot get into the offices.",
      "The numbers: 41 capabilities exist and 14 are granted to the application, so the privilege surface is 14 divided by 41, which is 34.1 percent, the first figure on the screen. Granted capabilities are 14, the second figure. Against full root that is 100 minus 34.1, so 65.9 percent less, the third figure. Cut the granted count to 5 and the surface falls to 12.2 percent.",
      "Why this matters outside the classroom: the most dangerous capability on its own is SYS_ADMIN, because it opens many doors into the kernel, and dropping it alone removes the largest risk. That is the difference between an application that was compromised and one that handed over the whole machine."
    ], why: "The takeaway: extra privilege is not extra safety, and every granted capability is an open door that needs a reason."}
  },
  eq: "surface = granted / total * 100",
  simp: {ar: "عدد القدرات الإجمالي يعتمد على إصدار النواة؛ الأرقام هنا نموذجية.", en: "The total capability count depends on kernel version; the numbers here are typical."},
  take: {ar: "إسقاط CAP_SYS_ADMIN وحده يزيل أكبر قدرة، لأنها تفتح معظم أبواب النواة.", en: "Dropping CAP_SYS_ADMIN alone removes the largest one, because it opens most kernel doors."},
  src: "Linux capabilities(7) manual; Docker documentation, runtime privilege and capabilities.",
  ctl: [{k:'tot', l:{ar:"إجمالي القدرات", en:"Total capabilities"}, min:20, max:60, step:1, def:41, u:""},{k:'gr', l:{ar:"الممنوحة", en:"Granted"}, min:1, max:41, step:1, def:14, u:""},{k:'adm', l:{ar:"منها SYS_ADMIN", en:"Including SYS_ADMIN"}, min:0, max:1, step:1, def:0, u:""}],
  calc: function(p){var s=100*p.gr/p.tot; return [{l:{ar:'سطح الصلاحيات',en:'Privilege surface'},v:VL.num(s,1),u:'%',n:s},
 {l:{ar:'قدرات ممنوحة',en:'Granted'},v:String(p.gr),u:'',n:p.gr},
 {l:{ar:'مقابل جذر كامل',en:'Versus full root'},v:VL.num(100-s,1),u:'% less',n:100-s}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'جذر كامل',en:'Full root'},v:p.tot,text:String(p.tot),color:g.P.d},
 {label:{ar:'حاوية مقيّدة',en:'Restricted container'},v:p.gr,text:String(p.gr),color:g.P.b}],{y:130,rowH:80,x:250,max:p.tot});
 g.caption({ar:'العدد ليس كل شيء: نوع القدرة أهم من كمّها',en:'count is not everything: which capability matters more than how many'});}
};

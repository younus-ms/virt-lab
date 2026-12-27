export default {
  id: 63, cat: 'g',
  t: {ar: "سقف كثافة الحاويات بالعناوين", en: "Pod density limited by IPs"},
  idea: {ar: "كل حاوية تأخذ عنوانًا. نطاق العناوين لكل عقدة يضع سقفًا صلبًا للكثافة، حتى لو بقيت ذاكرة ومعالج.", en: "Every pod takes an address. The per-node address range sets a hard density ceiling even with memory and CPU left."},
  plain: {
    ar: {p: [
      "في كوبرنيتس كل حاوية بتاخد عنوان شبكة خاص بيها، والعناوين دي بتتوزع على العقد من نطاق محدد مكتوب بصيغة اسمها CIDR، ودي طريقة كتابة حجم النطاق: رقم زي 24 معناه إن النطاق فيه 256 عنوان. جزء من العناوين محجوز للنظام، والباقي للحاويات. يعني ممكن العقدة يكون فيها ذاكرة ومعالج فاضيين، ومتقدرش تشغل حاوية زيادة لأن العناوين خلصت.",
      "خدها بأرقام الشقق في عمارة: كل شقة لازم يبقى ليها رقم. لو الأرقام المتاحة في العمارة خلصت، مش هتقدر تسكن حد تاني مهما كانت الشقق فاضية، لأن مفيش رقم تديلهوله.",
      "الأرقام: نطاق 24 معناه 256 عنوان، ناقص عنوانين محجوزين للشبكة نفسها = 254، ناقص 4 محجوزة = 250 عنوان متاح، وده الرقم الأول على الشاشة. سقف الذاكرة = 128 جيجابايت ÷ 512 ميجابايت = 256 حاوية، وده الرقم التاني. والسقف الفعلي هو الأقل بين الاتنين = 250 حاوية، وده الرقم التالت. جرّب تخلي النطاق 26 وشوف السقف بينزل لـ 58.",
      "ليه ده يهمك بره الدرس؟ ده عطل مشهور في العناقيد الكبيرة: العقدة بتقول إن فيها مساحة، والمجدول مش بيحط حاويات، والسبب نطاق عناوين صغير اتنسى وقت التخطيط."
    ], why: "الخلاصة: العناوين مورد زي الذاكرة بالظبط، والسقف الحقيقي هو الأضيق من الاتنين."},
    en: {p: [
      "In Kubernetes every container takes a network address of its own, and those addresses are handed to nodes from a fixed range written in a form called CIDR, which is a way of writing range size: a number like 24 means the range holds 256 addresses. Part of the addresses are reserved for the system and the rest go to containers. So a node can have free memory and processor and still not run one more container, because the addresses ran out.",
      "Think of flat numbers in a building: every flat needs a number. If the numbers available in the building run out you cannot house anyone else, however many flats stand empty, because there is no number to give them.",
      "The numbers: a 24 range means 256 addresses, minus two reserved for the network itself, so 254, minus 4 reserved, so 250 available, the first figure on the screen. The memory ceiling is 128 gigabytes divided by 512 megabytes, so 256 containers, the second figure. The real ceiling is the smaller of the two, so 250 containers, the third figure. Set the range to 26 and the ceiling falls to 58.",
      "Why this matters outside the classroom: this is a famous failure in large clusters. The node reports space, the scheduler places nothing, and the cause is a small address range forgotten at planning time."
    ], why: "The takeaway: addresses are a resource like memory, and the real ceiling is the tighter of the two."}
  },
  eq: "max = addresses - reserved",
  simp: {ar: "يفترض نطاقًا واحدًا لكل عقدة؛ التخصيص الديناميكي يغيّر الحساب.", en: "Assumes one range per node; dynamic allocation changes the maths."},
  take: {ar: "نطاق 24 يمنح 254 عنوانًا، وبعضها محجوز، فالسقف الحقيقي أقل.", en: "A /24 gives 254 addresses, some reserved, so the real ceiling is lower."},
  src: "Kubernetes documentation, pod CIDR allocation; CNI IPAM guides.",
  ctl: [{k:'pre', l:{ar:"بادئة النطاق", en:"CIDR prefix"}, min:22, max:28, step:1, def:24, u:""},{k:'res', l:{ar:"عناوين محجوزة", en:"Reserved addresses"}, min:0, max:30, step:1, def:4, u:""},{k:'mem', l:{ar:"ذاكرة العقدة GB", en:"Node memory GB"}, min:16, max:512, step:16, def:128, u:""},{k:'pm', l:{ar:"ذاكرة الحاوية MB", en:"Pod memory MB"}, min:64, max:4096, step:64, def:512, u:""}],
  calc: function(p){var ips=Math.pow(2,32-p.pre)-2-p.res, byMem=Math.floor(p.mem*1024/p.pm), cap=Math.min(ips,byMem);
 return [{l:{ar:'عناوين متاحة',en:'Addresses'},v:VL.num(ips,0),u:'',n:ips},
 {l:{ar:'سقف الذاكرة',en:'Memory ceiling'},v:VL.num(byMem,0),u:'pods',n:byMem},
 {l:{ar:'السقف الفعلي',en:'Real ceiling'},v:VL.num(cap,0),u:'pods',n:cap}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'سقف العناوين',en:'IP ceiling'},v:t[0].n,text:VL.num(t[0].n,0),color:g.P.a},
 {label:{ar:'سقف الذاكرة',en:'Memory ceiling'},v:t[1].n,text:VL.num(t[1].n,0),color:g.P.b}],{y:130,rowH:80,x:250,max:Math.max(t[0].n,t[1].n)});
 g.caption({ar:'الأقل هو ما يحدد الكثافة فعلًا',en:'the smaller one is what actually binds'});}
};

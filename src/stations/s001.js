export default {
  id: 1, cat: 'a',
  t: {ar: "نسبة الدمج: كم مضيفًا تحتاج فعلًا؟", en: "Consolidation ratio: how many hosts do you actually need?"},
  idea: {ar: "كل سيرفر يعمل عند استخدام منخفض يستهلك طاقة وتراخيص بلا فائدة. الدمج يجمع الأحمال على مضيفين أقل، والنسبة هي عدد الأحمال لكل مضيف.", en: "A server running at low utilisation still burns power and licences. Consolidation packs the same workloads onto fewer hosts; the ratio is workloads per host."},
  plain: {
    ar: {p: [
      "المحطة دي بتجاوب على سؤال واحد: عندك ستين سيرفر (السيرفر جهاز كمبيوتر كبير في غرفة الخدمات، شغال طول اليوم) وكل واحد منهم مستخدم 15% بس من قدرته، يعني معظم طاقته قاعد مش شغال. لو جمعت نفس الشغل على عدد أقل من السيرفرات، محتاج كام واحد فعلًا؟ العملية دي اسمها «الدمج»: تجميع الأحمال على مضيفين أقل بدل ما كل واحد يشتغل لوحده وهو نص فاضي. و«نسبة الدمج» رقم بسيط: كل سيرفر جديد شايل شغل كام سيرفر قديم.",
      "خدها بالمطبخ: ستين طبق صغير كل واحد محتاج ربع فرن، مش منطقي تشغّل ستين فرن عشان ربع فرن في كل واحد. بتجمع الأطباق في أفران أكبر لحد ما كل فرن يبقى مشغول 70% من سعته، وتسيب 30% فاضية عشان لو دخلت طلبات مفاجئة في نفس اللحظة. الـ 30% دي مش كرم، دي المكان اللي بيحميك من الزحمة.",
      "الأرقام اللي على الشاشة كلها بتطلع من نفس المعادلة. الشغل الحقيقي = 60 سيرفر × 15 ÷ 100 = 9 سيرفرات كاملة. الهدف بعد الدمج 70%، يعني السيرفر الواحد تشيل 70% من قدرتها، فبنقسم 9 ÷ 0.70 = 12.86. وبما إنك مش هتشتري كسر سيرفر، بنقرّب لفوق ونطلع 13 سيرفر. نسبة الدمج = 60 ÷ 13 = 4.6، يعني كل سيرفر جديد شايل شغل أربعة سيرفرات ونص قديمة. والتوفير = (1 − 13 ÷ 60) × 100 = 78.3%. حرّك شريط الاستخدام وشوف الرقم بيتحرك معاك.",
      "ليه ده يهمك بره الدرس؟ كل سيرفر زايد معناه كهرباء وتراخيص وصيانة ومكان في الغرفة، والفلوس دي بتتكرر كل شهر. وفي نفس الوقت كل سيرفر تقلّله لازم يبقى فيه هامش للحظة اللي كل الناس تشتغل فيها مع بعض."
    ], why: "الخلاصة العملية: التوفير حقيقي، بس الهدف 100% مش توفير أكتر، ده وعد إنك أول يوم زحمة هتقع."},
    en: {p: [
      "This station answers one question. You have sixty servers, and each one is used at about fifteen percent of its capacity, so most of its power sits idle. If you gather the same work onto fewer machines, how many machines do you really need? The operation is called consolidation: packing workloads onto fewer, fuller hosts instead of running each one alone and half empty. The consolidation ratio is a simple number: how many old servers worth of work each new host carries.",
      "Think of a hotel kitchen. Sixty small dishes each need a quarter of an oven, so running sixty ovens for a quarter oven each makes no sense. You batch the dishes into bigger ovens until each oven is busy at seventy percent of its capacity, and you leave thirty percent free for the moment a rush of orders lands at once. That thirty percent is not generosity, it is the room that keeps you standing when demand spikes.",
      "Every number on the screen comes from the same equation. The real work is 60 servers times 15 percent, divided by 100, which is 9 full servers. The target after consolidation is 70 percent, so each host carries 70 percent of a server load: 9 divided by 0.70 is 12.86. You cannot buy a fraction of a server, so we round up to 13. The consolidation ratio is 60 divided by 13, which is 4.6, meaning each new host carries the work of four and a half old servers. The saving is (1 minus 13 divided by 60) times 100, which is 78.3 percent. Move the utilisation slider and watch the number follow.",
      "Why this matters outside the classroom: every extra server costs electricity, licences, maintenance and floor space, and that bill repeats every month. At the same time, every server you remove has to keep enough headroom for the hour when everyone works at once."
    ], why: "The practical line: the saving is real, but a 100 percent target is not more saving, it is a promise that the first busy day takes you down."}
  },
  eq: "H = ceil(N * u / u_t)\nR = N / H\nsaving = (1 - H/N) * 100",
  simp: {ar: "يفترض أن كل سيرفر يحمل نفس الحمل وأن الأحمال قابلة للنقل بلا تغيير، ولا يحسب حدود الذاكرة ولا التوافر العالي ولا الاختلاف بين الأعباء.", en: "Assumes every server carries the same load and workloads move unchanged; memory limits, high availability and workload variance are ignored."},
  take: {ar: "ارفع الهدف قريبًا من 100% يمحو هامش الطوارئ؛ الهدف المعتاد بين 60% و80%.", en: "Pushing the target near 100% erases the emergency headroom; 60 to 80 percent is the usual target."},
  src: "VMware vSphere Resource Management, consolidation guidance; NIST SP 800-125 (virtualization security baseline).",
  ctl: [{k:'n', l:{ar:"عدد السيرفرات", en:"Servers"}, min:4, max:400, step:4, def:60, u:""},{k:'u', l:{ar:"الاستخدام الحالي لكل سيرفر %", en:"Current use per server %"}, min:5, max:95, step:5, def:15, u:""},{k:'ut', l:{ar:"الهدف بعد الدمج %", en:"Target after consolidation %"}, min:40, max:95, step:5, def:70, u:""}],
  calc: function(p){var need=p.n*p.u/100, H=Math.max(1,Math.ceil(need/(p.ut/100))), R=p.n/H, sv=(1-H/p.n)*100;
 return [{l:{ar:'مضيفون بعد الدمج',en:'Hosts after consolidation'},v:String(H),u:'',n:H},
         {l:{ar:'نسبة الدمج',en:'Consolidation ratio'},v:VL.num(R,1),u:': 1',n:R},
         {l:{ar:'توفير في الأجهزة',en:'Hardware saving'},v:VL.num(sv,1),u:'%',n:sv}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'سيرفرات قبل الدمج',en:'Servers before'},v:p.n,text:String(p.n),color:g.P.d},{label:{ar:'مضيفون بعد الدمج',en:'Hosts after'},v:t[0].n,text:String(t[0].n),color:g.P.b}],{y:120,rowH:74,x:250});
 g.big(VL.num(t[1].n,1)+' : 1',{ar:'نسبة الدمج',en:'consolidation ratio'},W/2,H-52,g.P.a);}
};

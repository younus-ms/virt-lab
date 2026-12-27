export default {
  id: 87, cat: 'i',
  t: {ar: "نظام ملفات للقراءة فقط", en: "Read-only root filesystem"},
  idea: {ar: "إذا كان جذر الحاوية للقراءة فقط، لا يمكن كتابة أداة خبيثة ولا تعديل ملف تنفيذي. ما يكتب يذهب إلى مسار معلن فقط.", en: "With a read-only root, malware cannot write and binaries cannot be changed. Writes go only to a declared path."},
  plain: {
    ar: {p: [
      "جذر الحاوية هو أعلى مجلد في نظام ملفاتها. لو خليته للقراءة فقط، التطبيق يقدر يقرا كل حاجة لكن ما يقدرش يكتب فيه. اللي بيكتب بيبقى في مسار معلن ومحدد، زي مجلد مؤقت أو مجلد بيانات. الفايدة إن أي أداة خبيثة بتدخل الحاوية مش هتلاقي مكان تثبت نفسها فيه، ومش هتقدر تعدل ملف تنفيذي موجود.",
      "خدها بلوحة إعلانات ورا زجاج: كل الناس تقدر تقرا، ومحدش يقدر يكتب عليها إلا اللي معاه مفتاح. لو حد دخل المكان بالغلط، مش هيقدر يعلّق ورقة، وأقصى حاجة يعملها إنه يقرا.",
      "الأرقام: 120 مسار في النظام، و2 بس مفتوحين للكتابة، فسطح الكتابة = 2 ÷ 120 = 1.7%، وده الرقم الأول على الشاشة. المسارات المفتوحة 2، وده الرقم التاني. والمغلقة = 118، وده الرقم التالت. جرّب ترفع المفتوح لـ 10 وشوف السطح بيطلع لـ 8.3%.",
      "ليه ده يهمك بره الدرس؟ الإعداد ده بيمنع فئة كاملة من الهجمات: الكتابة على القرص بعد الاختراق، وتحويل الحاوية لمكان يزرع فيه أدواته. وتكلفته سطور إعداد بسيطة."
    ], why: "الخلاصة: القراءة فقط بتقلل اللي يقدر المخترق يعمله، وكل مسار كتابة زيادة هو باب لازم يكون له سبب."},
    en: {p: [
      "The container root is the top folder of its filesystem. Make it read-only and the application can read everything but cannot write into it. Writes go only to a declared path, such as a temporary folder or a data folder. The benefit is that any malicious tool entering the container finds nowhere to install itself and cannot modify an existing executable.",
      "Think of a notice board behind glass: everyone can read and nobody can write except whoever holds the key. If someone enters the room by mistake he cannot pin a sheet, and the most he can do is read.",
      "The numbers: 120 paths on the system with only 2 writable gives a writable surface of 2 divided by 120, so 1.7 percent, the first figure on the screen. Open paths are 2, the second figure. Closed are 118, the third figure. Raise the open paths to 10 and the surface rises to 8.3 percent.",
      "Why this matters outside the classroom: this setting blocks a whole class of attacks, writing to disk after a breach and turning the container into a place to plant tools, and it costs a few lines of configuration."
    ], why: "The takeaway: read-only limits what an intruder can do, and every extra writable path is a door that needs a reason."}
  },
  eq: "writable = declared_mounts / total_paths * 100",
  simp: {ar: "يفترض أن المسارات القابلة للكتابة معلنة ومحدودة؛ مسار مؤقت واسع يلغي الفائدة.", en: "Assumes writable paths are declared and narrow; a wide temp path removes the benefit."},
  take: {ar: "هذا الإعداد يمنع فئة كاملة من الثغرات: الكتابة على القرص بعد الاختراق.", en: "This setting blocks a whole class of attacks: writing to disk after a breach."},
  src: "Kubernetes pod security standards; Docker documentation, read-only root filesystem.",
  ctl: [{k:'tp', l:{ar:"مسارات النظام", en:"System paths"}, min:10, max:500, step:10, def:120, u:""},{k:'wm', l:{ar:"مسارات قابلة للكتابة", en:"Writable paths"}, min:0, max:20, step:1, def:2, u:""}],
  calc: function(p){var pct=100*p.wm/p.tp; return [{l:{ar:'سطح الكتابة',en:'Writable surface'},v:VL.num(pct,1),u:'%',n:pct},
 {l:{ar:'مسارات مفتوحة',en:'Open paths'},v:String(p.wm),u:'',n:p.wm},
 {l:{ar:'مغلقة',en:'Closed'},v:String(p.tp-p.wm),u:'',n:p.tp-p.wm}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:Math.max(0,p.tp-p.wm),label:{ar:'للقراءة فقط',en:'Read only'},color:g.P.b,text:String(Math.max(0,p.tp-p.wm))},
 {v:p.wm,label:{ar:'قابل للكتابة',en:'Writable'},color:g.P.d,text:String(p.wm)}],{y:110,h:70});
 g.caption({ar:'الجزء الأحمر هو كل ما يمكن لمهاجم تعديله',en:'the red part is everything an attacker could modify'});}
};

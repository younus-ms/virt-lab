export default {
  id: 23, cat: 'c',
  t: {ar: "النسخ عند الكتابة وتضخيم الكتابة", en: "Copy on write and write amplification"},
  idea: {ar: "عند أول كتابة على كتلة مشتركة، ينسخ النظام الكتلة كلها إلى مكان جديد قبل تعديلها. الكتابة الصغيرة تكلّف كتلة كاملة.", en: "On the first write to a shared block the system copies the whole block aside before changing it. A small write costs a whole block."},
  plain: {
    ar: {p: [
      "القرص بيتعامل مع البيانات بوحدات اسمها كتل، والكتلة حجم ثابت، لو 64 كيلوبايت مش هتقدر تكتب فيها نص كيلو لوحدها. لما نظام التخزين محتاج يعدل كتلة مشتركة بين آلتين أو بين لقطة وأصلها، بيعمل حاجة اسمها نسخ عند الكتابة: بينسخ الكتلة كلها في مكان جديد ويعدل فيها. يعني كتابة 4 كيلوبايت ممكن تتحول لكتابة 64 كيلوبايت، والنسبة دي اسمها تضخيم الكتابة.",
      "خدها بدفتر مسطر: عايز تغير كلمة واحدة في صفحة. ممنوع تشطب على الصفحة الأصلية، فلازم تنسخ الصفحة كلها على ورقة جديدة وتغير الكلمة فيها. الكلمة اتغيرت، بس انت كتبت صفحة كاملة، ولو ده حصل كل شوية، الدفتر بيخلص بسرعة.",
      "الأرقام: الكتلة 64 كيلوبايت والكتابة 4 كيلوبايت، يعني تضخيم = 64 ÷ 4 = 16 مرة، وده الرقم الأول على الشاشة. البايتات المكتوبة فعلًا لكل بايت طلبته = 16 بايت، وده الرقم التاني. وأثر ده على العمر = 100 ÷ 16 = 6.3%، يعني الوسيط بيستحمل سُدس الكتابة اللي كنت فاكرها، وده الرقم التالت. جرّب تخلي الكتابة 64 وشوف التضخيم بيروح لـ 1.",
      "ليه ده يهمك بره الدرس؟ ده اللي بيفسر ليه قرص بيبقى سريع في الأول وبطيء بعد فترة، وليه عمر القرص الصلب بيتحسب بالكتابة الفعلية مش باللي البرنامج قاله."
    ], why: "الخلاصة: الكتابة الصغيرة على كتلة كبيرة بتدفع تمن الكتلة كلها، فالكتابة المجمعة بتوفر عمر وأداء."},
    en: {p: [
      "A disk deals with data in units called blocks, and a block has a fixed size: at 64 kilobytes you cannot write half a kilobyte on its own. When storage must change a block shared between two machines, or between a snapshot and its parent, it performs copy on write: it copies the whole block elsewhere and edits the copy. So a 4 kilobyte write can become a 64 kilobyte write, and that ratio is write amplification.",
      "Think of a ruled notebook: you want to change one word on a page. You may not scribble on the original, so you copy the whole page onto a new sheet and change the word there. The word changed, but you wrote a whole page, and if that happens often the notebook runs out fast.",
      "The numbers: block size 64 kilobytes and write size 4 kilobytes, so amplification is 64 divided by 4, which is 16 times, the first figure on the screen. Bytes actually written per byte requested is 16, the second figure. The effect on endurance is 100 divided by 16, so 6.3 percent: the medium takes a sixth of the writes you assumed, the third figure. Set the write size to 64 and amplification falls to 1.",
      "Why this matters outside the classroom: this explains why a disk is fast at first and slow later, and why flash endurance is counted in actual writes rather than the writes the program reported."
    ], why: "The takeaway: a small write on a large block pays for the whole block, so batching writes buys both speed and lifetime."}
  },
  eq: "amplification = block_size / write_size\nwritten = writes * block_size",
  simp: {ar: "يفترض أن كل كتابة تصادف كتلة جديدة؛ في الواقع الكتل المتجاورة تُجمع في كتابة واحدة.", en: "Assumes every write lands on a fresh block; adjacent blocks are actually coalesced."},
  take: {ar: "هذا هو سبب تفضيل الكتل الكبيرة للقراءة والصغيرة للكتابة، وسبب تدهور الأداء بعد اللقطات.", en: "This is why large blocks favour reads and hurt small writes, and why performance drops after snapshots."},
  src: "VMware KB 1015180, copy on write; overlayfs kernel documentation.",
  ctl: [{k:'bs', l:{ar:"حجم الكتلة KB", en:"Block size KB"}, min:4, max:1024, step:4, def:64, u:""},{k:'ws', l:{ar:"حجم الكتابة KB", en:"Write size KB"}, min:4, max:64, step:4, def:4, u:""}],
  calc: function(p){var a=p.bs/p.ws; return [{l:{ar:'تضخيم الكتابة',en:'Write amplification'},v:'x'+VL.num(a,1),u:'',n:a},
 {l:{ar:'بايت مكتوبة لكل بايت',en:'Bytes written per byte'},v:VL.num(a,1),u:'B',n:a},
 {l:{ar:'عمر الوسيط',en:'Media life factor'},v:VL.num(100/a,1),u:'%',n:100/a}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'الكتابة المطلوبة',en:'Requested write'},v:p.ws,text:p.ws+' KB',color:g.P.b},
 {label:{ar:'الكتابة الفعلية',en:'Actual write'},v:p.bs,text:p.bs+' KB',color:g.P.d}],{y:130,rowH:80,x:250,max:p.bs});
 g.caption({ar:'الفرق يذهب إلى الوسيط ويستهلك عمره',en:'the difference reaches the media and consumes its life'});}
};

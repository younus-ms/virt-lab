export default {
  id: 27, cat: 'c',
  t: {ar: "دمج الصفحات المتطابقة KSM", en: "Kernel same-page merging"},
  idea: {ar: "الآلات التي تعمل بنظام واحد تحتوي صفحات متطابقة كثيرة. KSM يبحث عنها ويجعلها تشير إلى نسخة واحدة حتى تُكتب إحداها.", en: "VMs running the same OS hold many identical pages. KSM finds them and points them at one copy until one side writes."},
  plain: {
    ar: {p: [
      "لما بتشغل عشرين آلة كلها ويندوز أو كلها نفس نسخة لينكس، بيبقى فيها كتير من الصفحات المتطابقة بالحرف: نفس كود البرنامج، نفس الملفات المشتركة. الصفحة أصغر وحدة ذاكرة بيشتغل عليها النظام. ميزة اسمها KSM بتمشي تدور على الصفحات المتطابقة دي وتخلي كل الآلات تشاور على نسخة واحدة في الذاكرة، لحد ما واحدة منهم تكتب فيها، فساعتها بتاخد نسخة خاصة بيها.",
      "خدها بكتالوج في مكتب: ستين موظف عندهم نفس الكتالوج. بدل ما كل واحد يحتفظ بنسخة على مكتبه، حط نسخة واحدة على الرف والكل يقرا منها. أول ما حد يحب يكتب ملاحظة على نسخته، لازم ياخد نسخة خاصة، ومن هنا تبدأ النسخ تتفرع.",
      "الأرقام: 60 آلة × 40000 صفحة مشتركة لكل آلة × 4 كيلوبايت = 9,375 ميجابايت، بس النسخة الواحدة بتتحسب مرة واحدة، فالتوفير = الحجم ده × (1 − 1 ÷ 60) = 9 جيجابايت، وده الرقم الأول على الشاشة. لكل آلة = 9 ÷ 60 × 1024 = 154 ميجابايت، وده الرقم التاني. ومن أصل 8 جيجابايت لكل آلة = 154 ÷ 8192 = 1.9%، وده الرقم التالت.",
      "ليه ده يهمك بره الدرس؟ المكسب بيبقى كبير في الأسطول المتجانس، وبيبقى قريب من الصفر لما كل آلة تشغل نظام وإصدار مختلف، وحتى في الحالة الحلوة الرقم مش كبير، فمتخططش على أساسه."
    ], why: "الخلاصة: KSM بيكسب من التشابه، فكل ما الأسطول يبقى متجانس أكتر، الذاكرة اللي بتوفرها أكبر."},
    en: {p: [
      "When you run twenty machines all on Windows or all on the same Linux release, they hold many pages that are identical character for character: the same program code, the same shared files. A page is the smallest block of memory the system manages. A feature called KSM walks through and finds those identical pages and makes every machine point at one copy in memory, until one of them writes to it, at which point that machine takes a private copy.",
      "Think of a catalogue in an office: sixty employees have the same catalogue. Instead of each keeping a copy on their desk, put one copy on the shelf and let everyone read from it. The moment someone wants to write a note on their copy, they must take a private one, and that is where copies start to branch.",
      "The numbers: 60 machines times 40000 shared pages each times 4 kilobytes is 9,375 megabytes, but the single copy is counted once, so the saving is that size times (1 minus 1 divided by 60), which is 9 gigabytes, the first figure on the screen. Per machine that is 9 divided by 60 times 1024, so 154 megabytes, the second figure. Out of 8 gigabytes per machine it is 154 divided by 8192, so 1.9 percent, the third figure.",
      "Why this matters outside the classroom: the gain is large across a uniform fleet and close to zero when every machine runs a different system and version, and even in the good case the number is modest, so do not plan on it."
    ], why: "The takeaway: KSM gains from similarity, so the more uniform your fleet the more memory it returns."}
  },
  eq: "saved = shared_pages * page_size * (copies - 1)",
  simp: {ar: "يفترض أن الصفحات تبقى متطابقة؛ كل كتابة تفكك المشاركة وتعيد الذاكرة.", en: "Assumes pages stay identical; every write breaks the sharing and gives memory back."},
  take: {ar: "المكسب الحقيقي في أسطول متجانس، ويقل كثيرًا مع أنظمة وإصدارات مختلفة.", en: "The gain is real in a homogeneous fleet and much smaller with mixed OS versions."},
  src: "Linux kernel documentation, KSM (kernel samepage merging); Red Hat KSM guidance.",
  ctl: [{k:'n', l:{ar:"عدد الآلات", en:"VMs"}, min:2, max:300, step:2, def:60, u:""},{k:'sh', l:{ar:"صفحات مشتركة لكل آلة", en:"Shared pages per VM"}, min:1000, max:200000, step:1000, def:40000, u:""},{k:'pg', l:{ar:"حجم الصفحة KB", en:"Page size KB"}, min:4, max:2048, step:4, def:4, u:""}],
  calc: function(p){var saved=p.n*p.sh*p.pg/1024/1024*(1-1/Math.max(2,p.n)); return [{l:{ar:'ذاكرة موفّرة',en:'Memory saved'},v:VL.num(saved,1),u:'GB',n:saved},
 {l:{ar:'لكل آلة',en:'Per VM'},v:VL.num(saved/p.n*1024,0),u:'MB',n:saved/p.n*1024},
 {l:{ar:'من ذاكرة 8 GB لكل آلة',en:'Of 8 GB per VM'},v:VL.num(saved/p.n/8*100,1),u:'%',n:saved/p.n/8*100}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'بدون دمج',en:'Without merging'},v:p.n*8,text:VL.num(p.n*8,0)+' GB',color:g.P.d},
 {label:{ar:'مع الدمج',en:'With merging'},v:p.n*8-t[0].n,text:VL.num(p.n*8-t[0].n,0)+' GB',color:g.P.b}],{y:130,rowH:80,x:250});
 g.caption({ar:'الوفر مشروط بتطابق الصفحات واستقرارها',en:'savings depend on pages matching and staying unchanged'});}
};

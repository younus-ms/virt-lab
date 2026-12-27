export default {
  id: 10, cat: 'a',
  t: {ar: "الترحيل الحي: النسخ المسبق", en: "Live migration: pre-copy"},
  idea: {ar: "الترحيل الحي ينسخ ذاكرة الآلة إلى مضيف آخر ثم يعيد تشغيلها. ما دامت الصفحات تتغير أسرع من النسخ، لا تنتهي العملية أبدًا.", en: "Live migration copies a VM memory to another host then restarts it there. While pages change faster than they copy, the process never finishes."},
  plain: {
    ar: {p: [
      "الترحيل الحي معناه إنك بتنقل آلة شغالة من سيرفر لسيرفر تاني من غير ما توقفها. الطريقة الأساسية اسمها النسخ المسبق: بتنقل ذاكرة الآلة كلها الأول، وفي نفس الوقت الآلة شغالة وبتغير صفحات في ذاكرتها. بعد الجولة الأولى بتنقل بس الصفحات اللي اتغيرت، وبعدها اللي اتغير من دول، لحد ما يفضل مقدار صغير خالص، ساعتها توقف الآلة لحظة قصيرة وتنقل الباقي وتشغلها في المكان الجديد.",
      "خدها بنقل شقة وأنت ساكن فيها: بتنقل الأثاث وفي نفس الوقت الناس عايشة بترتب وتوسخ تاني. طول ما بتعبي الكراتين أسرع من سرعة الفوضى الجديدة، هتخلص؛ لو الفوضى أسرع من التعبية، عمرك ما هتخلص ولازم توقف كل حاجة ساعة وتنقل الباقي مرة واحدة.",
      "الأرقام: سرعة الرابط 10 جيجابت في الثانية، والجيجابت مليار بت، وبما إن البايت 8 بت، الرابط بينقل 10 × 125 = 1250 ميجابايت في الثانية. الذاكرة 64 جيجابايت = 65536 ميجابايت. زمن الترحيل = 65536 ÷ (1250 − 400) = 77 ثانية، والطرح ده موجود لأن الصفحات المتغيرة بتتكتب أثناء النسخ، فالسرعة المفيدة هي الفرق. عدد الجولات = 5، لحد ما يفضل أقل من 256 ميجابايت. والتوقف = 400 × 0.5 ÷ 1250 × 1000 = 160 مللي ثانية، يعني التوقف بيساوي الصفحات اللي هتتغير في نص ثانية مقسومة على سرعة الرابط.",
      "ليه ده يهمك بره الدرس؟ كل صيانة أو ترقية في مركز بيانات محترم بتعمل بالطريقة دي عشان محدش يحس، ولو معدل التغيير قرب من سرعة الرابط، الترحيل ممكن ياخد ساعات أو ما يخلصش أصلًا."
    ], why: "الخلاصة: الترحيل بيكسب لما تكون سرعة النقل أكبر من سرعة التغيير، وده الرقم الوحيد اللي يستاهل تراقبه."},
    en: {p: [
      "Live migration means moving a running machine from one server to another without stopping it. The basic method is called pre-copy: you copy the whole memory of the machine first, while the machine keeps running and keeps changing pages in that memory. After the first round you copy only the pages that changed, then only what changed since, until what remains is very small, at which point you pause the machine briefly, copy the rest, and start it in the new place.",
      "Think of moving flat while still living in it: you pack furniture while the household keeps tidying and messing things up again. As long as you pack boxes faster than new mess appears, you finish; if the mess arrives faster than the packing, you never finish and you must stop everything for an hour and move the rest in one go.",
      "The numbers: the link runs at 10 gigabits per second, a gigabit being a billion bits, and since a byte is 8 bits the link moves 10 times 125, so 1250 megabytes per second. Memory is 64 gigabytes, which is 65536 megabytes. Migration time is 65536 divided by (1250 minus 400), which is 77 seconds, and the subtraction is there because changing pages are written while copying, so the useful speed is the difference. The copy rounds come to 5, until less than 256 megabytes remain. Downtime is 400 times 0.5 divided by 1250 times 1000, which is 160 milliseconds: the pages that change in half a second, divided by link speed.",
      "Why this matters outside the classroom: every maintenance window in a serious data centre runs this way so nobody notices, and if the rate of change approaches the link speed the migration can take hours or never finish at all."
    ], why: "The takeaway: migration wins when copying is faster than changing, and that is the only number worth watching."}
  },
  eq: "T = M / (B - D)   (B > D)\nn = ceil(log(target/M) / log(D/B))\ndowntime ~ dirty_at_switch / B",
  simp: {ar: "يفترض معدل تغيّر ثابتًا وحملًا لا يتغير أثناء النسخ؛ الواقع يتذبذب، ولهذا توجد مرحلة توقف نهائية.", en: "Assumes a constant dirty rate and unchanged workload during copy; reality fluctuates, hence the final stop-and-copy phase."},
  take: {ar: "إن كان معدل التغيير أكبر من سرعة الرابط فالترحيل لن يتقارب، ويلزم توقف كامل.", en: "If the dirty rate exceeds link speed, migration will not converge and a full stop is needed."},
  src: "VMware vSphere vMotion architecture; Clark et al., Live VM Migration, NSDI 2005.",
  ctl: [{k:'m', l:{ar:"ذاكرة الآلة GB", en:"VM memory GB"}, min:4, max:512, step:4, def:64, u:""},{k:'bw', l:{ar:"سرعة الرابط Gbps", en:"Link speed Gbps"}, min:1, max:100, step:1, def:10, u:""},{k:'d', l:{ar:"معدل تغيّر الصفحات MB/s", en:"Dirty rate MB/s"}, min:50, max:2000, step:50, def:400, u:""}],
  calc: function(p){var B=p.bw*125, M=p.m*1024, ok=B>p.d, T=ok?M/(B-p.d):Infinity, n=ok?Math.ceil(Math.log(256/M)/Math.log(p.d/B)):0, dt=ok?(p.d*0.5)/B*1000:Infinity;
 return [{l:{ar:'زمن الترحيل',en:'Migration time'},v:ok?VL.num(T,0):'never',u:ok?'s':'',n:T},
 {l:{ar:'جولات النسخ',en:'Copy rounds'},v:ok?String(n):'—',u:'',n:n},
 {l:{ar:'توقف الخدمة',en:'Downtime'},v:ok?VL.num(dt,0):'full stop',u:ok?'ms':'',n:dt}];},
  draw: function(g,p,t,W,H,lang){var B=p.bw*125, ok=B>p.d, M=p.m*1024, segs=[], left=M, i=0;
 while(ok&&i<6&&left>256){segs.push({v:left,color:i%2?g.P.a:g.P.b,text:'r'+(i+1)}); left=left*(p.d/B); i++;}
 if(!ok) segs=[{v:M,color:g.P.d,text:'no convergence'}];
 g.lanes([{name:{ar:'الصفحات المتبقية',en:'Pages remaining'},segs:segs}],{y:120,rowH:80,x:230});
 g.caption({ar:'كل جولة تنسخ ما تبقى؛ النجاح يعني أن المتبقي يتقلص',en:'each round copies what remains; success means the remainder shrinks'});}
};

export default {
  id: 20, cat: 'b',
  t: {ar: "تنازع الذاكرة المؤقتة", en: "Last level cache contention"},
  idea: {ar: "عندما يتجاوز مجموع عمل الآلات حجم الذاكرة المؤقتة الأخيرة، تبدأ كل آلة بإخراج بيانات الأخرى. نسبة الإخفاق تقترب من واحد.", en: "When the combined working sets exceed last level cache, machines evict each other data. The miss ratio approaches one."},
  plain: {
    ar: {p: [
      "المعالج عنده ذاكرة مؤقتة سريعة جدًا وقريبة منه اسمها الذاكرة المؤقتة الأخيرة، ووظيفتها إنها تحفظ البيانات اللي بتتستخدم حالًا عشان ماتروحش للذاكرة الرئيسية البطيئة في كل مرة. حجمها محدود، وكل آلة على المضيف عايزة مكان فيها. لو مجموع اللي كل الآلات شغالة عليه أكبر من حجمها، كل آلة بتطرد بيانات التانية، وكل قراءة تبقى مش موجودة، فتروح للذاكرة البطيئة.",
      "خدها بثلاجة مشتركة في شقة: كل ما تحط حاجات أكتر، كل واحد يطلع حاجة التاني عشان يلاقي مكان، والنتيجة إن محدش بيلاقي اللي عايزه في التلاجة، فالكل بينزل السوق. التلاجة شغالة تمام، بس مش كفاية للكل.",
      "الأرقام: مجموع حجم عمل الآلات 120 ميجابايت والذاكرة المؤقتة 64 ميجابايت. نسبة الإخفاق = أصغر قيمة بين 1 و(120 ÷ 64) = 1، يعني 100%، وده الرقم الأول على الشاشة. زمن الوصول الفعلي = 1 × 90 + 0 × 4 = 90 نانوثانية، وده الرقم التاني. مقابل لو كل الوصول كان إصابة = 90 ÷ 4 = 22.5 مرة أبطأ، وده الرقم التالت. جرّب تنزل حجم العمل لـ 32 وشوف الزمن بيرجع قريب من 4 نانوثانية.",
      "ليه ده يهمك بره الدرس؟ ده اللي بيفسر حالات كتير بيبقى فيها المعالج مستخدم 20% والجهاز بطيء: مفيش معالج ناقص، فيه ذاكرة مؤقتة بتتخانق عليها آلات أكتر من طاقتها."
    ], why: "الخلاصة: تقليل عدد الآلات على المضيف ممكن يسرّع كل واحدة أكتر من زيادة تردد المعالج."},
    en: {p: [
      "A processor has a very fast cache close to it called the last level cache, whose job is to keep data in use right now so it need not go to slow main memory every time. Its size is limited, and every machine on the host wants room in it. When the combined working sets of the machines exceed its size, each machine evicts the others data, every read misses, and the request goes to slow memory.",
      "Think of a shared fridge in a flat: the more people put in, the more each of them removes someone else food to make room, and the result is nobody finds what they want in the fridge, so everyone goes down to the shop. The fridge works perfectly, it is just not enough for everyone.",
      "The numbers: the combined working set is 120 megabytes and the cache is 64 megabytes. The miss ratio is the smaller of 1 and (120 divided by 64), which is 1, so 100 percent, the first figure on the screen. Effective latency is 1 times 90 plus 0 times 4, so 90 nanoseconds, the second figure. Against an all-hit path that is 90 divided by 4, so 22.5 times slower, the third figure. Drop the working set to 32 and watch the time fall back near 4 nanoseconds.",
      "Why this matters outside the classroom: this explains the many cases where the processor reads 20 percent busy and the machine still feels slow. Nothing is short of processor, the cache is being fought over by more machines than it can hold."
    ], why: "The takeaway: cutting the number of machines on a host can speed each of them up more than raising processor frequency."}
  },
  eq: "miss ~ min(1, working_set / LLC)\neffective_latency = hit * t_hit + miss * t_mem",
  simp: {ar: "نموذج خطي بسيط؛ الواقع يعتمد على أنماط الوصول وليس على الحجم وحده.", en: "A simple linear model; reality depends on access patterns, not size alone."},
  take: {ar: "تقليل عدد الآلات على المضيف قد يرفع الأداء أكثر من زيادة التردد.", en: "Fewer VMs per host can raise performance more than a higher clock."},
  src: "Intel SDM, cache organisation; VMware best practices on cache contention.",
  ctl: [{k:'ws', l:{ar:"حجم عمل الآلات MB", en:"Combined working set MB"}, min:4, max:512, step:4, def:120, u:""},{k:'llc', l:{ar:"حجم الذاكرة المؤقتة MB", en:"LLC size MB"}, min:8, max:256, step:8, def:64, u:""}],
  calc: function(p){var miss=Math.min(1,p.ws/p.llc), lat=miss*90+(1-miss)*4; return [{l:{ar:'نسبة الإخفاق',en:'Miss ratio'},v:VL.num(miss*100,0),u:'%',n:miss*100},
 {l:{ar:'زمن الوصول الفعلي',en:'Effective latency'},v:VL.num(lat,0),u:'ns',n:lat},
 {l:{ar:'مقابل إصابة كاملة',en:'Versus all-hit'},v:'x'+VL.num(lat/4,1),u:'',n:lat/4}];},
  draw: function(g,p,t,W,H,lang){var f=function(x){return Math.min(1,x/p.llc)*100;};
 g.plot(f,{xmin:4,xmax:512,ymin:0,ymax:100,mark:{x:p.ws,y:f(p.ws),label:VL.num(f(p.ws),0)+'%'},xlab:{ar:'حجم العمل MB',en:'working set MB'},ylab:{ar:'إخفاق %',en:'miss %'}});
 g.caption({ar:'عند تجاوز حجم الذاكرة المؤقتة يصبح الحمل كله ذاكرة',en:'past the cache size the whole workload becomes memory-bound'});}
};

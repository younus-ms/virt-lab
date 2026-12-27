export default {
  id: 14, cat: 'b',
  t: {ar: "زمن السرقة: عندما يسبقك المضيف", en: "Steal time: when the host runs someone else"},
  idea: {ar: "الآلة الافتراضية ترى نواة، لكن المضيف قد يعطيها لضيف آخر. الوقت الذي مرّ ولم تُمنح فيه المعالج هو زمن السرقة.", en: "The VM sees a core, but the host may lend it to another guest. Time that passed without being granted the CPU is steal time."},
  plain: {
    ar: {p: [
      "الآلة الوهمية بتفتكر إن ليها نواة معالج مخصوصة ليها، لكن الحقيقة إن النواة دي بيشاركها فيها آلات تانية على نفس المضيف. المضيف بيدّي كل آلة وقت معالج كل فترة قصيرة، ولو الضغط عالي ممكن ياخد وقت منك ويأخره. الوقت اللي عدى وانت طالب معالج ومحدش دّاه لك اسمه «زمن السرقة»، وهو الرقم اللي بيقيس الظلم ده بالضبط.",
      "خدها بمكتب مشترك في شركة: انت حاجز مكتب من 9 لـ 5، بس كل شوية حد تاني يقعد مكانك عشر دقايق. انت موجود في الشغل ثمان ساعات، بس منهم 57 دقيقة كنت واقف مش بتشتغل، والورق بتاعك مستني. المكتب مش عطلان، هو بس بيخدم حد تاني في اللحظة دي.",
      "الأرقام: في الثانية الواحدة طلبت 1000 مللي ثانية معالج، والمضيف دّاك 880. زمن السرقة = (1 − 880 ÷ 1000) × 100 = 12%، وده الرقم الأول على الشاشة. الوقت الضايع = 12% من الـ 1000 مللي ثانية = 120 مللي ثانية في كل ثانية، وده الرقم التاني. والحالة بتتحول لـ starved لما الرقم يعدي 10%، وده الرقم التالت. جرّب تنزل الممنوح لـ 700 وشوف الحالة بتتغير.",
      "ليه ده يهمك بره الدرس؟ زمن السرقة فوق 10% باستمرار معناه إن اللي بعته للعميل من سعة مش موجود، ومهما تحسّن في كودك مش هتلاقي نتيجة، لأن المشكلة في الطابور اللي انت واقف فيه مش في شغلك."
    ], why: "الخلاصة: زمن السرقة هو الفاتورة اللي بتدفعها لما تبيع أكتر من طاقة المضيف."},
    en: {p: [
      "A virtual machine believes it has a processor core of its own, but in truth that core is shared with other machines on the same host. The host hands each machine processor time every short interval, and under pressure it may take time away from you and give it to someone else. Time that passed while you asked for the processor and were not given it is called steal time, and it measures that unfairness exactly.",
      "Think of a shared desk in an office: you have booked it from nine to five, but every so often someone else sits there for ten minutes. You were at work for eight hours, yet fifty-seven minutes of them you stood waiting with your papers untouched. The desk is not broken, it is simply serving someone else at that moment.",
      "The numbers: in one second you asked for 1000 milliseconds of processor and the host gave you 880. Steal time is (1 minus 880 divided by 1000) times 100, which is 12 percent, the first figure on the screen. Time lost is 12 percent of 1000 milliseconds, so 120 milliseconds in every second, the second figure. The state flips to starved once the figure passes 10 percent, the third figure. Drop the granted time to 700 and watch the state change.",
      "Why this matters outside the classroom: sustained steal time above 10 percent means the capacity you sold a customer does not exist, and no amount of code tuning will help, because the problem is the queue you are standing in, not your work."
    ], why: "The takeaway: steal time is the bill that arrives when you sell more host capacity than you own."}
  },
  eq: "steal = 100 * (1 - granted / requested)",
  simp: {ar: "نسبة المنح قيمة قابلة للضبط، بينما في الواقع يحسبها نظام الضيف من عدّاد المعالج.", en: "The granted share is adjustable here, while a real guest computes it from CPU counters."},
  take: {ar: "زمن سرقة مستمر فوق 10% يعني أن النسبة المعلنة أكبر من قدرة المضيف.", en: "Sustained steal above 10 percent means the advertised ratio exceeds host capacity."},
  src: "Linux kernel documentation, steal time accounting (steal_time in /proc/stat).",
  ctl: [{k:'rq', l:{ar:"الوقت المطلوب ms", en:"Requested ms"}, min:100, max:1000, step:10, def:1000, u:""},{k:'gr', l:{ar:"الوقت الممنوح ms", en:"Granted ms"}, min:100, max:1000, step:10, def:880, u:""}],
  calc: function(p){var s=Math.max(0,100*(1-p.gr/p.rq)); return [{l:{ar:'زمن السرقة',en:'Steal time'},v:VL.num(s,1),u:'%',n:s},
 {l:{ar:'وقت ضائع لكل ثانية',en:'Lost per second'},v:VL.num(1000*s/100,0),u:'ms',n:1000*s/100},
 {l:{ar:'الحالة',en:'State'},v:s>10?'starved':'ok',u:'',n:s}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.gr,label:{ar:'وقت ممنوح',en:'Granted'},color:g.P.b,text:String(p.gr)},
 {v:Math.max(0,p.rq-p.gr),label:{ar:'وقت مسروق',en:'Stolen'},color:g.P.d,text:String(Math.max(0,p.rq-p.gr))}],{y:110,h:70});
 g.big(VL.num(t[0].n,1)+'%',{ar:'من الزمن المطلوب',en:'of requested time'},W/2,H-56,g.P.d);}
};

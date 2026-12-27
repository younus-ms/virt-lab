export default {
  id: 19, cat: 'b',
  t: {ar: "حصة المعالج في cgroups", en: "CPU quota in cgroups"},
  idea: {ar: "في cgroups الإصدار الثاني تحدد الحصة بمقدار زمن مسموح داخل دورة ثابتة. الحصة مقسومة على الدورة تساوي عدد الأنوية الفعلية للحاوية.", en: "In cgroups v2 a quota is time allowed inside a fixed period. Quota divided by period is the container effective core count."},
  plain: {
    ar: {p: [
      "الحاوية مش آلة كاملة، هي عمليات على نظام التشغيل نفسه، ولو سبناها من غير حد، حاوية واحدة تقدر تاكل كل المعالج. عشان كده لينكس عنده ميزة اسمها cgroups، وهي اللي بتحدد لكل حاوية نصيبها. الطريقة في الإصدار التاني: بتقول للحاوية انت مسموح لك تشتغل كام ميكروثانية في كل دورة مدتها كام ميكروثانية، والدورة هنا زي العدّاد اللي بيفصل بين فترات الحساب. الحصة مقسومة على الدورة = عدد الأنوية الفعلية.",
      "خدها بباقة الموبايل: عندك 50 دقيقة مسموح تتكلم في كل ساعة. طول ما مكالماتك أقل من كده، مفيش مشكلة، ولو عايز تتكلم ساعتين متواصلين مش هينفع، والخط بيقطعك لحد الساعة الجديدة. الحصة مش منع دائم، هي حد بيتجدد.",
      "الأرقام: الحصة 50000 ميكروثانية في دورة 100000 ميكروثانية، يعني 50000 ÷ 100000 = 0.5 نواة فعلية، وده الرقم الأول على الشاشة. الطلب الحقيقي للبرنامج 2 نوايا، وده الرقم التاني. الفايض اللي بيتخنق = 2 − 0.5 = 1.5 نواة، وده الرقم التالت، يعني الحاوية بتطلب أربع أضعاف اللي مسموح لها. جرّب ترفع الحصة لـ 200000 هتلاقي الأنوية الفعلية 2 والفايض صفر.",
      "ليه ده يهمك بره الدرس؟ نفس الحاوية بتشتغل ممتاز في التست وبتبقى بطيئة في الإنتاج، والسبب في أغلب الوقت إن حد حدد لها حصة صغيرة ونسيها، والبرنامج نفسه سليم."
    ], why: "الخلاصة: الحصة مش سرعة، هي حد أقصى بيتجدد كل دورة، والفرق بينها وبين الطلب بيتحول لزمن استجابة."},
    en: {p: [
      "A container is not a full machine, it is processes on the same operating system, and left without a limit one container can eat the whole processor. That is why Linux has a feature called cgroups, which sets each container share. In version two the way is to tell the container how many microseconds it may run inside a period of a given number of microseconds, the period being the counter that separates blocks of computation. Quota divided by period is the container effective core count.",
      "Think of a phone plan: fifty minutes allowed in every hour. While your calls stay under that, nothing happens; if you want to talk for two hours straight, you cannot, the line cuts you off until the next hour. The quota is not a permanent ban, it is a limit that renews.",
      "The numbers: the quota is 50000 microseconds in a period of 100000 microseconds, so 50000 divided by 100000 is 0.5 of a core, the first figure on the screen. The program actually wants 2 cores, the second figure. The excess that gets throttled is 2 minus 0.5, so 1.5 cores, the third figure: the container asks for four times what it is allowed. Raise the quota to 200000 and you get 2 effective cores with no excess.",
      "Why this matters outside the classroom: the same container runs perfectly in testing and slowly in production, and most of the time someone set a small quota and forgot it while the program itself is fine."
    ], why: "The takeaway: a quota is not a speed, it is a ceiling that renews every period, and the gap to demand becomes response time."}
  },
  eq: "cores = quota_us / period_us\nthrottled = max(0, demand - cores)",
  simp: {ar: "يفترض أن الحاوية تطلب الحمل باستمرار؛ في الواقع تُخنق فقط عند تجاوز الحصة داخل الدورة.", en: "Assumes the container demands load continuously; in reality it is throttled only when it exceeds quota within a period."},
  take: {ar: "حصة 50000 في دورة 100000 تعني نصف نواة، وهذا يظهر في زمن الاستجابة تحت الحمل.", en: "A 50000 quota in a 100000 period means half a core, and that shows in latency under load."},
  src: "Linux kernel documentation, Control Group v2, cpu.max.",
  ctl: [{k:'q', l:{ar:"الحصة ميكروثانية", en:"Quota us"}, min:10000, max:400000, step:5000, def:50000, u:""},{k:'pr', l:{ar:"الدورة ميكروثانية", en:"Period us"}, min:10000, max:1000000, step:10000, def:100000, u:""},{k:'d', l:{ar:"الطلب أنوية", en:"Demand in cores"}, min:0.5, max:16, step:0.5, def:2, u:""}],
  calc: function(p){var c=p.q/p.pr, th=Math.max(0,p.d-c), pct=Math.min(100,100*p.d/c); return [{l:{ar:'أنوية فعلية',en:'Effective cores'},v:VL.num(c,2),u:'',n:c},
 {l:{ar:'الطلب بالأنوية',en:'Demand'},v:VL.num(p.d,1),u:'',n:p.d},
 {l:{ar:'فائض يُخنق',en:'Throttled excess'},v:VL.num(th,2),u:'cores',n:th}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'الحصة المتاحة',en:'Allowed'},v:t[0].n,text:VL.num(t[0].n,2),color:g.P.b},
 {label:{ar:'الطلب',en:'Demand'},v:p.d,text:VL.num(p.d,2),color:g.P.a},
 {label:{ar:'المخنوق',en:'Throttled'},v:t[2].n,text:VL.num(t[2].n,2),color:g.P.d}],{y:120,rowH:66,x:250});
 g.caption({ar:'التخنق يحدث داخل كل دورة، لا مرة واحدة في العمر',en:'throttling happens inside every period, not once'});}
};

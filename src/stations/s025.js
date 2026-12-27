export default {
  id: 25, cat: 'c',
  t: {ar: "قانون ليتل للتخزين", en: "Little law for storage"},
  idea: {ar: "عدد الطلبات الموجودة في النظام يساوي معدل وصولها مضروبًا في الزمن الذي تقضيه. قاعدة تحوّل بين الرقم الذي تراه والزمن الذي تشعر به.", en: "The number of requests inside a system equals arrival rate times time spent. It converts the number you measure into the delay you feel."},
  plain: {
    ar: {p: [
      "قانون ليتل قاعدة بسيطة وبتنفع كتير: عدد الطلبات الموجودة جوّه النظام في أي لحظة = عدد الطلبات اللي بتوصل في الثانية × الوقت اللي كل طلب بيقضيه جوّه. الطلب هنا ممكن يكون رسالة لموقع أو عملية قراءة من قرص. الرقم اللي بتقيسه في لوحة المتابعة عادة بيبقى عدد الطلبات اللي جوّه، والرقم اللي المستخدم بيحسه هو الوقت، والقاعدة دي بتحول بينهم.",
      "خدها بأتوبيس في خط طويل: عدد الركاب اللي جوّه في أي لحظة = عدد اللي بيركبوا في الدقيقة × مدة الرحلة. لو الرحلة ساعة وكل دقيقة بيركب واحد، يبقى جوّه 60 راكب طول الوقت. عايز تعرف الأتوبيس مزحوم ولا لأ؟ متعدش اللي بيركبوا، عدّ اللي قاعدين.",
      "الأرقام: معدل الوصول 5000 طلب في الثانية، والزمن 2 مللي ثانية = 0.002 ثانية. عدد الطلبات جوّه = 5000 × 0.002 = 10 طلبات، وده الرقم الأول على الشاشة. الرقمين التانيين هما نفس المدخلين اللي استخدمتهم، مكتوبين عشان تقارن. جرّب ترفع الزمن لـ 10 مللي ثانية من غير ما تلمس المعدل: يبقى 50 طلب جوّه، والضغط على السيرفر بيبقى خمس أضعاف من غير ما يزيد عدد الزباين.",
      "ليه ده يهمك بره الدرس؟ ده الرقم اللي بيشرح إيه اللي بيحصل في الازدحام: عدد الزباين ما اتغيرش، بس كل واحد بقى يقعد أطول، فالمكان مليان والخدمة بتتدهور. وده كمان أساس حساب حجم الكاش وعدد العمال اللي محتاجهم."
    ], why: "الخلاصة: عدد الطلبات جوّه = المعدل × الزمن، فلو عايز تقلل الازدحام قلل الزمن أو قلل المعدل، مفيش حل تالت."},
    en: {p: [
      "Little law is a simple rule that goes a long way: the number of requests inside a system at any moment equals the number arriving per second times the time each one spends inside. A request here may be a message to a website or a read from a disk. The figure you see on a dashboard is usually how many are inside, the figure the user feels is the time, and this rule converts between them.",
      "Think of a bus on a long route: the passengers on board at any moment equal those boarding per minute times the journey length. An hour-long trip boarding one a minute means sixty on board all the time. Want to know if the bus is crowded? Do not count who boards, count who is sitting.",
      "The numbers: arrival rate 5000 requests per second and latency 2 milliseconds, so 0.002 seconds. Requests in flight is 5000 times 0.002, which is 10, the first figure on the screen. The other two figures are the inputs you used, shown so you can compare. Raise latency to 10 milliseconds without touching the rate and you get 50 in flight: five times the pressure on the server with no extra customers.",
      "Why this matters outside the classroom: this is the number that explains congestion. The customers did not increase, each one simply stays longer, so the room fills and service degrades. It is also the basis for sizing caches and staff."
    ], why: "The takeaway: requests in flight equals rate times time, so to cut congestion cut the time or cut the rate. There is no third option."},
  },
  eq: "L = lambda * W",
  simp: {ar: "يفترض نظامًا مستقرًا في حالة توازن؛ لا يصلح لحظات الانفجار.", en: "Assumes a steady system in equilibrium; it does not hold during bursts."},
  take: {ar: "عند 5000 عملية في الثانية وزمن 2 مللي ثانية، يوجد دائمًا عشرة طلبات داخل النظام.", en: "At 5000 operations per second and 2 ms latency, ten requests are always inside the system."},
  src: "Little, A proof for the queuing formula, Operations Research 1961.",
  ctl: [{k:'lr', l:{ar:"معدل الوصول عملية/ث", en:"Arrival rate per second"}, min:100, max:50000, step:100, def:5000, u:""},{k:'w', l:{ar:"زمن الاستجابة ms", en:"Latency ms"}, min:0.2, max:50, step:0.2, def:2, u:""}],
  calc: function(p){var L=p.lr*p.w/1000; return [{l:{ar:'طلبات داخل النظام',en:'Requests in flight'},v:VL.num(L,1),u:'',n:L},
 {l:{ar:'معدل الوصول',en:'Arrival rate'},v:VL.num(p.lr,0),u:'/s',n:p.lr},
 {l:{ar:'الزمن',en:'Latency'},v:VL.num(p.w,1),u:'ms',n:p.w}];},
  draw: function(g,p,t,W,H,lang){var f=function(x){return x*p.w/1000;};
 g.plot(f,{xmin:100,xmax:50000,ymin:0,ymax:Math.max(10,t[0].n*1.3),mark:{x:p.lr,y:f(p.lr),label:VL.num(f(p.lr),1)},xlab:{ar:'معدل الوصول في الثانية',en:'arrivals per second'},ylab:{ar:'طلبات في النظام',en:'in flight'}});
 g.caption({ar:'العلاقة خطية: ضعف الوصول يعني ضعف الطلبات المنتظرة',en:'linear: double the arrivals, double the requests waiting'});}
};

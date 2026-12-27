export default {
  id: 61, cat: 'g',
  t: {ar: "حشو الحاويات في العقدة", en: "Bin-packing pods onto a node"},
  idea: {ar: "المجدول يضع الحاوية حيث يتسع مجموع طلباتها. الكثافة هي عدد الحاويات التي يتسع لها ما تبقى بعد الطلبات، لا حجم العقدة الخام.", en: "The scheduler places a pod where its requests fit. Density is how many pods the remaining capacity holds, not the raw node size."},
  plain: {
    ar: {p: [
      "المجدول هو البرنامج اللي بيقرر الحاوية تروح على أي عقدة، والعقدة هي السيرفر الواحد في العنقود. الحاوية بتطلب مقدار من المعالج، والمجدول بيحسب المتاح في العقدة بعد ما يخصم اللي محجوز للنظام، ويقسمه على طلب الحاوية، فالنتيجة هي عدد الحاويات اللي العقدة تقدر تشيلها. الكثافة دي هي رقم الحشو، مش حجم العقدة الخام.",
      "خدها بعربية توصيل: العربية مكتوب إنها 30 متر مكعب، بس فيه رفوف ثابتة بتاخد مكان أول، والباقي بيتقسم على الصناديق. عدد الصناديق اللي تدخل يعتمد على حجم الصندوق والمساحة الفاضية بعد الرفوف، مش على حجم العربية المكتوب.",
      "الأرقام: 32 نواة ناقص 2 محجوزة للنظام = 30 نواة قابلة للتخصيص، وده الرقم التاني على الشاشة. كل حاوية بتطلب نص نواة، فعدد الحاويات = 30 ÷ 0.5 = 60 حاوية، وده الرقم الأول. والغير مستخدم = 30 − (60 × 0.5) = صفر، وده الرقم التالت. جرّب تحط الطلب 0.7: يبقى 42 حاوية و0.6 نواة عاطلة.",
      "ليه ده يهمك بره الدرس؟ لو حطيت طلبات صغيرة أوي عشان تحشر حاويات أكتر، الحاويات هتشتغل فوق طاقتها الحقيقية، وأول ضغط هيبدأ الطرد والقتل، والفرق بين رقمك ورقم الواقع هو الطلب اللي كتبته."
    ], why: "الخلاصة: الكثافة بتطلع من المتاح بعد الحجز مقسوم على الطلب، والطلب الصغير الزيادة بيكذب على المجدول."},
    en: {p: [
      "The scheduler is the program that decides which node a container lands on, a node being one server in the cluster. A container requests an amount of processor, and the scheduler works out what is available on the node after subtracting what is reserved for the system, then divides it by the container request, and the result is how many containers the node holds. That density is a packing figure, not the raw size of the node.",
      "Think of a delivery van: it says 30 cubic metres, but fixed shelving takes room first and the rest is divided among boxes. How many boxes fit depends on box size and the space left after the shelves, not on the size printed on the van.",
      "The numbers: 32 cores minus 2 reserved for the system gives 30 allocatable cores, the second figure on the screen. Each container requests half a core, so containers per node is 30 divided by 0.5, which is 60, the first figure. Unused is 30 minus (60 times 0.5), which is zero, the third figure. Set the request to 0.7 and you get 42 containers with 0.6 cores idle.",
      "Why this matters outside the classroom: if you set requests very small to cram in more containers, they will run above their real needs, and the first pressure starts eviction and killing, and the gap between your number and reality is the request you wrote."
    ], why: "The takeaway: density is available capacity after reservation divided by the request, and an artificially small request lies to the scheduler."},
  },
  eq: "n = floor(allocatable_cpu / request_cpu)",
  simp: {ar: "يفترض أن كل الحاويات تطلب المقدار نفسه؛ في الواقع تختلف الطلبات فتصبح المسألة حشوًا ثنائي الأبعاد.", en: "Assumes every pod requests the same amount; real pods differ, making it a two-dimensional packing problem."},
  take: {ar: "طلب صغير جدًا يرفع الكثافة لكنه يخفي الاستهلاك الحقيقي ويسبب قتلًا مفاجئًا.", en: "A tiny request raises density but hides real usage and causes sudden kills."},
  src: "Kubernetes documentation, node allocatable and pod requests.",
  ctl: [{k:'cpu', l:{ar:"أنوية العقدة", en:"Node cores"}, min:2, max:128, step:1, def:32, u:""},{k:'res', l:{ar:"محجوز للنظام أنوية", en:"System reserved cores"}, min:0, max:16, step:0.5, def:2, u:""},{k:'req', l:{ar:"طلب الحاوية أنوية", en:"Pod request cores"}, min:0.1, max:8, step:0.1, def:0.5, u:""}],
  calc: function(p){var a=Math.max(0,p.cpu-p.res), n=Math.floor(a/p.req), waste=a-n*p.req; return [{l:{ar:'حاويات على العقدة',en:'Pods per node'},v:String(n),u:'',n:n},
 {l:{ar:'قابل للتخصيص',en:'Allocatable'},v:VL.num(a,1),u:'cores',n:a},
 {l:{ar:'غير مستخدم',en:'Unused'},v:VL.num(waste,2),u:'cores',n:waste}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:t[1].n,label:{ar:'مستخدم بالطلبات',en:'Used by requests'},color:g.P.b,text:VL.num(t[1].n,1)},
 {v:t[2].n,label:{ar:'متبقٍ لا يكفي',en:'Left, too small'},color:g.P.c,text:VL.num(t[2].n,2)},
 {v:p.res,label:{ar:'محجوز للنظام',en:'System reserved'},color:g.P.d,text:VL.num(p.res,1)}],{y:110,h:70});
 g.big(String(t[0].n),{ar:'حاوية على العقدة',en:'pods on this node'},W/2,H-56,g.P.b);}
};

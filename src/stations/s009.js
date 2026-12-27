export default {
  id: 9, cat: 'a',
  t: {ar: "الإدخال والإخراج: virtio مقابل المحاكاة الكاملة", en: "I/O: virtio versus full emulation"},
  idea: {ar: "مع بطاقة محاكاة كاملة، كل عملية إدخال وإخراج تمر بدورة كاملة في الهايبرفايزور. مع virtio يضع الضيف الطلب في حلقة مشتركة ويُخطر المضيف مرة واحدة.", en: "With a fully emulated NIC every I/O runs a full hypervisor cycle. With virtio the guest places the request in a shared ring and signals the host once."},
  plain: {
    ar: {p: [
      "الآلة الوهمية عايزة تقرا وتكتب على القرص والشبكة، ودي عمليات اسمها الإدخال والإخراج. فيه طريقتين. الطريقة القديمة، المحاكاة الكاملة، بتخلي كل عملية تعدي على الهايبرفايزر كأنه بيقلد الجهاز بالكامل: الضيف يطلب، الهايبرفايزر ينفذ، يرجع له الرد، وده بيتكرر لكل عملية. الطريقة الحديثة، virtio، بتخلي الضيف يكتب طلباته في قايمة مشتركة في الذاكرة ويقرع الجرس للمضيف مرة واحدة، والمضيف يقرا القايمة كلها وينفذها.",
      "خدها بأوردر المطعم: في الطريقة القديمة كل صنف تروح للمطبخ تسأل عنه لوحده وترجع تستنى الرد. في طريقة virtio بتكتب الورقة كلها مرة واحدة وتسلمها وتكمل شغلك، والمطبخ ينادي عليك لما يخلص. نفس الأكل، بس اللف والدوران قل.",
      "الأرقام: الشاشة بتحول الثمن للميكروثانية لعدد عمليات في الثانية، لأن الثانية فيها مليون ميكروثانية. المحاكاة الكاملة: 1,000,000 ÷ 7 = 142,857 عملية في الثانية. مع virtio: 1,000,000 ÷ 1.4 = 714,286 عملية في الثانية. المضاعف = 714,286 ÷ 142,857 = 5، يعني خمس أضعاف. جرّب تحط ثمن virtio 3.5 هتلاقي المضاعف نزل لـ 2، لأن كل ما المسافة بين الثمنين تقل، المكسب يقل.",
      "ليه ده يهمك بره الدرس؟ في الشغل الحقيقي القرص والشبكة هما اللي بيحدوا سرعة أي حاجة، ومش نادر إن السيرفر يبقى فاضي من المعالج وبطيء في الرد على الناس، والسبب إن كل طلب صغير بيعدي على دورة كاملة."
    ], why: "الخلاصة: virtio مش سرعة سحرية، هو تقليل لعدد المرات اللي الضيف بيخرج فيها للسؤال."},
    en: {p: [
      "A virtual machine wants to read and write to disk and network, and these are called input and output operations. There are two ways. The older way, full emulation, sends every operation through the hypervisor as if it were imitating the whole device: the guest asks, the hypervisor performs, the answer comes back, repeated for every operation. The newer way, virtio, lets the guest write its requests into a shared list in memory and ring a bell for the host once, and the host reads the whole list and carries it out.",
      "Think of ordering food. In the old way you walk to the kitchen for each dish separately and come back to wait for the answer. With virtio you write the whole order on one slip, hand it over and get on with your work, and the kitchen calls you when it is ready. Same food, far less walking.",
      "The numbers: the screen turns the cost in microseconds into operations per second, because a second holds one million microseconds. Full emulation: 1,000,000 divided by 7 is 142,857 operations per second. With virtio: 1,000,000 divided by 1.4 is 714,286 operations per second. The multiplier is 714,286 divided by 142,857, which is 5, so five times as many. Set the virtio cost to 3.5 and the multiplier drops to 2, because the smaller the gap between the two costs, the smaller the gain.",
      "Why this matters outside the classroom: in real work, disk and network are what limit anything. It is common for a server to sit idle on processor while answering people slowly, and the cause is that every small request takes a full round trip."
    ], why: "The takeaway: virtio is not magic speed, it is fewer trips out of the guest to ask."}
  },
  eq: "IOPS = 10^6 / cost_us\ncost_virtio << cost_emulated",
  simp: {ar: "ثمن العملية قيمة توضيحية؛ لا يحسب الرسم تشبع الشبكة ولا حجم الحزمة.", en: "The per-operation cost is illustrative; link saturation and packet size are not modelled."},
  take: {ar: "virtio يخفض عدد مرات الخروج من الضيف، وهذا هو المصدر الحقيقي للفرق.", en: "virtio cuts the number of guest exits, and that is the real source of the gap."},
  src: "Linux kernel documentation, virtio; Rusty Russell, virtio: towards a de-facto standard for virtual I/O devices.",
  ctl: [{k:'ce', l:{ar:"ثمن الإدخال المحاكى ميكروثانية", en:"Emulated cost, us"}, min:2, max:20, step:0.5, def:7, u:""},{k:'cv', l:{ar:"ثمن virtio ميكروثانية", en:"virtio cost, us"}, min:0.3, max:5, step:0.1, def:1.4, u:""}],
  calc: function(p){var a=1e6/p.ce, b=1e6/p.cv; return [{l:{ar:'IOPS بالمحاكاة',en:'IOPS emulated'},v:VL.num(a,0),u:'',n:a},
 {l:{ar:'IOPS مع virtio',en:'IOPS with virtio'},v:VL.num(b,0),u:'',n:b},
 {l:{ar:'مضاعف الأداء',en:'Speedup'},v:VL.num(b/a,1),u:'x',n:b/a}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'محاكاة كاملة',en:'Full emulation'},v:t[0].n,text:VL.num(t[0].n,0),color:g.P.d},
 {label:{ar:'virtio',en:'virtio'},v:t[1].n,text:VL.num(t[1].n,0),color:g.P.b}],{y:130,rowH:80,x:250});
 g.caption({ar:'سقف النواة الواحدة، بلا احتساب الشبكة',en:'single-core ceiling, network excluded'});}
};

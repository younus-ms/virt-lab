export default {
  id: 92, cat: 'j',
  t: {ar: "الاستخدام يحدد التكلفة", en: "Utilisation drives cost"},
  idea: {ar: "السيرفر الفارغ يستهلك طاقة ومساحة وترخيصًا. رفع الاستخدام يخفض التكلفة لكل وحدة عمل بلا شراء عتاد.", en: "An idle server still consumes power, space and a licence. Raising utilisation cuts cost per unit of work without buying hardware."},
  plain: {
    ar: {p: [
      "السيرفر الفاضي بيسحب كهربا ومساحة وترخيص زي السيرفر المشغول، فلو بيخدم 15% من طاقته، انت بتدفع تمن 100% وتاخد 15%. التكلفة لكل وحدة عمل = التكلفة الشهرية ÷ (السعة × نسبة الاستخدام)، وكل ما ترفع الاستخدام، التكلفة لكل وحدة بتنزل من غير ما تشتري عتاد جديد.",
      "خدها بعربية نقل بتسافر نص فاضية: البنزين والسواق والطريق نفس التكلفة، بس الشيلة أقل، فتكلفة الطن الواحد بتطلع غالية. لو ملاّت العربية، نفس الرحلة بتبقى أرخص لكل طن.",
      "الأرقام: 1000 وحدة سعة × 15% = 150 وحدة مخدومة، وده الرقم الأول على الشاشة. التكلفة لكل وحدة = 3000 ÷ 150 = 20، وده الرقم التاني. ولو رفعت الاستخدام لـ 60% = 3000 ÷ 600 = 5، وده الرقم التالت، يعني ربع التكلفة بنفس السيرفر. جرّب تحط الاستخدام 30% وشوف الرقم بيبقى 10.",
      "ليه ده يهمك بره الدرس؟ ده أوضح رقم بيشرح ليه الدمج بيوفر فلوس من غير شراء أي حاجة، وكمان بيشرح ليه السيرفرات الفاضية أغلى حاجة في مركز البيانات."
    ], why: "الخلاصة: التكلفة الحقيقية مش في السيرفر، هي في السيرفر الفاضي، والاستخدام هو الرافعة."},
    en: {p: [
      "An idle server draws power, space and a licence like a busy one, so if it serves 15 percent of its capacity you pay for 100 percent and get 15. Cost per unit of work is monthly cost divided by (capacity times utilisation), and as utilisation rises the cost per unit falls without buying new hardware.",
      "Think of a lorry travelling half empty: the fuel, the driver and the road cost the same, but the load is smaller, so cost per ton is high. Fill the lorry and the same trip becomes cheaper per ton.",
      "The numbers: 1000 units of capacity times 15 percent is 150 units served, the first figure on the screen. Cost per unit is 3000 divided by 150, so 20, the second figure. Raise utilisation to 60 percent and it is 3000 divided by 600, so 5, the third figure: a quarter of the cost on the same server. Set utilisation to 30 percent and the figure becomes 10.",
      "Why this matters outside the classroom: this is the clearest number explaining why consolidation saves money with nothing bought, and why idle servers are the most expensive thing in a data centre."
    ], why: "The takeaway: the real cost is not the server but the idle server, and utilisation is the lever."}
  },
  eq: "cost_per_unit = total / (capacity * util)",
  simp: {ar: "يفترض أن الأداء يبقى مقبولًا عند الاستخدام الأعلى؛ منحنى الزمن غير خطي.", en: "Assumes performance stays acceptable at higher utilisation; the latency curve is not linear."},
  take: {ar: "من 15% إلى 60% يعني ربع التكلفة لكل وحدة عمل تقريبًا.", en: "From 15 to 60 percent means roughly a quarter of the cost per unit of work."},
  src: "Uptime Institute capacity utilisation reports; NRDC data centre efficiency studies.",
  ctl: [{k:'cap', l:{ar:"السعة وحدة عمل", en:"Capacity in units"}, min:100, max:10000, step:100, def:1000, u:""},{k:'u', l:{ar:"الاستخدام %", en:"Utilisation %"}, min:5, max:95, step:5, def:15, u:""},{k:'tc', l:{ar:"التكلفة الشهرية", en:"Monthly cost"}, min:100, max:20000, step:100, def:3000, u:""}],
  calc: function(p){var served=p.cap*p.u/100, cpu=p.tc/served; return [{l:{ar:'وحدات مخدومة',en:'Units served'},v:VL.num(served,0),u:'',n:served},
 {l:{ar:'تكلفة الوحدة',en:'Cost per unit'},v:VL.num(cpu,2),u:'',n:cpu},
 {l:{ar:'لو رُفع الاستخدام لـ60%',en:'At 60 percent'},v:VL.num(p.tc/(p.cap*0.6),2),u:'',n:p.tc/(p.cap*0.6)}];},
  draw: function(g,p,t,W,H,lang){var f=function(x){return p.tc/(p.cap*x/100);};
 g.plot(f,{xmin:5,xmax:95,ymin:0,ymax:p.tc/(p.cap*0.05),mark:{x:p.u,y:f(p.u),label:VL.num(f(p.u),2)},xlab:{ar:'الاستخدام %',en:'utilisation %'},ylab:{ar:'تكلفة الوحدة',en:'cost per unit'}});
 g.caption({ar:'المنحنى هابط بحدّة ثم يستوي',en:'steep at low use, then flat'});}
};

export default {
  id: 17, cat: 'b',
  t: {ar: "القدرة والتردد في المضيف", en: "Host power versus frequency"},
  idea: {ar: "القدرة الديناميكية للمعالج تتناسب مع مربع الجهد مضروبًا في التردد، والجهد نفسه يتبع التردد. النتيجة أن القدرة تنمو مع مكعب التردد.", en: "CPU dynamic power scales with voltage squared times frequency, and voltage tracks frequency, so power grows with the cube of frequency."},
  plain: {
    ar: {p: [
      "المعالج بيسحب كهرباء على مرحلتين: جزء ثابت بيسحبه وهو شغال بأي سرعة، وجزء متغير بيزيد مع السرعة والجهد. الجهد هو القوة اللي بتدفع الكهرباء في الدايرة، ولما التردد يزيد لازم الجهد يزيد معاه عشان الدايرة تشتغل بثبات. النتيجة إن القدرة المتغيرة بتزيد مع مكعب التردد، يعني سرعة أعلى بشوية = كهرباء أكتر بكتير.",
      "خدها بالعربية والبنزين: لو مشيت 100 كيلومتر في الساعة بتاخد بنزين معين، ولو مشيت 130 مش هتاخد 30% أكتر، هتاخد أكتر بكتير، لأن المحرك بيبذل جهد أكبر والمقاومة تزيد. عشان كده اللي بيوفر بنزين بيمشي أهدى شوية، واللي عايز سرعة بيدفع.",
      "الأرقام: القدرة الساكنة 20% من أقصى قدرة، والتردد الأصلي 3 جيجاهرتز. المعامل k = (1 − 0.2) ÷ 3³ = 0.0296. عند 3 جيجاهرتز: 0.2 + 0.0296 × 27 = 1.0، يعني 100% من القدرة القصوى، وده الرقم الأول. عند 2.2 جيجاهرتز: 0.2 + 0.0296 × 10.65 = 0.52، يعني 52%، وده الرقم التاني. التوفير = (1 − 0.52 ÷ 1.0) × 100 = 48.5%، وده الرقم التالت.",
      "ليه ده يهمك بره الدرس؟ ده الرقم اللي بيشرح ليه مراكز البيانات بتضبط تردد المعالجات أوتوماتيك حسب الحمل، وليه توفير الكهرباء في غرفة الخدمات بيبدأ من التردد مش من عدد الأجهزة."
    ], why: "الخلاصة: التردد بيتمن بقانون تكعيبي، فنزوله شوية بيوفر كتير ويخسر أداء أقل مما تتوقع."},
    en: {p: [
      "A processor draws electricity in two parts: a fixed part it takes at any speed, and a variable part that grows with speed and voltage. Voltage is the force pushing electricity through the circuit, and as frequency rises the voltage must rise with it for the circuit to stay stable. The result is that dynamic power grows with the cube of frequency: a little more speed costs a lot more electricity.",
      "Think of a car and its fuel. At 100 kilometres an hour it burns a certain amount; at 130 it does not burn 30 percent more, it burns far more, because the engine works harder and resistance rises. That is why saving fuel means driving a little slower, and wanting speed means paying.",
      "The numbers: static power is 20 percent of peak and base frequency is 3 gigahertz. The factor k is (1 minus 0.2) divided by 3 cubed, so 0.0296. At 3 gigahertz: 0.2 plus 0.0296 times 27 is 1.0, so 100 percent of peak, the first figure. At 2.2 gigahertz: 0.2 plus 0.0296 times 10.65 is 0.52, so 52 percent, the second figure. The saving is (1 minus 0.52 divided by 1.0) times 100, which is 48.5 percent, the third figure.",
      "Why this matters outside the classroom: this is the number that explains why data centres adjust processor frequency automatically with load, and why power saving in a server room starts with frequency rather than with the machine count."
    ], why: "The takeaway: frequency is priced by a cubic law, so a small cut saves a lot and costs less performance than you expect."}
  },
  eq: "P = P_static + k * f^3\nsaving = 1 - P(f2) / P(f1)",
  simp: {ar: "مكعب التردد تقريب شائع عند تجاهل منحنى الجهد الحقيقي؛ لا يحسب الرسم التبريد ولا تسريب التيار.", en: "The cubic law is a common approximation that ignores the real voltage curve; cooling and leakage are excluded."},
  take: {ar: "خفض التردد 20% يوفّر نحو نصف القدرة الديناميكية، لكنه يكلّف أداءً في الأعباء الحسابية.", en: "A 20 percent frequency cut saves about half the dynamic power but costs performance on compute workloads."},
  src: "Intel, power and thermal management; AnandTech frequency-voltage scaling analyses.",
  ctl: [{k:'f1', l:{ar:"التردد الأصلي GHz", en:"Base frequency GHz"}, min:1.2, max:4.5, step:0.1, def:3.0, u:""},{k:'f2', l:{ar:"التردد المخفّض GHz", en:"Reduced frequency GHz"}, min:0.8, max:4.5, step:0.1, def:2.2, u:""},{k:'st', l:{ar:"القدرة الساكنة %", en:"Static share %"}, min:5, max:50, step:5, def:20, u:""}],
  calc: function(p){var k=(1-p.st/100)/Math.pow(p.f1,3), P1=p.st/100+k*Math.pow(p.f1,3), P2=p.st/100+k*Math.pow(p.f2,3), sv=100*(1-P2/P1);
 return [{l:{ar:'القدرة عند التردد الأصلي',en:'Power at base'},v:VL.num(P1*100,0),u:'% of peak',n:P1*100},
 {l:{ar:'القدرة بعد الخفض',en:'Power reduced'},v:VL.num(P2*100,0),u:'% of peak',n:P2*100},
 {l:{ar:'التوفير',en:'Saving'},v:VL.num(sv,1),u:'%',n:sv}];},
  draw: function(g,p,t,W,H,lang){var k=(1-p.st/100)/Math.pow(p.f1,3), f=function(x){return (p.st/100+k*Math.pow(x,3))*100;};
 g.plot(f,{xmin:0.8,xmax:4.5,ymin:0,ymax:f(4.5)*1.08,mark:{x:p.f2,y:f(p.f2),label:VL.num(f(p.f2),0)+'%'},xlab:{ar:'التردد GHz',en:'frequency GHz'},ylab:{ar:'القدرة %',en:'power %'}});
 g.caption({ar:'الجزء الساكن لا ينخفض مع التردد',en:'the static part does not fall with frequency'});}
};

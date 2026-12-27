export default {
  id: 58, cat: 'f',
  t: {ar: "حاصل عرض النطاق والتأخير", en: "Bandwidth-delay product"},
  idea: {ar: "الرابط لا يمتلئ فورًا. كمية البيانات التي يمكن أن تكون في الطريق تساوي العرض مضروبًا في زمن الدوران، وهي تحدد حجم النافذة اللازم.", en: "A link does not fill instantly. The data that can be in flight equals bandwidth times round trip, and that sets the window size needed."},
  plain: {
    ar: {p: [
      "الرابط بين نقطتين مش بيشتغل زي الخرطوم اللي بيتعبي في لحظة. البيانات بتاخد وقت في الطريق، والكمية اللي بتقدر تكون في الطريق في أي لحظة = العرض × زمن الدوران، وزمن الدوران هو الوقت اللي الرسالة تاخده تروح وترجع. الرقم ده اسمه حاصل عرض النطاق والتأخير، وهو اللي بيحدد حجم النافذة اللازم عشان الرابط يشتغل بكامل سرعته.",
      "خدها بطريق سريع: عدد العربيات اللي بتبقى في الطريق = عدد العربيات اللي بتدخل في الدقيقة × مدة الرحلة. لو الطريق طويل والسرعة عالية، عدد العربيات اللي في الطريق في أي لحظة كبير، ولو الطريق ما يستوعبش العدد ده، العربيات هتتزاحم والسرعة تنزل.",
      "الأرقام: العرض 1000 ميجابت = 125 ميجابايت في الثانية، وزمن الدوران 100 مللي ثانية = 0.1 ثانية، فالبيانات في الطريق = 12.5 ميجابايت = 12,207 كيلوبايت، وده الرقم الأول والتاني (نفس القيمة، لأن حجم النافذة المطلوب = نفس الرقم). والزمن لملف 10 ميجابايت = 80 ثانية نقل + 0.1 ثانية دوران = 80.1 ثانية، وده الرقم التالت.",
      "ليه ده يهمك بره الدرس؟ ده اللي بيفسر ليه نقل ملف بين قارتين بيبقى أبطأ من الرقم المكتوب على الخط: الخط سريع، بس النافذة أصغر من إنها تملأ الطريق، والحل مش زيادة السرعة، الحل زيادة حجم النافذة."
    ], why: "الخلاصة: الرابط السريع البعيد محتاج نافذة أكبر، ومن غيرها السرعة المعلنة مش هتوصل."},
    en: {p: [
      "The link between two points does not behave like a hose that fills instantly. Data takes time to travel, and the amount that can be in flight at any moment is bandwidth times round trip time, where round trip is how long a message takes to go and come back. That figure is the bandwidth-delay product, and it sets the window size needed for the link to work at full speed.",
      "Think of a motorway: the number of cars on the road equals the number entering per minute times the journey time. If the road is long and fast, many cars are on it at any moment, and if the road cannot hold that many, they bunch up and the speed drops.",
      "The numbers: 1000 megabits is 125 megabytes per second, and a 100 millisecond round trip is 0.1 seconds, so data in flight is 12.5 megabytes, or 12,207 kilobytes, the first and second figures, the same value because the window needed equals it. Time for a 10 megabyte file is 80 seconds of transfer plus 0.1 seconds of round trip, so 80.1 seconds, the third figure.",
      "Why this matters outside the classroom: this explains why moving a file between continents is slower than the number printed on the line. The line is fast, but the window is too small to fill it, and the fix is a larger window, not more speed."
    ], why: "The takeaway: a fast long-distance link needs a bigger window, and without it the advertised speed never arrives."}
  },
  eq: "BDP = bandwidth * rtt",
  simp: {ar: "يفترض رابطًا بلا فقد؛ الفقد يقلّل النافذة الفعلية كثيرًا.", en: "Assumes a loss-free link; loss cuts the effective window sharply."},
  take: {ar: "رابط 1 جيجابت بزمن دوران 100 مللي ثانية يحمل 12.5 ميجابايت في الطريق.", en: "A 1 Gbps link at 100 ms round trip holds 12.5 MB in flight."},
  src: "RFC 7323, TCP extensions for high performance.",
  ctl: [{k:'bw', l:{ar:"العرض Mbps", en:"Bandwidth Mbps"}, min:10, max:10000, step:10, def:1000, u:""},{k:'rtt', l:{ar:"زمن الدوران ms", en:"RTT ms"}, min:1, max:500, step:1, def:100, u:""}],
  calc: function(p){var bdp=p.bw*1e6/8*p.rtt/1000; return [{l:{ar:'بيانات في الطريق',en:'Data in flight'},v:VL.num(bdp/1024,1),u:'KB',n:bdp/1024},
 {l:{ar:'حجم النافذة المطلوب',en:'Window needed'},v:VL.num(bdp/1024,1),u:'KB',n:bdp/1024},
 {l:{ar:'الزمن لملف 10 MB',en:'Time for 10 MB'},v:VL.num(10*8*1000/p.bw+p.rtt/1000,2),u:'s',n:10*8*1000/p.bw+p.rtt/1000}];},
  draw: function(g,p,t,W,H,lang){var f=function(x){return p.bw*1e6/8*x/1000/1024;};
 g.plot(f,{xmin:1,xmax:500,ymin:0,ymax:Math.max(10,f(500)),mark:{x:p.rtt,y:f(p.rtt),label:VL.num(f(p.rtt),0)+' KB'},xlab:{ar:'زمن الدوران ms',en:'RTT ms'},ylab:{ar:'KB في الطريق',en:'KB in flight'}});
 g.caption({ar:'خط مستقيم: العرض ثابت والزمن هو المتغير',en:'straight line: bandwidth fixed, latency is the variable'});}
};

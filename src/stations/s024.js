export default {
  id: 24, cat: 'c',
  t: {ar: "IOPS من عمق الطابور والزمن", en: "IOPS from queue depth and latency"},
  idea: {ar: "عدد العمليات في الثانية ليس سقفًا ثابتًا: إذا سمح النظام بعدة عمليات متوازية، ارتفع العدد بمقدار عمق الطابور.", en: "Operations per second is not a fixed ceiling: allow several in flight and the count rises with queue depth."},
  plain: {
    ar: {p: [
      "القرص مش بيخدم طلب واحد في المرة، هو بيقدر يبقى شايل كذا طلب في نفس الوقت ويرتبهم، والعدد ده اسمه عمق الطابور. زمن الاستجابة هو الوقت اللي الطلب الواحد بياخده من أول ما يتقدم لحد ما يخلص. لو الطلبات بتتراكم وعمق الطابور كبير، القرص بيشتغل على كذا حاجة بالتبادل، فعدد العمليات اللي بيخلصها في الثانية بيزيد، وده اللي اسمه IOPS.",
      "خدها بشباك في البنك: كل عميل بياخد دقيقتين، وشباك واحد، يعني 30 عميل في الساعة. لو الموظف بيقدر يخلص ورق عميل وهو مستني توقيع اللي بعده، وعندك 10 عملاء واقفين بأوراقهم جاهزة، الشباك مش هيقف، فهتخلص 300 في الساعة بنفس الموظف ونفس الدقيقتين لكل عميل.",
      "الأرقام: عمق الطابور 32، وزمن الاستجابة 200 ميكروثانية، والميكروثانية جزء من مليون. الزمن بالثواني = 200 ÷ 1,000,000 = 0.0002 ثانية. IOPS = 32 ÷ 0.0002 = 160,000 عملية في الثانية، وده الرقم الأول على الشاشة. وعرض النطاق عند كتل 4 كيلوبايت = 160,000 × 4 ÷ 1024 = 625 ميجابايت في الثانية، وده الرقم التالت. جرّب تخلي العمق 8 وشوف الرقم بينزل لـ 40 ألف.",
      "ليه ده يهمك بره الدرس؟ الرقم اللي بتشتري بيه التخزين في العادة بيبقى IOPS عند عمق معين، ومقارنة قرصين على أرقام من أعماق مختلفة بتخليك تشتري الغلط، ولأن العمق الزيادة بعد نقطة معينة بيخلي الزمن يطول والنتيجة تنزل."
    ], why: "الخلاصة: الطابور بيشتري وقت، بس لحد حد؛ بعد كده الزمن بيطول والمكسب بيتحول لخسارة."},
    en: {p: [
      "A disk does not serve one request at a time: it can hold several requests at once and order them, and that number is the queue depth. Latency is the time one request takes from being submitted to being finished. When requests pile up and queue depth is large, the disk works on several things in turn, so the number of operations finished per second rises, and that is IOPS.",
      "Think of a bank counter: each customer takes two minutes and there is one window, so thirty customers an hour. If the clerk can finish one person paperwork while waiting for the next signature, and you have ten customers standing with their papers ready, the window never idles, so you clear three hundred an hour with the same clerk and the same two minutes each.",
      "The numbers: queue depth 32 and latency 200 microseconds, a microsecond being one millionth of a second. Latency in seconds is 200 divided by 1,000,000, so 0.0002 seconds. IOPS is 32 divided by 0.0002, which is 160,000 operations per second, the first figure on the screen. Throughput at 4 kilobyte blocks is 160,000 times 4 divided by 1024, so 625 megabytes per second, the third figure. Set the depth to 8 and the figure drops to 40 thousand.",
      "Why this matters outside the classroom: the number you buy storage on is usually IOPS at a given depth, and comparing two disks from different depths makes you buy the wrong one, because depth past a certain point lengthens latency and the result falls again."
    ], why: "The takeaway: queueing buys time, but only up to a point. Beyond it, latency grows and the gain turns into a loss."}
  },
  eq: "IOPS = QD / latency_s\nlatency_s = latency_us / 10^6",
  simp: {ar: "يفترض أن الزمن لا يتغير مع العمق؛ الواقع يرتفع بعد نقطة التشبع.", en: "Assumes latency stays flat as depth grows; in reality it rises after saturation."},
  take: {ar: "مضاعفة العمق تضاعف العدد حتى يبدأ الزمن في الارتفاع، وعندها يهبط الناتج.", en: "Doubling depth doubles the count until latency climbs, then the product falls."},
  src: "Seagate and Western Digital storage performance papers; fio documentation on queue depth.",
  ctl: [{k:'qd', l:{ar:"عمق الطابور", en:"Queue depth"}, min:1, max:256, step:1, def:32, u:""},{k:'l', l:{ar:"زمن الاستجابة ميكروثانية", en:"Latency us"}, min:50, max:2000, step:10, def:200, u:""}],
  calc: function(p){var ls=p.l/1e6, iops=p.qd/ls; return [{l:{ar:'العمليات في الثانية',en:'IOPS'},v:VL.num(iops,0),u:'',n:iops},
 {l:{ar:'زمن الاستجابة',en:'Latency'},v:VL.num(p.l,0),u:'us',n:p.l},
 {l:{ar:'عرض النطاق عند 4 ك.ب',en:'Throughput at 4 KB'},v:VL.num(iops*4/1024,1),u:'MB/s',n:iops*4/1024}];},
  draw: function(g,p,t,W,H,lang){var f=function(x){return x/(p.l/1e6);};
 g.plot(f,{xmin:1,xmax:256,ymin:0,ymax:Math.max(1000,t[0].n*1.2),mark:{x:p.qd,y:f(p.qd),label:VL.num(f(p.qd),0)},xlab:{ar:'عمق الطابور',en:'queue depth'},ylab:{ar:'IOPS',en:'IOPS'}});
 g.caption({ar:'خط مستقيم لأن الزمن مثبت في هذا النموذج',en:'a straight line because latency is held fixed in this model'});}
};

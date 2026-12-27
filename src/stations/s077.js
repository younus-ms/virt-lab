export default {
  id: 77, cat: 'h',
  t: {ar: "التراجع الأسّي عند الفشل", en: "Exponential backoff on failure"},
  idea: {ar: "الحاوية التي تفشل تُعاد بعد 10 ثوان، ثم 20، ثم 40، حتى سقف خمس دقائق. هذا يمنع إغراق العقدة بإعادة محاولات.", en: "A failing container is retried after 10 seconds, then 20, then 40, up to a five minute cap. This stops retries from flooding the node."},
  plain: {
    ar: {p: [
      "لما حاوية بتفشل وهي بتقلع، النظام بيحاول تاني، بس مش فورًا. لو حاول بسرعة وكرر، هيملا العقدة بمحاولات فاشلة وهو مش قادر يخدم حد. عشان كده التأخير بيتضاعف مع كل محاولة: 10 ثواني، 20، 40، 80، 160، وبعدين بيوقف عند سقف محدد (5 دقايق في المثال)، والسقف ده موجود عشان ما يوصلش لتأخير خرافي زي ساعات.",
      "خدها بمكالمة على حد مش بيرد: بتدق، ما بيردش، بتستنى دقيقة وتدق تاني، ما بيردش، بتستنى خمس دقايق، وبعدها ربع ساعة. لو فضلت تدق كل ثانية، انت مش هتوصل لحاجة، وانت كمان مش هتعمل حاجة تانية.",
      "الأرقام: التأخيرات 10، 20، 40، 80، 160، وبعدين السقف 300، فالتأخير الأخير = 300 ثانية، وده الرقم الأول على الشاشة. ومجموع الانتظار = 10 + 20 + 40 + 80 + 160 + 300 = 610 ثانية، وده الرقم التاني. ووصل للسقف؟ نعم، وده الرقم التالت. جرّب تحط 4 محاولات: التأخير الأخير 80 ثانية والمجموع 150.",
      "ليه ده يهمك بره الدرس؟ التراجع الأسّي هو اللي بيمنع حاوية معطوبة من إنها تستهلك العنقود كله، بس هو كمان اللي بيخلي التعافي أبطأ، فالناس بتضيف عشوائية عشان المحاولات ما تتزامنش."
    ], why: "الخلاصة: التأخير المتضاعف بيحمي العنقود، والسقف هو اللي بيمنعه من إنه يبقى انتظار أبدي."},
    en: {p: [
      "When a container fails while starting, the system tries again, but not immediately. Retrying fast and repeatedly would fill the node with failing attempts while it cannot serve anyone. So the delay doubles with each attempt: 10 seconds, 20, 40, 80, 160, then it stops at a fixed cap (five minutes in this example), and the cap exists so the delay never grows to something absurd like hours.",
      "Think of calling someone who does not answer: you ring, no answer, wait a minute and ring again, no answer, wait five minutes, then a quarter of an hour. Keep ringing every second and you achieve nothing and do nothing else either.",
      "The numbers: the delays are 10, 20, 40, 80, 160, then the cap of 300, so the last delay is 300 seconds, the first figure on the screen. Total waiting is 10 plus 20 plus 40 plus 80 plus 160 plus 300, so 610 seconds, the second figure. Reached the cap? Yes, the third figure. Set 4 attempts and the last delay is 80 seconds with a total of 150.",
      "Why this matters outside the classroom: exponential backoff is what stops a broken container from consuming the whole cluster, and it is also what makes recovery slower, which is why people add randomness so attempts do not line up."
    ], why: "The takeaway: doubling delays protect the cluster, and the cap stops it becoming endless waiting."}
  },
  eq: "delay_n = min(cap, base * 2^(n-1))",
  simp: {ar: "يفترض تأخيرًا بلا عشوائية؛ الإضافات العشوائية تمنع تزامن المحاولات.", en: "Assumes deterministic delays; jitter prevents synchronised retries."},
  take: {ar: "ست محاولات تكفي للوصول إلى السقف، وبعدها تصبح كل محاولة كل خمس دقائق.", en: "Six attempts reach the cap, after which every retry is five minutes apart."},
  src: "Kubernetes documentation, CrashLoopBackOff and pod backoff.",
  ctl: [{k:'b', l:{ar:"التأخير الأول ثانية", en:"Base delay s"}, min:1, max:60, step:1, def:10, u:""},{k:'c', l:{ar:"السقف ثانية", en:"Cap s"}, min:60, max:900, step:30, def:300, u:""},{k:'n', l:{ar:"عدد المحاولات", en:"Attempts"}, min:1, max:12, step:1, def:6, u:""}],
  calc: function(p){var tot=0, d=0; for(var i=1;i<=p.n;i++){d=Math.min(p.c,p.b*Math.pow(2,i-1)); tot+=d;}
 return [{l:{ar:'التأخير الأخير',en:'Last delay'},v:VL.num(d,0),u:'s',n:d},
 {l:{ar:'الزمن الكلي للمحاولات',en:'Total waiting'},v:VL.num(tot,0),u:'s',n:tot},
 {l:{ar:'وصل للسقف',en:'Reached cap'},v:d>=p.c?'yes':'no',u:'',n:d}];},
  draw: function(g,p,t,W,H,lang){var bars=[]; for(var i=1;i<=p.n;i++){var d=Math.min(p.c,p.b*Math.pow(2,i-1)); bars.push({label:{ar:'محاولة '+i,en:'Attempt '+i},v:d,text:VL.num(d,0)+'s',color:g.P.a});}
 g.bars(bars,{y:80,rowH:Math.min(34,(H-120)/p.n),x:230,max:p.c});}
};

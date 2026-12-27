export default {
  id: 12, cat: 'b',
  t: {ar: "توزيع الذاكرة على عقد NUMA", en: "Balancing memory across NUMA nodes"},
  idea: {ar: "كل مقبس يخدم ذاكرته. إذا وضعت آلات ثقيلة على عقدة واحدة، امتلأت ذاكرتها بينما الأخرى فارغة، وبدأ الترحيل القسري.", en: "Each socket serves its own memory. Pile heavy VMs on one node and it fills while the other idles, forcing remote placement."},
  plain: {
    ar: {p: [
      "في السيرفر اللي فيه أكتر من مقبس، كل مقبس بيخدم الذاكرة اللي جنبه. لو حطيت الآلات التقيلة كلها على مقبس واحد، ذاكرته تمتلي والتانية تفضل فاضية، والآلات اللي مش لاقية مكان في العقدة الممتلية هتتحط على العقدة التانية وتشتغل على ذاكرة بعيدة. المحطة بتقيس «عدم التوازن»: قد إيه العقدة الأكثر تحميلًا زايدة عن المتوسط.",
      "خدها بمخزنين في سوبرماركت: لو رصّيت كل البضاعة في المخزن اللي جنب الكاشير والتاني فاضي، العمال هيفضلوا رايحين جايين للمخزن البعيد، وكل رحلة وقت. لو وزعت البضاعة على المخزنين بنفس المستوى، كل واحد يلاقي اللي عايزه جنبه.",
      "الأرقام: العقدتين عندهم 256 جيجابايت، والطلب 85% على الأولى. يبقى المحسوب على الأولى = 256 × 85 ÷ 100 = 218 جيجابايت، وعلى التانية = 256 × 15 ÷ 100 = 38 جيجابايت، ودول الرقمين الأول والتاني على الشاشة. المتوسط = (218 + 38) ÷ 2 = 128. عدم التوازن = (218 − 128) ÷ 128 × 100 = 70%، وده الرقم التالت. جرّب تحط الطلب 50% وشوف الـ 70% بتبقى صفر.",
      "ليه ده يهمك بره الدرس؟ عدم التوازن مش مشكلة جمالية، هو السبب اللي بيخلي آلة عندها 8 أنوية تشتغل بسرعة آلة عندها 4، وانت مش فاهم ليه، والعدادات كلها بتقول إن فيه ذاكرة فاضية."
    ], why: "الخلاصة: الذاكرة الفاضية في العقدة التانية مش ذاكرة متاحة للآلة اللي في العقدة الممتلية، لازم توزع من الأول."},
    en: {p: [
      "On a server with more than one socket, each socket serves the memory beside it. If you pile the heavy machines onto one socket, its memory fills while the other sits empty, and machines that cannot find room on the full node land on the other node and work against remote memory. This station measures imbalance: how far the busiest node sits above the average.",
      "Think of two stockrooms in a supermarket. If you stack all the goods in the room beside the till and leave the other empty, the staff keep walking back and forth to the far room, and every trip costs time. Spread the goods evenly across both rooms and everyone finds what they need beside them.",
      "The numbers: both nodes hold 256 gigabytes and demand is 85 percent on the first. So node one carries 256 times 85 divided by 100, which is 218 gigabytes, and node two carries 256 times 15 divided by 100, which is 38 gigabytes, the first and second figures on the screen. The average is (218 plus 38) divided by 2, which is 128. Imbalance is (218 minus 128) divided by 128 times 100, which is 70 percent, the third figure. Set demand to 50 percent and watch the 70 fall to zero.",
      "Why this matters outside the classroom: imbalance is not a cosmetic issue, it is the reason one machine with eight cores runs like a machine with four while every counter insists there is free memory."
    ], why: "The takeaway: free memory on the other node is not memory your machine can reach cheaply. Balance it from the start."}
  },
  eq: "imbalance = (max_i d_i - avg) / avg * 100",
  simp: {ar: "يفترض أن الطلب موزّع بالتساوي داخل كل آلة؛ لا يحسب قيد تخصيص vCPU على العقدة نفسها.", en: "Assumes demand spreads evenly inside each VM; the constraint tying vCPU placement to the same node is not modelled."},
  take: {ar: "التوازن ليس رفاهية: العقدة الممتلئة تجبر الآلات على ذاكرة بعيدة أبطأ.", en: "Balance is not cosmetic: the full node forces VMs onto slower remote memory."},
  src: "VMware vSphere Resource Management, NUMA scheduling and wide-VM considerations.",
  ctl: [{k:'a', l:{ar:"ذاكرة العقدة الأولى GB", en:"Node one memory GB"}, min:16, max:1024, step:16, def:256, u:""},{k:'b', l:{ar:"ذاكرة العقدة الثانية GB", en:"Node two memory GB"}, min:16, max:1024, step:16, def:256, u:""},{k:'da', l:{ar:"طلب على العقدة الأولى %", en:"Demand on node one %"}, min:0, max:100, step:5, def:85, u:""}],
  calc: function(p){var d1=p.a*p.da/100, d2=p.b*(100-p.da)/100, avg=(d1+d2)/2, imb=(Math.max(d1,d2)-avg)/avg*100;
 return [{l:{ar:'محسوب على العقدة الأولى',en:'Placed on node one'},v:VL.num(d1,0),u:'GB',n:d1},
 {l:{ar:'محسوب على العقدة الثانية',en:'Placed on node two'},v:VL.num(d2,0),u:'GB',n:d2},
 {l:{ar:'عدم التوازن',en:'Imbalance'},v:VL.num(imb,1),u:'%',n:imb}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'العقدة الأولى',en:'Node one'},v:t[0].n,text:VL.num(t[0].n,0)+' GB',color:g.P.a},
 {label:{ar:'العقدة الثانية',en:'Node two'},v:t[1].n,text:VL.num(t[1].n,0)+' GB',color:g.P.b}],{y:120,rowH:70,x:250,max:Math.max(p.a,p.b)*1.1});
 g.caption({ar:'السعة لكل عقدة تظهر في الخلفية، والعمود هو الطلب',en:'bars show demand, node capacity is the reference'});}
};

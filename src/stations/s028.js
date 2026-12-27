export default {
  id: 28, cat: 'c',
  t: {ar: "البالون: كم تستعيد من كل آلة؟", en: "Ballooning: how much from each VM?"},
  idea: {ar: "عند نقص الذاكرة على المضيف، يطلب منه البالون أن يستعيد صفحات من الآلات. التوزيع يعتمد على حجم كل آلة وضغطها.", en: "When the host runs short, the balloon reclaims pages from the guests. The split depends on each VM size and pressure."},
  plain: {
    ar: {p: [
      "لما المضيف يلاقي نفسه ناقص ذاكرة، بيطلب من البالون إنه يستعيد مقدار معين من الآلات. البالون برنامج صغير جوه كل آلة بياخد منها صفحات ويخلي نظامها يطلعها على القرص. السؤال اللي المحطة بتجاوبه: مين يتنازل عن قد إيه؟ المعادلة بتوزع العجز على الآلات حسب وزن كل واحدة، والوزن = حجم الآلة × (1 − نسبة الضغط)، يعني الآلة الصغيرة واللي مش مشغولة وزنها أكبر، فبتتنازل أكتر.",
      "خدها بعمارة المية قطعت: بتطلب من كل شقة تسيب شوية. الشقة اللي فيها شخص واحد مش بيستهلك كتير، فتسيب بسهولة؛ والشقة اللي فيها عيلة كبيرة بتستخدم المية طول اليوم، فمهما طلبت منها مش هتلاقي عندها فايض. التوزيع العادل مش بالتساوي، هو حسب اللي كل واحد بيستهلكه فعلًا.",
      "الأرقام: وزن الآلة الأولى = 16 × (1 − 0.30) = 11.2، ووزن التانية = 64 × (1 − 0.80) = 12.8، والمجموع 24. العجز 32 جيجابايت، فياخد الأولى 32 × 11.2 ÷ 24 = 14.9 جيجابايت، والتانية 32 × 12.8 ÷ 24 = 17.1 جيجابايت، ودول الرقمين الأول والتاني على الشاشة. ونسبة الاستعادة من الحجم الكلي = 32 ÷ 80 = 40%، وده الرقم التالت.",
      "ليه ده يهمك بره الدرس؟ التوزيع الغلط بيخلي آلة مشغولة تخسر ذاكرة وتطلع على القرص، فتبطأ وتشتكي، وآلة فاضية تفضل مرتاحة، والمشكلة تظهر عند العميل مش عندك."
    ], why: "الخلاصة: البالون بياخد من اللي عنده فايض، ولو الكل مشغول مش هيبقى فيه فايض، ساعتها المشكلة في التجاوز نفسه."},
    en: {p: [
      "When the host finds itself short of memory it asks the balloon to reclaim a given amount from the machines. The balloon is a small program inside each guest that takes pages from it and makes its system page them out to disk. The question this station answers is who gives up how much. The equation splits the deficit across machines by weight, where weight is machine size times (1 minus its pressure), so a small machine that is not busy carries more weight and gives up more.",
      "Think of a building whose water is cut: you ask every flat to give up a little. The flat with one person does not use much and gives up easily; the flat with a large family uses water all day, so however much you ask there is no surplus. Fair sharing is not equal sharing, it follows what each one actually uses.",
      "The numbers: the first machine weight is 16 times (1 minus 0.30), so 11.2, and the second is 64 times (1 minus 0.80), so 12.8, totalling 24. The deficit is 32 gigabytes, so the first takes 32 times 11.2 divided by 24, which is 14.9 gigabytes, and the second 32 times 12.8 divided by 24, which is 17.1 gigabytes, the first and second figures on the screen. The reclaim against total size is 32 divided by 80, so 40 percent, the third figure.",
      "Why this matters outside the classroom: a bad split makes a busy machine lose memory and page to disk, so it slows down and complains, while an idle machine stays comfortable, and the problem surfaces at the customer rather than with you."
    ], why: "The takeaway: the balloon takes from whoever has a surplus, and if everyone is busy there is no surplus, which means the problem is the overcommit itself."}
  },
  eq: "reclaim_i = deficit * w_i / sum(w)\nw_i = size_i * (1 - pressure_i)",
  simp: {ar: "الوزن دالة مبسّطة؛ برنامج إدارة الموارد الحقيقي يستخدم سياسات أعقد.", en: "The weight is a simplified function; real resource managers use more elaborate policies."},
  take: {ar: "الآلات الصغيرة غير المشغولة هي أول من يتنازل، والآلات المشغولة تبقى.", en: "Small idle VMs give first, busy ones keep their memory."},
  src: "VMware vSphere Resource Management, balloon driver behaviour.",
  ctl: [{k:'def', l:{ar:"العجز على المضيف GB", en:"Host deficit GB"}, min:1, max:256, step:1, def:32, u:""},{k:'a', l:{ar:"حجم الآلة الأولى GB", en:"VM one GB"}, min:2, max:128, step:2, def:16, u:""},{k:'pa', l:{ar:"ضغط الآلة الأولى %", en:"VM one pressure %"}, min:0, max:100, step:5, def:30, u:""},{k:'b', l:{ar:"حجم الآلة الثانية GB", en:"VM two GB"}, min:2, max:128, step:2, def:64, u:""},{k:'pb', l:{ar:"ضغط الآلة الثانية %", en:"VM two pressure %"}, min:0, max:100, step:5, def:80, u:""}],
  calc: function(p){var wa=p.a*(1-p.pa/100), wb=p.b*(1-p.pb/100), s=wa+wb, ra=p.def*wa/s, rb=p.def*wb/s;
 return [{l:{ar:'استعادة من الآلة الأولى',en:'Reclaim from VM one'},v:VL.num(ra,1),u:'GB',n:ra},
 {l:{ar:'استعادة من الآلة الثانية',en:'Reclaim from VM two'},v:VL.num(rb,1),u:'GB',n:rb},
 {l:{ar:'نسبة الاستعادة',en:'Reclaim share'},v:VL.num(100*p.def/(p.a+p.b),1),u:'%',n:100*p.def/(p.a+p.b)}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'من الآلة الأولى',en:'From VM one'},v:t[0].n,text:VL.num(t[0].n,1)+' GB',color:g.P.a},
 {label:{ar:'من الآلة الثانية',en:'From VM two'},v:t[1].n,text:VL.num(t[1].n,1)+' GB',color:g.P.b}],{y:130,rowH:80,x:250,max:Math.max(t[0].n,t[1].n)*1.2});
 g.caption({ar:'الآلة الأكثر ضغطًا تتنازل أقل',en:'the busier VM gives up less'});}
};

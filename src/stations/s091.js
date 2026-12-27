export default {
  id: 91, cat: 'j',
  t: {ar: "تكلفة الآلة مقابل الحاوية", en: "Cost per VM versus per container"},
  idea: {ar: "المضيف يكلّف الشيء نفسه سواء حمل آلات أو حاويات. الفارق في التكلفة لكل وحدة عمل يأتي من الكثافة، لا من سعر العتاد.", en: "A host costs the same whether it carries VMs or containers. The difference in cost per workload comes from density, not hardware price."},
  plain: {
    ar: {p: [
      "المضيف هو السيرفر الواحد، وتكلفته الشهرية واحدة سواء شغلت عليه آلات افتراضية أو حاويات. الفرق في التكلفة لكل وحدة عمل بيجي من الكثافة: الحاوية بتاخد ذاكرة أقل لأنها مش شايلة نظام تشغيل كامل، فبتشيل عدد أكبر على نفس المضيف، فالتكلفة لكل خدمة بتنزل. يعني المكسب مش في سعر العتاد، هو في عدد الخدمات اللي بتشيله.",
      "خدها بتاكسي وأتوبيس: الرحلة نفسها ونفس البنزين تقريبًا، بس التاكسي بيشيل 4 والأتوبيس بيشيل 40. تكلفة الرحلة لكل راكب في الأتوبيس أقل بكتير، مش لأن الأتوبيس أرخص، لأن فيه ناس أكتر بتتقاسم التكلفة.",
      "الأرقام: 900 شهريًا ÷ 15 آلة = 60 لكل آلة، وده الرقم الأول على الشاشة. و900 ÷ 60 حاوية = 15 لكل حاوية، وده الرقم التاني. والفرق = 60 ÷ 15 = 4 أضعاف أرخص، وده الرقم التالت. جرّب تخلي الحاويات 30 بس وشوف الفرق بينزل لـ 2.",
      "ليه ده يهمك بره الدرس؟ الرقم ده بيقنع الإدارة، بس لازم يتقال معاه الحد: التكلفة الأقل جاية من عزل أقل، والفريق والتشغيل مش محسوبين في الرقم، وده الجزء اللي الناس بتنساه."
    ], why: "الخلاصة: التكلفة لكل خدمة بتنزل بالكثافة، والكثافة بتيجي من العزل الأقل، فالقرار مقايضة مش توفير صافي."},
    en: {p: [
      "The host is one server, and its monthly cost is the same whether it runs virtual machines or containers. The difference in cost per unit of work comes from density: a container takes less memory because it does not carry a whole operating system, so it holds more on the same host, and the cost per service falls. The gain is not in hardware price, it is in how many services you carry.",
      "Think of a taxi and a bus: the same trip and roughly the same fuel, but the taxi carries 4 and the bus 40. Cost per passenger is far lower on the bus, not because the bus is cheaper, because more people share the cost.",
      "The numbers: 900 a month divided by 15 machines is 60 per machine, the first figure on the screen. And 900 divided by 60 containers is 15 per container, the second figure. The ratio is 60 divided by 15, so 4 times cheaper, the third figure. Set containers to 30 and the ratio falls to 2.",
      "Why this matters outside the classroom: this figure persuades management, but it must be quoted with its limit: the lower cost comes from less isolation, and staff and operations are not in the number, which is the part people forget."
    ], why: "The takeaway: cost per service falls with density, and density comes from less isolation, so the decision is a trade, not pure saving."}
  },
  eq: "cost = host_cost / count",
  simp: {ar: "يستثني تكلفة الفريق والتراخيص؛ الرقم للعتاد والتشغيل فقط.", en: "Excludes team and licence costs; this is hardware and running cost only."},
  take: {ar: "نفس المضيف يحمل حاويات أكثر، فتنخفض التكلفة لكل خدمة، لكن بحدود العزل.", en: "The same host carries more containers, so cost per service falls, within isolation limits."},
  src: "CNCF cloud native survey; public cloud pricing pages (illustrative unit prices).",
  ctl: [{k:'hc', l:{ar:"تكلفة المضيف شهريًا", en:"Host cost per month"}, min:100, max:5000, step:50, def:900, u:""},{k:'v', l:{ar:"آلات على المضيف", en:"VMs per host"}, min:1, max:100, step:1, def:15, u:""},{k:'c', l:{ar:"حاويات على المضيف", en:"Containers per host"}, min:1, max:400, step:1, def:60, u:""}],
  calc: function(p){var cv=p.hc/p.v, cc=p.hc/p.c; return [{l:{ar:'تكلفة الآلة',en:'Cost per VM'},v:VL.num(cv,1),u:'',n:cv},
 {l:{ar:'تكلفة الحاوية',en:'Cost per container'},v:VL.num(cc,1),u:'',n:cc},
 {l:{ar:'الفرق',en:'Ratio'},v:VL.num(cv/cc,1),u:'x cheaper',n:cv/cc}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'لكل آلة',en:'Per VM'},v:t[0].n,text:VL.num(t[0].n,1),color:g.P.c},
 {label:{ar:'لكل حاوية',en:'Per container'},v:t[1].n,text:VL.num(t[1].n,1),color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'نفس المضيف، وحدات عمل أكثر',en:'same host, more units of work'});}
};

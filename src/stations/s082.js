export default {
  id: 82, cat: 'i',
  t: {ar: "نطاق أثر ثغرة النواة", en: "Blast radius of a kernel flaw"},
  idea: {ar: "عندما تظهر ثغرة في نواة المضيف، تحتاج كل حاوية عليه إلى إجراء. الحجم يتناسب مع الكثافة، وهذا ثمن الكثافة.", en: "When a host kernel flaw appears, every container on it needs action. The size scales with density, which is the price of density."},
  plain: {
    ar: {p: [
      "لما تظهر ثغرة في نواة نظام التشغيل، كل حاوية على المضيف ده محتاجة إجراء: ترقية أو إعادة نشر أو مراجعة. عدد الخدمات المتأثرة = عدد المضيفين × عدد الحاويات على كل مضيف. وكل ما الكثافة تزيد، العدد بيكبر، وده ثمن الكثافة اللي بتوفر فلوس في الأيام العادية.",
      "خدها بمحول كهربا واحد في عمارة: لو المحول عطل، العمارة كلها تظلم، مش شقة واحدة. كل ما العمارة تشيل شقق أكتر على نفس المحول، كل ما العطل يبقى أوسع، والكهربا بتوفر فلوس لكن بتخلي نقطة الفشل واحدة.",
      "الأرقام: 10 مضيفين × 40 حاوية = 400 خدمة متأثرة، وده الرقم الأول على الشاشة. ولو كانت آلات افتراضية بنفس الكثافة، 10 × 20 = 200، وده الرقم التاني. والكثافة = 40 ÷ 20 = ×2، وده الرقم التالت، يعني نفس العتاد بيحطك قدام ضعف عدد الخدمات في نفس الحادثة.",
      "ليه ده يهمك بره الدرس؟ الفرق ده هو اللي بيحدد إذا كانت الثغرة حادثة صغيرة ولا أسبوع شغل، والإعدادات الأمنية الصلبة بتقلل الأثر لكن مش بتصفّره، فالتخطيط للاستجابة جزء من قرار الكثافة."
    ], why: "الخلاصة: الكثافة بتضاعف الفلوس الموفرة وبتضاعف حجم الحادثة، والقرار هو الموازنة بينهم."},
    en: {p: [
      "When a flaw appears in the operating system kernel, every container on that host needs action: an upgrade, a redeploy or a review. The number of affected services is hosts times containers per host. The higher the density, the larger the number, and that is the price of the density that saves money on ordinary days.",
      "Think of one electricity transformer in a building: if the transformer fails the whole building goes dark, not one flat. The more flats on the same transformer, the wider the failure, and the electricity saves money while making one point of failure.",
      "The numbers: 10 hosts times 40 containers is 400 affected services, the first figure on the screen. With virtual machines at the same density, 10 times 20 is 200, the second figure. Density is 40 divided by 20, so times 2, the third figure: the same hardware puts you in front of twice the number of services in the same incident.",
      "Why this matters outside the classroom: this gap decides whether the flaw is a small incident or a week of work, and hard security settings reduce the impact but do not erase it, so planning the response is part of the density decision."
    ], why: "The takeaway: density doubles the money saved and doubles the size of the incident, and the decision is the balance between them."}
  },
  eq: "affected = hosts * containers_per_host",
  simp: {ar: "يفترض أن كل الحاويات معرّضة بالتساوي؛ الإعدادات الصلبة تقلّل الأثر ولا تصفّره.", en: "Assumes all containers equally exposed; hardened settings reduce but do not zero the risk."},
  take: {ar: "مضيف واحد بمئة حاوية يعني مئة خدمة تحتاج مراجعة عند كل ثغرة نواة.", en: "One host with a hundred containers means a hundred services to review at every kernel flaw."},
  src: "NIST SP 800-190; CVE kernel advisories; Kubernetes security documentation.",
  ctl: [{k:'h', l:{ar:"عدد المضيفين", en:"Hosts"}, min:1, max:200, step:1, def:10, u:""},{k:'c', l:{ar:"حاويات لكل مضيف", en:"Containers per host"}, min:1, max:200, step:1, def:40, u:""},{k:'v', l:{ar:"آلات لكل مضيف", en:"VMs per host"}, min:1, max:100, step:1, def:20, u:""}],
  calc: function(p){var con=p.h*p.c, vm=p.h*p.v; return [{l:{ar:'خدمات متأثرة بالحاويات',en:'Containers affected'},v:VL.num(con,0),u:'',n:con},
 {l:{ar:'لو كانت آلات',en:'If VMs instead'},v:VL.num(vm,0),u:'',n:vm},
 {l:{ar:'الكثافة',en:'Density'},v:'x'+VL.num(p.c/p.v,1),u:'',n:p.c/p.v}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'آلات افتراضية',en:'VMs'},v:t[1].n,text:VL.num(t[1].n,0),color:g.P.b},
 {label:{ar:'حاويات',en:'Containers'},v:t[0].n,text:VL.num(t[0].n,0),color:g.P.c}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'كل عمود هو عدد ما يحتاج مراجعة عند ثغرة واحدة',en:'each bar is how many need review for one flaw'});}
};

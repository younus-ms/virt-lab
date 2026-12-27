export default {
  id: 90, cat: 'i',
  t: {ar: "حدود الثقة في تعدد المستأجرين", en: "Trust boundaries in multi-tenancy"},
  idea: {ar: "كل طبقة عزل تضيف حدًا للثقة. الحاويات على نواة واحدة حد واحد، والآلات حد لكل مستأجر، والعتاد المنفصل حد مادي.", en: "Every isolation layer adds a trust boundary. Containers on one kernel share one boundary, VMs give each tenant its own, separate hardware gives a physical one."},
  plain: {
    ar: {p: [
      "تعدد المستأجرين معناه إن أكتر من عميل أو فريق بيشغلوا على نفس العتاد، وكل واحد منهم مش عايز التاني يوصل لبياناته. حد الثقة هو الحد اللي بيفصل بينهم، وكل طبقة عزل بتضيف حد. الحاويات على نواة واحدة حدها هو النواة نفسها، والآلات الافتراضية بتدي كل مستأجر نواة، والعتاد المنفصل بيدي حد مادي.",
      "خدها بجيران في عمارة مقابل جيران في فيلا منفصلة: الجار في العمارة بينك وبينه حيطة، والجار في فيلا بينك وبينه سور وشوية مسافة. الاتنين جيران، بس مستوى الفصل مختلف، ولو حد قرر يخرب، الحيطة مش زي السور.",
      "الأرقام: 6 مستأجرين × طبقتين عزل = 12 حد ثقة، وده الرقم الأول على الشاشة. والأنوية المشتركة = 6، وده الرقم التاني، لأن كل المستأجرين على نفس النواة. وأقوى حد = kernel، وده الرقم التالت، لأن العزل لسه في مستوى النواة. جرّب ترفع الطبقات لـ 4 وشوف أقوى حد بيتحول لـ hardware.",
      "ليه ده يهمك بره الدرس؟ العدد لوحده مش مقياس: 12 حد في مستوى النواة مش أقوى من 3 حدود في مستوى الآلة، والقرار الحقيقي هو مين المستأجرين وقد إيه الثقة بينهم."
    ], why: "الخلاصة: قوة الحد أهم من عدده، ومستأجرين ما بيثقوش في بعض محتاجين حد أقوى من النواة."},
    en: {p: [
      "Multi-tenancy means more than one customer or team runs on the same hardware, and none of them wants another reaching its data. A trust boundary is the line separating them, and every isolation layer adds one. Containers on one kernel have the kernel itself as their boundary, virtual machines give each tenant its own kernel, and separate hardware gives a physical boundary.",
      "Think of neighbours in a block of flats against neighbours in detached houses: in the block there is a wall between you, in the detached house there is a fence and some distance. Both are neighbours, but the level of separation differs, and if someone decides to break through, a wall is not a fence.",
      "The numbers: 6 tenants times 2 isolation layers is 12 trust boundaries, the first figure on the screen. Shared kernels are 6, the second figure, because all tenants sit on the same kernel. The strongest boundary is kernel, the third figure, because isolation is still at kernel level. Raise the layers to 4 and the strongest boundary becomes hardware.",
      "Why this matters outside the classroom: the count alone is not a measure. Twelve boundaries at kernel level are not stronger than three at machine level, and the real decision is who the tenants are and how much they trust each other."
    ], why: "The takeaway: the strength of a boundary matters more than its count, and tenants who do not trust each other need something stronger than the kernel."}
  },
  eq: "boundaries = layers\nshared = kernel_shared ? 1 : 0",
  simp: {ar: "العدد وحده لا يقيس القوة؛ جودة كل حد أهم من عدده.", en: "The count alone does not measure strength; the quality of each boundary matters more."},
  take: {ar: "مستأجرون لا يثقون ببعضهم يحتاجون نواة لكل واحد، لا أسماء فقط.", en: "Tenants that do not trust each other need a kernel each, not just namespaces."},
  src: "NIST SP 800-190; Kubernetes multi-tenancy working group guidance.",
  ctl: [{k:'t', l:{ar:"عدد المستأجرين", en:"Tenants"}, min:1, max:100, step:1, def:6, u:""},{k:'l', l:{ar:"طبقات العزل", en:"Isolation layers"}, min:1, max:5, step:1, def:2, u:""}],
  calc: function(p){var shared=p.l<3?p.t:1, bound=p.t*p.l; return [{l:{ar:'حدود الثقة',en:'Trust boundaries'},v:String(bound),u:'',n:bound},
 {l:{ar:'أنوية مشتركة',en:'Shared kernels'},v:String(shared),u:'',n:shared},
 {l:{ar:'أقوى حد',en:'Strongest boundary'},v:p.l>=4?'hardware':(p.l>=3?'VM':'kernel'),u:'',n:p.l}];},
  draw: function(g,p,t,W,H,lang){var rows=[]; for(var i=1;i<=Math.min(p.t,8);i++) rows.push({name:{ar:'مستأجر '+i,en:'Tenant '+i},segs:[{v:p.l,color:i%2?g.P.a:g.P.b,text:String(p.l)+' layers'}]});
 g.lanes(rows,{y:90,rowH:Math.min(38,(H-130)/Math.min(p.t,8)),x:200});
 g.caption({ar:'كل صف مستأجر، والمقاطع طبقاته',en:'one row per tenant, segments are its layers'});}
};

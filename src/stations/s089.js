export default {
  id: 89, cat: 'i',
  t: {ar: "إسقاط القدرات الخطرة", en: "Dropping dangerous capabilities"},
  idea: {ar: "قدرات قليلة تفتح معظم أبواب النواة. إسقاطها لا يمنع الاختراق، لكنه يمنع تحويله إلى تحكم كامل.", en: "A few capabilities open most kernel doors. Dropping them does not stop a breach but stops it becoming full control."},
  plain: {
    ar: {p: [
      "في لينكس الصلاحيات الكبيرة مقسمة لوحدات اسمها قدرات، كل واحدة بتفتح باب معين في النواة. قدرات قليلة بس هي اللي بتفتح أخطر الأبواب، وأشهرها SYS_ADMIN اللي بتسمح بحاجات زي تركيب أنظمة ملفات وتغيير إعدادات الشبكة. لما تدي الحاوية 12 قدرة من 41، انت مش ديت 29% من الخطر، لأن القدرات مش متساوية في خطورتها.",
      "خدها بصلاحيات حساب على موقع: بدل ما تدّي حد كلمة السر كلها، الموقع بيسمح لك تدّيه صلاحية نشر بس، أو قراءة بس. الصلاحية المحددة دي بتمنع الحساب من إنه يعمل حاجات تانية حتى لو حد عرف الباسورد.",
      "الأرقام: المؤشر = (12 × 0.6 + 0 × 40) ÷ (41 × 0.6 + 40) × 100 = 7.2 ÷ 64.6 = 11.1%، وده الرقم الأول على الشاشة، يعني الخطر النسبي أقل بكتير من نسبة القدرات. القدرات الممنوحة 12، وده الرقم التاني. وأخطر قدرة ممنوحة: لا شيء، وده الرقم التالت. جرّب تشغّل SYS_ADMIN وشوف المؤشر بيقفز لـ 73%.",
      "ليه ده يهمك بره الدرس؟ إسقاط القدرات مش بيمنع الاختراق، بس بيمنع إن الاختراق يتحول لتحكم كامل، وده الفرق بين مشكلة في تطبيق ومشكلة في السيرفر كله."
    ], why: "الخلاصة: القدرات مش متساوية، وإسقاط قدرة واحدة خطيرة بيساوي أكتر من إسقاط عشر قدرات صغيرة."},
    en: {p: [
      "In Linux the big privileges are split into units called capabilities, each opening one door into the kernel. A few capabilities open the most dangerous doors, the best known being SYS_ADMIN, which allows things like mounting filesystems and changing network settings. Giving a container 12 capabilities out of 41 does not mean you gave 29 percent of the risk, because capabilities are not equal in danger.",
      "Think of permissions on a website account: instead of handing over the whole password, the site lets you grant publish only, or read only. That narrow permission stops the account doing anything else even if someone learns the password.",
      "The numbers: the indicator is (12 times 0.6 plus 0 times 40) divided by (41 times 0.6 plus 40) times 100, which is 7.2 divided by 64.6, so 11.1 percent, the first figure on the screen: relative risk far below the share of capabilities. Granted capabilities are 12, the second figure. Worst capability granted: none, the third figure. Turn on SYS_ADMIN and the indicator jumps to 73 percent.",
      "Why this matters outside the classroom: dropping capabilities does not prevent a breach, it prevents the breach becoming full control, and that is the difference between a problem in an application and a problem in the whole server."
    ], why: "The takeaway: capabilities are not equal, and dropping one dangerous capability outweighs dropping ten small ones."}
  },
  eq: "risk = sum(weight_i * granted_i)",
  simp: {ar: "الأوزان تقديرية بحسب ما تفتحه كل قدرة؛ ليست مقياسًا رسميًا.", en: "Weights are estimates of what each capability opens; they are not an official metric."},
  take: {ar: "إسقاط CAP_SYS_ADMIN وحده يغلق أخطر باب، وهو أول ما يُسأل عنه في المراجعة.", en: "Dropping CAP_SYS_ADMIN alone closes the most dangerous door and is the first thing a review asks about."},
  src: "Linux capabilities(7); Docker documentation, cap-drop; Kubernetes security context.",
  ctl: [{k:'g', l:{ar:"قدرات ممنوحة", en:"Granted"}, min:1, max:41, step:1, def:12, u:""},{k:'t', l:{ar:"إجمالي القدرات", en:"Total"}, min:20, max:60, step:1, def:41, u:""},{k:'a', l:{ar:"منها SYS_ADMIN", en:"Including SYS_ADMIN"}, min:0, max:1, step:1, def:0, u:""}],
  calc: function(p){var risk=(p.g*0.6+p.a*40)/ (p.t*0.6+40)*100; return [{l:{ar:'مؤشر الخطر النسبي',en:'Relative risk'},v:VL.num(risk,1),u:'%',n:risk},
 {l:{ar:'قدرات ممنوحة',en:'Granted'},v:String(p.g),u:'',n:p.g},
 {l:{ar:'أخطر قدرة',en:'Worst capability'},v:p.a?'SYS_ADMIN':'none',u:'',n:p.a}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'جذر كامل',en:'Full root'},v:100,text:'100',color:g.P.d},
 {label:{ar:'بعد الإسقاط',en:'After dropping'},v:t[0].n,text:VL.num(t[0].n,1),color:g.P.b}],{y:130,rowH:80,x:250,max:100});
 g.caption({ar:'المؤشر نسبي داخل هذا النموذج، لا نسبة مطلقة',en:'relative within this model, not an absolute percentage'});}
};

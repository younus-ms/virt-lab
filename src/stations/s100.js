export default {
  id: 100, cat: 'j',
  t: {ar: "بطاقة القرار الموزونة", en: "The weighted decision scorecard"},
  idea: {ar: "لا يوجد خيار أفضل دائمًا. اجمع المعايير بأوزان تناسب حالتك، ودع النتيجة ترشدك بدل أن تقرر بالانطباع.", en: "No option is always better. Combine criteria with weights that fit your case and let the result guide you instead of an impression."},
  plain: {
    ar: {p: [
      "مفيش خيار أفضل دائمًا: الآلة بتكسب في العزل والنضج، والحاوية بتكسب في الكثافة وسرعة البدء. بطاقة القرار بتعمل حاجة بسيطة: بتدي كل معيار وزن يعكس أهميته عندك، وبتدي كل خيار درجة في كل معيار، وبعدين بتجمع: النتيجة = مجموع (الوزن × الدرجة) ÷ مجموع الأوزان. الأرقام اللي بتطلع بتقارن الخيارين، والوزن هو اللي بيغير النتيجة.",
      "خدها باختيار عربية: لو الأمان أهم عندك من السعر، بتحط وزن الأمان عالي، والترتيب بيتغير وانت ما غيرتش أي عربية. البطاقة مش بتقرر عنك، هي بتخليك تشوف إيه اللي بيقرر فعلًا.",
      "الأرقام: الآلات = (6×60 + 7×95 + 5×40 + 6×95) ÷ 24 × 100 = 74.8 من 100، وده الرقم الأول على الشاشة. والحاويات = (6×95 + 7×55 + 5×95 + 6×85) ÷ 24 × 100 = 80.8، وده الرقم التاني. والتوصية containers لأن 80.8 أكبر، وده الرقم التالت. جرّب ترفع وزن العزل من 7 لـ 10 وشوف الترتيب بينقلب.",
      "ليه ده يهمك بره الدرس؟ كل خلاف تقني بين فريقين غالبًا خلاف على الأوزان مش على الحقائق، والبطاقة بتحول الجدال من «أيهما أحسن» إلى «إيه المهم عندنا»، وده سؤال ليه إجابة."
    ], why: "الخلاصة: القرار مش في الخيار، هو في الأوزان، فاتفق على الأوزان الأول وبعدين اختار."},
    en: {p: [
      "No option is always better: machines win on isolation and maturity, containers win on density and start speed. A decision scorecard does something simple: it gives each criterion a weight reflecting how much it matters to you, gives each option a score on each criterion, then combines: score equals the sum of (weight times score) divided by the sum of weights. The resulting figures compare the two options, and the weights are what move the result.",
      "Think of choosing a car: if safety matters more to you than price, you give safety a high weight, and the ranking changes without changing any car. The card does not decide for you, it lets you see what is actually deciding.",
      "The numbers: machines give (6 times 60 plus 7 times 95 plus 5 times 40 plus 6 times 95) divided by 24 times 100, so 74.8 out of 100, the first figure on the screen. Containers give (6 times 95 plus 7 times 55 plus 5 times 95 plus 6 times 85) divided by 24 times 100, so 80.8, the second figure. The recommendation is containers because 80.8 is higher, the third figure. Raise the isolation weight from 7 to 10 and the ranking flips.",
      "Why this matters outside the classroom: most technical disagreements between teams are disagreements about weights rather than about facts, and the card turns the argument from which is better into what matters to us, which is a question with an answer."
    ], why: "The takeaway: the decision is not in the option, it is in the weights, so agree the weights first and then choose."}
  },
  eq: "score = sum(w_i * s_i) / sum(w_i)",
  simp: {ar: "الدرجات تقديرية؛ الأوزان هي ما يجب أن تناقشه مع فريقك.", en: "Scores are estimates; the weights are what you should argue about with your team."},
  take: {ar: "غيّر وزن الأمان إلى الضعف وسترى الترتيب ينقلب، وهذا هو الغرض من البطاقة.", en: "Double the security weight and the ranking flips, which is the point of the card."},
  src: "NIST SP 800-190; CNCF cloud native landscape; vendor consolidation studies.",
  ctl: [{k:'w1', l:{ar:"وزن الكثافة", en:"Density weight"}, min:0, max:10, step:1, def:6, u:""},{k:'w2', l:{ar:"وزن العزل", en:"Isolation weight"}, min:0, max:10, step:1, def:7, u:""},{k:'w3', l:{ar:"وزن سرعة البدء", en:"Startup weight"}, min:0, max:10, step:1, def:5, u:""},{k:'w4', l:{ar:"وزن النضج", en:"Maturity weight"}, min:0, max:10, step:1, def:6, u:""}],
  calc: function(p){var vm=(p.w1*60+p.w2*95+p.w3*40+p.w4*95)/100, ct=(p.w1*95+p.w2*55+p.w3*95+p.w4*85)/100, sum=p.w1+p.w2+p.w3+p.w4;
 var v=100*vm/sum, c=100*ct/sum; return [{l:{ar:'الآلات',en:'VMs'},v:VL.num(v,1),u:'/100',n:v},
 {l:{ar:'الحاويات',en:'Containers'},v:VL.num(c,1),u:'/100',n:c},
 {l:{ar:'التوصية',en:'Recommendation'},v:v>=c?'VMs':'containers',u:'',n:Math.max(v,c)}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'آلات افتراضية',en:'VMs'},v:t[0].n,text:VL.num(t[0].n,1),color:g.P.c},
 {label:{ar:'حاويات',en:'Containers'},v:t[1].n,text:VL.num(t[1].n,1),color:g.P.b}],{y:130,rowH:80,x:250,max:100});
 g.caption({ar:'غيّر الأوزان وشاهد الترتيب يتحرك',en:'change the weights and watch the ranking move'});}
};

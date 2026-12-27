export default {
  id: 18, cat: 'b',
  t: {ar: "قانون أمدال داخل المضيف", en: "Amdahl law inside a host"},
  idea: {ar: "تسريع جزء من الحمل لا يسرّع الحمل كله. قانون أمدال يحدد السقف الذي تصطدم به عند إضافة أنوية أو تحسين مسار.", en: "Speeding up part of a workload does not speed up all of it. Amdahl law gives the ceiling you hit when adding cores or optimising a path."},
  plain: {
    ar: {p: [
      "قانون أمدال بيجاوب على سؤال بيتكرر كتير: عندي حمل شغال، حسّنت جزء منه أو زودت أنوية، التسريع الكلي هيبقى قد إيه؟ الإجابة إن الجزء اللي مش بيتوازى، يعني اللي لازم يتنفذ خطوة ورا خطوة، هو اللي بيحدد السقف. حتى لو الجزء المتوازي بقى أسرع بمرات كتير، الخطوة الواحدة دي بتفضل موجودة وبتستنى.",
      "خدها بخط إنتاج في مصنع: خمس مراحل، أربعة منهم بيشتغلوا في نفس الوقت ومرحلة واحدة لازم تخلص الأول. لو ضاعفت سرعة الأربعة، الخط كله هيتسرع شوية، لكن الإنتاج مش هيتضاعف لأن المرحلة البطيئة لسه بتوقف الطابور. عشان كده المصانع بتحاول تسرّع المرحلة البطيئة نفسها، مش بس اللي حواليها.",
      "الأرقام: الجزء المتوازي 80% من الحمل، والتسريع اللي عملته فيه 8 مرات. التسريع الكلي = 1 ÷ ((1 − 0.8) + 0.8 ÷ 8) = 1 ÷ (0.2 + 0.1) = 3.33 مرة، وده الرقم الأول على الشاشة. السقف النظري = 1 ÷ (1 − 0.8) = 5 مرات، وده الرقم التاني، يعني مهما سرّعت الجزء المتوازي، مش هتعدي 5. والمتبقي = 3.33 ÷ 5 = 66.7% من السقف، وده الرقم التالت.",
      "ليه ده يهمك بره الدرس؟ لو المبرمج قال لك إنه سرّع قاعدة البيانات 8 مرات، الرقم ده مش هتلاقيه على الشاشة، لأن فيه 20% من الشغل مش هيتسرع أبدًا، والحل في المرحلة دي بالتحديد."
    ], why: "الخلاصة: السقف بيحدده الجزء اللي مش بيتوازى، فابدأ منه بدل ما تصرف على الباقي."},
    en: {p: [
      "Amdahl law answers a question that comes up constantly: I have a workload, I improved part of it or added cores, how much faster will the whole thing be? The answer is that the part which cannot be parallelised, meaning it must run step after step, sets the ceiling. Even if the parallel part becomes many times faster, that one serial step remains and everything waits for it.",
      "Think of a production line with five stages: four can work at the same time, one must finish first. Double the speed of the four and the line gets a little faster, but output does not double, because the slow stage still holds up the queue. That is why factories try to speed up the slow stage itself, not only what surrounds it.",
      "The numbers: the parallel part is 80 percent of the workload and you made it 8 times faster. Overall speedup is 1 divided by ((1 minus 0.8) plus 0.8 divided by 8), which is 1 divided by (0.2 plus 0.1), so 3.33 times, the first figure on the screen. The theoretical ceiling is 1 divided by (1 minus 0.8), so 5 times, the second figure: however fast you make the parallel part you will not pass 5. What remains is 3.33 divided by 5, so 66.7 percent of the ceiling, the third figure.",
      "Why this matters outside the classroom: when an engineer tells you the database is 8 times faster, you will not see that number on the dashboard, because 20 percent of the work never speeds up, and that is where the fix belongs."
    ], why: "The takeaway: the serial part sets the ceiling, so start there instead of spending on the rest."}
  },
  eq: "S = 1 / ((1 - p) + p / s)",
  simp: {ar: "يفترض أن الجزء المتوازي يقبل التقسيم بلا حد، ولا يحسب كلفة التنسيق بين الأنوية.", en: "Assumes the parallel part splits without limit and ignores coordination cost between cores."},
  take: {ar: "إذا كان 20% من الحمل تسلسليًا، فلن يتجاوز التسريع خمسة أضعاف مهما أضفت من أنوية.", en: "With 20 percent serial work, speedup never exceeds five times no matter how many cores you add."},
  src: "Gene Amdahl, Validity of the single processor approach, AFIPS 1967.",
  ctl: [{k:'p', l:{ar:"نسبة الجزء المتوازي %", en:"Parallel share %"}, min:0, max:100, step:5, def:80, u:""},{k:'s', l:{ar:"تسريع الجزء المتوازي", en:"Speedup of that part"}, min:1, max:64, step:1, def:8, u:""}],
  calc: function(p){var q=p.p/100, S=1/((1-q)+q/p.s), ceil=1/(1-q); return [{l:{ar:'التسريع الكلي',en:'Overall speedup'},v:VL.num(S,2),u:'x',n:S},
 {l:{ar:'السقف النظري',en:'Theoretical ceiling'},v:VL.num(ceil,2),u:'x',n:ceil},
 {l:{ar:'المتبقي من السقف',en:'Room left'},v:VL.num(100*S/ceil,1),u:'%',n:100*S/ceil}];},
  draw: function(g,p,t,W,H,lang){var q=p.p/100, f=function(x){return 1/((1-q)+q/x);};
 g.plot(f,{xmin:1,xmax:64,ymin:1,ymax:Math.min(20,1/(1-q)*1.2),mark:{x:p.s,y:f(p.s),label:VL.num(f(p.s),2)+'x'},xlab:{ar:'تسريع الجزء المتوازي',en:'parallel speedup'},ylab:{ar:'التسريع الكلي',en:'overall'}});
 g.caption({ar:'المنحنى يستوي عند السقف مهما زاد المحور الأفقي',en:'the curve flattens at the ceiling however far the axis goes'});}
};

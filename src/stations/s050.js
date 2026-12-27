export default {
  id: 50, cat: 'e',
  t: {ar: "ذاكرة البناء", en: "The build cache"},
  idea: {ar: "كل تعليمة لها بصمة من مدخلاتها. إن لم تتغير، يعيد البناء استخدام الناتج بدل تنفيذها. تغيير سطر واحد يبطل ما بعده.", en: "Each instruction has a fingerprint of its inputs. If unchanged, the build reuses the result instead of running it. Changing one line invalidates everything after it."},
  plain: {
    ar: {p: [
      "كل سطر في ملف البناء ليه بصمة بتتحسب من مدخلاته: الملفات اللي بياخدها والأمر اللي بينفذه. لو البصمة زي ما هي، البناء بيعيد استخدام الناتج القديم بدل ما ينفذ السطر تاني. لكن أول سطر يتغير، كل السطور اللي بعده بتفقد البصمة بتاعتها، لأن مدخلاتها اتغيرت، وبتتنفذ من الأول. ده اللي اسمه ذاكرة البناء.",
      "خدها بطبخ: انت قطعت الخضار امبارح وحطيتها في التلاجة. النهاردة لو هتعمل نفس الطبق، بتستخدم اللي اتقطع جاهز بدل ما تقطعه تاني. لكن لو غيرت الطبق، القطع القديمة مش هتنفع، وهتعيد التحضير من الأول.",
      "الأرقام: 14 خطوة × 20 ثانية = 280 ثانية للبناء الكامل، وده الرقم الأول على الشاشة. لو 3 خطوات بس هي اللي اتغيرت، البناء = 3 × 20 = 60 ثانية، وده الرقم التاني. والوفر = (1 − 60 ÷ 280) × 100 = 78.6%، وده الرقم التالت. جرّب تحط الخطوات المتغيرة 14 وشوف الوفر بيبقى صفر.",
      "ليه ده يهمك بره الدرس؟ ذاكرة البناء هي الفرق بين فريق بيصبر دقيقتين وفريق بيصبر ساعة، وهي سبب وجود قاعدة الترتيب المعروفة: حط اللي بيتغير قليلًا فوق، واللي بيتغير كتير تحت."
    ], why: "الخلاصة: سطر واحد متغير بيبطل كل اللي بعده، فالترتيب هو اللي بيحدد إصابة الذاكرة."},
    en: {p: [
      "Every line in a build file has a fingerprint computed from its inputs: the files it takes and the command it runs. If the fingerprint is unchanged, the build reuses the previous result instead of running the line again. But the first line that changes makes every line after it lose its fingerprint, because their inputs changed, so they run from scratch. That is the build cache.",
      "Think of cooking: you chopped the vegetables yesterday and put them in the fridge. Today, if you are making the same dish, you use the chopped ones instead of chopping again. But if you change the dish, the old pieces are no good and you start the preparation over.",
      "The numbers: 14 steps times 20 seconds is 280 seconds for a full build, the first figure on the screen. If only 3 steps changed, the build is 3 times 20, so 60 seconds, the second figure. The saving is (1 minus 60 divided by 280) times 100, which is 78.6 percent, the third figure. Set the changed steps to 14 and the saving becomes zero.",
      "Why this matters outside the classroom: the build cache is the difference between a team waiting two minutes and a team waiting an hour, and it is why the ordering rule exists: put what rarely changes on top and what changes often at the bottom."
    ], why: "The takeaway: one changed line invalidates everything after it, so ordering is what decides cache hits."}
  },
  eq: "t = cached_steps * 0 + changed_steps * step_time",
  simp: {ar: "يفترض أن كل خطوة تكلّف الزمن نفسه؛ الخطوات الشبكية أبطأ بكثير.", en: "Assumes every step costs the same; network steps cost far more."},
  take: {ar: "رتّب ملف البناء من الأثبت إلى الأكثر تغيرًا، فتحصل على أكبر إصابة.", en: "Order the Dockerfile from most stable to most volatile to maximise hits."},
  src: "Docker documentation, build cache invalidation; BuildKit overview.",
  ctl: [{k:'n', l:{ar:"عدد الخطوات", en:"Steps"}, min:3, max:40, step:1, def:14, u:""},{k:'t', l:{ar:"زمن الخطوة ثانية", en:"Step seconds"}, min:1, max:300, step:1, def:20, u:""},{k:'ch', l:{ar:"خطوات تغيرت", en:"Changed steps"}, min:1, max:40, step:1, def:3, u:""}],
  calc: function(p){var full=p.n*p.t, inc=p.ch*p.t; return [{l:{ar:'بناء كامل',en:'Full build'},v:VL.num(full,0),u:'s',n:full},
 {l:{ar:'بناء بذاكرة',en:'Cached build'},v:VL.num(inc,0),u:'s',n:inc},
 {l:{ar:'الوفر',en:'Saving'},v:VL.num(100*(1-inc/full),1),u:'%',n:100*(1-inc/full)}];},
  draw: function(g,p,t,W,H,lang){g.lanes([{name:{ar:'بناء كامل',en:'Full build'},segs:[{v:p.n,color:g.P.d,text:String(p.n)+' steps'}]},
 {name:{ar:'بناء بذاكرة',en:'Cached build'},segs:[{v:Math.max(0,p.ch-1),color:g.P.b,text:'hit'},{v:p.ch,color:g.P.a,text:'changed'},{v:Math.max(0,p.n-p.ch-1),color:g.P.line,text:'hit'}]}],{y:120,rowH:80,x:230});
 g.caption({ar:'الخطوات بعد أول تغيير تُعاد كلها',en:'every step after the first change is redone'});}
};

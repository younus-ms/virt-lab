export default {
  id: 26, cat: 'c',
  t: {ar: "تضخيم الكتابة وعمر القرص", en: "Write amplification and SSD endurance"},
  idea: {ar: "القرص الصلب يكتب بوحدات أكبر من الطلب، ويكتب مرات أكثر بسبب جمع البيانات. العمر يقاس بحجم الكتابة الفعلية لا المطلوبة.", en: "Flash writes in larger units than the request and rewrites for garbage collection. Endurance is spent on actual writes, not requested ones."},
  plain: {
    ar: {p: [
      "القرص الصلب (SSD) بيتحمل عدد محدود من مرات الكتابة قبل ما يبوظ، والرقم ده بيبقى مكتوب في ورقة بيانات القرص باسم TBW، يعني إجمالي التيرابايت اللي يقدر يكتبها في عمره. المشكلة إن اللي بيتكتب فعلًا أكتر من اللي البرنامج بيطلبه، لأن القرص بيكتب بوحدات أكبر وبيمسح ويعيد ترتيب خلايا لتفضى مكان، والفرق ده اسمه تضخيم الكتابة. فعمر القرص بيتحسب بالكتابة الفعلية، يعني الطلب مضروب في التضخيم.",
      "خدها بدفتر وقلم رصاص: عايز تعدل كلمة، فبتستخدم الأستيكة وتمسح الصفحة كلها وتكتبها من جديد. الكلمة اللي اتغيرت واحدة، بس الشغل اللي عملته صفحة. لو ده حصل كل يوم، الدفتر يخلص قبل وقته بكتير، والورق ماكانش ناقص، الشغل الزايد هو اللي خد الورق.",
      "الأرقام: التحمّل 1200 تيرابايت، وتضخيم الكتابة 3 أضعاف، والكتابة اليومية المطلوبة 2 تيرابايت. الكتابة الفعلية = 2 × 3 = 6 تيرابايت يوميًا، وده الرقم التاني على الشاشة. العمر = 1200 ÷ (3 × 2 × 365) = 0.55 سنة، يعني حوالي نص سنة، وده الرقم الأول. والحجم الكلي للعمر = 1200 ÷ 1024 = 1.2 بيتابايت، وده الرقم التالت. جرّب تنزل التضخيم لـ 1 وشوف العمر بيبقى 1.6 سنة.",
      "ليه ده يهمك بره الدرس؟ كتير من الأقراص بتموت في مراكز البيانات قبل ميعادها المعلن، ومحدش فاهم السبب، والسبب في الغالب تضخيم كتابة عالي جاي من طريقة تخزين البيانات مش من القرص نفسه."
    ], why: "الخلاصة: العمر بيتحسب بالكتابة الفعلية، فتضخيم أقل معناه عمر أطول، وأي تغيير في طريقة التخزين بيغيّر الرقم ده."},
    en: {p: [
      "A flash drive takes a limited number of writes before it fails, and that figure appears on its data sheet as TBW, the total terabytes it can write over its life. The trouble is that what is actually written exceeds what the program asked for, because the drive writes in larger units and erases and rearranges cells to free space, and that gap is write amplification. So drive life is counted in actual writes, meaning requested writes multiplied by amplification.",
      "Think of a notebook and a pencil: you want to change one word, so you rub out the whole page and rewrite it. One word changed, but the work you did was a page. Do that every day and the notebook runs out far ahead of schedule, and the paper was not short, the extra work ate it.",
      "The numbers: endurance 1200 terabytes, write amplification 3 times, and requested daily writes 2 terabytes. Actual writes are 2 times 3, so 6 terabytes a day, the second figure on the screen. Life is 1200 divided by (3 times 2 times 365), which is 0.55 years, about half a year, the first figure. Total endurance is 1200 divided by 1024, so 1.2 petabytes, the third figure. Drop amplification to 1 and life becomes 1.6 years.",
      "Why this matters outside the classroom: many drives in data centres die before their stated date and nobody understands why, and the cause is usually high write amplification produced by how data is stored rather than by the drive itself."
    ], why: "The takeaway: life is counted in actual writes, so less amplification means a longer life, and any change in how data is stored moves that number."}
  },
  eq: "life_years = TBW / (WAF * daily_writes_TB * 365)",
  simp: {ar: "قيمة TBW تختلف بين الأقراص؛ الأرقام هنا توضيحية وتحتاج قراءة ورقة البيانات.", en: "TBW varies by drive; the figures here are illustrative and need the datasheet."},
  take: {ar: "تضخيم 4 أضعاف يعني عمرًا ربع الحقيقي؛ راقب الكتابة الفعلية لا المطلوبة.", en: "Four times amplification means a quarter of the life; watch actual writes, not requested ones."},
  src: "Samsung and Micron SSD datasheets; JEDEC JESD218 endurance standard.",
  ctl: [{k:'tbw', l:{ar:"تحمّل القرص PBW", en:"Drive endurance TBW"}, min:100, max:10000, step:100, def:1200, u:""},{k:'waf', l:{ar:"تضخيم الكتابة", en:"Write amplification"}, min:1, max:10, step:0.1, def:3, u:""},{k:'d', l:{ar:"كتابة يومية TB", en:"Daily writes TB"}, min:0.1, max:20, step:0.1, def:2, u:""}],
  calc: function(p){var life=p.tbw/(p.waf*p.d*365); return [{l:{ar:'العمر المتوقع',en:'Expected life'},v:VL.num(life,1),u:'years',n:life},
 {l:{ar:'كتابة فعلية يومية',en:'Actual daily writes'},v:VL.num(p.d*p.waf,1),u:'TB',n:p.d*p.waf},
 {l:{ar:'حجم العمر الكلي',en:'Total endurance'},v:VL.num(p.tbw/1024,1),u:'PB',n:p.tbw/1024}];},
  draw: function(g,p,t,W,H,lang){var f=function(x){return p.tbw/(x*p.d*365);};
 g.plot(f,{xmin:1,xmax:10,ymin:0,ymax:Math.max(2,t[0].n*1.5),mark:{x:p.waf,y:f(p.waf),label:VL.num(f(p.waf),1)+'y'},xlab:{ar:'تضخيم الكتابة',en:'write amplification'},ylab:{ar:'العمر سنوات',en:'life, years'}});
 g.caption({ar:'العلاقة عكسية: كل مضاعفة في التضخيم تنصف العمر',en:'inverse: each doubling of amplification halves the life'});}
};

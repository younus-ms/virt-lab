export default {
  id: 6, cat: 'a',
  t: {ar: "التجاوز في الذاكرة واستعادة البالون", en: "Memory overcommit and ballooning"},
  idea: {ar: "يمكن بيع ذاكرة أكثر من الموجودة اعتمادًا على أن الآلات لا تلمس كل صفحة. عند الضغط يستعيد البالون صفحات من الآلات التي لا تحتاجها.", en: "You can sell more memory than exists because guests rarely touch every page. Under pressure the balloon reclaims pages from guests that do not need them."},
  plain: {
    ar: {p: [
      "فيه حاجة غريبة في المحاكاة الافتراضية: ممكن تبيع للآلات ذاكرة أكتر من الذاكرة الموجودة فعلًا في الجهاز، والبيع ده اسمه «التجاوز». بيشتغل لأن الآلة الوهمية نادرًا ما بتلمس كل صفحة من ذاكرتها، والصفحة أصغر وحدة ذاكرة بيشتغل عليها النظام. لكن لما كل الآلات تشتغل في نفس الوقت، الهايبرفايزر بيطلب من برنامج صغير جوه كل آلة اسمه «البالون» إنه يستعيد صفحات مش مستخدمة ويرجعها للمضيف، والبرنامج ده بياخد ذاكرة من الضيف من غير ما يوقفه.",
      "خدها بقاعة حفلة فيها 60 كرسي والمنظم باع 100 تذكرة، لأنه عارف إن مش كل الناس هتيجي. لما الجمهور يجي كله في نفس الليلة، المنظم بيطلب من اللي واقفين من غير ما يقعدوا إنهم يمشوا، أو بيضيف كراسي لو عنده. طول ما فيه ناس مش جاية، الحيلة شغالة؛ لما الكل يجي، الحيلة بتقع.",
      "الأرقام: 60 آلة × 16 جيجابايت = 960 جيجابايت مخصصة، وده الرقم الأول على الشاشة. المضيف عنده 512 بس، فنسبة التجاوز = (960 ÷ 512 − 1) × 100 = 87.5%، يعني بتوعد بـ 87.5% أكتر من اللي موجود. والفرق اللي لازم البالون يرجّعه = 960 − 512 = 448 جيجابايت، وده الرقم التالت. جرّب ترفع عدد الآلات لـ 70 وشوف الـ 448 بتكبر إزاي.",
      "ليه ده يهمك بره الدرس؟ التجاوز مش غش، هو قرار مدروس بشرط تعرف سلوك الأعباء. لو كل الآلات على نفس الجدول الزمني، يعني كلها بتشتغل 9 الصبح، أنت مش بتوفر، أنت بسأجل المشكلة."
    ], why: "الخلاصة: التجاوز بيعمل فلوس طول ما فيه آلات سايبة، وأول ما الكل يشتغل مع بعض بيظهر التبديل على القرص."},
    en: {p: [
      "There is an odd thing in virtualisation: you can sell the machines more memory than the machine actually has, and that sale is called overcommit. It works because a virtual machine rarely touches every page of its memory, a page being the smallest block of memory the system manages. But when every machine works at once, the hypervisor asks a small program inside each guest, called the balloon, to give back pages nobody is using, and that program takes memory from the guest without stopping it.",
      "Think of a concert hall with 60 seats where the organiser sold 100 tickets, knowing not everyone comes. When the whole audience arrives on the same night, he asks those standing with nothing to do to leave, or adds chairs if he has them. While some stay away the trick holds; when everyone comes, it fails.",
      "The numbers: 60 machines times 16 gigabytes is 960 gigabytes assigned, the first figure on the screen. The host has only 512, so the overcommit is (960 divided by 512, minus 1) times 100, which is 87.5 percent: you promised 87.5 percent more than you own. The gap the balloon must return is 960 minus 512, so 448 gigabytes, the third figure. Raise the machine count to 70 and watch the 448 grow.",
      "Why this matters outside the classroom: overcommit is not cheating, it is a studied decision on condition you know how the workloads behave. If every machine runs on the same schedule, all starting at nine in the morning, you are not saving, you are only delaying the problem."
    ], why: "The takeaway: overcommit pays while some machines are idle. The moment they all work together, swapping to disk appears."},
  },
  eq: "assigned = n * m\nover = 100 * (assigned / C - 1)\nballoon = max(0, assigned - C)",
  simp: {ar: "يفترض أن كل آلة تستطيع التنازل عن نفس المقدار، بينما الآلات المشغولة لا تتنازل بسهولة.", en: "Assumes every VM can give back the same amount, while busy guests cannot give much."},
  take: {ar: "التجاوز يعمل حتى تصبح كل الآلات مشغولة في وقت واحد، وعندها يظهر التبديل على القرص.", en: "Overcommit works until every VM is busy at once, and then swapping to disk appears."},
  src: "VMware vSphere Resource Management, memory ballooning; Linux kernel documentation, virtio-balloon.",
  ctl: [{k:'n', l:{ar:"عدد الآلات", en:"VMs"}, min:10, max:400, step:10, def:60, u:""},{k:'m', l:{ar:"ذاكرة كل آلة GB", en:"Memory per VM GB"}, min:2, max:64, step:2, def:16, u:""},{k:'c', l:{ar:"ذاكرة المضيف GB", en:"Host memory GB"}, min:64, max:2048, step:64, def:512, u:""}],
  calc: function(p){var a=p.n*p.m, ov=100*(a/p.c-1), b=Math.max(0,a-p.c); return [{l:{ar:'ذاكرة مخصّصة',en:'Assigned memory'},v:VL.num(a,0),u:'GB',n:a},
 {l:{ar:'نسبة التجاوز',en:'Overcommit'},v:VL.num(ov,1),u:'%',n:ov},
 {l:{ar:'يجب استعادته بالبالون',en:'Must be reclaimed'},v:VL.num(b,0),u:'GB',n:b}];},
  draw: function(g,p,t,W,H,lang){var a=p.n*p.m,b=Math.max(0,a-p.c);
 g.bars([{label:{ar:'ذاكرة المضيف',en:'Host memory'},v:p.c,text:VL.num(p.c,0),color:g.P.b},
 {label:{ar:'مخصّص للآلات',en:'Assigned to VMs'},v:a,text:VL.num(a,0),color:g.P.a},
 {label:{ar:'البالون المطلوب',en:'Balloon required'},v:b,text:VL.num(b,0),color:g.P.d}],{y:110,rowH:64,x:250});
 g.caption({ar:'البالون ليس ذاكرة إضافية، بل استعادة من داخل الآلات',en:'the balloon is not extra memory, it is reclaim from inside the guests'});}
};

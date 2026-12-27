export default {
  id: 54, cat: 'f',
  t: {ar: "نفاد منافذ الترجمة", en: "NAT port exhaustion"},
  idea: {ar: "كل اتصال خارجي يأخذ منفذًا على عنوان المضيف. عدد المنافذ محدود، ومعدل الاتصالات يحدد متى تنفد.", en: "Every outbound connection takes a port on the host address. Ports are finite, and the connection rate sets when they run out."},
  plain: {
    ar: {p: [
      "لما حاوية تخرج للإنترنت، الاتصال بياخد رقمًا على عنوان المضيف اسمه منفذ، والمنفذ هو اللي بيرجّع الرد للاتصال الصح. عدد المنافذ المتاحة محدود، ومحدود أكتر في نطاق معين. كل اتصال بيحتفظ بالمنفذ بتاعه مدة اسمها المهلة، ولو عدد الاتصالات الجديدة في الثانية كبير، المنافذ بتخلص والاتصالات الجديدة بتفشل.",
      "خدها بخط تليفون واحد في مكتب: كل مكالمة خارجية بتاخد خط فرعي، والخط الرئيسي عنده عدد خطوط فرعية محدود. لو كل الموظفين بيتصلوا في نفس الوقت، الخطوط تخلص، واللي بعدهم يسمع مشغول. المهلة هي المدة اللي الخط بيفضل محجوز فيها بعد ما المكالمة تخلص.",
      "الأرقام: 2000 اتصال جديد في الثانية × 60 ثانية مهلة = 120,000 منفذ مطلوب، وده الرقم الأول على الشاشة. المتاح 64,511 منفذ، وده الرقم التاني. فالحالة exhausted، وده الرقم التالت. جرّب تنزل المهلة لـ 30 ثانية: يبقى 60,000 منفذ، وتحت المتاح، والحالة تتحول لـ ok.",
      "ليه ده يهمك بره الدرس؟ ده عطل حقيقي بيحصل في الخدمات اللي بتفتح اتصالات كتير وسريعة، زي خدمات الأخبار والإعلانات، والعلاج مش في الكود، هو في تقليل عدد الاتصالات أو زيادة نطاق المنافذ أو تقليل المهلة."
    ], why: "الخلاصة: المنافذ مورد محدود، وعدد الاتصالات × مدة الاحتفاظ هو الرقم اللي يحكم إذا كانت الشبكة هتصمد."},
    en: {p: [
      "When a container reaches the internet, the connection takes a number on the host address called a port, and the port is what brings the reply back to the right connection. Available ports are limited, and more limited inside a given range. Every connection holds its port for a period called the timeout, and if new connections per second are high, ports run out and new connections fail.",
      "Think of one phone line in an office: every outside call takes an extension, and the main line has a limited number of extensions. If everyone calls at once the extensions run out and the next person hears busy. The timeout is how long an extension stays reserved after the call ends.",
      "The numbers: 2000 new connections per second times a 60 second timeout is 120,000 ports needed, the first figure on the screen. Available are 64,511, the second figure. So the state is exhausted, the third figure. Set the timeout to 30 seconds and you need 60,000 ports, below the limit, and the state becomes ok.",
      "Why this matters outside the classroom: this is a real outage in services that open many fast connections, such as news and advertising services, and the cure is not in the code but in fewer connections, a wider port range or a shorter timeout."
    ], why: "The takeaway: ports are a limited resource, and connections times hold time is the number that decides whether the network holds."}
  },
  eq: "ports = range_size\nlifetime = ports / rate",
  simp: {ar: "يفترض أن كل اتصال يحتفظ بالمنفذ حتى انتهاء المهلة؛ في الواقع يُعاد استخدام المنافذ.", en: "Assumes each connection holds its port until timeout; real NAT reuses ports."},
  take: {ar: "عشرون ألف اتصال في الثانية بمهلة دقيقة يعني مليون منفذ، أي أكثر من المتاح.", en: "Twenty thousand connections a second with a one minute timeout needs a million ports, more than exists."},
  src: "RFC 3022, traditional NAT; Linux conntrack documentation.",
  ctl: [{k:'rng', l:{ar:"حجم نطاق المنافذ", en:"Port range"}, min:1000, max:64511, step:500, def:64511, u:""},{k:'rate', l:{ar:"اتصالات جديدة في الثانية", en:"New connections per second"}, min:10, max:20000, step:10, def:2000, u:""},{k:'to', l:{ar:"مهلة الاحتفاظ ثانية", en:"Hold timeout s"}, min:10, max:600, step:10, def:60, u:""}],
  calc: function(p){var need=p.rate*p.to, ok=need<=p.rng; return [{l:{ar:'منافذ مطلوبة',en:'Ports needed'},v:VL.num(need,0),u:'',n:need},
 {l:{ar:'منافذ متاحة',en:'Ports available'},v:VL.num(p.rng,0),u:'',n:p.rng},
 {l:{ar:'الحالة',en:'State'},v:ok?'ok':'exhausted',u:'',n:need}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'متاح',en:'Available'},v:p.rng,text:VL.num(p.rng,0),color:g.P.b},
 {label:{ar:'مطلوب',en:'Needed'},v:t[0].n,text:VL.num(t[0].n,0),color:t[0].n>p.rng?g.P.d:g.P.a}],{y:130,rowH:80,x:250,max:Math.max(p.rng,t[0].n)});
 g.caption({ar:'الحل تقليل المهلة أو إضافة عناوين',en:'the fix is a shorter timeout or more addresses'});}
};

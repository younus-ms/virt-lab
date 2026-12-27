export default {
  id: 44, cat: 'e',
  t: {ar: "زمن السحب", en: "Image pull time"},
  idea: {ar: "سحب الصورة يبدأ بطلب قائمة الطبقات ثم ينزّل كل طبقة. الزمن هو حجم البيانات على العرض مضافًا إليه زمن الدوران لكل مرحلة.", en: "Pulling an image starts with a manifest request, then downloads each layer. Time is data over bandwidth plus one round trip per stage."},
  plain: {
    ar: {p: [
      "سحب الصورة مش نقلة واحدة، هو محادثة: الجهاز بيطلب قايمة الطبقات، السجل يرد بالقايمة، وبعدين كل طبقة تتنزل لوحدها. زمن النقل نفسه = حجم البيانات ÷ سرعة الرابط، وفيه زمن تاني بيتدفع في كل مرة تتكلم فيها مع السجل اسمه زمن الدوران، وهو الوقت اللي بتاخده الرسالة تروح وترجع. المحطة بتجمع الاتنين.",
      "خدها بطلب أونلاين: وقت التوصيل = وزن الشحنة ÷ سرعة العربية + وقت كل مكالمة تأكيد مع البايع. لو الشحنة صغيرة، المكالمات هي اللي بتاكل الوقت، ولو الشحنة كبيرة، النقل هو اللي بياكل الوقت. عشان كده الطريقة اللي بتقلل المكالمات بتوفر لما الشحنة صغيرة.",
      "الأرقام: العرض 200 ميجابت في الثانية، والبايت 8 بت، يعني 25 ميجابايت في الثانية. النقل = 600 ÷ 25 = 24 ثانية، وده الرقم التاني على الشاشة. الدوران = 40 مللي ثانية × 11 محادثة = 0.44 ثانية، وده الرقم التالت. الإجمالي = 24 + 0.44 = 24.4 ثانية، وده الرقم الأول. جرّب تخلي العرض 50 وشوف النقل بيقفز لـ 96 ثانية.",
      "ليه ده يهمك بره الدرس؟ في النشر التلقائي اللي بيبدأ حاويات جديدة كل دقيقة، كل ثانية سحب بتتحول لوقت انتظار للناس، وعشان كده الصور الصغيرة أسرع من الكبيرة حتى لو الفرق ميجابايتات بسيطة."
    ], why: "الخلاصة: زمن السحب = بيانات ÷ عرض + عدد محادثات × دوران، فقلل الاتنين مش واحد بس."},
    en: {p: [
      "Pulling an image is not one transfer, it is a conversation: the machine asks for the layer list, the registry answers with it, then each layer downloads on its own. The transfer time itself is data divided by link speed, and there is another cost paid on every exchange with the registry called round trip time, the time a message takes to go and come back. This station adds the two.",
      "Think of ordering online: delivery time is the weight of the parcel divided by the van speed, plus the time of every confirmation call with the seller. If the parcel is small the calls eat the time; if it is large the driving does. That is why reducing the calls pays when the parcel is small.",
      "The numbers: 200 megabits per second and 8 bits to a byte means 25 megabytes per second. Transfer is 600 divided by 25, so 24 seconds, the second figure on the screen. Round trips are 40 milliseconds times 11 exchanges, so 0.44 seconds, the third figure. Total is 24 plus 0.44, so 24.4 seconds, the first figure. Set bandwidth to 50 and the transfer jumps to 96 seconds.",
      "Why this matters outside the classroom: in automated deployment that starts new containers every minute, each second of pull becomes waiting time for people, which is why a small image beats a large one even when the difference is a few megabytes."
    ], why: "The takeaway: pull time is data divided by bandwidth plus exchanges times round trip, so cut both, not just one."}
  },
  eq: "t = size / bandwidth + rtt * (layers + 1)",
  simp: {ar: "يفترض عرضًا كاملًا بلا تنافس ولا توقف؛ السجل قد يحدّ من السرعة.", en: "Assumes full uncontended bandwidth; registries may rate-limit."},
  take: {ar: "الصورة الصغيرة تفوز في كل عملية سحب، وهذا أهم من حجمها على القرص.", en: "A smaller image wins on every pull, which matters more than its size on disk."},
  src: "OCI distribution specification; Docker documentation on pull behaviour.",
  ctl: [{k:'s', l:{ar:"حجم الصورة MB", en:"Image MB"}, min:20, max:4000, step:20, def:600, u:""},{k:'bw', l:{ar:"العرض Mbps", en:"Bandwidth Mbps"}, min:10, max:2000, step:10, def:200, u:""},{k:'n', l:{ar:"عدد الطبقات", en:"Layers"}, min:1, max:30, step:1, def:10, u:""},{k:'r', l:{ar:"زمن الدوران ms", en:"RTT ms"}, min:5, max:300, step:5, def:40, u:""}],
  calc: function(p){var bw=p.bw/8, t=p.s/bw+p.r*(p.n+1)/1000; return [{l:{ar:'زمن السحب',en:'Pull time'},v:VL.num(t,1),u:'s',n:t},
 {l:{ar:'منه نقل بيانات',en:'Data transfer'},v:VL.num(p.s/bw,1),u:'s',n:p.s/bw},
 {l:{ar:'منه دوران',en:'Round trips'},v:VL.num(p.r*(p.n+1)/1000,2),u:'s',n:p.r*(p.n+1)/1000}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.s/(p.bw/8),label:{ar:'نقل البيانات',en:'Transfer'},color:g.P.a,text:VL.num(p.s/(p.bw/8),1)},
 {v:p.r*(p.n+1)/1000,label:{ar:'زمن الدوران',en:'Round trips'},color:g.P.c,text:VL.num(p.r*(p.n+1)/1000,2)}],{y:110,h:70});
 g.big(VL.num(t[0].n,1)+' s',{ar:'إجمالي زمن السحب',en:'total pull time'},W/2,H-56,g.P.ink);}
};

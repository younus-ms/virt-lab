export default {
  id: 52, cat: 'f',
  t: {ar: "حجم الحمولة داخل الإطار", en: "Payload inside the frame"},
  idea: {ar: "الشبكة تحمل رؤوسًا مع كل حزمة. كل رأس يأكل من الحمولة، والحمولة الفعلية هي وحدة الإرسال ناقص الرؤوس.", en: "Every packet carries headers. Each header eats into the payload, and usable payload is the MTU minus the headers."},
  plain: {
    ar: {p: [
      "لما تبعت بيانات على الشبكة، مش بتبعت الملف، بتبعته مقسوم قطع صغيرة اسمها حزم، وكل حزمة ليها حد أقصى للحجم اسمه وحدة الإرسال، يعني أكبر حجم للحزمة الواحدة على الشبكة. وجوّه كل حزمة فيه رؤوس: بيانات إدارية بتقول مين المرسل ومين المستقبل وترتيب الحزمة، والرؤوس دي بتاخد مكان من الحجم، فالحمولة الفعلية = وحدة الإرسال ناقص الرؤوس.",
      "خدها بمغلف رسالة: المغلف عليه العنوان والطوابع وبيان المحتوى، والورقة اللي جوّه أصغر من المغلف. لو المغلف صغير والكتابة عليه كتير، الورقة تبقى صغيرة جدًا، ولازم تبعت رسايل أكتر لنفس الكلام.",
      "الأرقام: وحدة الإرسال 1500 بايت، والرؤوس 40 بايت، فالحمولة = 1460 بايت، وده الرقم الأول على الشاشة. كفاءة الإطار = 1460 ÷ 1500 = 97.3%، وده الرقم التاني. وعدد الحزم اللي محتاجها ملف 1 ميجابايت = 1,048,576 ÷ 1460 = 718 حزمة، وده الرقم التالت. جرّب تخلي الرؤوس 100 بايت وشوف الكفاءة بتنزل والعدد بيزيد.",
      "ليه ده يهمك بره الدرس؟ كل حزمة زيادة هي رأس زيادة ومعالجة زيادة، وعشان كده نقل ملف كبير على شبكة رؤوسها كبيرة بيبقى أبطأ من المتوقع، وفي الشبكات الممتدة اللي بتضيف رؤوس كتير الفرق بيبقى محسوس."
    ], why: "الخلاصة: الرؤوس بتاكل من الحمولة في كل حزمة، وكل بايت رأس بيتكرر ملايين المرات."},
    en: {p: [
      "When you send data over a network you do not send the file, you send it cut into small pieces called packets, and each packet has a maximum size called the MTU, the largest a single packet may be on that network. Inside every packet there are headers: administrative data saying who sent it, who receives it and where it sits in the order, and those headers take space, so usable payload is the MTU minus the headers.",
      "Think of a paper envelope: the envelope carries the address, the stamps and the contents note, and the sheet inside is smaller than the envelope. If the envelope is small and the writing on it heavy, the sheet gets very small, and you must send more letters for the same words.",
      "The numbers: MTU 1500 bytes and headers 40 bytes, so payload is 1460 bytes, the first figure on the screen. Frame efficiency is 1460 divided by 1500, so 97.3 percent, the second figure. Packets needed for a 1 megabyte file is 1,048,576 divided by 1460, so 718 packets, the third figure. Set headers to 100 bytes and watch efficiency fall and the count rise.",
      "Why this matters outside the classroom: every extra packet is an extra header and extra processing, which is why moving a large file over a network with big headers is slower than expected, and in overlay networks that add several headers the gap is noticeable."
    ], why: "The takeaway: headers eat payload in every packet, and every header byte repeats millions of times."}
  },
  eq: "MSS = MTU - (ip + tcp)\nefficiency = MSS / MTU",
  simp: {ar: "يفترض IPv4 وTCP بلا خيارات، وإطار إيثرنت 14 بايت خارج وحدة الإرسال؛ IPv6 يضيف 20 بايت أخرى.", en: "Assumes IPv4 and TCP without options, with the 14 byte Ethernet frame outside the MTU; IPv6 adds another 20 bytes."},
  take: {ar: "رأس 40 بايت من 1500 يعني أن 2.7% من كل حزمة رؤوس لا بيانات.", en: "A 40 byte header out of 1500 means 2.7 percent of every packet is headers, not data."},
  src: "RFC 894 Ethernet encapsulation; RFC 9293 TCP.",
  ctl: [{k:'mtu', l:{ar:"وحدة الإرسال بايت", en:"MTU bytes"}, min:576, max:9000, step:2, def:1500, u:""},{k:'h', l:{ar:"حجم الرؤوس بايت", en:"Headers bytes"}, min:20, max:100, step:1, def:40, u:""}],
  calc: function(p){var mss=p.mtu-p.h, eff=100*mss/p.mtu; return [{l:{ar:'الحمولة القصوى',en:'Max payload'},v:String(mss),u:'B',n:mss},
 {l:{ar:'كفاءة الإطار',en:'Frame efficiency'},v:VL.num(eff,1),u:'%',n:eff},
 {l:{ar:'حزم لسنة 1 MB',en:'Packets for 1 MB'},v:VL.num(1048576/mss,0),u:'',n:1048576/mss}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.mtu-p.h,label:{ar:'حمولة',en:'Payload'},color:g.P.b,text:String(p.mtu-p.h)},
 {v:p.h,label:{ar:'رؤوس',en:'Headers'},color:g.P.d,text:String(p.h)}],{y:110,h:70});
 g.big(VL.num(t[1].n,1)+'%',{ar:'كفاءة الإطار',en:'frame efficiency'},W/2,H-56,g.P.b);}
};

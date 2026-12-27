export default {
  id: 53, cat: 'f',
  t: {ar: "تغليف VXLAN", en: "VXLAN encapsulation"},
  idea: {ar: "شبكة الحاويات الممتدة تُغلّف الحزمة الأصلية داخل حزمة أخرى. التغليف يضيف رؤوسًا، فتنقص الحمولة ويجب ضبط وحدة الإرسال.", en: "An overlay network wraps the original packet inside another. The wrapper adds headers, so payload shrinks and MTU must be lowered."},
  plain: {
    ar: {p: [
      "شبكة الحاويات الممتدة بتخلي حاويات على سيرفرات مختلفة تتكلم كأنهم على نفس الشبكة. عشان تعمل كده، الحزمة الأصلية بتتحط جوّه حزمة تانية أكبر، والحركة دي اسمها التغليف، ونظامها الشايع اسمه VXLAN. الحزمة الخارجية ليها رؤوس خاصة بيها، فبتاكل مساحة من الحجم المسموح، ولازم تنزّل وحدة الإرسال جوه الحاويات بمقدار التغليف.",
      "خدها بشحنة جوّه صندوق أكبر: لو حطيت الكرتونة في صندوق تاني عشان تشحنها، الوزن والحجم زادوا، وشركة الشحن بتحسب على الصندوق الكبير. لو ما ظبطتش حدود الشحن على أساس الصندوق الكبير، الشحنة تترفض في النص.",
      "الأرقام: التغليف = 14 (إطار إيثرنت) + 20 (رأس IP) + 8 (رأس UDP) + 8 (رأس VXLAN) = 50 بايت، وده الرقم التاني على الشاشة. وحدة إرسال الحاوية = 1500 − 50 = 1450 بايت، وده الرقم الأول. والفاقد = 50 ÷ 1500 = 3.33%، وده الرقم التالت. جرّب تحط وحدة الإرسال الأساسية 9000 وشوف الفاقد بينزل لـ 0.55%.",
      "ليه ده يهمك بره الدرس؟ لو نسيت تظبط وحدة الإرسال جوه الحاويات، الحزم الكبيرة بتتسقط بصمت، والتطبيق بيعلّق في نص الطلب ومحدش بيفهم ليه، وده من أشهر أعطال الشبكات الممتدة."
    ], why: "الخلاصة: التغليف بياخد من الحمولة، ووحدة الإرسال لازم تنزل بمقداره قبل ما الشبكة تشتغل."},
    en: {p: [
      "An overlay container network makes containers on different servers talk as if they were on the same network. To do that, the original packet is placed inside a larger packet, a move called encapsulation, and the common scheme is called VXLAN. The outer packet has headers of its own, so it takes part of the allowed size, and the MTU inside the containers must be lowered by the size of the wrapper.",
      "Think of a parcel inside a bigger box: put the carton inside a second box to ship it and the weight and size both grow, and the carrier charges for the big box. If you did not set the shipping limits for the big box, the parcel is refused halfway.",
      "The numbers: encapsulation is 14 (ethernet frame) plus 20 (IP header) plus 8 (UDP header) plus 8 (VXLAN header), so 50 bytes, the second figure on the screen. Pod MTU is 1500 minus 50, so 1450 bytes, the first figure. Overhead is 50 divided by 1500, so 3.33 percent, the third figure. Set the underlay MTU to 9000 and overhead falls to 0.55 percent.",
      "Why this matters outside the classroom: if you forget to lower the MTU inside the containers, large packets are dropped silently, the application hangs mid-request and nobody understands why, and that is one of the most common overlay network faults."
    ], why: "The takeaway: the wrapper takes payload, and the MTU must come down by its size before the network works."}
  },
  eq: "outer = 14 + 20 + 8 + 8 = 50\nMTU_pod = MTU_underlay - 50",
  simp: {ar: "50 بايت هي مجموع إطار خارجي 14 ورأس IP 20 ورأس UDP 8 ورأس VXLAN 8، وفق RFC 7348.", en: "50 bytes is 14 outer Ethernet + 20 IP + 8 UDP + 8 VXLAN per RFC 7348."},
  take: {ar: "نسيان ضبط وحدة الإرسال يجعل الحزم الكبيرة تُسقط صامتة، وهو عطل شائع في الشبكات الممتدة.", en: "Forgetting to lower MTU makes large packets drop silently, a common overlay failure."},
  src: "RFC 7348, VXLAN; Kubernetes documentation on overlay MTU.",
  ctl: [{k:'mtu', l:{ar:"وحدة الإرسال الأساسية", en:"Underlay MTU"}, min:1500, max:9000, step:50, def:1500, u:""}],
  calc: function(p){var ov=50, pod=p.mtu-ov, eff=100*pod/p.mtu; return [{l:{ar:'وحدة إرسال الحاوية',en:'Pod MTU'},v:String(pod),u:'B',n:pod},
 {l:{ar:'حجم التغليف',en:'Encapsulation'},v:String(ov),u:'B',n:ov},
 {l:{ar:'الفاقد',en:'Overhead'},v:VL.num(100-100*pod/p.mtu,2),u:'%',n:100-eff}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.mtu-50,label:{ar:'حمولة الحاوية',en:'Pod payload'},color:g.P.b,text:String(p.mtu-50)},
 {v:50,label:{ar:'تغليف VXLAN',en:'VXLAN wrapper'},color:g.P.c,text:'50'}],{y:110,h:70});
 g.caption({ar:'الرؤوس الخارجية لا تصل إلى التطبيق، لكنها تستهلك الإطار',en:'outer headers never reach the app but they consume the frame'});}
};

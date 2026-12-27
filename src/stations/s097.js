export default {
  id: 97, cat: 'j',
  t: {ar: "المساحة الأرضية", en: "Floor space"},
  idea: {ar: "كل مضيف يشغل وحدات في رف. الدمج يحرّر رفوفًا ومساحة، وهذا بند يُنسى في حسابات التوفير.", en: "Each host occupies rack units. Consolidation frees racks and floor area, a saving often left out of the maths."},
  plain: {
    ar: {p: [
      "كل سيرفر بياخد مكان في رف داخل غرفة الخدمات، والمكان ده بيتقاس بوحدة اسمها U، والرف الواحد بيشيل عدد وحدات محدد (42 في المثال). عدد الرفوف = إجمالي الوحدات ÷ وحدات الرف، مقرّبًا لفوق. لما تدمج وتقلل عدد السيرفرات، بتفضي وحدات ورفوف، والمساحة دي بتتحول لفلوس أو لسعة إضافية.",
      "خدها برفوف المخزن: كل كرتونة بتاخد مكان على الرف، ولما تجمع البضاعة في كراتين أكبر، بتفضي رفوف كاملة، والرف الفاضي مش بيدفع إيجار أقل، بس بيقدر يشيل حاجة تانية.",
      "الأرقام: 40 مضيف × 2 وحدة = 80 وحدة قبل، وده يعني 80 ÷ 42 = 1.9، بنقرّب لفوق = رفّين، وده الرقم الأول على الشاشة. بعد الدمج 12 × 2 = 24 وحدة = رف واحد، وده الرقم التاني. والوحدات المحررة = 80 − 24 = 56 وحدة، وده الرقم التالت. جرّب تخلي المضيف 4 وحدات وشوف الرفوف بتزيد.",
      "ليه ده يهمك بره الدرس؟ المساحة في غرف الخدمات بتتكلف إيجار وكهربا وتبريد، والرفوف اللي بتفضيها بتأجل الحاجة لنقل الشركة لمكان أكبر، وده بند بيتنسى في حسابات التوفير لأنه مش ظاهر في فاتورة."
    ], why: "الخلاصة: الدمج بيوفر عتاد وكهربا ومساحة، والمساحة بند حقيقي بيكبر مع الوقت."},
    en: {p: [
      "Every server takes a place in a rack inside the server room, and that place is measured in a unit called U, with one rack holding a fixed number of units (42 in the example). Racks are total units divided by units per rack, rounded up. Consolidate and cut the server count and you free units and racks, and that space turns into money or extra capacity.",
      "Think of warehouse shelves: every carton takes a place on the shelf, and when you gather goods into larger cartons you empty whole shelves, and an empty shelf does not pay less rent, it can hold something else.",
      "The numbers: 40 hosts times 2 units is 80 units before, which is 80 divided by 42, so 1.9, rounded up to 2 racks, the first figure on the screen. After consolidation, 12 times 2 is 24 units, so one rack, the second figure. Units freed are 80 minus 24, so 56, the third figure. Set the host to 4 units and the rack count rises.",
      "Why this matters outside the classroom: space in a server room costs rent, power and cooling, and racks you free postpone the need to move the company somewhere bigger, a line often left out of savings calculations because it never appears on an invoice."
    ], why: "The takeaway: consolidation saves hardware, power and space, and space is a real line that grows with time."}
  },
  eq: "u = hosts * u_per_host\nracks = ceil(u / u_per_rack)",
  simp: {ar: "يفترض أن كل مضيف بنفس الحجم؛ التخزين والشبكة يستهلكان مساحة أيضًا.", en: "Assumes identical host sizes; storage and network gear take space too."},
  take: {ar: "أربعون مضيفًا في 2U تعني ثمانين وحدة، أي رفّين كاملين.", en: "Forty hosts at 2U means eighty units, two full racks."},
  src: "ASHRAE data centre design guidance; rack unit standards (EIA-310).",
  ctl: [{k:'h', l:{ar:"مضيفون قبل", en:"Hosts before"}, min:2, max:500, step:1, def:40, u:""},{k:'n', l:{ar:"مضيفون بعد", en:"Hosts after"}, min:1, max:500, step:1, def:12, u:""},{k:'u', l:{ar:"وحدات لكل مضيف", en:"U per host"}, min:1, max:8, step:1, def:2, u:""},{k:'pr', l:{ar:"وحدات لكل رف", en:"U per rack"}, min:20, max:48, step:1, def:42, u:""}],
  calc: function(p){var a=p.h*p.u, b=p.n*p.u, ra=Math.ceil(a/p.pr), rb=Math.ceil(b/p.pr); return [{l:{ar:'رفوف قبل',en:'Racks before'},v:String(ra),u:'',n:ra},
 {l:{ar:'رفوف بعد',en:'Racks after'},v:String(rb),u:'',n:rb},
 {l:{ar:'وحدات محررة',en:'Units freed'},v:String(a-b),u:'U',n:a-b}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'رفوف قبل',en:'Racks before'},v:t[0].n,text:String(t[0].n),color:g.P.d},
 {label:{ar:'رفوف بعد',en:'Racks after'},v:t[1].n,text:String(t[1].n),color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'الرف الواحد وحدة قياس قابلة للفوترة',en:'the rack is a billable unit of space'});}
};

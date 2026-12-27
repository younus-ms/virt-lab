export default {
  id: 47, cat: 'e',
  t: {ar: "إزالة التكرار بين الصور", en: "Deduplication across images"},
  idea: {ar: "المخزن يعنون الطبقات ببصمتها. الطبقة نفسها في عشر صور تُخزّن مرة واحدة، وهذا سبب وجود المخزن القابل للعنونة بالمحتوى.", en: "The store addresses layers by digest. The same layer in ten images is stored once, which is why content-addressable storage exists."},
  plain: {
    ar: {p: [
      "المخزن القابل للعنونة بالمحتوى اسمه كده لأنه بيعطي كل طبقة عنوان من بصمة محتواها، والبصمة دي بتتغير لو اتغير بايت واحد. الطبقة نفسها في عشر صور مختلفة ليها نفس البصمة، فالمخزن بيحفظها مرة واحدة وكل الصور بتشاور عليها. يعني المساحة الكلية مش مجموع أحجام الصور، هي مجموع الطبقات الفريدة.",
      "خدها بصور على الموبايل: نفس الصورة محفوظة في عشرة فولدرات مختلفة. البرنامج الذكي مش بيحفظ عشر نسخ، بيحفظ نسخة واحدة ويعمل اختصارات ليها. لو عدلت الصورة، بتبقى نسخة جديدة بحساب لوحدها.",
      "الأرقام: 30 صورة × 6 طبقات × 45 ميجابايت = 8,100 ميجابايت = 7.9 جيجابايت بدون إزالة تكرار، وده الرقم الأول على الشاشة. مع 65% طبقات مكررة، الفريد = 7.9 × 0.35 = 2.8 جيجابايت، وده الرقم التاني. والوفر = 65%، وده الرقم التالت. جرّب تنزل نسبة التكرار لـ 20% وشوف الوفر بيقل لـ 20% بس.",
      "ليه ده يهمك بره الدرس؟ إعادة ترتيب سطور البناء بتغير البصمة حتى لو المحتوى نفسه، فبتخلي الطبقة جديدة عند كل عقدة وتضيّع كل التوفير، وده الفرق بين فريق بيحترم ترتيب الطبقات وفريق بيدفع فاتورة تخزين مزدوجة."
    ], why: "الخلاصة: التكرار بيتقاس بالبصمة مش بالشكل، وأي فرق بايت واحد بيعمل طبقة جديدة."},
    en: {p: [
      "A content addressable store is named that way because it gives every layer an address derived from a fingerprint of its content, and that fingerprint changes if a single byte changes. The same layer in ten different images has the same fingerprint, so the store keeps it once and every image points at it. Total space is therefore not the sum of image sizes, it is the sum of unique layers.",
      "Think of photos on a phone: the same picture saved in ten different folders. A smart app does not keep ten copies, it keeps one and makes shortcuts to it. If you edit the picture, it becomes a new copy counted on its own.",
      "The numbers: 30 images times 6 layers times 45 megabytes is 8,100 megabytes, so 7.9 gigabytes without deduplication, the first figure on the screen. With 65 percent duplicate layers the unique part is 7.9 times 0.35, so 2.8 gigabytes, the second figure. The saving is 65 percent, the third figure. Drop the duplicate share to 20 percent and the saving falls to 20 percent.",
      "Why this matters outside the classroom: reordering build lines changes the fingerprint even when the content is the same, so the layer becomes new on every node and all the saving disappears. That is the difference between a team that respects layer order and one paying double for storage."
    ], why: "The takeaway: duplication is measured by fingerprint, not by appearance, and a single byte of difference makes a new layer."},
  },
  eq: "unique = total - duplicates * size",
  simp: {ar: "يفترض تطابقًا تامًا؛ إعادة بناء الطبقة بترتيب مختلف تنتج بصمة جديدة.", en: "Assumes exact matches; rebuilding a layer with different ordering yields a new digest."},
  take: {ar: "إعادة ترتيب سطور البناء تكلّف مساحة إضافية عند كل عقدة.", en: "Reordering build lines costs extra space on every node."},
  src: "Docker documentation, content-addressable storage; OCI image spec, digests.",
  ctl: [{k:'n', l:{ar:"عدد الصور", en:"Images"}, min:2, max:100, step:2, def:30, u:""},{k:'l', l:{ar:"طبقات لكل صورة", en:"Layers each"}, min:2, max:20, step:1, def:6, u:""},{k:'s', l:{ar:"متوسط حجم الطبقة MB", en:"Average layer MB"}, min:5, max:300, step:5, def:45, u:""},{k:'d', l:{ar:"طبقات مكررة %", en:"Duplicate share %"}, min:0, max:90, step:5, def:65, u:""}],
  calc: function(p){var total=p.n*p.l*p.s, dup=total*p.d/100, uniq=total-dup; return [{l:{ar:'بلا إزالة تكرار',en:'Without dedup'},v:VL.num(total/1024,1),u:'GB',n:total/1024},
 {l:{ar:'بعد الإزالة',en:'After dedup'},v:VL.num(uniq/1024,1),u:'GB',n:uniq/1024},
 {l:{ar:'الوفر',en:'Saved'},v:VL.num(100*dup/total,1),u:'%',n:p.d}];},
  draw: function(g,p,t,W,H,lang){g.bars([{label:{ar:'بلا إزالة',en:'Without dedup'},v:t[0].n,text:VL.num(t[0].n,1)+' GB',color:g.P.d},
 {label:{ar:'بعد الإزالة',en:'After dedup'},v:t[1].n,text:VL.num(t[1].n,1)+' GB',color:g.P.b}],{y:130,rowH:80,x:250,max:t[0].n});
 g.caption({ar:'التوفير يقاس بالبصمة المتطابقة لا بالاسم',en:'savings follow identical digests, not names'});}
};

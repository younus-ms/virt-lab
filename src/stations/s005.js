export default {
  id: 5, cat: 'a',
  t: {ar: "ذاكرة الهايبرفايزور لكل آلة", en: "Hypervisor memory overhead per VM"},
  idea: {ar: "كل آلة افتراضية تستهلك ذاكرتها المخصصة زائد هيكل إداري يحفظ حالة الأجهزة الافتراضية. الهيكل صغير لكل آلة لكنه يتراكم.", en: "Every VM consumes its assigned memory plus a management structure holding virtual device state. It is small per VM but it accumulates."},
  plain: {
    ar: {p: [
      "لما بتدي آلة وهمية 8 جيجابايت ذاكرة، الجيجابايت مليار بايت وده مقياس حجم البيانات، الهايبرفايزر بياخد شوية زيادة لنفسه: جدول بيحفظ حالة الأجهزة الوهمية اللي جوّه الآلة، زي كارت الشبكة الوهمي والقرص الوهمي. الزيادة دي صغيرة لكل آلة، بس المضيف نفسه كمان بياكل ذاكرة ثابتة مهما كان عدد الآلات. المحطة بتجمع التلاتة: ذاكرة الآلات، والزيادة اللي لكل آلة، وذاكرة الهايبرفايزر نفسه.",
      "خدها بفندق: كل أوضة بتتأجر بـ 8 متر للضيف، بس كل ضيف بياخد كمان مفتاح وخزانة وصندوق بريد في الاستقبال. صندوق واحد مش حاجة، لكن 80 صندوق في الاستقبال بقوا أوضة كاملة مافيش حد دافع تمنها. والمكتب اللي بيشغل الاستقبال كله بياخد مكانه هو كمان.",
      "الأرقام: 80 آلة × (8 + 1) جيجابايت = 720، وزائد 8 جيجابايت للهايبرفايزر نفسه = 728 جيجابايت، وده الرقم الأول على الشاشة. منها الهيكل الإداري 80 × 1 = 80 جيجابايت، وده الرقم التاني. والنسبة 80 ÷ 728 = 11%، يعني من كل عشرة جيجابايت بتشتريهم، واحد بيروح في تنظيم البيت مش في شغل الضيف. لو رفعت عدد الآلات لـ 200 هيبقى الهيكل لوحده 200 جيجابايت.",
      "ليه ده يهمك بره الدرس؟ لو حسبت الكثافة على الورق بـ 8 جيجابايت للآلة، هتكتشف على الأرض إن آخر عشر آلات مش لاقية مكان، والسبب مش خطأ في الحساب، السبب إنك نسيت الحاجة اللي بتتكرر مع كل آلة."
    ], why: "الخلاصة: أي زيادة صغيرة بتتكرر مع كل آلة بتبقى رقم كبير في الآخر، واطرحها قبل ما تحسب الكثافة."},
    en: {p: [
      "When you give a virtual machine 8 gigabytes of memory, a gigabyte being a billion bytes and a measure of data size, the hypervisor takes a little extra for itself: a table that keeps the state of the virtual devices inside that machine, such as its virtual network card and virtual disk. That extra is small per machine, but the host itself also consumes a fixed amount of memory no matter how many machines it carries. This station adds the three: the memory given to the machines, the per-machine extra, and the hypervisor own memory.",
      "Think of a hotel. Each room is rented as 8 square metres for the guest, but every guest also gets a key, a locker and a mail slot at reception. One slot is nothing, yet 80 slots at reception add up to a whole room nobody paid for. And the desk that runs reception takes its own space too.",
      "The numbers: 80 machines times (8 plus 1) gigabytes is 720, plus 8 gigabytes for the hypervisor itself is 728 gigabytes, the first figure on the screen. The management structure accounts for 80 times 1, so 80 gigabytes, the second figure. Its share is 80 divided by 728, which is 11 percent: of every ten gigabytes you buy, one goes on running the building rather than on the guest work. Raise the machine count to 200 and the structure alone reaches 200 gigabytes.",
      "Why this matters outside the classroom: if you plan density on paper at 8 gigabytes per machine, you will find on the floor that the last ten machines have nowhere to go, and the cause is not an arithmetic mistake, it is the cost you forgot repeats with every machine."
    ], why: "The takeaway: any small cost that repeats per machine becomes a large number in the end. Subtract it before you compute density."}
  },
  eq: "M_host = n * (m_guest + m_over) + m_hyper",
  simp: {ar: "قيمة الهيكل ثابتة لكل آلة هنا، بينما تكبر مع عدد vCPU والأجهزة الافتراضية في الواقع.", en: "Overhead is fixed per VM here, while in reality it grows with vCPU count and virtual devices."},
  take: {ar: "عند 200 آلة يصبح الهيكل وحده آلة كاملة من الذاكرة؛ اطرحه قبل حساب الكثافة.", en: "At 200 VMs the overhead alone equals a whole machine of memory; subtract it before computing density."},
  src: "VMware vSphere Resource Management, memory overhead of virtual machines.",
  ctl: [{k:'n', l:{ar:"عدد الآلات", en:"VMs"}, min:10, max:500, step:10, def:80, u:""},{k:'m', l:{ar:"ذاكرة كل آلة GB", en:"Memory per VM GB"}, min:1, max:128, step:1, def:8, u:""},{k:'o', l:{ar:"هيكل لكل آلة GB", en:"Overhead per VM GB"}, min:0.2, max:4, step:0.2, def:1, u:""},{k:'hm', l:{ar:"ذاكرة الهايبرفايزور GB", en:"Hypervisor memory GB"}, min:2, max:64, step:2, def:8, u:""}],
  calc: function(p){var tot=p.n*(p.m+p.o)+p.hm, ov=p.n*p.o, pct=100*ov/tot; return [{l:{ar:'ذاكرة المضيف المطلوبة',en:'Host memory needed'},v:VL.num(tot,0),u:'GB',n:tot},
 {l:{ar:'منها هيكل إداري',en:'Of which overhead'},v:VL.num(ov,0),u:'GB',n:ov},
 {l:{ar:'نسبة الهيكل',en:'Overhead share'},v:VL.num(pct,1),u:'%',n:pct}];},
  draw: function(g,p,t,W,H,lang){g.stack([{v:p.n*p.m,label:{ar:'ذاكرة الآلات',en:'Guest memory'},color:g.P.b,text:VL.num(p.n*p.m,0)},
 {v:p.n*p.o,label:{ar:'هيكل الآلات',en:'Per-VM overhead'},color:g.P.c,text:VL.num(p.n*p.o,0)},
 {v:p.hm,label:{ar:'الهايبرفايزور',en:'Hypervisor'},color:g.P.a,text:VL.num(p.hm,0)}],{y:110,h:70});
 g.big(VL.num(t[0].n,0)+' GB',{ar:'إجمالي ذاكرة المضيف',en:'total host memory'},W/2,H-56,g.P.ink);}
};

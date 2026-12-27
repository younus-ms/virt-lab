# مختبر المحاكاة الافتراضية والحاويات — 100 محطة
# Virtualization & Containers Lab — 100 stations

![الفهرس · index](shots/index-ar.png)

## العربية

مختبر تفاعلي من 100 محطة في المحاكاة الافتراضية والحاويات: من الهايبرفايزور وNUMA إلى أسماء النواة وcgroups والطبقات والأوركسترا والأمان والاقتصاد. ملف HTML واحد (593.7 ك.ب) يفتح بالنقر المزدوج بلا إنترنت وبلا أي مكتبة خارجية.

- **اللغة:** عربي افتراضي، وزر إنجليزي في الأعلى. الاختيار يُحفظ على الجهاز، و`?lang=en` أو `?lang=ar` يفرض اللغة لعرض ثابت.
- **روابط مباشرة:** كل محطة لها رابط داخلي، مثل `#s42`، ويمكن مشاركته أو فتحه على بروجكتور.
- **كل رقم محسوب عند العرض** من معادلة المحطة نفسها، وكل رسم مبني من نفس الأرقام. لا صورة محفوظة ولا رقم مكتوب يدويًا.
- **كل محطة:** أدوات تحكم، أرقام، رسم، الفكرة، **«شرح مبسط»** مطوي افتراضيًا (٣–٤ فقرات بعربية عامية لمن لا خلفية تقنية: تشبيه من الحياة، تتبّع الأرقام من معادلة المحطة، ولماذا يهم خارج الدرس)، المعادلة مكتوبة، سطر «ما تم تبسيطه هنا»، الخلاصة، والمصدر.
- **الاتجاه:** النص العربي يُرسم باتجاه RTL والأرقام والمعادلات في نداء LTR منفصل، فلا يعيد المتصفح ترتيبها. في العربية تبدأ الأشرطة من اليمين وتنمو يسارًا، وفي الإنجليزية العكس.
- **المصادر:** `SOURCES.md` فيه لكل محطة معادلتها وما تم تبسيطه ومصدرها. الملفات `docs/CODE-GUIDE.ar.md` و`docs/CODE-GUIDE.en.md` تشرح الشجرة وكيف تضيف محطة.
- **البنية:** 100 ملف محطة + محرك + مكتبة رسم + `build.mjs` + `styles.css` + `template.html`. التعليقات في الكود بالعربية.
- **الفحص الذاتي:** `?selftest=1` يرسم كل المحطات باللغتين ويتحقق من عدم وجود أخطاء في الطرفية، ومن أن كل لوحة غير فارغة وأن كل خانة رقم ممتلئة.

## English

A 100-station interactive lab on virtualization and containers, from hypervisors and NUMA to namespaces, cgroups, layers, orchestration, security and economics. One HTML file (593.7 KB) that opens by double click, offline, with no external libraries.

- **Language:** Arabic by default with an English toggle; the choice is saved on the device, and `?lang=en` or `?lang=ar` pins it for a projector.
- **Direct links:** every station has its own hash link, such as `#s42`.
- **Every number is computed at render time** from that station equation, and every drawing is built from the same numbers. Nothing is pre-drawn or stored.
- **Every station:** controls, numbers, a drawing, the idea, a collapsed **"Plain explanation"** (three to four short paragraphs for a reader with no technical background: one everyday analogy, a walk through the numbers from that station equation, and why it matters outside the classroom), the equation written out, a "what is simplified here" line, the takeaway, and the source.
- **Bidi:** Arabic text is drawn RTL and numbers and Latin formulas in a separate LTR call, so nothing reorders. In Arabic bars start at the right and grow left; in English the reverse.
- **Sources:** `SOURCES.md` carries each station equation, its simplification and its source. `docs/CODE-GUIDE.ar.md` and `docs/CODE-GUIDE.en.md` explain the tree and how to add a station.
- **Tree:** 100 station files plus an engine, a drawing library, `build.mjs`, `styles.css` and `template.html`. Source comments are in Arabic.
- **Self-check:** `?selftest=1` renders every station in both languages and proves no console errors, every canvas non-blank and every number tile filled.

## البناء · Build

```
node build.mjs     # ينتج dist/virt-lab.html
```

## المحطات · Stations

1. نسبة الدمج: كم مضيفًا تحتاج فعلًا؟ · Consolidation ratio: how many hosts do you actually need?
2. هايبرفايزور نوع 1 مقابل نوع 2 · Type 1 versus type 2 hypervisor
3. نسبة vCPU إلى pCPU · vCPU to pCPU ratio
4. زمن الانتظار CPU Ready · CPU ready time
5. ذاكرة الهايبرفايزور لكل آلة · Hypervisor memory overhead per VM
6. التجاوز في الذاكرة واستعادة البالون · Memory overcommit and ballooning
7. الترجمة المتداخلة للصفحات مقابل جداول الظل · Nested paging versus shadow page tables
8. الفخ والمحاكاة · Trap and emulate
9. الإدخال والإخراج: virtio مقابل المحاكاة الكاملة · I/O: virtio versus full emulation
10. الترحيل الحي: النسخ المسبق · Live migration: pre-copy
11. NUMA: متوسط زمن الوصول للذاكرة · NUMA: average memory latency
12. توزيع الذاكرة على عقد NUMA · Balancing memory across NUMA nodes
13. عرض النطاق بين العقد · Cross-node bandwidth
14. زمن السرقة: عندما يسبقك المضيف · Steal time: when the host runs someone else
15. تثبيت الأنوية · CPU pinning
16. الخيوط المتزامنة SMT · Simultaneous multithreading
17. القدرة والتردد في المضيف · Host power versus frequency
18. قانون أمدال داخل المضيف · Amdahl law inside a host
19. حصة المعالج في cgroups · CPU quota in cgroups
20. تنازع الذاكرة المؤقتة · Last level cache contention
21. التخصيص الرقيق والتجاوز في التخزين · Thin provisioning overcommit
22. سلسلة اللقطات وعمق القراءة · Snapshot chains and read depth
23. النسخ عند الكتابة وتضخيم الكتابة · Copy on write and write amplification
24. IOPS من عمق الطابور والزمن · IOPS from queue depth and latency
25. قانون ليتل للتخزين · Little law for storage
26. تضخيم الكتابة وعمر القرص · Write amplification and SSD endurance
27. دمج الصفحات المتطابقة KSM · Kernel same-page merging
28. البالون: كم تستعيد من كل آلة؟ · Ballooning: how much from each VM?
29. التبديل على القرص · Swapping to disk
30. القرص السميك مقابل الرقيق · Thick versus thin virtual disk
31. فضاء أسماء العمليات · The PID namespace
32. وزن المعالج في cgroups v2 · CPU weight in cgroups v2
33. حد الذاكرة والهامش قبل OOM · Memory limit and the OOM margin
34. قراءة الملف عبر طبقات OverlayFS · Reading a file through overlay layers
35. النسخ للأعلى عند أول كتابة · Copy-up on the first write
36. الطبقات المشتركة بين الصور · Shared layers across images
37. كثافة الحاويات على المضيف · Container density on a host
38. إعادة تربية الأيتام و PID 1 · Reaping orphans and PID 1
39. القدرات بدل الجذر الكامل · Capabilities instead of full root
40. تصفية نداءات النظام · Filtering system calls
41. حجم الصورة: مجموع الطبقات · Image size: the sum of layers
42. كل سطر RUN طبقة · Every RUN line is a layer
43. البناء متعدد المراحل · Multi-stage builds
44. زمن السحب · Image pull time
45. إصابة ذاكرة السجل · Registry cache hits
46. الضغط في السجل · Compression in the registry
47. إزالة التكرار بين الصور · Deduplication across images
48. اختيار الصورة الأساسية · Choosing the base image
49. دمج الطبقات: مكسب وحجم · Squashing layers: gain and cost
50. ذاكرة البناء · The build cache
51. الجسر مقابل الترجمة · Bridge versus NAT
52. حجم الحمولة داخل الإطار · Payload inside the frame
53. تغليف VXLAN · VXLAN encapsulation
54. نفاد منافذ الترجمة · NAT port exhaustion
55. توزيع الحمل على النسخ · Load balancing across replicas
56. كلفة الوكيل الجانبي · The sidecar cost
57. ذاكرة أسماء النطاقات · DNS caching
58. حاصل عرض النطاق والتأخير · Bandwidth-delay product
59. زمن الحاوية عبر العقد · Pod to pod across nodes
60. سياسة الشبكة: ما يُسمح · Network policy: what is allowed
61. حشو الحاويات في العقدة · Bin-packing pods onto a node
62. القابل للتخصيص ليس السعة · Allocatable is not capacity
63. سقف كثافة الحاويات بالعناوين · Pod density limited by IPs
64. التوسع الأفقي: صيغة النسخ · Horizontal scaling: the replica formula
65. التحديث المتدرج والتوافر · Rolling updates and availability
66. أصناف الجودة: طلبات وحدود · Quality of service: requests and limits
67. الموسّع التلقائي للعنقود · Cluster autoscaler
68. ترتيب الطرد عند الضغط · Eviction order under pressure
69. التباعد بين النسخ · Spreading replicas
70. حصة المساحة الاسمية · Namespace quota
71. البدء البارد مقابل الدافئ · Cold versus warm start
72. زمن بدء الحاوية · Container start time
73. من أين يأتي زمن إقلاع الآلة؟ · Where VM boot time goes
74. الاستعادة من لقطة مقابل الإقلاع · Restoring a snapshot versus booting
75. مهلة الإيقاف اللطيف · Graceful shutdown period
76. كم يستغرق اكتشاف فشل؟ · How long until a failure is noticed?
77. التراجع الأسّي عند الفشل · Exponential backoff on failure
78. الاستمرارية في وقت الفشل · Uptime under repeated failure
79. إعادة البناء مقابل الترقيع · Rebuild versus patch in place
80. من الطلب إلى الجاهزية · From request to ready
81. النواة المشتركة: سطح الهجوم · The shared kernel surface
82. نطاق أثر ثغرة النواة · Blast radius of a kernel flaw
83. تعيين المستخدم في فضاء الأسماء · User namespace ID mapping
84. ثغرات الصورة الأساسية · Vulnerabilities in the base image
85. الأسرار في البيئة مقابل ملف · Secrets in env versus a mounted file
86. صندوق رمل النواة: gVisor وKata · Kernel sandboxes: gVisor and Kata
87. نظام ملفات للقراءة فقط · Read-only root filesystem
88. تثبيت البصمة مقابل الوسم · Digest pinning versus tags
89. إسقاط القدرات الخطرة · Dropping dangerous capabilities
90. حدود الثقة في تعدد المستأجرين · Trust boundaries in multi-tenancy
91. تكلفة الآلة مقابل الحاوية · Cost per VM versus per container
92. الاستخدام يحدد التكلفة · Utilisation drives cost
93. الطاقة وPUE · Power and PUE
94. كثافة الآلات مقابل الحاويات · VM versus container density
95. زمن البدء بين الاثنين · Start time, side by side
96. التراخيص لكل نواة · Licensing per core
97. المساحة الأرضية · Floor space
98. الطاقة لكل وحدة عمل · Energy per unit of work
99. نقطة التعادل بين العزل والكثافة · Break-even between isolation and density
100. بطاقة القرار الموزونة · The weighted decision scorecard

---

## التشغيل على لينكس · Running on Linux

```bash
./run.sh        # يقدّم الملف على http://localhost:8000 ويطبع الرابط
```
أو افتح `dist/virt-lab.html` بالنقر المزدوج: نفس الملف يعمل بدون سيرفر وبدون إنترنت.
الخطوات على ويندوز فوق زي ما هي؛ لينكس محتاج بس `python3` (موجود في أي توزيعة).

![تشغيل المعمل على لينكس · the lab running on Linux](screenshot-linux.png)

### ما تم التحقق منه · What was verified

- بُني الملف واتفتح في Chrome (headless) على لينكس في ٢٧ ديسمبر ٢٠٢٦: الصفحة اترسمت، ومفيش أخطاء JavaScript في الـ console.
- `run.sh` اتجرّب على لينكس وقدّم الصفحة برد 200.
- الصورة أعلاه لقطة من التشغيل الفعلي، مش رسم توضيحي.
- لم يُجرَّب على ويندوز في الجولة دي؛ خطوات ويندوز فوق متوثّقة من قبل.

Verified on Linux on 27 December 2026: the file was built and opened in headless Chrome with no JavaScript
console errors, `run.sh` served the page over HTTP (200), and the screenshot above comes from that run. It was
not re-tested on Windows in this pass; the Windows steps above are the earlier documented ones.

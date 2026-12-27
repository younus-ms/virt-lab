# المحطات · Stations

| # | المحطة | Station | المجموعة · Group |
|---|---|---|---|
| 1 | نسبة الدمج: كم مضيفًا تحتاج فعلًا؟ | Consolidation ratio: how many hosts do you actually need? | أساسيات المحاكاة الافتراضية |
| 2 | هايبرفايزور نوع 1 مقابل نوع 2 | Type 1 versus type 2 hypervisor | أساسيات المحاكاة الافتراضية |
| 3 | نسبة vCPU إلى pCPU | vCPU to pCPU ratio | أساسيات المحاكاة الافتراضية |
| 4 | زمن الانتظار CPU Ready | CPU ready time | أساسيات المحاكاة الافتراضية |
| 5 | ذاكرة الهايبرفايزور لكل آلة | Hypervisor memory overhead per VM | أساسيات المحاكاة الافتراضية |
| 6 | التجاوز في الذاكرة واستعادة البالون | Memory overcommit and ballooning | أساسيات المحاكاة الافتراضية |
| 7 | الترجمة المتداخلة للصفحات مقابل جداول الظل | Nested paging versus shadow page tables | أساسيات المحاكاة الافتراضية |
| 8 | الفخ والمحاكاة | Trap and emulate | أساسيات المحاكاة الافتراضية |
| 9 | الإدخال والإخراج: virtio مقابل المحاكاة الكاملة | I/O: virtio versus full emulation | أساسيات المحاكاة الافتراضية |
| 10 | الترحيل الحي: النسخ المسبق | Live migration: pre-copy | أساسيات المحاكاة الافتراضية |
| 11 | NUMA: متوسط زمن الوصول للذاكرة | NUMA: average memory latency | المعالج وNUMA |
| 12 | توزيع الذاكرة على عقد NUMA | Balancing memory across NUMA nodes | المعالج وNUMA |
| 13 | عرض النطاق بين العقد | Cross-node bandwidth | المعالج وNUMA |
| 14 | زمن السرقة: عندما يسبقك المضيف | Steal time: when the host runs someone else | المعالج وNUMA |
| 15 | تثبيت الأنوية | CPU pinning | المعالج وNUMA |
| 16 | الخيوط المتزامنة SMT | Simultaneous multithreading | المعالج وNUMA |
| 17 | القدرة والتردد في المضيف | Host power versus frequency | المعالج وNUMA |
| 18 | قانون أمدال داخل المضيف | Amdahl law inside a host | المعالج وNUMA |
| 19 | حصة المعالج في cgroups | CPU quota in cgroups | المعالج وNUMA |
| 20 | تنازع الذاكرة المؤقتة | Last level cache contention | المعالج وNUMA |
| 21 | التخصيص الرقيق والتجاوز في التخزين | Thin provisioning overcommit | الذاكرة والتخزين |
| 22 | سلسلة اللقطات وعمق القراءة | Snapshot chains and read depth | الذاكرة والتخزين |
| 23 | النسخ عند الكتابة وتضخيم الكتابة | Copy on write and write amplification | الذاكرة والتخزين |
| 24 | IOPS من عمق الطابور والزمن | IOPS from queue depth and latency | الذاكرة والتخزين |
| 25 | قانون ليتل للتخزين | Little law for storage | الذاكرة والتخزين |
| 26 | تضخيم الكتابة وعمر القرص | Write amplification and SSD endurance | الذاكرة والتخزين |
| 27 | دمج الصفحات المتطابقة KSM | Kernel same-page merging | الذاكرة والتخزين |
| 28 | البالون: كم تستعيد من كل آلة؟ | Ballooning: how much from each VM? | الذاكرة والتخزين |
| 29 | التبديل على القرص | Swapping to disk | الذاكرة والتخزين |
| 30 | القرص السميك مقابل الرقيق | Thick versus thin virtual disk | الذاكرة والتخزين |
| 31 | فضاء أسماء العمليات | The PID namespace | عزل الحاويات |
| 32 | وزن المعالج في cgroups v2 | CPU weight in cgroups v2 | عزل الحاويات |
| 33 | حد الذاكرة والهامش قبل OOM | Memory limit and the OOM margin | عزل الحاويات |
| 34 | قراءة الملف عبر طبقات OverlayFS | Reading a file through overlay layers | عزل الحاويات |
| 35 | النسخ للأعلى عند أول كتابة | Copy-up on the first write | عزل الحاويات |
| 36 | الطبقات المشتركة بين الصور | Shared layers across images | عزل الحاويات |
| 37 | كثافة الحاويات على المضيف | Container density on a host | عزل الحاويات |
| 38 | إعادة تربية الأيتام و PID 1 | Reaping orphans and PID 1 | عزل الحاويات |
| 39 | القدرات بدل الجذر الكامل | Capabilities instead of full root | عزل الحاويات |
| 40 | تصفية نداءات النظام | Filtering system calls | عزل الحاويات |
| 41 | حجم الصورة: مجموع الطبقات | Image size: the sum of layers | الصور والطبقات |
| 42 | كل سطر RUN طبقة | Every RUN line is a layer | الصور والطبقات |
| 43 | البناء متعدد المراحل | Multi-stage builds | الصور والطبقات |
| 44 | زمن السحب | Image pull time | الصور والطبقات |
| 45 | إصابة ذاكرة السجل | Registry cache hits | الصور والطبقات |
| 46 | الضغط في السجل | Compression in the registry | الصور والطبقات |
| 47 | إزالة التكرار بين الصور | Deduplication across images | الصور والطبقات |
| 48 | اختيار الصورة الأساسية | Choosing the base image | الصور والطبقات |
| 49 | دمج الطبقات: مكسب وحجم | Squashing layers: gain and cost | الصور والطبقات |
| 50 | ذاكرة البناء | The build cache | الصور والطبقات |
| 51 | الجسر مقابل الترجمة | Bridge versus NAT | الشبكات |
| 52 | حجم الحمولة داخل الإطار | Payload inside the frame | الشبكات |
| 53 | تغليف VXLAN | VXLAN encapsulation | الشبكات |
| 54 | نفاد منافذ الترجمة | NAT port exhaustion | الشبكات |
| 55 | توزيع الحمل على النسخ | Load balancing across replicas | الشبكات |
| 56 | كلفة الوكيل الجانبي | The sidecar cost | الشبكات |
| 57 | ذاكرة أسماء النطاقات | DNS caching | الشبكات |
| 58 | حاصل عرض النطاق والتأخير | Bandwidth-delay product | الشبكات |
| 59 | زمن الحاوية عبر العقد | Pod to pod across nodes | الشبكات |
| 60 | سياسة الشبكة: ما يُسمح | Network policy: what is allowed | الشبكات |
| 61 | حشو الحاويات في العقدة | Bin-packing pods onto a node | الأوركسترا |
| 62 | القابل للتخصيص ليس السعة | Allocatable is not capacity | الأوركسترا |
| 63 | سقف كثافة الحاويات بالعناوين | Pod density limited by IPs | الأوركسترا |
| 64 | التوسع الأفقي: صيغة النسخ | Horizontal scaling: the replica formula | الأوركسترا |
| 65 | التحديث المتدرج والتوافر | Rolling updates and availability | الأوركسترا |
| 66 | أصناف الجودة: طلبات وحدود | Quality of service: requests and limits | الأوركسترا |
| 67 | الموسّع التلقائي للعنقود | Cluster autoscaler | الأوركسترا |
| 68 | ترتيب الطرد عند الضغط | Eviction order under pressure | الأوركسترا |
| 69 | التباعد بين النسخ | Spreading replicas | الأوركسترا |
| 70 | حصة المساحة الاسمية | Namespace quota | الأوركسترا |
| 71 | البدء البارد مقابل الدافئ | Cold versus warm start | البدء ودورة الحياة |
| 72 | زمن بدء الحاوية | Container start time | البدء ودورة الحياة |
| 73 | من أين يأتي زمن إقلاع الآلة؟ | Where VM boot time goes | البدء ودورة الحياة |
| 74 | الاستعادة من لقطة مقابل الإقلاع | Restoring a snapshot versus booting | البدء ودورة الحياة |
| 75 | مهلة الإيقاف اللطيف | Graceful shutdown period | البدء ودورة الحياة |
| 76 | كم يستغرق اكتشاف فشل؟ | How long until a failure is noticed? | البدء ودورة الحياة |
| 77 | التراجع الأسّي عند الفشل | Exponential backoff on failure | البدء ودورة الحياة |
| 78 | الاستمرارية في وقت الفشل | Uptime under repeated failure | البدء ودورة الحياة |
| 79 | إعادة البناء مقابل الترقيع | Rebuild versus patch in place | البدء ودورة الحياة |
| 80 | من الطلب إلى الجاهزية | From request to ready | البدء ودورة الحياة |
| 81 | النواة المشتركة: سطح الهجوم | The shared kernel surface | الأمان |
| 82 | نطاق أثر ثغرة النواة | Blast radius of a kernel flaw | الأمان |
| 83 | تعيين المستخدم في فضاء الأسماء | User namespace ID mapping | الأمان |
| 84 | ثغرات الصورة الأساسية | Vulnerabilities in the base image | الأمان |
| 85 | الأسرار في البيئة مقابل ملف | Secrets in env versus a mounted file | الأمان |
| 86 | صندوق رمل النواة: gVisor وKata | Kernel sandboxes: gVisor and Kata | الأمان |
| 87 | نظام ملفات للقراءة فقط | Read-only root filesystem | الأمان |
| 88 | تثبيت البصمة مقابل الوسم | Digest pinning versus tags | الأمان |
| 89 | إسقاط القدرات الخطرة | Dropping dangerous capabilities | الأمان |
| 90 | حدود الثقة في تعدد المستأجرين | Trust boundaries in multi-tenancy | الأمان |
| 91 | تكلفة الآلة مقابل الحاوية | Cost per VM versus per container | الاقتصاد والمقارنة |
| 92 | الاستخدام يحدد التكلفة | Utilisation drives cost | الاقتصاد والمقارنة |
| 93 | الطاقة وPUE | Power and PUE | الاقتصاد والمقارنة |
| 94 | كثافة الآلات مقابل الحاويات | VM versus container density | الاقتصاد والمقارنة |
| 95 | زمن البدء بين الاثنين | Start time, side by side | الاقتصاد والمقارنة |
| 96 | التراخيص لكل نواة | Licensing per core | الاقتصاد والمقارنة |
| 97 | المساحة الأرضية | Floor space | الاقتصاد والمقارنة |
| 98 | الطاقة لكل وحدة عمل | Energy per unit of work | الاقتصاد والمقارنة |
| 99 | نقطة التعادل بين العزل والكثافة | Break-even between isolation and density | الاقتصاد والمقارنة |
| 100 | بطاقة القرار الموزونة | The weighted decision scorecard | الاقتصاد والمقارنة |

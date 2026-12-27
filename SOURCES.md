# المصادر والتبسيط · Sources and simplifications

لكل محطة: المعادلة، ما تم تبسيطه، والمصدر. · Per station: equation, what is simplified, and the source.

## أساسيات المحاكاة الافتراضية · Virtualization basics

### 1. نسبة الدمج: كم مضيفًا تحتاج فعلًا؟ · Consolidation ratio: how many hosts do you actually need?

- **Equation:** `H = ceil(N * u / u_t) ; R = N / H ; saving = (1 - H/N) * 100`
- **Simplified (AR):** يفترض أن كل سيرفر يحمل نفس الحمل وأن الأحمال قابلة للنقل بلا تغيير، ولا يحسب حدود الذاكرة ولا التوافر العالي ولا الاختلاف بين الأعباء.
- **Simplified (EN):** Assumes every server carries the same load and workloads move unchanged; memory limits, high availability and workload variance are ignored.
- **Source:** VMware vSphere Resource Management, consolidation guidance; NIST SP 800-125 (virtualization security baseline).

### 2. هايبرفايزور نوع 1 مقابل نوع 2 · Type 1 versus type 2 hypervisor

- **Equation:** `T1 = 2 * L ; T2 = 3 * L ; ratio = T2 / T1`
- **Simplified (AR):** زمن الطبقة L قيمة توضيحية قابلة للضبط وليس قياسًا معمليًا؛ لا يحسب الرسم ذاكرة الترجمة ولا التخزين المؤقت.
- **Simplified (EN):** The per-layer cost L is an adjustable illustration, not a lab measurement; translation caches and I/O are not modelled.
- **Source:** VMware vSphere documentation, hypervisor architecture; IBM Redbook Introduction to Virtualization.

### 3. نسبة vCPU إلى pCPU · vCPU to pCPU ratio

- **Equation:** `vCPU = pCPU * ratio ; per_core = ratio`
- **Simplified (AR):** يعامل الأنوية كمتساوية ولا يميز بين نوى الأداء ونوى الكفاءة في المعالجات الهجينة.
- **Simplified (EN):** Treats all cores as equal and ignores performance and efficiency cores on hybrid CPUs.
- **Source:** VMware vSphere Resource Management, virtual CPU to physical core guidance.

### 4. زمن الانتظار CPU Ready · CPU ready time

- **Equation:** `ready = 100 * max(0, (D - C) / D) ; D = demand MHz, C = capacity MHz`
- **Simplified (AR):** نموذج طابور مبسّط: يعد الطلب غير المخدوم كاملًا انتظارًا، بينما في الواقع يُخدم جزء منه متأخرًا.
- **Simplified (EN):** A simplified queue model: all unserved demand counts as wait, while in reality part of it is served late.
- **Source:** VMware KB 2002181, CPU ready time interpretation.

### 5. ذاكرة الهايبرفايزور لكل آلة · Hypervisor memory overhead per VM

- **Equation:** `M_host = n * (m_guest + m_over) + m_hyper`
- **Simplified (AR):** قيمة الهيكل ثابتة لكل آلة هنا، بينما تكبر مع عدد vCPU والأجهزة الافتراضية في الواقع.
- **Simplified (EN):** Overhead is fixed per VM here, while in reality it grows with vCPU count and virtual devices.
- **Source:** VMware vSphere Resource Management, memory overhead of virtual machines.

### 6. التجاوز في الذاكرة واستعادة البالون · Memory overcommit and ballooning

- **Equation:** `assigned = n * m ; over = 100 * (assigned / C - 1) ; balloon = max(0, assigned - C)`
- **Simplified (AR):** يفترض أن كل آلة تستطيع التنازل عن نفس المقدار، بينما الآلات المشغولة لا تتنازل بسهولة.
- **Simplified (EN):** Assumes every VM can give back the same amount, while busy guests cannot give much.
- **Source:** VMware vSphere Resource Management, memory ballooning; Linux kernel documentation, virtio-balloon.

### 7. الترجمة المتداخلة للصفحات مقابل جداول الظل · Nested paging versus shadow page tables

- **Equation:** `T_ept = L * t_mem ; T_shadow = L * t_mem * W ; W = walks per access`
- **Simplified (AR):** عدد المسارات W قيمة قابلة للضبط؛ الواقع يعتمد على معدل إخفاق TLB وحجم صفحات الذاكرة.
- **Simplified (EN):** The number of walks W is adjustable; reality depends on TLB miss rate and page size.
- **Source:** Intel SDM Vol 3, EPT; AMD APM Vol 2, NPT; VMware whitepaper on nested paging performance.

### 8. الفخ والمحاكاة · Trap and emulate

- **Equation:** `overhead = traps_per_sec * cost_per_trap / 10^6 * 100`
- **Simplified (AR):** يفترض ثمنًا ثابتًا للفخ، بينما يعتمد على المعالج وعلى حالة التخزين المؤقت.
- **Simplified (EN):** Assumes a fixed trap cost, while it depends on the CPU and cache state.
- **Source:** VMware whitepaper, trap and emulate; Intel VT-x overview.

### 9. الإدخال والإخراج: virtio مقابل المحاكاة الكاملة · I/O: virtio versus full emulation

- **Equation:** `IOPS = 10^6 / cost_us ; cost_virtio << cost_emulated`
- **Simplified (AR):** ثمن العملية قيمة توضيحية؛ لا يحسب الرسم تشبع الشبكة ولا حجم الحزمة.
- **Simplified (EN):** The per-operation cost is illustrative; link saturation and packet size are not modelled.
- **Source:** Linux kernel documentation, virtio; Rusty Russell, virtio: towards a de-facto standard for virtual I/O devices.

### 10. الترحيل الحي: النسخ المسبق · Live migration: pre-copy

- **Equation:** `T = M / (B - D)   (B > D) ; n = ceil(log(target/M) / log(D/B)) ; downtime ~ dirty_at_switch / B`
- **Simplified (AR):** يفترض معدل تغيّر ثابتًا وحملًا لا يتغير أثناء النسخ؛ الواقع يتذبذب، ولهذا توجد مرحلة توقف نهائية.
- **Simplified (EN):** Assumes a constant dirty rate and unchanged workload during copy; reality fluctuates, hence the final stop-and-copy phase.
- **Source:** VMware vSphere vMotion architecture; Clark et al., Live VM Migration, NSDI 2005.

## المعالج وNUMA · CPU and NUMA

### 11. NUMA: متوسط زمن الوصول للذاكرة · NUMA: average memory latency

- **Equation:** `t_avg = L * t_local + (1 - L) * t_remote ; penalty = t_avg / t_local`
- **Simplified (AR):** أزمنة الوصول قيم نموذجية لا قياسًا لجهاز بعينه؛ لا يحسب الرسم التخزين المؤقت ولا الجلب المسبق.
- **Simplified (EN):** Latencies are typical values, not a measurement of a specific machine; caches and prefetch are not modelled.
- **Source:** Intel Xeon scalable memory architecture documentation; Linux kernel NUMA documentation.

### 12. توزيع الذاكرة على عقد NUMA · Balancing memory across NUMA nodes

- **Equation:** `imbalance = (max_i d_i - avg) / avg * 100`
- **Simplified (AR):** يفترض أن الطلب موزّع بالتساوي داخل كل آلة؛ لا يحسب قيد تخصيص vCPU على العقدة نفسها.
- **Simplified (EN):** Assumes demand spreads evenly inside each VM; the constraint tying vCPU placement to the same node is not modelled.
- **Source:** VMware vSphere Resource Management, NUMA scheduling and wide-VM considerations.

### 13. عرض النطاق بين العقد · Cross-node bandwidth

- **Equation:** `BW_eff = 1 / (L / BW_local + (1 - L) / BW_remote)`
- **Simplified (AR):** المتوسط التوافقي يفترض أن الطلبات تتوزع بالنسب المعطاة، ولا يحسب الازدحام على الرابط.
- **Simplified (EN):** The harmonic mean assumes requests split by the given shares and ignores link congestion.
- **Source:** Intel UPILink documentation; AMD Infinity Fabric overview.

### 14. زمن السرقة: عندما يسبقك المضيف · Steal time: when the host runs someone else

- **Equation:** `steal = 100 * (1 - granted / requested)`
- **Simplified (AR):** نسبة المنح قيمة قابلة للضبط، بينما في الواقع يحسبها نظام الضيف من عدّاد المعالج.
- **Simplified (EN):** The granted share is adjustable here, while a real guest computes it from CPU counters.
- **Source:** Linux kernel documentation, steal time accounting (steal_time in /proc/stat).

### 15. تثبيت الأنوية · CPU pinning

- **Equation:** `hosts = floor(pCPU / (vCPU_per_VM + reserved)) ; waste = 100 * (pCPU - hosts * per) / pCPU`
- **Simplified (AR):** يفترض أن كل آلة تحتاج العدد نفسه، ولا يحسب توزيع الأنوية على عقد NUMA.
- **Simplified (EN):** Assumes every VM needs the same count and ignores NUMA placement of cores.
- **Source:** Red Hat Enterprise Linux Virtualization Tuning Guide, CPU pinning.

### 16. الخيوط المتزامنة SMT · Simultaneous multithreading

- **Equation:** `threads = cores * tpc ; speedup = 1 + gain * (tpc - 1)`
- **Simplified (AR):** نسبة المكسب قيمة نموذجية 20 إلى 30% للأعباء المختلطة؛ الأعباء الحسابية قد لا تكسب شيئًا.
- **Simplified (EN):** The gain is a typical 20 to 30 percent for mixed workloads; pure compute may gain nothing.
- **Source:** Intel Hyper-Threading Technology documentation; SPECint SMT studies.

### 17. القدرة والتردد في المضيف · Host power versus frequency

- **Equation:** `P = P_static + k * f^3 ; saving = 1 - P(f2) / P(f1)`
- **Simplified (AR):** مكعب التردد تقريب شائع عند تجاهل منحنى الجهد الحقيقي؛ لا يحسب الرسم التبريد ولا تسريب التيار.
- **Simplified (EN):** The cubic law is a common approximation that ignores the real voltage curve; cooling and leakage are excluded.
- **Source:** Intel, power and thermal management; AnandTech frequency-voltage scaling analyses.

### 18. قانون أمدال داخل المضيف · Amdahl law inside a host

- **Equation:** `S = 1 / ((1 - p) + p / s)`
- **Simplified (AR):** يفترض أن الجزء المتوازي يقبل التقسيم بلا حد، ولا يحسب كلفة التنسيق بين الأنوية.
- **Simplified (EN):** Assumes the parallel part splits without limit and ignores coordination cost between cores.
- **Source:** Gene Amdahl, Validity of the single processor approach, AFIPS 1967.

### 19. حصة المعالج في cgroups · CPU quota in cgroups

- **Equation:** `cores = quota_us / period_us ; throttled = max(0, demand - cores)`
- **Simplified (AR):** يفترض أن الحاوية تطلب الحمل باستمرار؛ في الواقع تُخنق فقط عند تجاوز الحصة داخل الدورة.
- **Simplified (EN):** Assumes the container demands load continuously; in reality it is throttled only when it exceeds quota within a period.
- **Source:** Linux kernel documentation, Control Group v2, cpu.max.

### 20. تنازع الذاكرة المؤقتة · Last level cache contention

- **Equation:** `miss ~ min(1, working_set / LLC) ; effective_latency = hit * t_hit + miss * t_mem`
- **Simplified (AR):** نموذج خطي بسيط؛ الواقع يعتمد على أنماط الوصول وليس على الحجم وحده.
- **Simplified (EN):** A simple linear model; reality depends on access patterns, not size alone.
- **Source:** Intel SDM, cache organisation; VMware best practices on cache contention.

## الذاكرة والتخزين · Memory and storage

### 21. التخصيص الرقيق والتجاوز في التخزين · Thin provisioning overcommit

- **Equation:** `over = 100 * (logical / physical - 1) ; consumed = logical * used_share`
- **Simplified (AR):** يفترض أن كل آلة تستهلك النسبة نفسها من مساحتها؛ لا يحسب اللقطات ولا المساحة المحجوزة للكتابة.
- **Simplified (EN):** Assumes every VM consumes the same share of its disk; snapshots and write reserves are excluded.
- **Source:** VMware vSphere Storage documentation, thin provisioning; Microsoft Storage Spaces guidance.

### 22. سلسلة اللقطات وعمق القراءة · Snapshot chains and read depth

- **Equation:** `depth = snapshots + 1 ; read_cost = depth * t_io`
- **Simplified (AR):** يفترض أن الكتلة قد تكون في أي طبقة؛ في الواقع توجد فهارس تختصر البحث.
- **Simplified (EN):** Assumes a block may sit in any layer; real implementations keep indexes that shorten the search.
- **Source:** VMware KB 1025279, snapshot performance; NetApp snapshot technology overview.

### 23. النسخ عند الكتابة وتضخيم الكتابة · Copy on write and write amplification

- **Equation:** `amplification = block_size / write_size ; written = writes * block_size`
- **Simplified (AR):** يفترض أن كل كتابة تصادف كتلة جديدة؛ في الواقع الكتل المتجاورة تُجمع في كتابة واحدة.
- **Simplified (EN):** Assumes every write lands on a fresh block; adjacent blocks are actually coalesced.
- **Source:** VMware KB 1015180, copy on write; overlayfs kernel documentation.

### 24. IOPS من عمق الطابور والزمن · IOPS from queue depth and latency

- **Equation:** `IOPS = QD / latency_s ; latency_s = latency_us / 10^6`
- **Simplified (AR):** يفترض أن الزمن لا يتغير مع العمق؛ الواقع يرتفع بعد نقطة التشبع.
- **Simplified (EN):** Assumes latency stays flat as depth grows; in reality it rises after saturation.
- **Source:** Seagate and Western Digital storage performance papers; fio documentation on queue depth.

### 25. قانون ليتل للتخزين · Little law for storage

- **Equation:** `L = lambda * W`
- **Simplified (AR):** يفترض نظامًا مستقرًا في حالة توازن؛ لا يصلح لحظات الانفجار.
- **Simplified (EN):** Assumes a steady system in equilibrium; it does not hold during bursts.
- **Source:** Little, A proof for the queuing formula, Operations Research 1961.

### 26. تضخيم الكتابة وعمر القرص · Write amplification and SSD endurance

- **Equation:** `life_years = TBW / (WAF * daily_writes_TB * 365)`
- **Simplified (AR):** قيمة TBW تختلف بين الأقراص؛ الأرقام هنا توضيحية وتحتاج قراءة ورقة البيانات.
- **Simplified (EN):** TBW varies by drive; the figures here are illustrative and need the datasheet.
- **Source:** Samsung and Micron SSD datasheets; JEDEC JESD218 endurance standard.

### 27. دمج الصفحات المتطابقة KSM · Kernel same-page merging

- **Equation:** `saved = shared_pages * page_size * (copies - 1)`
- **Simplified (AR):** يفترض أن الصفحات تبقى متطابقة؛ كل كتابة تفكك المشاركة وتعيد الذاكرة.
- **Simplified (EN):** Assumes pages stay identical; every write breaks the sharing and gives memory back.
- **Source:** Linux kernel documentation, KSM (kernel samepage merging); Red Hat KSM guidance.

### 28. البالون: كم تستعيد من كل آلة؟ · Ballooning: how much from each VM?

- **Equation:** `reclaim_i = deficit * w_i / sum(w) ; w_i = size_i * (1 - pressure_i)`
- **Simplified (AR):** الوزن دالة مبسّطة؛ برنامج إدارة الموارد الحقيقي يستخدم سياسات أعقد.
- **Simplified (EN):** The weight is a simplified function; real resource managers use more elaborate policies.
- **Source:** VMware vSphere Resource Management, balloon driver behaviour.

### 29. التبديل على القرص · Swapping to disk

- **Equation:** `slowdown = t_io / t_mem`
- **Simplified (AR):** يفترض أن كل وصول يذهب للقرص؛ نسبة الوصول للصفحات المُبدّلة هي المتغير الحقيقي.
- **Simplified (EN):** Assumes every access goes to disk; the real variable is how often swapped pages are touched.
- **Source:** Linux kernel documentation, swap; VMware KB on hypervisor swapping.

### 30. القرص السميك مقابل الرقيق · Thick versus thin virtual disk

- **Equation:** `thick = n * size ; thin = n * size * used ; saved = thick - thin`
- **Simplified (AR):** يفترض أن النمو لا يتجاوز النسبة المعطاة؛ في الواقع ينمو مع البيانات ولا يعود للوراء.
- **Simplified (EN):** Assumes growth stays within the given share; in reality it follows the data and never shrinks.
- **Source:** VMware vSphere Storage documentation, virtual disk provisioning types.

## عزل الحاويات · Container isolation

### 31. فضاء أسماء العمليات · The PID namespace

- **Equation:** `seen = 1 + children ; host_total = sum(seen_i)`
- **Simplified (AR):** يفترض شجرة عمليات واحدة بلا خيوط؛ الخيوط تضيف أرقامًا في فضاء المضيف لا في فضاء الحاوية.
- **Simplified (EN):** Assumes a single process tree without threads; threads add host-side IDs, not container-side ones.
- **Source:** Linux kernel documentation, PID namespaces; Docker documentation on PID 1.

### 32. وزن المعالج في cgroups v2 · CPU weight in cgroups v2

- **Equation:** `share_i = w_i / sum(w) * cores`
- **Simplified (AR):** يفترض أن كل الحاويات تطلب المعالج في الوقت نفسه؛ الوزن لا يضمن شيئًا في الخلو.
- **Simplified (EN):** Assumes all containers want CPU at the same moment; a weight guarantees nothing when idle.
- **Source:** Linux kernel documentation, Control Group v2, cpu.weight.

### 33. حد الذاكرة والهامش قبل OOM · Memory limit and the OOM margin

- **Equation:** `headroom = limit - usage ; killed when usage > limit`
- **Simplified (AR):** يفترض أن الاستخدام ثابت؛ في الواقع ينمو مع الحمل وقوائم الانتظار.
- **Simplified (EN):** Assumes usage is steady; in reality it grows with load and queues.
- **Source:** Kubernetes documentation, memory limits and OOM; Linux kernel OOM killer.

### 34. قراءة الملف عبر طبقات OverlayFS · Reading a file through overlay layers

- **Equation:** `cost = layers_searched * t_lookup`
- **Simplified (AR):** يفترض أن البحث خطي؛ التنفيذ الحقيقي يستخدم فهارس في الذاكرة تجعل الخطوة أرخص.
- **Simplified (EN):** Assumes a linear search; real implementations keep in-memory indexes that make each step cheaper.
- **Source:** Linux kernel documentation, OverlayFS; Docker documentation on storage drivers.

### 35. النسخ للأعلى عند أول كتابة · Copy-up on the first write

- **Equation:** `copy = file_size ; amplification = file_size / write_size`
- **Simplified (AR):** يفترض أن الملف كامل ينسخ؛ بعض الأنظمة تنسخ على مستوى الكتلة.
- **Simplified (EN):** Assumes the whole file is copied; some systems copy at block granularity.
- **Source:** Linux kernel documentation, OverlayFS copy-up.

### 36. الطبقات المشتركة بين الصور · Shared layers across images

- **Equation:** `disk = sum(unique layers) ; naive = sum(images)`
- **Simplified (AR):** يفترض أن الطبقات متطابقة بايت ببايت؛ أي اختلاف في البناء ينتج طبقة جديدة.
- **Simplified (EN):** Assumes layers match byte for byte; any build difference produces a new layer.
- **Source:** Docker documentation, image layers and the content-addressable store.

### 37. كثافة الحاويات على المضيف · Container density on a host

- **Equation:** `n = floor((host_mem - reserve) / (limit + overhead))`
- **Simplified (AR):** يفترض أن كل الحاويات تصل إلى حدها معًا، وهو أسوأ حالة.
- **Simplified (EN):** Assumes every container reaches its limit at once, which is the worst case.
- **Source:** Kubernetes documentation, node allocatable and pod density.

### 38. إعادة تربية الأيتام و PID 1 · Reaping orphans and PID 1

- **Equation:** `zombies = exits * (1 - reap_rate)`
- **Simplified (AR):** يفترض معدلًا ثابتًا؛ في الواقع تعتمد المشكلة على التطبيق نفسه.
- **Simplified (EN):** Assumes a fixed rate; the real problem depends on the app itself.
- **Source:** Kubernetes documentation, shareProcessNamespace and init containers; tini project.

### 39. القدرات بدل الجذر الكامل · Capabilities instead of full root

- **Equation:** `surface = granted / total * 100`
- **Simplified (AR):** عدد القدرات الإجمالي يعتمد على إصدار النواة؛ الأرقام هنا نموذجية.
- **Simplified (EN):** The total capability count depends on kernel version; the numbers here are typical.
- **Source:** Linux capabilities(7) manual; Docker documentation, runtime privilege and capabilities.

### 40. تصفية نداءات النظام · Filtering system calls

- **Equation:** `allowed = n_allow / n_total * 100`
- **Simplified (AR):** قائمة النداءات تختلف بين المعماريات والإصدارات؛ الأرقام هنا تقريبية.
- **Simplified (EN):** The call list varies by architecture and version; the numbers here are approximate.
- **Source:** Docker documentation, seccomp default profile; Kubernetes pod security standards.

## الصور والطبقات · Images and layers

### 41. حجم الصورة: مجموع الطبقات · Image size: the sum of layers

- **Equation:** `size = sum(layer_i) ; new = size * (1 - cached_share)`
- **Simplified (AR):** يفترض أن الطبقات غير مضغوطة هنا؛ السجل يضغطها فعليًا ويوفّر أكثر.
- **Simplified (EN):** Assumes layers are uncompressed here; registries compress them and save more.
- **Source:** Docker documentation, image layers; OCI image specification.

### 42. كل سطر RUN طبقة · Every RUN line is a layer

- **Equation:** `size = base + runs * avg_layer ; waste = deleted_in_later_layer`
- **Simplified (AR):** يفترض أن الطبقات لا تُدمج؛ الدمج اليدوي أو البناء متعدد المراحل يغيّر الناتج.
- **Simplified (EN):** Assumes layers are not squashed; manual squashing or multi-stage builds change the result.
- **Source:** Docker documentation, best practices for writing Dockerfiles.

### 43. البناء متعدد المراحل · Multi-stage builds

- **Equation:** `final = base_runtime + artifact ; saving = 1 - final / single`
- **Simplified (AR):** يفترض أن الأثر الناتج صغير؛ بعض الأثر يحمل مكتبات مشتركة كبيرة.
- **Simplified (EN):** Assumes the artifact is small; some artifacts carry large shared libraries.
- **Source:** Docker documentation, multi-stage builds.

### 44. زمن السحب · Image pull time

- **Equation:** `t = size / bandwidth + rtt * (layers + 1)`
- **Simplified (AR):** يفترض عرضًا كاملًا بلا تنافس ولا توقف؛ السجل قد يحدّ من السرعة.
- **Simplified (EN):** Assumes full uncontended bandwidth; registries may rate-limit.
- **Source:** OCI distribution specification; Docker documentation on pull behaviour.

### 45. إصابة ذاكرة السجل · Registry cache hits

- **Equation:** `pulled = size * (1 - hit) ; time_saved = pulled_old - pulled_new`
- **Simplified (AR):** يفترض أن الطبقة إما موجودة كاملة أو غائبة؛ لا حساب للتحميل الجزئي.
- **Simplified (EN):** Assumes a layer is either fully present or absent; partial downloads are not modelled.
- **Source:** Kubernetes documentation, image pull policy and node cache.

### 46. الضغط في السجل · Compression in the registry

- **Equation:** `transferred = size / ratio ; stored = size`
- **Simplified (AR):** نسبة الضغط تعتمد على المحتوى؛ الملفات المضغوطة مسبقًا لا تنضغط.
- **Simplified (EN):** The ratio depends on content; already-compressed files do not shrink.
- **Source:** OCI image specification, layer media types; gzip and zstd comparisons.

### 47. إزالة التكرار بين الصور · Deduplication across images

- **Equation:** `unique = total - duplicates * size`
- **Simplified (AR):** يفترض تطابقًا تامًا؛ إعادة بناء الطبقة بترتيب مختلف تنتج بصمة جديدة.
- **Simplified (EN):** Assumes exact matches; rebuilding a layer with different ordering yields a new digest.
- **Source:** Docker documentation, content-addressable storage; OCI image spec, digests.

### 48. اختيار الصورة الأساسية · Choosing the base image

- **Equation:** `total = base + added ; vs = 1 - total / alternative`
- **Simplified (AR):** الأحجام أرقام تقريبية للصور الرسمية وقت الكتابة؛ راجع السجل للحجم الحالي.
- **Simplified (EN):** Sizes are approximate for the official images at writing time; check the registry for current size.
- **Source:** Docker Hub official image sizes; Alpine Linux documentation (musl libc).

### 49. دمج الطبقات: مكسب وحجم · Squashing layers: gain and cost

- **Equation:** `squashed = unique_bytes + overhead ; saving = 1 - squashed / total`
- **Simplified (AR):** يفترض أن كل المحذوف كان كبيرًا؛ الدمج لا يوفّر شيئًا إن لم تحذف.
- **Simplified (EN):** Assumes the deletions were large; squashing saves nothing if nothing was deleted.
- **Source:** Docker documentation, squashing images; OCI image spec on layer reuse.

### 50. ذاكرة البناء · The build cache

- **Equation:** `t = cached_steps * 0 + changed_steps * step_time`
- **Simplified (AR):** يفترض أن كل خطوة تكلّف الزمن نفسه؛ الخطوات الشبكية أبطأ بكثير.
- **Simplified (EN):** Assumes every step costs the same; network steps cost far more.
- **Source:** Docker documentation, build cache invalidation; BuildKit overview.

## الشبكات · Networking

### 51. الجسر مقابل الترجمة · Bridge versus NAT

- **Equation:** `t_nat = t_bridge + lookup + rewrite`
- **Simplified (AR):** الفرق قيمة توضيحية؛ في الواقع يعتمد على تسريع العتاد وحجم الحزمة.
- **Simplified (EN):** The difference is illustrative; reality depends on hardware offload and packet size.
- **Source:** Docker documentation, bridge networking; Linux netfilter NAT overview.

### 52. حجم الحمولة داخل الإطار · Payload inside the frame

- **Equation:** `MSS = MTU - (ip + tcp) ; efficiency = MSS / MTU`
- **Simplified (AR):** يفترض IPv4 وTCP بلا خيارات، وإطار إيثرنت 14 بايت خارج وحدة الإرسال؛ IPv6 يضيف 20 بايت أخرى.
- **Simplified (EN):** Assumes IPv4 and TCP without options, with the 14 byte Ethernet frame outside the MTU; IPv6 adds another 20 bytes.
- **Source:** RFC 894 Ethernet encapsulation; RFC 9293 TCP.

### 53. تغليف VXLAN · VXLAN encapsulation

- **Equation:** `outer = 14 + 20 + 8 + 8 = 50 ; MTU_pod = MTU_underlay - 50`
- **Simplified (AR):** 50 بايت هي مجموع إطار خارجي 14 ورأس IP 20 ورأس UDP 8 ورأس VXLAN 8، وفق RFC 7348.
- **Simplified (EN):** 50 bytes is 14 outer Ethernet + 20 IP + 8 UDP + 8 VXLAN per RFC 7348.
- **Source:** RFC 7348, VXLAN; Kubernetes documentation on overlay MTU.

### 54. نفاد منافذ الترجمة · NAT port exhaustion

- **Equation:** `ports = range_size ; lifetime = ports / rate`
- **Simplified (AR):** يفترض أن كل اتصال يحتفظ بالمنفذ حتى انتهاء المهلة؛ في الواقع يُعاد استخدام المنافذ.
- **Simplified (EN):** Assumes each connection holds its port until timeout; real NAT reuses ports.
- **Source:** RFC 3022, traditional NAT; Linux conntrack documentation.

### 55. توزيع الحمل على النسخ · Load balancing across replicas

- **Equation:** `per = rate / replicas ; utilisation = per / capacity`
- **Simplified (AR):** يفترض نسخًا متساوية وقدرة متطابقة؛ في الواقع تختلف الاستجابة والزمن.
- **Simplified (EN):** Assumes equal replicas and equal capacity; response time and latency actually vary.
- **Source:** Kubernetes documentation, Service and EndpointSlice; NGINX load balancing guide.

### 56. كلفة الوكيل الجانبي · The sidecar cost

- **Equation:** `t = hops * per_hop + t_app`
- **Simplified (AR):** يفترض زمنًا ثابتًا للقفزة؛ التشفير وحجم الطلب يزيدانه.
- **Simplified (EN):** Assumes fixed per-hop cost; encryption and payload size raise it.
- **Source:** Istio documentation, sidecar injection and latency; Linkerd benchmarks.

### 57. ذاكرة أسماء النطاقات · DNS caching

- **Equation:** `queries = rate * (1 - cache_hit) ; ttl_hit = min(1, ttl * rate / unique)`
- **Simplified (AR):** يفترض أن الأسماء لا تتغير؛ في الواقع تغيّر العنوان مع ذاكرة قديمة يسبب أعطالًا.
- **Simplified (EN):** Assumes names do not change; in reality an address change with a stale cache causes outages.
- **Source:** RFC 1034, domain names; Kubernetes DNS documentation (CoreDNS).

### 58. حاصل عرض النطاق والتأخير · Bandwidth-delay product

- **Equation:** `BDP = bandwidth * rtt`
- **Simplified (AR):** يفترض رابطًا بلا فقد؛ الفقد يقلّل النافذة الفعلية كثيرًا.
- **Simplified (EN):** Assumes a loss-free link; loss cuts the effective window sharply.
- **Source:** RFC 7323, TCP extensions for high performance.

### 59. زمن الحاوية عبر العقد · Pod to pod across nodes

- **Equation:** `t_cross = t_same + encap + net + decap`
- **Simplified (AR):** قيم الزمن توضيحية؛ لا تحسب الازدحام ولا إعادة الترتيب.
- **Simplified (EN):** Latency values are illustrative; congestion and reordering are not modelled.
- **Source:** Kubernetes documentation, cluster networking; Cilium benchmark reports.

### 60. سياسة الشبكة: ما يُسمح · Network policy: what is allowed

- **Equation:** `all_pairs = n * (n - 1) ; allowed = n * k`
- **Simplified (AR):** يفترض اتصالًا ثنائي الاتجاه ومتساويًا؛ الاتجاه الواحد يقلّص أكثر.
- **Simplified (EN):** Assumes bidirectional symmetric traffic; one-way rules shrink it further.
- **Source:** Kubernetes documentation, NetworkPolicy; Cilium policy enforcement.

## الأوركسترا · Orchestration

### 61. حشو الحاويات في العقدة · Bin-packing pods onto a node

- **Equation:** `n = floor(allocatable_cpu / request_cpu)`
- **Simplified (AR):** يفترض أن كل الحاويات تطلب المقدار نفسه؛ في الواقع تختلف الطلبات فتصبح المسألة حشوًا ثنائي الأبعاد.
- **Simplified (EN):** Assumes every pod requests the same amount; real pods differ, making it a two-dimensional packing problem.
- **Source:** Kubernetes documentation, node allocatable and pod requests.

### 62. القابل للتخصيص ليس السعة · Allocatable is not capacity

- **Equation:** `allocatable = capacity - kube_reserved - eviction`
- **Simplified (AR):** القيم الافتراضية تعتمد على الموزع والإصدار؛ هنا نسب قابلة للضبط.
- **Simplified (EN):** Defaults depend on distribution and version; shares here are adjustable.
- **Source:** Kubernetes documentation, node allocatable and kube-reserved.

### 63. سقف كثافة الحاويات بالعناوين · Pod density limited by IPs

- **Equation:** `max = addresses - reserved`
- **Simplified (AR):** يفترض نطاقًا واحدًا لكل عقدة؛ التخصيص الديناميكي يغيّر الحساب.
- **Simplified (EN):** Assumes one range per node; dynamic allocation changes the maths.
- **Source:** Kubernetes documentation, pod CIDR allocation; CNI IPAM guides.

### 64. التوسع الأفقي: صيغة النسخ · Horizontal scaling: the replica formula

- **Equation:** `replicas = ceil(current * current_metric / target)`
- **Simplified (AR):** يفترض أن كل نسخة تخدم بالتساوي وأن القياس فوري؛ كلاهما غير صحيح تمامًا.
- **Simplified (EN):** Assumes replicas share load equally and the metric is instant; neither is exactly true.
- **Source:** Kubernetes documentation, HorizontalPodAutoscaler algorithm.

### 65. التحديث المتدرج والتوافر · Rolling updates and availability

- **Equation:** `available = replicas - maxUnavailable ; peak = replicas + maxSurge`
- **Simplified (AR):** يفترض أن النسخة الجديدة تصبح جاهزة بسرعة؛ البطء يخفض التوافر أكثر.
- **Simplified (EN):** Assumes a new replica becomes ready quickly; slow starts lower availability further.
- **Source:** Kubernetes documentation, Deployment rolling update strategy.

### 66. أصناف الجودة: طلبات وحدود · Quality of service: requests and limits

- **Equation:** `guaranteed if requests == limits for all`
- **Simplified (AR):** الصنف لا يمنع القتل عند تجاوز الحد؛ يحدد ترتيب الطرد فقط.
- **Simplified (EN):** The class does not prevent a kill at the limit; it only sets eviction order.
- **Source:** Kubernetes documentation, pod quality of service classes.

### 67. الموسّع التلقائي للعنقود · Cluster autoscaler

- **Equation:** `nodes = ceil(total_request / allocatable)`
- **Simplified (AR):** يفترض أن الحاويات تُحزم بلا فاقد؛ في الواقع تترك كل عقدة فراغًا.
- **Simplified (EN):** Assumes perfect packing; in reality every node keeps some slack.
- **Source:** Kubernetes documentation, cluster autoscaler; Karpenter concepts.

### 68. ترتيب الطرد عند الضغط · Eviction order under pressure

- **Equation:** `excess = usage - request`
- **Simplified (AR):** يفترض أن الترتيب يحسب من الطلب فقط؛ الأولوية والفئة يعدّلانه.
- **Simplified (EN):** Assumes ordering uses requests alone; priority and class modify it.
- **Source:** Kubernetes documentation, node-pressure eviction ranking.

### 69. التباعد بين النسخ · Spreading replicas

- **Equation:** `per_node = ceil(replicas / nodes)`
- **Simplified (AR):** يفترض أن كل العقد متساوية ومتاحة؛ عقدة ممتلئة تفرض خرق القاعدة.
- **Simplified (EN):** Assumes all nodes equal and free; a full node forces a soft rule to break.
- **Source:** Kubernetes documentation, pod anti-affinity and topology spread constraints.

### 70. حصة المساحة الاسمية · Namespace quota

- **Equation:** `used = sum(requests) ; remaining = quota - used`
- **Simplified (AR):** يفترض أن كل حاوية تطلب الحد الأعلى؛ الطلبات الفعلية قد تكون أقل.
- **Simplified (EN):** Assumes every pod requests the maximum; actual requests may be lower.
- **Source:** Kubernetes documentation, ResourceQuota.

## البدء ودورة الحياة · Startup and lifecycle

### 71. البدء البارد مقابل الدافئ · Cold versus warm start

- **Equation:** `cold = pull + start ; warm = start ; ratio = cold / warm`
- **Simplified (AR):** يفترض أن الطبقات غير موجودة في البارد وموجودة كاملة في الدافئ؛ الحالة الوسطى شائعة.
- **Simplified (EN):** Assumes no layers cached in cold and all cached in warm; the middle case is common.
- **Source:** Kubernetes documentation, image pull policy; containerd snapshotter behaviour.

### 72. زمن بدء الحاوية · Container start time

- **Equation:** `t = missing_bytes / bw + setup + process`
- **Simplified (AR):** يفترض أن الطبقات محلية؛ أي سحب يحوّل الرقم إلى ثوان.
- **Simplified (EN):** Assumes local layers; any pull turns the number into seconds.
- **Source:** Docker documentation, container lifecycle; containerd snapshotter.

### 73. من أين يأتي زمن إقلاع الآلة؟ · Where VM boot time goes

- **Equation:** `boot = firmware + loader + kernel + init + app`
- **Simplified (AR):** الأزمنة توضيحية؛ التخزين البطيء والتحقق من التوقيع يطيلان المراحل.
- **Simplified (EN):** Times are illustrative; slow storage and signature checks lengthen stages.
- **Source:** QEMU documentation, boot process; Linux kernel boot time analysis.

### 74. الاستعادة من لقطة مقابل الإقلاع · Restoring a snapshot versus booting

- **Equation:** `restore = read_state / bw + resume ; boot = firmware + kernel + init + app`
- **Simplified (AR):** الاستعادة تفترض لقطة سليمة ومتوافقة مع العتاد؛ عدم التوافق يفرض إقلاعًا.
- **Simplified (EN):** Assumes a valid snapshot compatible with the hardware; mismatch forces a boot.
- **Source:** VMware vSphere documentation, snapshots and instant clones.

### 75. مهلة الإيقاف اللطيف · Graceful shutdown period

- **Equation:** `total = grace + kill_wait`
- **Simplified (AR):** يفترض أن التطبيق ينهي عمله فورًا عند الإشارة؛ كثير من التطبيقات لا تسمعها.
- **Simplified (EN):** Assumes the app finishes at once on the signal; many apps never listen for it.
- **Source:** Kubernetes documentation, pod termination lifecycle.

### 76. كم يستغرق اكتشاف فشل؟ · How long until a failure is noticed?

- **Equation:** `detect = failures * period + timeout`
- **Simplified (AR):** يفترض أن الفشل يبدأ بعد الفحص الأخير؛ المتوسط نصف الفترة.
- **Simplified (EN):** Assumes the failure starts just after the last probe; on average it is half a period.
- **Source:** Kubernetes documentation, liveness and readiness probes.

### 77. التراجع الأسّي عند الفشل · Exponential backoff on failure

- **Equation:** `delay_n = min(cap, base * 2^(n-1))`
- **Simplified (AR):** يفترض تأخيرًا بلا عشوائية؛ الإضافات العشوائية تمنع تزامن المحاولات.
- **Simplified (EN):** Assumes deterministic delays; jitter prevents synchronised retries.
- **Source:** Kubernetes documentation, CrashLoopBackOff and pod backoff.

### 78. الاستمرارية في وقت الفشل · Uptime under repeated failure

- **Equation:** `downtime = failures * (detect + restart) ; uptime = 1 - downtime / window`
- **Simplified (AR):** يفترض أن كل فشل يستغرق المدة نفسها؛ في الواقع تختلف بحسب سبب الفشل.
- **Simplified (EN):** Assumes every failure takes the same time; reality varies by cause.
- **Source:** Google SRE book, service level objectives.

### 79. إعادة البناء مقابل الترقيع · Rebuild versus patch in place

- **Equation:** `drift = manual_changes * risk_each ; rebuild = build + deploy`
- **Simplified (AR):** يفترض أن إعادة البناء تمر بخط أنابيب جاهز؛ بدون ذلك تصبح أبطأ بكثير.
- **Simplified (EN):** Assumes a ready pipeline; without one a rebuild is far slower.
- **Source:** Kubernetes documentation, immutable infrastructure; Docker best practices.

### 80. من الطلب إلى الجاهزية · From request to ready

- **Equation:** `t = schedule + pull + start + probe`
- **Simplified (AR):** يفترض أن المراحل متتابعة؛ بعضها يتوازى في الواقع فيقل الزمن.
- **Simplified (EN):** Assumes stages are sequential; some run in parallel in reality, lowering the total.
- **Source:** Kubernetes documentation, pod lifecycle and scheduling.

## الأمان · Security

### 81. النواة المشتركة: سطح الهجوم · The shared kernel surface

- **Equation:** `affected = containers_on_host ; exposed_calls = host_syscalls`
- **Simplified (AR):** العدد التقريبي لنداءات النظام يعتمد على الإصدار والمعمارية؛ الأرقام نموذجية.
- **Simplified (EN):** The approximate syscall count depends on version and architecture; figures are typical.
- **Source:** NIST SP 800-190, application container security guide; Linux namespaces(7).

### 82. نطاق أثر ثغرة النواة · Blast radius of a kernel flaw

- **Equation:** `affected = hosts * containers_per_host`
- **Simplified (AR):** يفترض أن كل الحاويات معرّضة بالتساوي؛ الإعدادات الصلبة تقلّل الأثر ولا تصفّره.
- **Simplified (EN):** Assumes all containers equally exposed; hardened settings reduce but do not zero the risk.
- **Source:** NIST SP 800-190; CVE kernel advisories; Kubernetes security documentation.

### 83. تعيين المستخدم في فضاء الأسماء · User namespace ID mapping

- **Equation:** `mapped = 1 user ; host_privilege = none`
- **Simplified (AR):** يفترض تعيينًا كاملًا؛ التعيين الجزئي يترك ثغرات عند أرقام غير معيّنة.
- **Simplified (EN):** Assumes a complete mapping; partial mapping leaves gaps at unmapped IDs.
- **Source:** Linux user_namespaces(7); Docker rootless mode documentation.

### 84. ثغرات الصورة الأساسية · Vulnerabilities in the base image

- **Equation:** `expected = packages * rate ; removed = 1 - small/large`
- **Simplified (AR):** معدل الثغرات رقم توضيحي؛ المسح الحقيقي يعتمد على قاعدة البيانات والتاريخ.
- **Simplified (EN):** The rate is illustrative; a real scan depends on the database and the date.
- **Source:** NIST SP 800-190; distroless image project documentation.

### 85. الأسرار في البيئة مقابل ملف · Secrets in env versus a mounted file

- **Equation:** `exposed = processes_inheriting * hosts`
- **Simplified (AR):** يفترض أن الملف الموصول محمي بصلاحيات صحيحة؛ خطأ في الصلاحيات يلغي الميزة.
- **Simplified (EN):** Assumes the mounted file has correct permissions; a mistake removes the benefit.
- **Source:** Kubernetes documentation, Secrets and environment variables; CNCF secrets management guidance.

### 86. صندوق رمل النواة: gVisor وKata · Kernel sandboxes: gVisor and Kata

- **Equation:** `overhead = calls_per_sec * extra_us / 10^6 * 100`
- **Simplified (AR):** الكلفة تختلف كثيرًا بحسب نوع النداء؛ الأرقام هنا متوسطات توضيحية.
- **Simplified (EN):** Cost varies widely by call type; figures here are illustrative averages.
- **Source:** gVisor documentation, performance guide; Kata Containers architecture.

### 87. نظام ملفات للقراءة فقط · Read-only root filesystem

- **Equation:** `writable = declared_mounts / total_paths * 100`
- **Simplified (AR):** يفترض أن المسارات القابلة للكتابة معلنة ومحدودة؛ مسار مؤقت واسع يلغي الفائدة.
- **Simplified (EN):** Assumes writable paths are declared and narrow; a wide temp path removes the benefit.
- **Source:** Kubernetes pod security standards; Docker documentation, read-only root filesystem.

### 88. تثبيت البصمة مقابل الوسم · Digest pinning versus tags

- **Equation:** `risk = pulls * change_rate`
- **Simplified (AR):** يفترض أن تغيّر الوسم مستقل عن عملك؛ في الواقع قد يحدث في أسوأ لحظة.
- **Simplified (EN):** Assumes tag changes are independent of your work; they may land at the worst moment.
- **Source:** OCI image specification, digests; Kubernetes documentation, image pull policy.

### 89. إسقاط القدرات الخطرة · Dropping dangerous capabilities

- **Equation:** `risk = sum(weight_i * granted_i)`
- **Simplified (AR):** الأوزان تقديرية بحسب ما تفتحه كل قدرة؛ ليست مقياسًا رسميًا.
- **Simplified (EN):** Weights are estimates of what each capability opens; they are not an official metric.
- **Source:** Linux capabilities(7); Docker documentation, cap-drop; Kubernetes security context.

### 90. حدود الثقة في تعدد المستأجرين · Trust boundaries in multi-tenancy

- **Equation:** `boundaries = layers ; shared = kernel_shared ? 1 : 0`
- **Simplified (AR):** العدد وحده لا يقيس القوة؛ جودة كل حد أهم من عدده.
- **Simplified (EN):** The count alone does not measure strength; the quality of each boundary matters more.
- **Source:** NIST SP 800-190; Kubernetes multi-tenancy working group guidance.

## الاقتصاد والمقارنة · Economics and comparison

### 91. تكلفة الآلة مقابل الحاوية · Cost per VM versus per container

- **Equation:** `cost = host_cost / count`
- **Simplified (AR):** يستثني تكلفة الفريق والتراخيص؛ الرقم للعتاد والتشغيل فقط.
- **Simplified (EN):** Excludes team and licence costs; this is hardware and running cost only.
- **Source:** CNCF cloud native survey; public cloud pricing pages (illustrative unit prices).

### 92. الاستخدام يحدد التكلفة · Utilisation drives cost

- **Equation:** `cost_per_unit = total / (capacity * util)`
- **Simplified (AR):** يفترض أن الأداء يبقى مقبولًا عند الاستخدام الأعلى؛ منحنى الزمن غير خطي.
- **Simplified (EN):** Assumes performance stays acceptable at higher utilisation; the latency curve is not linear.
- **Source:** Uptime Institute capacity utilisation reports; NRDC data centre efficiency studies.

### 93. الطاقة وPUE · Power and PUE

- **Equation:** `facility = it_power * pue ; saved = (old - new) * pue`
- **Simplified (AR):** PUE قيمة موقعية؛ 1.1 للمراكز الحديثة و1.6 للقديمة، وهي هنا قابلة للضبط.
- **Simplified (EN):** PUE is site specific, about 1.1 for modern halls and 1.6 for older ones, adjustable here.
- **Source:** Uptime Institute global PUE survey; EPA data centre efficiency report.

### 94. كثافة الآلات مقابل الحاويات · VM versus container density

- **Equation:** `n = floor((host - reserve) / per_unit)`
- **Simplified (AR):** يفترض نفس الحد الأمني لكل وحدة؛ حاويات بلا حدود تتفوق على الورق فقط.
- **Simplified (EN):** Assumes the same safety margin per unit; containers without limits win only on paper.
- **Source:** Kubernetes documentation, node capacity; VMware consolidation guidance.

### 95. زمن البدء بين الاثنين · Start time, side by side

- **Equation:** `ratio = vm_boot / container_start`
- **Simplified (AR):** أزمنة نموذجية؛ الآلة على تخزين سريع أسرع، والحاوية الباردة أبطأ.
- **Simplified (EN):** Typical times; a VM on fast storage is quicker, a cold container slower.
- **Source:** Kubernetes documentation, pod startup; Firecracker microVM paper (boot latency).

### 96. التراخيص لكل نواة · Licensing per core

- **Equation:** `cost = hosts * cores_per_host * price_per_core`
- **Simplified (AR):** يفترض تسعيرًا خطيًا بلا حدود دنيا؛ كثير من العقود لها حد أدنى.
- **Simplified (EN):** Assumes linear pricing without floors; many contracts have minimums.
- **Source:** Microsoft Windows Server per-core licensing; Oracle processor core factor tables.

### 97. المساحة الأرضية · Floor space

- **Equation:** `u = hosts * u_per_host ; racks = ceil(u / u_per_rack)`
- **Simplified (AR):** يفترض أن كل مضيف بنفس الحجم؛ التخزين والشبكة يستهلكان مساحة أيضًا.
- **Simplified (EN):** Assumes identical host sizes; storage and network gear take space too.
- **Source:** ASHRAE data centre design guidance; rack unit standards (EIA-310).

### 98. الطاقة لكل وحدة عمل · Energy per unit of work

- **Equation:** `kwh_per_unit = (power_kw * hours) / units`
- **Simplified (AR):** يفترض أن الأداء لا يتغير بالدمج؛ في الواقع قد يزيد الزمن قليلًا.
- **Simplified (EN):** Assumes performance is unchanged by consolidation; latency may rise slightly.
- **Source:** IEA data centre energy estimates; Uptime Institute efficiency reports.

### 99. نقطة التعادل بين العزل والكثافة · Break-even between isolation and density

- **Equation:** `vm_cost = (os + app) / isolation ; container_cost = app / isolation`
- **Simplified (AR):** نموذج خطي بسيط؛ قيمة العزل نفسها غير قابلة للقياس بوحدة واحدة.
- **Simplified (EN):** A simple linear model; the value of isolation itself is not measurable in one unit.
- **Source:** NIST SP 800-190; CNCF multi-tenancy white paper.

### 100. بطاقة القرار الموزونة · The weighted decision scorecard

- **Equation:** `score = sum(w_i * s_i) / sum(w_i)`
- **Simplified (AR):** الدرجات تقديرية؛ الأوزان هي ما يجب أن تناقشه مع فريقك.
- **Simplified (EN):** Scores are estimates; the weights are what you should argue about with your team.
- **Source:** NIST SP 800-190; CNCF cloud native landscape; vendor consolidation studies.


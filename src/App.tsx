import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown, ArrowUpRight, Code2, Database, Download, ExternalLink,
  FileText, Gauge, GitPullRequest, Layers3, Mail, Menu,
  MessageCircle, Network, Server, ShieldCheck, Workflow, X, Check,
} from 'lucide-react';

type Language = 'en' | 'ar';

const copy = {
  en: {
    nav: [{label:'Work',href:'#work'},{label:'Experience',href:'#experience'},{label:'Open source',href:'#open-source'},{label:'Services',href:'#services'},{label:'Contact',href:'#contact'}],
    hero: {
      eyebrow:'BACKEND ENGINEERING · PRACTICAL PROBLEM SOLVING',
      titleStart:'I build backend systems',
      titleAccent:'that hold up under real work.',
      description:'APIs, authentication, background processing, and performance work — designed around the problem, not just the framework.',
      primary:'Explore selected work',secondary:'Download CV',
      availability:'Open to backend roles and focused development work',
      note:'Good software is not just shipped. It stays understandable, secure, and dependable.',
      visualLabel:'A BACKEND REQUEST, END TO END',visualCaption:'Illustrative system flow',
      visualNodes:[{code:'01',title:'API layer',detail:'Validate · route'},{code:'02',title:'Application',detail:'Rules · security'},{code:'03',title:'Workers & data',detail:'Queue · persist'}],
      visualFooter:'RELIABILITY IS A FEATURE',
    },
    metrics:{
      label:'MEASURED ENGINEERING OUTCOMES',title:'The numbers behind the work.',
      note:'POS figures are from the load-testing results stated in my CV. They are project measurements, not production SLAs.',
      items:[{value:'95%',label:'lower API latency'},{value:'17–18 ms',label:'median response time'},{value:'2×',label:'throughput under load'},{value:'46K+',label:'sustained load-test requests'},{value:'70%',label:'lower PostgreSQL CPU per request'},{value:'99%',label:'fewer authorization DB queries'}],
    },
    work:{
      index:'01 / SELECTED WORK',title:'Systems built around real problems.',
      intro:'A closer look at the problem, the engineering choices, and the result — without pretending every project is a giant platform.',
      challenge:'THE PROBLEM',approach:'THE APPROACH',outcome:'THE RESULT',
      projects:[
        {number:'01',period:'OCT 2026',tag:'PRIVATE PROJECT · NDA',title:'POS backend performance',summary:'Improving response times and reducing database pressure across a supermarket point-of-sale backend.',challenge:'Authorization checks and frequently used API paths were doing more database work than necessary, affecting latency and resource usage.',approach:'Introduced Redis caching and SQL indexing, kept the application organized with Clean Architecture and CQRS, and added graceful cache fallback alongside RabbitMQ-based asynchronous processing.',outcome:'Load tests recorded a 95% latency reduction, 17–18 ms median responses, 2× throughput across 46K+ requests, 99% fewer authorization queries, and 70% lower PostgreSQL CPU per request.',stack:['C#','ASP.NET Core','PostgreSQL','Redis','Keycloak','Hangfire','RabbitMQ','Docker'],highlight:'95% lower latency'},
        {number:'02',period:'AUG–SEP 2026',tag:'KITSYS · TRAINING PROJECT',title:'Media processing service',summary:'A backend service that turns external media URLs into trackable background jobs.',challenge:'Long-running downloads needed durable job state, controlled retries, failure recovery, and protection against concurrent requests processing the same resource.',approach:'Built with ASP.NET Core and Clean Architecture. Hangfire handled background execution and retries; PostgreSQL persisted job state; Redis distributed locks protected critical sections; external process input was handled safely.',outcome:'Heavy work moved out of request handling, job execution became recoverable, and concurrent processing was coordinated instead of racing.',stack:['C#','ASP.NET Core','Hangfire','PostgreSQL','EF Core','Redis','Docker','xUnit'],highlight:'Reliable background jobs'},
        {number:'03',period:'INDEPENDENT BUILD',tag:'NODE.JS · TYPESCRIPT',title:'Authentication & session service',summary:'A standalone identity service focused on session security for distributed applications.',challenge:'A session must be revocable, refreshable, and resistant to token replay — without adding a database round-trip to every authenticated request.',approach:'Implemented cookie-based JWT sessions, refresh-token rotation and reuse detection, Redis-backed token-version caching, email OTP expiry, RBAC, and double-submit CSRF protection.',outcome:'A clear authentication boundary with immediate session invalidation, replay detection, and security controls that can be reused by multiple services.',stack:['Node.js','TypeScript','Express','PostgreSQL','Prisma','Redis','NGINX','Zod'],highlight:'Session security by design',link:'https://github.com/EngWaleed999/remote-compute-platform',linkLabel:'View repository'},
        {number:'04',period:'2026 · CLIENT PROJECT',tag:'MOBILE PRODUCT · BYAN',title:'Byan Quran app',summary:'A mobile reading and learning experience shaped around a real user need: making Quran recitation and revision easier to follow.',challenge:'The original need was simple and human: a learner who struggled to read accurately needed a calmer way to listen, repeat, understand, and keep track of progress.',approach:'Built a React Native and Expo app with Quran reading, recitation playback, listen-and-repeat flows, Al-Saadi tafsir, tajweed guidance, separate memorization / reading / revision bookmarks, search, reading themes, khatma tracking, and daily adhkar.',outcome:'Turned the learning need into a multi-feature mobile product, with focused tools for recitation practice, understanding, and personal reading routines. No usage or adoption figures are claimed.',stack:['React Native','Expo','TypeScript','Audio','Offline Storage'],highlight:'Client mobile application',link:'https://expo.dev/artifacts/eas/tuczd62sUYigMEuCe3Sx2_yVr4AVcwpMP3XW1jF-zxM.apk',linkLabel:'Download Android app'},
      ],
    },
    experience:{
      index:'02 / EXPERIENCE & EDUCATION',title:'The path behind the systems.',
      intro:'A concise timeline of the work, training, and education that shaped my backend engineering practice.',
      items:[
        {date:'OCT 2026',kind:'BACKEND ENGINEERING',title:'POS system · Performance & reliability',organization:'Confidential project (NDA)',description:'Worked on API performance, authorization efficiency, caching, database indexing, and asynchronous processing for a supermarket POS backend.'},
        {date:'MAY–SEP 2026',kind:'PROFESSIONAL TRAINING',title:'Backend Developer Trainee',organization:'KitSys Information Technology',description:'Built a media-processing backend service with ASP.NET Core, PostgreSQL, Hangfire, and Redis. The service work was carried out during the training period, mainly in August–September.'},
        {date:'MAY 2026',kind:'EDUCATION',title:'B.Sc. in Information Technology',organization:'Yemeni University',description:'Graduation project: Sahatek — a Flutter application for managing healthcare sessions and diagnosis records.'},
      ],
    },
    openSource:{
      index:'03 / OPEN SOURCE',title:'Contributing where real systems live.',
      intro:'I value contributions that improve how a system behaves for its users and maintainers — especially when the fix needs careful reasoning, not just more code.',
      project:'Vendure',category:'Telemetry plugin',prTitle:'Respect custom instrumentations in getSdkConfiguration',
      status:'OPEN · NOT MERGED',issueLabel:'Reported issue',
      issueText:'Default OpenTelemetry instrumentation instances were still being constructed even when a caller supplied custom instrumentations. Their constructor side effects could override the caller’s configuration.',
      beforeTitle:'BEFORE',beforeText:'Custom GraphQL instrumentation options could be silently ignored. The related issue reported around 9,000 spans in a single Admin API request in one production case.',
      afterTitle:'AFTER THE CHANGE',afterText:'Default instrumentations are created only when no custom list is provided. A regression test checks that the default HttpInstrumentation constructor is not called when custom instrumentations are supplied.',
      verification:'PR description reports 2 test files and 3 tests passing with bun run test.',
      caveat:'The PR is currently open. No post-fix production span measurement is claimed.',
      prLink:'https://github.com/vendurehq/vendure/pull/6368',issueLink:'https://github.com/vendurehq/vendure/issues/6363',cta:'Read the pull request',
    },
    skills:{
      index:'TOOLBOX',title:'Tools I work with.',
      intro:'A practical toolkit for shipping and maintaining backend features. Familiarity levels vary by technology.',
      groups:[
        {title:'Backend & APIs',items:['C#','ASP.NET Core','Node.js','TypeScript','Express','REST APIs','Swagger / OpenAPI']},
        {title:'Data & messaging',items:['PostgreSQL','Redis','MongoDB','EF Core','Prisma','RabbitMQ','Hangfire']},
        {title:'Security & reliability',items:['JWT','Keycloak','RBAC','CSRF','Rate limiting','Distributed locking','Zod']},
        {title:'Testing & delivery',items:['xUnit','Moq','k6','Docker','NGINX','Linux','Git','Serilog','Grafana','Jaeger']},
      ],
      cloud:'AWS · Familiar with',
    },
    services:{
      index:'04 / HOW I CAN HELP',title:'Useful backend work, clearly scoped.',
      intro:'I focus on concrete engineering tasks and product features — not oversized promises or vague “digital transformation” packages.',
      items:[
        {title:'Backend APIs & features',text:'Build or extend REST endpoints, business workflows, and service boundaries.'},
        {title:'Authentication & access',text:'JWT sessions, roles and permissions, secure cookies, and identity-provider integration.'},
        {title:'Background processing',text:'Move long-running work into jobs and queues with retries, timeouts, and failure handling.'},
        {title:'Performance & reliability',text:'Investigate slow endpoints, unnecessary queries, caching strategy, and concurrency issues.'},
      ],
      note:'Not sure which category fits? Describe the problem first. We can define a sensible scope together.',
    },
    contact:{
      index:'05 / START A CONVERSATION',title:'What are you trying to build or fix?',
      intro:'Tell me what is happening, what you want to achieve, and where you are stuck. A short, clear brief is enough to start.',
      emailTitle:'Prefer email?',emailText:'Send the context directly and include any relevant links or constraints.',
      formTitle:'A little context helps.',name:'Your name',email:'Your email',topic:'What do you need help with?',
      topicOptions:['Backend feature or API','Performance issue','Authentication or security','Background jobs or integrations','Technical discussion / project scoping','Something else'],
      details:'Describe the problem or project',placeholder:'What are you building? What is not working as expected? What would a good outcome look like?',
      send:'Prepare email',formNote:'This form opens a pre-filled email in your email app. It does not store or send your details automatically.',
      footerNote:'Built with care. Kept intentionally focused.',
    },
    misc:{github:'GitHub profile',email:'Email',loading:'Preparing CV…',downloadError:'The CV could not be prepared. Please contact me by email.',top:'Back to top'},
  },
  ar:{
    nav:[{label:'الأعمال',href:'#work'},{label:'المسار المهني',href:'#experience'},{label:'المصدر المفتوح',href:'#open-source'},{label:'الخدمات',href:'#services'},{label:'تواصل',href:'#contact'}],
    hero:{
      eyebrow:'هندسة الأنظمة الخلفية · حل المشكلات عمليًا',
      titleStart:'أبني أنظمة خلفية',titleAccent:'تثبت كفاءتها في العمل الحقيقي.',
      description:'أعمل على واجهات APIs والمصادقة ومعالجة المهام في الخلفية وتحسين الأداء؛ أبدأ من المشكلة واحتياج المنتج، ثم أختار الحل التقني المناسب.',
      primary:'استكشف أعمالي',secondary:'تحميل السيرة الذاتية',
      availability:'منفتح على فرص Backend ومهام التطوير المحددة',
      note:'قيمة النظام لا تقاس بإطلاقه فقط؛ بل بقدرته على الاستمرار بأمان ووضوح واعتمادية.',
      visualLabel:'رحلة الطلب داخل النظام',visualCaption:'تصور توضيحي لتدفق العمل',
      visualNodes:[{code:'01',title:'واجهة API',detail:'تحقق · توجيه'},{code:'02',title:'طبقة التطبيق',detail:'قواعد · أمان'},{code:'03',title:'المهام والبيانات',detail:'طوابير · تخزين'}],
      visualFooter:'الاعتمادية جزء من المنتج',
    },
    metrics:{
      label:'نتائج هندسية مقاسة',title:'الأرقام التي تقف خلف العمل.',
      note:'أرقام مشروع POS مأخوذة من نتائج اختبارات الضغط المذكورة في السيرة الذاتية؛ وهي نتائج قياس للمشروع وليست اتفاقيات أداء إنتاجية.',
      items:[{value:'95%',label:'انخفاض في زمن استجابة API'},{value:'17–18 ms',label:'وسيط زمن الاستجابة (Median)'},{value:'2×',label:'معدل المعالجة تحت الضغط'},{value:'+46 ألف',label:'طلب ضمن اختبارات الضغط'},{value:'70%',label:'انخفاض CPU في PostgreSQL لكل طلب'},{value:'99%',label:'انخفاض استعلامات قاعدة البيانات للصلاحيات'}],
    },
    work:{
      index:'01 / أعمال مختارة',title:'أنظمة بُنيت لحل مشكلات فعلية.',
      intro:'نعرض المشكلة والقرارات الهندسية والنتيجة؛ دون تضخيم حجم المشاريع أو الادعاء بأن كل عمل منصة ضخمة.',
      challenge:'المشكلة',approach:'طريقة المعالجة',outcome:'النتيجة',
      projects:[
        {number:'01',period:'أكتوبر 2026',tag:'مشروع خاص · NDA',title:'تحسين أداء Backend لنظام POS',summary:'تحسين زمن الاستجابة وتقليل الضغط على قاعدة البيانات في نظام نقاط بيع لسوبرماركت.',challenge:'كانت مسارات API المتكررة وفحوصات الصلاحيات تنفذ عمليات على قاعدة البيانات أكثر مما يلزم، مما أثّر على زمن الاستجابة واستهلاك الموارد.',approach:'أُضيف التخزين المؤقت عبر Redis وتحسين فهارس SQL، مع تنظيم التطبيق باستخدام Clean Architecture وCQRS، وإتاحة الرجوع الآمن عند تعطل الكاش، إضافة إلى المعالجة غير المتزامنة عبر RabbitMQ.',outcome:'سجلت اختبارات الضغط انخفاضًا في زمن الاستجابة بنسبة 95%، ووسيط استجابة 17–18ms، ومضاعفة معدل المعالجة عبر أكثر من 46 ألف طلب، مع انخفاض 99% في استعلامات الصلاحيات و70% في استهلاك PostgreSQL لكل طلب.',stack:['C#','ASP.NET Core','PostgreSQL','Redis','Keycloak','Hangfire','RabbitMQ','Docker'],highlight:'انخفاض 95% في زمن الاستجابة'},
        {number:'02',period:'أغسطس–سبتمبر 2026',tag:'KitSys · مشروع تدريبي',title:'خدمة معالجة الوسائط',summary:'خدمة خلفية تستقبل روابط الوسائط وتحولها إلى مهام معالجة يمكن تتبع حالتها.',challenge:'تنزيل الوسائط ومعالجتها يستغرق وقتًا؛ لذلك احتاجت الخدمة إلى حفظ حالة المهام، وإعادة المحاولة، والتعافي من الفشل، ومنع الطلبات المتزامنة من معالجة المورد نفسه.',approach:'بُنيت الخدمة باستخدام ASP.NET Core وClean Architecture. تولى Hangfire تنفيذ المهام وإعادة المحاولة، وحفظ PostgreSQL حالاتها، وحمت أقفال Redis الموزعة المقاطع الحرجة، مع التعامل الآمن مع مدخلات العمليات الخارجية.',outcome:'أُخرجت الأعمال الثقيلة من دورة طلب المستخدم، وأصبحت المهام قابلة للاستعادة، مع تنسيق المعالجة المتزامنة بدل ترك الطلبات تتسابق على المورد نفسه.',stack:['C#','ASP.NET Core','Hangfire','PostgreSQL','EF Core','Redis','Docker','xUnit'],highlight:'معالجة خلفية قابلة للاستعادة'},
        {number:'03',period:'مشروع مستقل',tag:'NODE.JS · TYPESCRIPT',title:'خدمة المصادقة وإدارة الجلسات',summary:'خدمة هوية مستقلة تركز على أمان الجلسات للتطبيقات الموزعة.',challenge:'يجب أن تكون الجلسة قابلة للإلغاء والتجديد، ومحمية من إعادة استخدام الرموز المسروقة، دون الرجوع إلى قاعدة البيانات في كل طلب مصادق عليه.',approach:'تطبيق جلسات JWT عبر Cookies، وتدوير رموز التحديث واكتشاف إعادة استخدامها، وتخزين نسخة الرمز في Redis، وانتهاء صلاحية OTP، مع RBAC وحماية CSRF.',outcome:'حدّ واضح للمصادقة يتيح إبطال الجلسات فورًا، واكتشاف إعادة تشغيل الرموز، وإعادة استخدام ضوابط الأمان عبر أكثر من خدمة.',stack:['Node.js','TypeScript','Express','PostgreSQL','Prisma','Redis','NGINX','Zod'],highlight:'أمان الجلسات من التصميم',link:'https://github.com/EngWaleed999/remote-compute-platform',linkLabel:'عرض المستودع'},
        {number:'04',period:'2026 · مشروع عميل',tag:'تطبيق جوال · بيان',title:'تطبيق بيان القرآني',summary:'تجربة قراءة وتعلّم صُممت انطلاقًا من احتياج حقيقي: تسهيل متابعة التلاوة والحفظ والمراجعة.',challenge:'بدأت الفكرة من حاجة متعلم يجد صعوبة في القراءة الصحيحة؛ ويحتاج إلى طريقة هادئة يستمع فيها للتلاوة، ثم يردد ويفهم ويتابع تقدمه.',approach:'طورت التطبيق باستخدام React Native وExpo، مع قراءة القرآن والاستماع للقراء، وميزة استمع وردد، وتفسير السعدي، وأحكام التجويد، وفواصل مستقلة للحفظ والقراءة والمراجعة، والبحث والثيمات وختمتي والأذكار.',outcome:'تحولت الحاجة التعليمية إلى تطبيق جوال متعدد الخصائص، يجمع أدوات التلاوة والفهم وتنظيم الورد اليومي. لا أذكر أرقام استخدام أو انتشار غير متاحة.',stack:['React Native','Expo','TypeScript','Audio','Offline Storage'],highlight:'تطبيق جوال لعميل',link:'https://expo.dev/artifacts/eas/tuczd62sUYigMEuCe3Sx2_yVr4AVcwpMP3XW1jF-zxM.apk',linkLabel:'تنزيل تطبيق Android'},
      ],
    },
    experience:{
      index:'02 / الخبرة والتعليم',title:'المسار خلف هذه الأنظمة.',
      intro:'خط زمني مختصر للتجارب والتدريب والتعليم الذي أسهم في تشكيل ممارستي في تطوير الأنظمة الخلفية.',
      items:[
        {date:'أكتوبر 2026',kind:'هندسة Backend',title:'نظام POS · الأداء والاعتمادية',organization:'مشروع خاص (NDA)',description:'العمل على أداء واجهات API، وكفاءة التحقق من الصلاحيات، والتخزين المؤقت، وفهارس قواعد البيانات، والمعالجة غير المتزامنة لنظام نقاط بيع.'},
        {date:'مايو–سبتمبر 2026',kind:'تدريب مهني',title:'متدرب تطوير Backend',organization:'KitSys Information Technology',description:'بناء خدمة لمعالجة الوسائط باستخدام ASP.NET Core وPostgreSQL وHangfire وRedis. نُفذ الجزء الأساسي من الخدمة خلال أغسطس وسبتمبر ضمن فترة التدريب.'},
        {date:'مايو 2026',kind:'التعليم',title:'بكالوريوس تقنية المعلومات',organization:'الجامعة اليمنية',description:'مشروع التخرج: Sahatek، تطبيق Flutter لإدارة جلسات الرعاية الصحية وسجلات التشخيص.'},
      ],
    },
    openSource:{
      index:'03 / المصدر المفتوح',title:'مساهمات في أنظمة يستخدمها المطورون.',
      intro:'أهتم بالمساهمات التي تحسن سلوك النظام للمستخدمين والمساهمين، خصوصًا عندما يتطلب الإصلاح فهمًا دقيقًا وليس مجرد إضافة أسطر برمجية.',
      project:'Vendure',category:'إضافة Telemetry',prTitle:'احترام إعدادات instrumentations المخصصة في getSdkConfiguration',
      status:'مفتوح · لم يُدمج بعد',issueLabel:'المشكلة الأصلية',
      issueText:'كانت الإعدادات الافتراضية لـ OpenTelemetry تُنشأ حتى عند تمرير instrumentations مخصصة. الآثار الجانبية للمنشئات كانت قادرة على التأثير في إعدادات المستدعي.',
      beforeTitle:'قبل الإصلاح',beforeText:'كان من الممكن تجاهل خيارات GraphQL المخصصة بصمت. ووثّقت المشكلة الأصلية حالة أنتج فيها طلب واحد إلى Admin API نحو 9,000 span في بيئة إنتاجية.',
      afterTitle:'بعد التغيير المقترح',afterText:'لن تُنشأ الإعدادات الافتراضية عند تمرير قائمة مخصصة. ويختبر Regression Test أن منشئ HttpInstrumentation الافتراضي لا يُستدعى عند توفير إعدادات مخصصة.',
      verification:'وصف الـPR يذكر نجاح ملفي اختبارات وثلاثة اختبارات باستخدام bun run test.',
      caveat:'الـPR ما زال مفتوحًا؛ ولا أدّعي وجود قياس إنتاجي منشور بعد الإصلاح.',
      prLink:'https://github.com/vendurehq/vendure/pull/6368',issueLink:'https://github.com/vendurehq/vendure/issues/6363',cta:'عرض Pull Request',
    },
    skills:{
      index:'الأدوات والتقنيات',title:'الأدوات التي أعمل بها.',
      intro:'مجموعة عملية لبناء خصائص Backend وصيانتها. مستوى الخبرة يختلف من تقنية إلى أخرى.',
      groups:[
        {title:'الخلفية وواجهات API',items:['C#','ASP.NET Core','Node.js','TypeScript','Express','REST APIs','Swagger / OpenAPI']},
        {title:'البيانات والرسائل',items:['PostgreSQL','Redis','MongoDB','EF Core','Prisma','RabbitMQ','Hangfire']},
        {title:'الأمان والاعتمادية',items:['JWT','Keycloak','RBAC','CSRF','Rate Limiting','Distributed Locking','Zod']},
        {title:'الاختبار والتشغيل',items:['xUnit','Moq','k6','Docker','NGINX','Linux','Git','Serilog','Grafana','Jaeger']},
      ],
      cloud:'AWS · معرفة أساسية',
    },
    services:{
      index:'04 / كيف أستطيع المساعدة',title:'مهام Backend واضحة النطاق.',
      intro:'أركز على مهام هندسية وخصائص منتج محددة، لا على وعود ضخمة أو حزم عامة بعنوان «التحول الرقمي».',
      items:[
        {title:'واجهات Backend وخصائص API',text:'بناء REST endpoints أو تطويرها، وتنفيذ تدفقات العمل وحدود الخدمات.'},
        {title:'المصادقة والصلاحيات',text:'جلسات JWT، والأدوار والصلاحيات، وCookies الآمنة، وربط مزودي الهوية.'},
        {title:'المعالجة غير المتزامنة',text:'نقل الأعمال الطويلة إلى Jobs وQueues مع إعادة المحاولة والمهل الزمنية ومعالجة الفشل.'},
        {title:'الأداء والاعتمادية',text:'تحليل بطء endpoints، والاستعلامات الزائدة، واستراتيجية الكاش، ومشكلات التزامن.'},
      ],
      note:'لست متأكدًا من تصنيف مشكلتك؟ اشرحها أولًا، ثم نحدد نطاقًا عمليًا يناسبها.',
    },
    contact:{
      index:'05 / لنبدأ محادثة',title:'ما الذي تريد بناءه أو إصلاحه؟',
      intro:'اكتب ما الذي يحدث، وما النتيجة التي تريد الوصول إليها، وأين توقفت. وصف مختصر وواضح يكفي كبداية.',
      emailTitle:'تفضل البريد الإلكتروني؟',emailText:'أرسل تفاصيل المشكلة مباشرة، وأرفق الروابط أو القيود المهمة.',
      formTitle:'بعض التفاصيل تصنع فرقًا.',name:'الاسم',email:'البريد الإلكتروني',topic:'ما نوع المساعدة التي تحتاجها؟',
      topicOptions:['ميزة Backend أو API','مشكلة أداء','المصادقة أو الأمان','المهام الخلفية أو التكاملات','نقاش تقني / تحديد نطاق مشروع','موضوع آخر'],
      details:'اشرح المشكلة أو المشروع',placeholder:'ماذا تبني؟ ما الذي لا يعمل كما تتوقع؟ وما النتيجة التي تعتبرها نجاحًا؟',
      send:'تجهيز رسالة البريد',formNote:'النموذج يفتح تطبيق البريد برسالة جاهزة. لا يخزن بياناتك ولا يرسلها تلقائيًا.',
      footerNote:'صُنع بعناية، وبتركيز مقصود.',
    },
    misc:{github:'حساب GitHub',email:'البريد الإلكتروني',loading:'جارٍ تجهيز الملف…',downloadError:'تعذر تجهيز السيرة الذاتية. يمكنك التواصل معي عبر البريد.',top:'العودة للأعلى'},
  },
} as const;

const serviceIcons = [Code2, ShieldCheck, Workflow, Gauge];
const serviceNumbers = ['01','02','03','04'];
const emailAddress = 'eng.waleed.alodiny@gmail.com';
const githubUrl = 'https://github.com/EngWaleed999';

function App() {
  const [language,setLanguage] = useState<Language>('en');
  const [menuOpen,setMenuOpen] = useState(false);
  const [cvBusy,setCvBusy] = useState(false);
  const [cvError,setCvError] = useState(false);
  const [form,setForm] = useState({name:'',email:'',topic:'',details:''});
  const t = copy[language];
  const isArabic = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  }, [language, isArabic]);

  const downloadCv = async () => {
    setCvBusy(true);
    setCvError(false);
    try {
      const response = await fetch('/cv-pdf-base64.txt');
      if (!response.ok) throw new Error('CV asset was not found');
      const encoded = (await response.text()).trim();
      const binary = window.atob(encoded);
      const bytes = new Uint8Array(binary.length);
      for (let index=0; index<binary.length; index+=1) bytes[index] = binary.charCodeAt(index);
      const file = new Blob([bytes.buffer as ArrayBuffer],{type:'application/pdf'});
      const objectUrl = URL.createObjectURL(file);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = 'Waleed-Khaled-Alodiny-CV.pdf';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(()=>URL.revokeObjectURL(objectUrl),1500);
    } catch {
      setCvError(true);
    } finally {
      setCvBusy(false);
    }
  };

  const submitContact = (event:FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = isArabic ? 'استفسار من الموقع الشخصي' : 'Portfolio enquiry';
    const body = ['Name: '+form.name,'Email: '+form.email,'Topic: '+form.topic,'',form.details].join('\n');
    window.location.href = 'mailto:'+emailAddress+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  };

  return (
    <div className="site-shell" dir={isArabic?'rtl':'ltr'} lang={language}>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Waleed Alodiny — home">
            <span className="brand-mark">WA<span>.</span></span>
            <span className="brand-copy"><strong>Waleed Alodiny</strong><small>BACKEND ENGINEER</small></span>
          </a>
          <nav className="desktop-nav" aria-label={isArabic?'التنقل الرئيسي':'Main navigation'}>
            {t.nav.map(item=><a href={item.href} key={item.href}>{item.label}</a>)}
          </nav>
          <div className="header-actions">
            <button className="language-switch" type="button" onClick={()=>setLanguage(isArabic?'en':'ar')} aria-label={isArabic?'Switch language to English':'تغيير اللغة إلى العربية'}>
              <span className="language-dot" />{isArabic?'EN':'عربي'}
            </button>
            <a className="header-contact" href="#contact">{isArabic?'تواصل معي':'Let’s talk'}<ArrowUpRight size={15}/></a>
            <button className="menu-toggle" type="button" onClick={()=>setMenuOpen(open=>!open)} aria-expanded={menuOpen} aria-label={menuOpen?'Close navigation':'Open navigation'}>
              {menuOpen?<X size={21}/>:<Menu size={21}/>}
            </button>
          </div>
        </div>
        {menuOpen && <nav className="mobile-nav" aria-label={isArabic?'التنقل الرئيسي':'Mobile navigation'}>
          {t.nav.map(item=><a href={item.href} key={item.href} onClick={()=>setMenuOpen(false)}>{item.label}<ArrowUpRight size={15}/></a>)}
        </nav>}
      </header>

      <main>
        <section className="hero section-pad" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line"/>{t.hero.eyebrow}</div>
              <h1>{t.hero.titleStart}{' '}<span className="accent-text">{t.hero.titleAccent}</span></h1>
              <p className="hero-description">{t.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">{t.hero.primary}<ArrowUpRight size={17}/></a>
                <button className="button button-quiet" type="button" onClick={downloadCv} disabled={cvBusy}><Download size={17}/>{cvBusy?t.misc.loading:t.hero.secondary}</button>
              </div>
              {cvError && <p className="inline-error" role="alert">{t.misc.downloadError}</p>}
              <div className="hero-availability"><span className="availability-led"/><span>{t.hero.availability}</span></div>
              <p className="hero-note">{t.hero.note}</p>
            </div>

            <div className="hero-visual" aria-label={t.hero.visualLabel}>
              <div className="visual-grid"/>
              <div className="visual-header"><span>{t.hero.visualLabel}</span><span className="visual-caption">{t.hero.visualCaption}</span></div>
              <div className="flow-map">
                {t.hero.visualNodes.map((node,index)=><div className="flow-step" key={node.code}>
                  <span className="flow-code">{node.code}</span>
                  <span className="flow-icon">{index===0?<Network size={19}/>:index===1?<Layers3 size={19}/>:<Database size={19}/>}</span>
                  <strong>{node.title}</strong><small>{node.detail}</small>
                  {index<2 && <span className="flow-connector"><i/></span>}
                </div>)}
              </div>
              <div className="visual-terminal">
                <div className="terminal-dots"><i/><i/><i/></div>
                <span><b>request</b> <em>→</em> validate <em>→</em> execute <em>→</em> persist</span>
                <span className="terminal-status"><Check size={13}/>{isArabic?'تدفق منظم':'controlled flow'}</span>
              </div>
              <div className="visual-footer"><span>01 — 03</span><span>{t.hero.visualFooter}</span></div>
            </div>
          </div>
          <div className="container hero-bottom"><span>SCROLL TO EXPLORE</span><a href="#metrics" aria-label="Scroll to outcomes"><ArrowDown size={17}/></a><span className="hero-bottom-rule"/><span>01 / 05</span></div>
        </section>

        <section className="metrics-section" id="metrics">
          <div className="container">
            <div className="metrics-heading">
              <div><span className="section-index">{t.metrics.label}</span><h2>{t.metrics.title}</h2></div>
              <p>{t.metrics.note}</p>
            </div>
            <div className="metrics-grid">{t.metrics.items.map((metric,index)=><div className="metric" key={metric.label}>
              <span className="metric-number">{metric.value}</span><span className="metric-label">{metric.label}</span><span className="metric-index">0{index+1}</span>
            </div>)}</div>
          </div>
        </section>

        <section className="section-pad work-section" id="work">
          <div className="container">
            <div className="section-heading"><div><span className="section-index">{t.work.index}</span><h2>{t.work.title}</h2></div><p>{t.work.intro}</p></div>
            <div className="projects-grid">{t.work.projects.map((project,index)=><article className={index===0?'project-card project-featured':'project-card'} key={project.number}>
              <div className="project-topline"><span className="project-number">{project.number}</span><span className="project-period">{project.period}</span></div>
              <div className="project-heading"><span className="project-tag">{project.tag}</span><h3>{project.title}</h3><p>{project.summary}</p></div>
              <div className="project-detail">
                <div><span className="detail-label">{t.work.challenge}</span><p>{project.challenge}</p></div>
                <div><span className="detail-label">{t.work.approach}</span><p>{project.approach}</p></div>
                <div className="project-outcome"><span className="detail-label">{t.work.outcome}</span><p>{project.outcome}</p></div>
              </div>
              <div className="project-bottom">
                <div className="tech-list">{project.stack.map(tech=><span key={tech}>{tech}</span>)}</div>
                <div className="project-end"><strong>{project.highlight}</strong>{'link' in project && project.link && <a href={project.link} target="_blank" rel="noreferrer">{project.linkLabel}<ExternalLink size={14}/></a>}</div>
              </div>
            </article>)}</div>
          </div>
        </section>

        <section className="section-pad experience-section" id="experience">
          <div className="container">
            <div className="section-heading"><div><span className="section-index">{t.experience.index}</span><h2>{t.experience.title}</h2></div><p>{t.experience.intro}</p></div>
            <div className="timeline">{t.experience.items.map((item,index)=><article className="timeline-item" key={item.title}>
              <div className="timeline-date"><span>{item.date}</span><i/></div>
              <div className="timeline-content"><div className="timeline-kind">{item.kind}</div><h3>{item.title}</h3><strong>{item.organization}</strong><p>{item.description}</p><span className="timeline-count">0{index+1}</span></div>
            </article>)}</div>
          </div>
        </section>

        <section className="section-pad oss-section" id="open-source">
          <div className="container">
            <div className="section-heading"><div><span className="section-index">{t.openSource.index}</span><h2>{t.openSource.title}</h2></div><p>{t.openSource.intro}</p></div>
            <article className="oss-card">
              <div className="oss-header">
                <div className="oss-brand"><span className="oss-symbol"><GitPullRequest size={24}/></span><div><span className="oss-category">{t.openSource.category}</span><h3>{t.openSource.project}</h3></div></div>
                <span className="oss-status"><i/>{t.openSource.status}</span>
              </div>
              <h4>{t.openSource.prTitle}</h4>
              <div className="oss-issue"><span>{t.openSource.issueLabel}</span><p>{t.openSource.issueText}</p></div>
              <div className="before-after">
                <div className="before-panel"><span className="detail-label">{t.openSource.beforeTitle}</span><p>{t.openSource.beforeText}</p></div>
                <div className="after-panel"><span className="detail-label">{t.openSource.afterTitle}</span><p>{t.openSource.afterText}</p></div>
              </div>
              <div className="oss-verification"><Check size={16}/><span>{t.openSource.verification}</span></div>
              <div className="oss-footer"><span>{t.openSource.caveat}</span><div className="oss-links">
                <a href={t.openSource.issueLink} target="_blank" rel="noreferrer">{isArabic?'المشكلة':'Issue'}<ExternalLink size={13}/></a>
                <a className="button button-primary" href={t.openSource.prLink} target="_blank" rel="noreferrer">{t.openSource.cta}<ArrowUpRight size={15}/></a>
              </div></div>
            </article>
          </div>
        </section>

        <section className="section-pad skills-section" id="skills">
          <div className="container">
            <div className="section-heading"><div><span className="section-index">{t.skills.index}</span><h2>{t.skills.title}</h2></div><p>{t.skills.intro}</p></div>
            <div className="skills-grid">{t.skills.groups.map((group,index)=><article className="skill-group" key={group.title}>
              <span className="skill-group-number">0{index+1}</span><h3>{group.title}</h3><div className="tech-list">{group.items.map(item=><span key={item}>{item}</span>)}</div>
            </article>)}</div>
            <p className="cloud-note"><Server size={15}/>{t.skills.cloud}</p>
          </div>
        </section>

        <section className="section-pad services-section" id="services">
          <div className="container">
            <div className="section-heading"><div><span className="section-index">{t.services.index}</span><h2>{t.services.title}</h2></div><p>{t.services.intro}</p></div>
            <div className="services-grid">{t.services.items.map((service,index)=>{const Icon=serviceIcons[index];return <article className="service-card" key={service.title}>
              <div className="service-card-top"><span>{serviceNumbers[index]}</span><Icon size={21} strokeWidth={1.7}/></div><h3>{service.title}</h3><p>{service.text}</p>
            </article>;})}</div>
            <p className="service-note"><MessageCircle size={17}/>{t.services.note}</p>
          </div>
        </section>

        <section className="section-pad contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="section-index">{t.contact.index}</span><h2>{t.contact.title}</h2><p>{t.contact.intro}</p>
              <div className="contact-direct"><span>{t.contact.emailTitle}</span><a href={'mailto:'+emailAddress}>{emailAddress}<ArrowUpRight size={15}/></a><small>{t.contact.emailText}</small></div>
              <div className="social-links">
                <a href={githubUrl} target="_blank" rel="noreferrer"><Code2 size={17}/>{t.misc.github}<ExternalLink size={13}/></a>
                <a href={'mailto:'+emailAddress}><Mail size={17}/>{t.misc.email}<ArrowUpRight size={13}/></a>
              </div>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              <h3>{t.contact.formTitle}</h3>
              <div className="form-row">
                <label><span>{t.contact.name}</span><input autoComplete="name" name="name" value={form.name} onChange={event=>setForm({...form,name:event.target.value})} required/></label>
                <label><span>{t.contact.email}</span><input autoComplete="email" name="email" type="email" value={form.email} onChange={event=>setForm({...form,email:event.target.value})} required/></label>
              </div>
              <label><span>{t.contact.topic}</span><select name="topic" value={form.topic} onChange={event=>setForm({...form,topic:event.target.value})} required>
                <option value="" disabled>{isArabic?'اختر نوع الطلب':'Select a topic'}</option>
                {t.contact.topicOptions.map(option=><option key={option} value={option}>{option}</option>)}
              </select></label>
              <label><span>{t.contact.details}</span><textarea name="details" rows={5} value={form.details} onChange={event=>setForm({...form,details:event.target.value})} placeholder={t.contact.placeholder} required/></label>
              <button className="button button-primary form-submit" type="submit">{t.contact.send}<ArrowUpRight size={17}/></button>
              <p className="form-note"><FileText size={14}/>{t.contact.formNote}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner">
        <a className="brand footer-brand" href="#top"><span className="brand-mark">WA<span>.</span></span><span className="brand-copy"><strong>Waleed Alodiny</strong><small>BACKEND ENGINEER</small></span></a>
        <span className="footer-note">{t.contact.footerNote}</span><a className="back-top" href="#top">{t.misc.top}<ArrowUpRight size={15}/></a>
        <span className="copyright">© {new Date().getFullYear()} Waleed Khaled Alodiny</span>
      </div></footer>
    </div>
  );
}

export default App;

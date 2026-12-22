import { useEffect, useState, type FormEvent, type KeyboardEvent } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  BookOpen, Check, Code2, Command, Cpu, Database, Download, ExternalLink,
  FileText, Gauge, GitPullRequest, Globe, GraduationCap, Home,
  Layers3, Mail, Menu, MessageCircle, Network, Server, ShieldCheck,
  Terminal, Workflow, X,
} from 'lucide-react';

type Language = 'en' | 'ar';

const serviceIcons = [Code2, ShieldCheck, Workflow, Gauge];
const projectIcons = [Gauge, Workflow, ShieldCheck, BookOpen];
const emailAddress = 'eng.waleed.alodiny@gmail.com';
const githubUrl = 'https://github.com/EngWaleed999';
const cvReleaseUrl = import.meta.env.VITE_CV_RELEASE_URL?.trim() || 'https://github.com/EngWaleed999/Portfolios-/releases/latest/download/waleed_Alodiny_Backend_v3.pdf';

const copy = {
  en: {
    nav: [{label:'About',href:'#about'},{label:'Work',href:'#work'},{label:'Experience',href:'#experience'},{label:'Open source',href:'#open-source'},{label:'Skills',href:'#skills'},{label:'Services',href:'#services'},{label:'Contact',href:'#contact'}],
    hero: {
      eyebrow:'BACKEND ENGINEERING · PRACTICAL PROBLEM SOLVING',
      titleStart:'I build backend systems',
      titleAccent:'built for real product problems.',
      description:'I work on APIs, authentication, background processing, and performance — starting with the problem, then choosing the technology that fits.',
      primary:'Explore selected work',secondary:'Download CV',
      availability:'Open to backend roles and focused development work',
      note:'Good software is not just shipped. It stays understandable, secure, and dependable.',
      visualLabel:'A BACKEND REQUEST, END TO END',visualCaption:'Illustrative system flow',
      visualNodes:[{code:'01',title:'API layer',detail:'Validate · route'},{code:'02',title:'Application',detail:'Rules · security'},{code:'03',title:'Workers & data',detail:'Queue · persist'}],
      visualFooter:'RELIABILITY IS A FEATURE',
    },
    about:{index:'THE PERSON BEHIND THE SYSTEMS',title:'Hi, I’m Waleed.',lead:'I’m focused on backend engineering and enjoy turning real product needs into dependable systems.',detail:'I’ve worked on projects during professional training and client engagements, alongside independent builds in authentication, session management, background processing, and performance work. I also follow applied AI and explore where it can make products and everyday workflows more useful.',close:'If you’re building something or dealing with a backend problem, tell me about it. We can work out a practical next step.',tags:['Backend APIs','Authentication','Background jobs','Performance','Applied AI']},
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
        {title:'Backend & APIs',items:['C#','ASP.NET Core','Node.js','JavaScript','TypeScript','Express','NestJS','REST APIs','Swagger / OpenAPI']},
        {title:'Data & messaging',items:['PostgreSQL','Redis','MongoDB','EF Core','Prisma','RabbitMQ','Message Brokers','Outbox Pattern','Saga Pattern','Hangfire','Background Jobs']},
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
      index:'05 / START A CONVERSATION',title:'What are you building or trying to fix?',
      intro:'Tell me what you are working on, what is getting in the way, and what a good outcome would look like. A short brief is enough to start.',
      emailTitle:'Prefer email?',emailText:'This link opens your default email app with my address ready as the recipient.',
      formTitle:'Give me a little context.',name:'Your name',email:'Your email',topic:'What do you need help with?',
      topicOptions:['Backend feature or API','Performance issue','Authentication or security','Background jobs or integrations','Technical discussion / project scoping','Something else'],
      details:'Tell me about the project or problem',placeholder:'What are you building? What is not working as expected? What result are you aiming for?',
      send:'Open email draft',opened:'Your email draft is ready. Review it and press Send in your email app.',formNote:'Your default email app opens with the recipient, subject, and message filled in. Review the draft and send when ready.',
      footerNote:'Built with care. Kept intentionally focused.',
    },
    misc:{github:'GitHub profile',email:'Email',loading:'Opening CV release…',downloadError:'The CV download is temporarily unavailable. Please contact me by email.',top:'Back to top'},
  },
  ar:{
    nav:[{label:'من أنا',href:'#about'},{label:'أعمالي',href:'#work'},{label:'خبرتي',href:'#experience'},{label:'مساهمات مفتوحة',href:'#open-source'},{label:'المهارات',href:'#skills'},{label:'الخدمات',href:'#services'},{label:'تواصل',href:'#contact'}],
    hero:{
      eyebrow:'Backend · حلول عملية لمشاكل حقيقية',
      titleStart:'أبني أنظمة Backend',titleAccent:'تخدم الناس وتتحمل الشغل.',
      description:'أشتغل على APIs والمصادقة والمهام اللي تشتغل بالخلفية وتحسين أداء الأنظمة. أبدأ بفهم المشكلة، وبعدها أختار التقنية اللي تخدم الحل.',
      primary:'شوف شغلي',secondary:'حمّل الـCV',
      availability:'متاح لفرص Backend ومشاريع تطوير محددة',
      note:'مو كفاية إن النظام يشتغل؛ المهم يكون آمن وواضح وسهل تطويره.',
      visualLabel:'كيف يمشي الطلب داخل النظام',visualCaption:'مثال مبسط لتدفق الطلب',
      visualNodes:[{code:'01',title:'طبقة API',detail:'تحقق · توجيه'},{code:'02',title:'منطق التطبيق',detail:'قواعد · صلاحيات'},{code:'03',title:'المهام والبيانات',detail:'Queue · تخزين'}],
      visualFooter:'النظام الموثوق جزء من المنتج',
    },
    about:{index:'نبذة عني',title:'هلا، أنا وليد.',lead:'مهتم جدًا بمجال Backend، وأحب أبني أنظمة تحل مشاكل فعلية وتكون واضحة وسهلة التطوير.',detail:'اشتغلت على مشاريع خلال تدريبي ومع عملاء، وبنيت مشاريع مستقلة في المصادقة وإدارة الجلسات ومعالجة المهام وتحسين الأداء. وبرضه أتابع مجال الذكاء الاصطناعي وأجرب كيف ممكن يخدم المنتجات والشغل اليومي.',close:'عندك فكرة أو نظام يحتاج تطوير؟ اكتب لي وش تحتاج، ونشوف كيف نقدر نحولها لخطوة عملية.',tags:['Backend APIs','المصادقة','المهام الخلفية','تحسين الأداء','تطبيقات AI']},
    metrics:{
      label:'نتائج من اختبارات ومشاريع',title:'أرقام توضّح أثر الشغل.',
      note:'هذه أرقام من اختبارات الضغط لمشروع POS، وليست وعود أداء على بيئة إنتاجية.',
      items:[{value:'95%',label:'انخفاض في زمن استجابة API'},{value:'17–18 ms',label:'وسيط زمن الاستجابة (Median)'},{value:'2×',label:'معدل المعالجة تحت الضغط'},{value:'+46 ألف',label:'طلب ضمن اختبارات الضغط'},{value:'70%',label:'انخفاض CPU في PostgreSQL لكل طلب'},{value:'99%',label:'انخفاض استعلامات قاعدة البيانات للصلاحيات'}],
    },
    work:{
      index:'01 / أعمال مختارة',title:'مشاريع اشتغلت عليها عشان تحل مشاكل فعلية.',
      intro:'بتشوف هنا المشكلة، وليش اخترت الحل، وإيش كانت النتيجة — بدون مبالغة.',
      challenge:'وش كانت المشكلة؟',approach:'كيف تعاملت معها؟',outcome:'وش كانت النتيجة؟',
      projects:[
        {number:'01',period:'أكتوبر 2026',tag:'مشروع خاص · NDA',title:'تحسين أداء Backend لنظام POS',summary:'اشتغلت على تقليل وقت استجابة الـAPI وتخفيف الضغط على قاعدة البيانات في نظام نقاط بيع لسوبرماركت.',challenge:'بعض طلبات API وفحوصات الصلاحيات كانت ترجع لقاعدة البيانات أكثر من اللازم، وهذا كان يرفع وقت الاستجابة ويستهلك موارد زيادة.',approach:'استخدمت Redis للكاش، وحسّنت SQL indexes، ونظّمت الكود بـ Clean Architecture وCQRS. كمان أضفت fallback للكاش ومعالجة غير متزامنة عبر RabbitMQ.',outcome:'في اختبارات الضغط، نزل وقت الاستجابة 95%، ووصل الـMedian إلى 17–18ms، وتضاعف معدل المعالجة عبر أكثر من 46 ألف طلب. وانخفضت استعلامات الصلاحيات 99% واستهلاك PostgreSQL لكل طلب 70%.',stack:['C#','ASP.NET Core','PostgreSQL','Redis','Keycloak','Hangfire','RabbitMQ','Docker'],highlight:'انخفاض 95% في زمن الاستجابة'},
        {number:'02',period:'أغسطس–سبتمبر 2026',tag:'KitSys · مشروع تدريبي',title:'خدمة معالجة الوسائط',summary:'خدمة Backend تستقبل روابط وسائط وتحولها إلى مهام بالخلفية تقدر تتابع حالتها.',challenge:'تنزيل الوسائط يأخذ وقت، وما ينفع نخلي طلب المستخدم ينتظر. احتجنا نحفظ حالة كل مهمة، ونعيد المحاولة عند الفشل، وننظم الطلبات المتزامنة.',approach:'بنيت الخدمة بـ ASP.NET Core وClean Architecture. استخدمت Hangfire لتشغيل المهام وإعادة المحاولة، وPostgreSQL لحفظ حالتها، وRedis distributed locks لتنظيم الوصول للموارد، مع تشغيل الأوامر الخارجية بطريقة آمنة.',outcome:'صار تنزيل ومعالجة الوسائط يشتغل بالخلفية بدل ما يعلّق طلب المستخدم، وصارت حالة المهام محفوظة وقابلة للاستعادة، والطلبات المتزامنة تتنظم بدل ما تتعارض.',stack:['C#','ASP.NET Core','Hangfire','PostgreSQL','EF Core','Redis','Docker','xUnit'],highlight:'معالجة خلفية قابلة للاستعادة'},
        {number:'03',period:'مشروع مستقل',tag:'NODE.JS · TYPESCRIPT',title:'خدمة المصادقة وإدارة الجلسات',summary:'خدمة مستقلة لتسجيل الدخول وإدارة الجلسات، مع تركيز خاص على الأمان في التطبيقات الموزعة.',challenge:'الجلسة لازم تقدر تلغيها وتجددها، وتكتشف لو أحد حاول يستخدم Refresh Token مسروق مرة ثانية، بدون ما نرجع لقاعدة البيانات في كل طلب.',approach:'طبقت JWT عبر Cookies، وRefresh Token Rotation مع كشف إعادة الاستخدام، وخزنت Token Version في Redis، وأضفت OTP وRBAC وحماية CSRF.',outcome:'صار عندنا Auth boundary واضح، نقدر من خلاله نلغي الجلسات بسرعة ونكتشف إعادة استخدام الرموز، ونشارك نفس ضوابط الأمان بين الخدمات.',stack:['Node.js','TypeScript','Express','PostgreSQL','Prisma','Redis','NGINX','Zod'],highlight:'أمان الجلسات من التصميم',link:'https://github.com/EngWaleed999/remote-compute-platform',linkLabel:'عرض المستودع'},
        {number:'04',period:'2026 · مشروع عميل',tag:'تطبيق جوال · بيان',title:'تطبيق بيان القرآني',summary:'تطبيق يساعد المستخدم يقرأ القرآن ويتابع التلاوة والحفظ والمراجعة بطريقة أسهل.',challenge:'الفكرة بدأت من شخص كان يواجه صعوبة في القراءة الصحيحة، وكان يحتاج طريقة يسمع فيها الآية ويردد بعدها ويتابع تقدمه.',approach:'طورت التطبيق بـ React Native وExpo. فيه قراءة واستماع للقرآن، وميزة «استمع وردد»، وتفسير السعدي وأحكام التجويد، وفواصل للحفظ والقراءة والمراجعة، والبحث والثيمات وختمتي والأذكار.',outcome:'تحولت الفكرة إلى تطبيق جوال يجمع أدوات القراءة والتلاوة والفهم وتنظيم الورد اليومي. ما أذكر أرقام استخدام أو انتشار لأنها غير متوفرة عندي.',stack:['React Native','Expo','TypeScript','Audio','Offline Storage'],highlight:'تطبيق جوال لعميل',link:'https://expo.dev/artifacts/eas/tuczd62sUYigMEuCe3Sx2_yVr4AVcwpMP3XW1jF-zxM.apk',linkLabel:'تنزيل تطبيق Android'},
      ],
    },
    experience:{
      index:'02 / الخبرة والتعليم',title:'محطات من رحلتي.',
      intro:'هذي أبرز المحطات اللي تعلمت واشتغلت فيها، من التدريب إلى المشاريع.',
      items:[
        {date:'أكتوبر 2026',kind:'هندسة Backend',title:'نظام POS · الأداء والاعتمادية',organization:'مشروع خاص (NDA)',description:'اشتغلت على تحسين أداء الـAPI، وتسريع فحوصات الصلاحيات، والكاش وفهارس قاعدة البيانات، ومعالجة المهام بالخلفية لنظام نقاط بيع.'},
        {date:'مايو–سبتمبر 2026',kind:'تدريب مهني',title:'متدرب تطوير Backend',organization:'KitSys Information Technology',description:'خلال التدريب بنيت خدمة لمعالجة الوسائط باستخدام ASP.NET Core وPostgreSQL وHangfire وRedis، وكان الشغل الأساسي عليها خلال أغسطس وسبتمبر.'},
        {date:'مايو 2026',kind:'التعليم',title:'بكالوريوس تقنية المعلومات',organization:'الجامعة اليمنية',description:'مشروع التخرج كان Sahatek، تطبيق Flutter يساعد في تنظيم جلسات الرعاية الصحية وسجلات التشخيص.'},
      ],
    },
    openSource:{
      index:'03 / Open Source',title:'أشارك في تحسين مشاريع يستخدمها المطورون.',
      intro:'أحب أساهم في مشاريع فعلية، وأركز على فهم المشكلة وأثرها قبل ما أكتب الحل.',
      project:'Vendure',category:'إضافة Telemetry',prTitle:'احترام إعدادات instrumentations المخصصة في getSdkConfiguration',
      status:'مفتوح على GitHub · ما اندمج للحين',issueLabel:'المشكلة اللي انبلغ عنها',
      issueText:'كان Vendure ينشئ إعدادات OpenTelemetry الافتراضية حتى لو المطور مرر إعداداته الخاصة. والـconstructors كانت تسوي side effects ممكن تتغلب على إعدادات المطور.',
      beforeTitle:'قبل التعديل',beforeText:'بعض إعدادات GraphQL المخصصة كانت تنترك بدون ما تنطبق. وفي المشكلة الأصلية، طلب واحد لـAdmin API وصل إلى حوالي 9,000 span في حالة إنتاجية.',
      afterTitle:'وش تغير في الحل؟',afterText:'إذا المطور مرر قائمة instrumentations خاصة فيه، ما عاد ننشئ الإعدادات الافتراضية. وأضفت Regression Test يتأكد إن HttpInstrumentation الافتراضي ما ينشأ في هالحالة.',
      verification:'حسب وصف الـPR، ملفين اختبارات وثلاثة Tests نجحوا باستخدام bun run test.',
      caveat:'الـPR للحين مفتوح وما اندمج. وما عندي قياس إنتاجي بعد الإصلاح عشان أذكره.',
      prLink:'https://github.com/vendurehq/vendure/pull/6368',issueLink:'https://github.com/vendurehq/vendure/issues/6363',cta:'عرض Pull Request',
    },
    skills:{
      index:'التقنيات',title:'الأدوات اللي أشتغل فيها.',
      intro:'هذي التقنيات اللي استخدمتها في بناء وتطوير مشاريع Backend، وخبرتي تختلف من تقنية للثانية.',
      groups:[
        {title:'الخلفية وواجهات API',items:['C#','ASP.NET Core','Node.js','JavaScript','TypeScript','Express','NestJS','REST APIs','Swagger / OpenAPI']},
        {title:'البيانات والرسائل',items:['PostgreSQL','Redis','MongoDB','EF Core','Prisma','RabbitMQ','Message Brokers','Outbox Pattern','Saga Pattern','Hangfire','Background Jobs']},
        {title:'الأمان والاعتمادية',items:['JWT','Keycloak','RBAC','CSRF','Rate Limiting','Distributed Locking','Zod']},
        {title:'الاختبار والتشغيل',items:['xUnit','Moq','k6','Docker','NGINX','Linux','Git','Serilog','Grafana','Jaeger']},
      ],
      cloud:'AWS · أساسيات',
    },
    services:{
      index:'04 / وش أقدر أساعدك فيه',title:'شغل Backend واضح وعلى قد الاحتياج.',
      intro:'أركز على مهام تطوير محددة وواضحة، وما أقدم وعود أكبر من نطاق الشغل.',
      items:[
        {title:'واجهات Backend وخصائص API',text:'بناء REST endpoints جديدة أو تطوير الموجودة، وتنفيذ متطلبات العمل وربط الخدمات ببعض.'},
        {title:'المصادقة والصلاحيات',text:'إعداد جلسات JWT، وتنظيم الأدوار والصلاحيات، وحماية Cookies وربط مزود هوية مثل Keycloak.'},
        {title:'المعالجة بالخلفية',text:'تشغيل المهام الطويلة بالخلفية مع retries وtimeouts والتعامل مع الأخطاء.'},
        {title:'الأداء والاعتمادية',text:'فهم سبب بطء الـAPI، وتقليل الاستعلامات الزائدة، واختيار الكاش المناسب، وحل مشاكل التزامن.'},
      ],
      note:'مو متأكد وش تحتاج بالضبط؟ اشرح لي المشكلة، ونحدد سوا وش الخطوة المناسبة.',
    },
    contact:{
      index:'05 / خلّنا نتكلم',title:'وش المشروع أو المشكلة اللي في بالك؟',
      intro:'اكتب لي وش تشتغل عليه، وش اللي تحتاجه، وإيش النتيجة اللي تبي توصل لها. حتى لو التفاصيل بسيطة، نقدر نبدأ منها.',
      emailTitle:'تفضّل تكتب لي على الإيميل؟',emailText:'الرابط يفتح تطبيق البريد الافتراضي عندك ويجهّز عنواني كمستلم.',
      formTitle:'علّمني أكثر عن فكرتك.',name:'اسمك',email:'إيميلك',topic:'وش تحتاج مساعدة فيه؟',
      topicOptions:['تطوير Backend أو API','مشكلة في الأداء','المصادقة أو الحماية','مهام بالخلفية أو ربط خدمات','مناقشة تقنية أو تحديد نطاق مشروع','شيء ثاني'],
      details:'قول لي عن المشروع أو المشكلة',placeholder:'وش تشتغل عليه؟ وإيش المشكلة اللي تواجهك؟ وإيش النتيجة اللي تتمنى توصل لها؟',
      send:'افتح مسودة الإيميل',opened:'جهزنا لك مسودة الرسالة. راجعها واضغط إرسال من تطبيق البريد.',
      formNote:'يفتح تطبيق البريد الافتراضي عندك، مع تعبئة المستلم والعنوان والرسالة. راجعها واضغط إرسال.',
      footerNote:'مبني بعناية، ومركز على اللي يهم.',
    },
    misc:{github:'حساب GitHub',email:'الإيميل',loading:'جارٍ فتح رابط الـCV…',downloadError:'تحميل السيرة الذاتية غير متاح مؤقتًا. تواصل معي على الإيميل.',top:'ارجع للأعلى'},
  },
} as const;

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [languageChanging, setLanguageChanging] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cvError, setCvError] = useState(false);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeSection, setActiveSection] = useState('top');
  const [form, setForm] = useState({ name: '', email: '', topic: '', details: '' });
  const [contactStatus, setContactStatus] = useState<'idle' | 'opened'>('idle');

  const t = copy[language];
  const isArabic = language === 'ar';
  const projects = t.work.projects;
  const activeProject = projects[activeProjectIndex] ?? projects[0];
  const ActiveProjectIcon = projectIcons[activeProjectIndex] ?? Gauge;

  const toggleLanguage = () => {
    setLanguageChanging(true);
    setLanguage((current) => current === 'ar' ? 'en' : 'ar');
    window.setTimeout(() => setLanguageChanging(false), 560);
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.title = isArabic
      ? 'وليد العديني — مهندس Backend'
      : 'Waleed Alodiny — Backend Engineer';
  }, [language, isArabic]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-spy]'));
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection((visible.target as HTMLElement).id);
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0.05, 0.2, 0.45] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const downloadCv = () => {
    setCvError(false);
    if (!cvReleaseUrl) {
      setCvError(true);
      return;
    }
    const link = document.createElement('a');
    link.href = cvReleaseUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = isArabic ? 'رسالة جديدة من الموقع الشخصي' : 'New portfolio enquiry';
    const body = isArabic
      ? ['الاسم: ' + form.name, 'الإيميل: ' + form.email, 'نوع الطلب: ' + form.topic, '', 'تفاصيل الرسالة:', form.details].join('\n')
      : ['Name: ' + form.name, 'Email: ' + form.email, 'Topic: ' + form.topic, '', 'Message:', form.details].join('\n');
    const mailtoUrl = 'mailto:' + emailAddress + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    window.location.href = mailtoUrl;
    setContactStatus('opened');
  };

  const moveProject = (direction: number) => {
    setActiveProjectIndex((current) => (current + direction + projects.length) % projects.length);
  };

  const handleProjectKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveProject(isArabic ? -1 : 1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveProject(isArabic ? 1 : -1);
    }
  };

  return (
    <div className={languageChanging ? "site-shell language-transition" : "site-shell"} dir={isArabic ? "rtl" : "ltr"} lang={language}>
      <div className="ambient ambient-a" aria-hidden="true" />
      <div className="ambient ambient-b" aria-hidden="true" />
      <div className="ambient-grid" aria-hidden="true" />

      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand-lockup" href="#top" aria-label="Waleed Alodiny — home">
            <span className="brand-emblem">W<span>.</span></span>
            <span className="brand-identity">
              <strong>WALEED ALODINY</strong>
              <small>BACKEND ENGINEER <i /> SYSTEM BUILDER</small>
            </span>
          </a>

          <nav className="main-nav" aria-label={isArabic ? 'التنقل الرئيسي' : 'Main navigation'}>
            {t.nav.map((item) => (
              <a
                className={activeSection === item.href.slice(1) ? 'nav-link is-active' : 'nav-link'}
                href={item.href}
                key={item.href}
                aria-current={activeSection === item.href.slice(1) ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="control-center-shortcuts" aria-label={isArabic ? 'اختصارات سريعة' : 'Quick shortcuts'}>
            <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Code2 size={16} /></a>
            <button type="button" onClick={downloadCv} aria-label={isArabic ? 'تنزيل السيرة الذاتية' : 'Download CV'} title={isArabic ? 'تنزيل السيرة الذاتية' : 'Download CV'}><Download size={16} /></button>
          </div>

          <div className="topbar-actions">
            <span className="online-indicator" title={isArabic ? 'متاح للفرص' : 'Available for opportunities'}>
              <i />
              <span>{isArabic ? 'متاح' : 'AVAILABLE'}</span>
            </span>
            <button
              className="language-toggle"
              type="button"
              onClick={toggleLanguage}
              aria-label={isArabic ? 'Switch language to English' : 'تغيير اللغة إلى العربية'}
            >
              <Globe size={15} />
              {isArabic ? 'EN' : 'عربي'}
            </button>
            <a className="topbar-cta" href="#contact">
              {isArabic ? 'ابدأ محادثة' : 'Let’s talk'}
              <ArrowUpRight size={15} />
            </a>
            <button
              className="menu-toggle"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label={isArabic ? 'التنقل الرئيسي' : 'Mobile navigation'}>
            {t.nav.map((item) => (
              <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="home-stage ps-home" id="top" data-spy>
          <div className="stage-topline">
            <span><i className="live-pulse" /> {isArabic ? 'أهلًا بعودتك، وليد' : 'WELCOME BACK, WALEED'}</span>
            <span className="stage-version">{isArabic ? 'المحطة الرئيسية' : 'MAIN MENU'} <b>· 2026</b></span>
          </div>

          <div className="stage-layout">
            <div className="hero-copy reveal">
              <div className="hero-eyebrow">
                <span className="eyebrow-symbol"><Command size={14} /></span>
                {t.hero.eyebrow}
              </div>
              <h1>
                {isArabic ? 'وليد' : 'Waleed'}
                <span className="hero-surname">{isArabic ? 'العديني.' : 'Alodiny.'}</span>
                <span className="hero-role">{t.hero.titleStart}</span>
                <span className="hero-highlight">{t.hero.titleAccent}</span>
              </h1>
              <p className="hero-intro">{t.hero.description}</p>

              <div className="hero-actions">
                <a className="action-primary" href="#work">
                  <span>{t.hero.primary}</span>
                  <ArrowUpRight size={17} />
                </a>
                <button className="action-secondary" type="button" onClick={downloadCv}>
                  <Download size={16} />
                  <span>{t.hero.secondary}</span>
                </button>
              </div>
              {cvError && <p className="inline-error" role="alert">{t.misc.downloadError}</p>}

              <div className="hero-footnote">
                <span className="footnote-icon"><ShieldCheck size={16} /></span>
                <span>{t.hero.note}</span>
              </div>
            </div>

            <div className={"hero-console featured-console featured-console-" + (activeProjectIndex + 1)} aria-label={t.hero.visualLabel}>
              <div className="featured-visual">
                <div className="featured-wallpaper-grid" />
                <div className="featured-wallpaper-orbit featured-wallpaper-orbit-a" />
                <div className="featured-wallpaper-orbit featured-wallpaper-orbit-b" />
                <div className="featured-project-icon"><ActiveProjectIcon size={62} strokeWidth={1.25} /></div>
                <span className="featured-art-index">PROJECT / {activeProject.number}</span>
                <span className="featured-art-code">{activeProject.highlight}</span>
                <span className="featured-art-shine" />
              </div>
              <div className="featured-info">
                <div className="featured-info-top">
                  <span><i /> {isArabic ? "المشروع المميز" : "FEATURED PROJECT"}</span>
                  <span>{String(activeProjectIndex + 1).padStart(2, "0")} / 04</span>
                </div>
                <span className="featured-project-tag">{activeProject.tag}</span>
                <h2>{activeProject.title}</h2>
                <p>{activeProject.summary}</p>
                <div className="featured-tech">
                  {activeProject.stack.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}
                </div>
                <a href="#work" className="featured-details-link">{isArabic ? "استكشف تفاصيل المشروع" : "Explore project details"}<ArrowUpRight size={16} /></a>
              </div>
            </div>
          </div>

          <div className="home-library reveal" aria-label={isArabic ? "مكتبة المشاريع" : "Project library"}>
            <div className="home-library-heading">
              <div><span className="library-eyebrow">{isArabic ? "مساحة مشاريعك" : "YOUR ENGINEERING LIBRARY"}</span><h2>{isArabic ? "اختر مشروعًا للبدء" : "Jump back into a project"}</h2></div>
              <div className="library-controls">
                <span>{String(projects.length).padStart(2, "0")} {isArabic ? "مشاريع" : "PROJECTS"}</span>
                <button type="button" onClick={() => moveProject(isArabic ? 1 : -1)} aria-label={isArabic ? "المشروع السابق" : "Previous project"}><ArrowLeft size={16} /></button>
                <button type="button" onClick={() => moveProject(isArabic ? -1 : 1)} aria-label={isArabic ? "المشروع التالي" : "Next project"}><ArrowRight size={16} /></button>
              </div>
            </div>
            <div className="project-dock" role="group" aria-label={isArabic ? 'اختيار المشروع' : 'Project selector'}>
              {projects.map((project, index) => (
                <button
                  className={activeProjectIndex === index ? 'project-tile is-selected' : 'project-tile'}
                  type="button"
                  key={project.number}
                  onClick={() => setActiveProjectIndex(index)}
                  aria-pressed={activeProjectIndex === index}
                >
                  <span className="tile-meta"><b>{project.number}</b><i>{activeProjectIndex === index ? 'SELECTED' : 'PROJECT'}</i></span>
                  <span className={'tile-art tile-art-' + (index + 1)} aria-hidden="true">
                    <span className="art-grid" />
                    <span className="art-orbit" />
                    <span className="art-orbit art-orbit-small" />
                    <span className="art-window">
                      {index === 0 ? <Gauge size={36} /> : index === 1 ? <Workflow size={36} /> : index === 2 ? <ShieldCheck size={36} /> : <BookOpen size={36} />}
                    </span>
                    <span className="art-code">{index === 0 ? 'PERF / 95%' : index === 1 ? 'WORKER / JOB' : index === 2 ? 'AUTH / JWT' : 'BYAN / MOBILE'}</span>
                    <span className="art-sheen" />
                  </span>
                  <span className="tile-title">{project.title}</span>
                  <span className="tile-foot"><span>{project.tag}</span><ArrowUpRight size={14} /></span>
                </button>
              ))}
            </div>
          </div>

          <div className="stage-bottomline">
            <span>{isArabic ? 'مهندس Backend · اليمن' : 'BACKEND ENGINEER · YEMEN'}</span>
            <a href="#work"><ArrowDown size={15} /> {isArabic ? 'استكشف الأعمال' : 'SCROLL TO EXPLORE'}</a>
            <span className="stage-scroll-track"><i /></span>
            <span>01 — 08</span>
          </div>
        </section>

        <section className="workspace-section section-wrap" id="work" data-spy>
          <div className="section-kicker reveal">
            <span className="kicker-index">01</span>
            <span>{isArabic ? 'مكتبة المشاريع' : 'PROJECT LIBRARY'}</span>
            <span className="kicker-rule" />
            <span className="kicker-muted">{isArabic ? 'اختر مشروعًا لاستكشافه' : 'SELECT A PROJECT TO EXPLORE'}</span>
          </div>

          <div className="section-title-row reveal">
            <div>
              <span className="micro-label">{isArabic ? 'أعمال مختارة · 2026' : 'SELECTED WORK · 2026'}</span>
              <h2>{t.work.title}</h2>
            </div>
            <p>{t.work.intro}</p>
          </div>

          <div className="project-workspace reveal" onKeyDown={handleProjectKeys}>
            <div className="project-detail-panel" aria-live="polite">
              <div className="detail-panel-top">
                <span className="detail-panel-index"><i className="selected-pulse" /> {isArabic ? 'تفاصيل المشروع' : 'PROJECT OVERVIEW'}</span>
                <span className="detail-panel-period">{activeProject.period}</span>
              </div>
              <div className="selected-project-heading">
                <span className="selected-project-number">/{activeProject.number}</span>
                <div>
                  <span className="project-tagline">{activeProject.tag}</span>
                  <h3>{activeProject.title}</h3>
                  <p>{activeProject.summary}</p>
                </div>
              </div>
              <div className="selected-project-facts">
                <div>
                  <span className="fact-label"><span>01</span> {t.work.challenge}</span>
                  <p>{activeProject.challenge}</p>
                </div>
                <div>
                  <span className="fact-label"><span>02</span> {t.work.approach}</span>
                  <p>{activeProject.approach}</p>
                </div>
                <div className="fact-result">
                  <span className="fact-label"><span>03</span> {t.work.outcome}</span>
                  <p>{activeProject.outcome}</p>
                </div>
              </div>
              <div className="detail-panel-bottom">
                <div className="selected-stack">
                  <span className="stack-caption">{isArabic ? 'التقنيات المستخدمة' : 'TECH STACK'}</span>
                  <div className="tech-chips">
                    {activeProject.stack.map((tech) => <span key={tech} data-tech={tech}>{tech}</span>)}
                  </div>
                </div>
                <div className="selected-project-action">
                  <strong>{activeProject.highlight}</strong>
                  {'link' in activeProject && activeProject.link ? (
                    <a href={activeProject.link} target="_blank" rel="noreferrer">
                      {activeProject.linkLabel}<ExternalLink size={14} />
                    </a>
                  ) : (
                    <a href="#contact">{isArabic ? 'ناقش مشروعًا مشابهًا' : 'Discuss similar work'}<ArrowUpRight size={14} /></a>
                  )}
                </div>
              </div>
              <div className="project-controls">
                <span>{isArabic ? 'استخدم الأسهم للتنقل بين المشاريع' : 'USE ARROW KEYS TO BROWSE PROJECTS'}</span>
                <div>
                  <button type="button" onClick={() => moveProject(isArabic ? 1 : -1)} aria-label={isArabic ? 'المشروع السابق' : 'Previous project'}><ArrowLeft size={16} /></button>
                  <span>{String(activeProjectIndex + 1).padStart(2, '0')} <i>/</i> {String(projects.length).padStart(2, '0')}</span>
                  <button type="button" onClick={() => moveProject(isArabic ? -1 : 1)} aria-label={isArabic ? 'المشروع التالي' : 'Next project'}><ArrowRight size={16} /></button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="metrics-band section-wrap reveal" id="metrics">
          <div className="metrics-band-heading">
            <span className="micro-label">{t.metrics.label}</span>
            <h2>{t.metrics.title}</h2>
            <p>{t.metrics.note}</p>
          </div>
          <div className="metrics-data">
            {t.metrics.items.map((metric, index) => (
              <div className="metric-unit" key={metric.label}>
                <span className="metric-unit-index">0{index + 1}</span>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="experience-section section-wrap" id="experience" data-spy>
          <div className="section-kicker reveal">
            <span className="kicker-index">02</span>
            <span>{isArabic ? 'الخبرة والتعليم' : 'EXPERIENCE & EDUCATION'}</span>
            <span className="kicker-rule" />
            <span className="kicker-muted">{isArabic ? 'محطات مهنية' : 'CAREER TIMELINE'}</span>
          </div>
          <div className="section-title-row reveal">
            <div><span className="micro-label">{t.experience.index}</span><h2>{t.experience.title}</h2></div>
            <p>{t.experience.intro}</p>
          </div>
          <div className="timeline-grid">
            {t.experience.items.map((item, index) => (
              <article className="timeline-card reveal" key={item.title}>
                <div className="timeline-card-top"><span>0{index + 1}</span><i /></div>
                <span className="timeline-date">{item.date}</span>
                <span className="timeline-kind">{item.kind}</span>
                <h3>{item.title}</h3>
                <strong>{item.organization}</strong>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="opensource-section section-wrap" id="open-source" data-spy>
          <div className="section-kicker reveal">
            <span className="kicker-index">03</span>
            <span>OPEN SOURCE</span>
            <span className="kicker-rule" />
            <span className="kicker-muted">COMMUNITY CONTRIBUTIONS</span>
          </div>
          <div className="section-title-row reveal">
            <div><span className="micro-label">{t.openSource.index}</span><h2>{t.openSource.title}</h2></div>
            <p>{t.openSource.intro}</p>
          </div>
          <article className="oss-console reveal">
            <div className="oss-console-top">
              <div className="oss-project-brand"><span><GitPullRequest size={22} /></span><div><small>{t.openSource.category}</small><h3>{t.openSource.project}</h3></div></div>
              <span className="oss-status"><i />{t.openSource.status}</span>
            </div>
            <div className="oss-pr-title">
              <span className="micro-label">PULL REQUEST #6368</span>
              <h4>{t.openSource.prTitle}</h4>
            </div>
            <div className="oss-problem"><span className="fact-label"><span>!</span> {t.openSource.issueLabel}</span><p>{t.openSource.issueText}</p></div>
            <div className="oss-before-after">
              <div><span className="fact-label">{t.openSource.beforeTitle}</span><p>{t.openSource.beforeText}</p></div>
              <div><span className="fact-label">{t.openSource.afterTitle}</span><p>{t.openSource.afterText}</p></div>
            </div>
            <div className="oss-console-bottom">
              <span><Check size={15} /> {t.openSource.verification}</span>
              <span>{t.openSource.caveat}</span>
              <div className="oss-actions">
                <a href={t.openSource.issueLink} target="_blank" rel="noreferrer">{isArabic ? 'عرض المشكلة' : 'View issue'}<ExternalLink size={13} /></a>
                <a className="action-primary action-compact" href={t.openSource.prLink} target="_blank" rel="noreferrer">{t.openSource.cta}<ArrowUpRight size={15} /></a>
              </div>
            </div>
          </article>
        </section>

        <section className="skills-section section-wrap reveal" id="skills">
          <div className="section-kicker">
            <span className="kicker-index">04</span>
            <span>{isArabic ? 'مجموعة الأدوات' : 'TECH STACK'}</span>
            <span className="kicker-rule" />
            <span className="kicker-muted">{isArabic ? 'تقنيات أستخدمها' : 'TOOLS I WORK WITH'}</span>
          </div>
          <div className="section-title-row">
            <div><span className="micro-label">{t.skills.index}</span><h2>{t.skills.title}</h2></div>
            <p>{t.skills.intro}</p>
          </div>
          <div className="skills-matrix">
            {t.skills.groups.map((group, index) => (
              <article className="skill-module" key={group.title}>
                <div className="skill-module-top"><span>MODULE 0{index + 1}</span><Layers3 size={17} /></div>
                <h3>{group.title}</h3>
                <div className="tech-chips">{group.items.map((item) => <span key={item} data-tech={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
          <p className="cloud-note"><Server size={15} />{t.skills.cloud}</p>
        </section>

        <section className="about-section section-wrap" id="about" data-spy>
          <div className="section-kicker reveal">
            <span className="kicker-index">05</span>
            <span>{isArabic ? 'من خلف الأنظمة' : 'THE PERSON BEHIND THE SYSTEMS'}</span>
            <span className="kicker-rule" />
            <span className="kicker-muted">A LITTLE ABOUT ME</span>
          </div>
          <div className="about-console reveal">
            <div className="about-monogram"><span>WA</span><i>.</i><div className="monogram-orbit" /><small>{isArabic ? 'من الفكرة إلى التنفيذ' : 'FROM IDEA TO IMPLEMENTATION'}</small></div>
            <div className="about-copy">
              <span className="micro-label">{t.about.index}</span>
              <h2>{t.about.title}</h2>
              <p className="about-lead">{t.about.lead}</p>
              <p>{t.about.detail}</p>
              <p>{t.about.close}</p>
              <div className="about-tags">{t.about.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
          </div>
        </section>

        <section className="services-section section-wrap" id="services" data-spy>
          <div className="section-kicker reveal">
            <span className="kicker-index">06</span>
            <span>{isArabic ? 'مجالات المساعدة' : 'HOW I CAN HELP'}</span>
            <span className="kicker-rule" />
            <span className="kicker-muted">FOCUSED ENGINEERING</span>
          </div>
          <div className="section-title-row reveal">
            <div><span className="micro-label">{t.services.index}</span><h2>{t.services.title}</h2></div>
            <p>{t.services.intro}</p>
          </div>
          <div className="services-grid">
            {t.services.items.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <article className="service-module reveal" key={service.title}>
                  <div className="service-module-top"><span>0{index + 1}</span><Icon size={21} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <ArrowUpRight className="service-module-arrow" size={18} />
                </article>
              );
            })}
          </div>
          <p className="service-note reveal"><MessageCircle size={16} />{t.services.note}</p>
        </section>

        <section className="contact-section section-wrap" id="contact" data-spy>
          <div className="section-kicker reveal">
            <span className="kicker-index">07</span>
            <span>{isArabic ? 'ابدأ محادثة' : 'START A CONVERSATION'}</span>
            <span className="kicker-rule" />
            <span className="kicker-muted">OPEN CHANNEL</span>
          </div>
          <div className="contact-grid">
            <div className="contact-copy reveal">
              <span className="micro-label">{t.contact.index}</span>
              <h2>{t.contact.title}</h2>
              <p>{t.contact.intro}</p>
              <div className="contact-channel">
                <span>{t.contact.emailTitle}</span>
                <a href={'mailto:' + emailAddress + '?subject=' + encodeURIComponent(isArabic ? 'رسالة جديدة من الموقع الشخصي' : 'Hello Waleed')}>
                  <Mail size={17} />{emailAddress}<ArrowUpRight size={15} />
                </a>
                <small>{t.contact.emailText}</small>
              </div>
              <div className="social-links">
                <a href={githubUrl} target="_blank" rel="noreferrer"><Code2 size={16} />{t.misc.github}<ExternalLink size={13} /></a>
                <a href="https://github.com/vendurehq/vendure/pull/6368" target="_blank" rel="noreferrer"><GitPullRequest size={16} />{isArabic ? 'مساهمتي في Vendure' : 'Vendure contribution'}<ExternalLink size={13} /></a>
              </div>
            </div>

            <form className="contact-form reveal" onSubmit={submitContact}>
              <div className="form-heading"><span><Terminal size={16} /></span><div><span className="micro-label">NEW MESSAGE</span><h3>{t.contact.formTitle}</h3></div></div>
              <div className="form-row">
                <label><span>{t.contact.name}</span><input autoComplete="name" name="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label>
                <label><span>{t.contact.email}</span><input autoComplete="email" name="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label>
              </div>
              <label><span>{t.contact.topic}</span><select name="topic" value={form.topic} onChange={(event) => setForm({ ...form, topic: event.target.value })} required>
                <option value="" disabled>{isArabic ? 'اختر نوع الطلب' : 'Select a topic'}</option>
                {t.contact.topicOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select></label>
              <label><span>{t.contact.details}</span><textarea name="details" rows={5} value={form.details} onChange={(event) => setForm({ ...form, details: event.target.value })} placeholder={t.contact.placeholder} required /></label>
              <button className="action-primary form-submit" type="submit">{t.contact.send}<ArrowUpRight size={16} /></button>
              {contactStatus === 'opened' && <p className="form-feedback" role="status">{t.contact.opened}</p>}
              <p className="form-note"><FileText size={14} />{t.contact.formNote}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand-lockup" href="#top">
            <span className="brand-emblem">W<span>.</span></span>
            <span className="brand-identity"><strong>WALEED ALODINY</strong><small>BACKEND ENGINEER <i /> SYSTEM BUILDER</small></span>
          </a>
          <span className="footer-message">{t.contact.footerNote}</span>
          <a className="footer-top" href="#top">{t.misc.top}<ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-meta"><span>© {new Date().getFullYear()} Waleed Khaled Alodiny</span><span>DESIGNED TO BUILD · ENGINEERED TO LAST</span><span>YEMEN / WORLDWIDE</span></div>
      </footer>

      <aside className="side-rail" aria-label={isArabic ? 'اختصارات التنقل' : 'Quick navigation'}>
        {[{ href: '#top', label: 'Home', Icon: Home }, { href: '#work', label: 'Work', Icon: BriefcaseBusiness }, { href: '#experience', label: 'Experience', Icon: GraduationCap }, { href: '#open-source', label: 'Open source', Icon: GitPullRequest }, { href: '#skills', label: 'Skills', Icon: Layers3 }, { href: '#contact', label: 'Contact', Icon: Mail }].map(({ href, label, Icon }) => (
          <a className={activeSection === href.slice(1) ? 'rail-link is-active' : 'rail-link'} href={href} key={href} aria-label={label} title={label}>
            <Icon size={17} />
          </a>
        ))}
        <span className="rail-divider" />
        <span className="rail-caption">WA / 26</span>
      </aside>
    </div>
  );
}


export default App;

import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown, ArrowUpRight, Code2, Database, Download, ExternalLink,
  FileText, Gauge, GitPullRequest, Layers3, Mail, Menu,
  MessageCircle, Network, Server, ShieldCheck, Workflow, X, Check,
} from 'lucide-react';

type Language = 'en' | 'ar';

const copy = {
  en: {
    nav: [{label:'About',href:'#about'},{label:'Work',href:'#work'},{label:'Experience',href:'#experience'},{label:'Open source',href:'#open-source'},{label:'Services',href:'#services'},{label:'Contact',href:'#contact'}],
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
      index:'05 / START A CONVERSATION',title:'What are you building or trying to fix?',
      intro:'Tell me what you are working on, what is getting in the way, and what a good outcome would look like. A short brief is enough to start.',
      emailTitle:'Prefer email?',emailText:'Send the details directly and include any useful links or constraints.',
      formTitle:'Give me a little context.',name:'Your name',email:'Your email',topic:'What do you need help with?',
      topicOptions:['Backend feature or API','Performance issue','Authentication or security','Background jobs or integrations','Technical discussion / project scoping','Something else'],
      details:'Tell me about the project or problem',placeholder:'What are you building? What is not working as expected? What result are you aiming for?',
      send:'Send message',sending:'Sending your message…',sent:'Message sent. Thanks — I’ll reply by email.',fallback:'Automatic delivery failed. Your email app should open with the message ready to send.',formNote:'Your message is sent to my inbox. If automatic delivery fails, your email app opens with all fields filled.',
      footerNote:'Built with care. Kept intentionally focused.',
    },
    misc:{github:'GitHub profile',email:'Email',loading:'Opening CV release…',downloadError:'The CV release link still needs to be connected. Send me the public release URL and I’ll wire it up.',top:'Back to top'},
  },
  ar:{
    nav:[{label:'من أنا',href:'#about'},{label:'أعمالي',href:'#work'},{label:'خبرتي',href:'#experience'},{label:'مساهمات مفتوحة',href:'#open-source'},{label:'الخدمات',href:'#services'},{label:'تواصل',href:'#contact'}],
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
        {title:'الخلفية وواجهات API',items:['C#','ASP.NET Core','Node.js','TypeScript','Express','REST APIs','Swagger / OpenAPI']},
        {title:'البيانات والرسائل',items:['PostgreSQL','Redis','MongoDB','EF Core','Prisma','RabbitMQ','Hangfire']},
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
      emailTitle:'تفضّل تكتب لي على الإيميل؟',emailText:'تقدر تراسلني مباشرة وترفق أي روابط أو تفاصيل تساعدني أفهم طلبك.',
      formTitle:'علّمني أكثر عن فكرتك.',name:'اسمك',email:'إيميلك',topic:'وش تحتاج مساعدة فيه؟',
      topicOptions:['تطوير Backend أو API','مشكلة في الأداء','المصادقة أو الحماية','مهام بالخلفية أو ربط خدمات','مناقشة تقنية أو تحديد نطاق مشروع','شيء ثاني'],
      details:'قول لي عن المشروع أو المشكلة',placeholder:'وش تشتغل عليه؟ وإيش المشكلة اللي تواجهك؟ وإيش النتيجة اللي تتمنى توصل لها؟',
      send:'إرسال الرسالة',sending:'جاري إرسال الرسالة…',sent:'وصلت رسالتك، شكرًا لك! برد عليك على الإيميل.',fallback:'تعذّر الإرسال التلقائي. فتحنا لك تطبيق البريد برسالة جاهزة؛ اضغط إرسال هناك.',
      formNote:'رسالتك بتنرسل لبريدي مباشرة. وإذا تعذّر الإرسال التلقائي، بيفتح لك تطبيق البريد ومعه كل التفاصيل.',
      footerNote:'مبني بعناية، ومركز على اللي يهم.',
    },
    misc:{github:'حساب GitHub',email:'الإيميل',loading:'جارٍ فتح رابط الـCV…',downloadError:'رابط تحميل الـCV يحتاج إعداد. أرسل لي رابط الـRelease العام وأربطه لك.',top:'ارجع للأعلى'},
  },
} as const;

const serviceIcons = [Code2, ShieldCheck, Workflow, Gauge];
const serviceNumbers = ['01','02','03','04'];
const emailAddress = 'eng.waleed.alodiny@gmail.com';
const githubUrl = 'https://github.com/EngWaleed999';
const cvReleaseUrl = import.meta.env.VITE_CV_RELEASE_URL?.trim() ?? '';

function App() {
  const [language,setLanguage] = useState<Language>('en');
  const [menuOpen,setMenuOpen] = useState(false);
  const [cvError,setCvError] = useState(false);
  const [form,setForm] = useState({name:'',email:'',topic:'',details:''});
  const [contactStatus,setContactStatus] = useState<'idle'|'sending'|'sent'|'fallback'>('idle');
  const t = copy[language];
  const isArabic = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  }, [language, isArabic]);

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

  const submitContact = async (event:FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus('sending');
    const subject = isArabic ? 'رسالة جديدة من الموقع الشخصي' : 'New portfolio enquiry';
    const payload = new FormData();
    payload.append('name',form.name);
    payload.append('email',form.email);
    payload.append('topic',form.topic);
    payload.append('message',form.details);
    payload.append('_subject',subject);
    payload.append('_replyto',form.email);
    payload.append('_template','table');
    payload.append('_url',window.location.href);
    try {
      const response = await fetch('https://formsubmit.co/ajax/'+emailAddress,{
        method:'POST',
        headers:{Accept:'application/json'},
        body:payload,
      });
      const result = await response.json() as {success?:boolean|string;message?:string};
      if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error(result.message || 'Form delivery failed');
      }
      setContactStatus('sent');
      setForm({name:'',email:'',topic:'',details:''});
    } catch {
      const fallbackSubject = isArabic ? 'رسالة من الموقع الشخصي' : 'Portfolio enquiry';
      const body = ['Name: '+form.name,'Email: '+form.email,'Topic: '+form.topic,'',form.details].join('\n');
      window.location.href = 'mailto:'+emailAddress+'?subject='+encodeURIComponent(fallbackSubject)+'&body='+encodeURIComponent(body);
      setContactStatus('fallback');
    }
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
                <button className="button button-quiet" type="button" onClick={downloadCv}><Download size={17}/>{t.hero.secondary}</button>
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

        <section className="section-pad about-section" id="about">
          <div className="container">
            <article className="about-card">
              <div className="about-mark">
                <span className="section-index">{t.about.index}</span>
                <div className="about-initials">WA<span>.</span></div>
                <span className="about-side-note">{isArabic?'من الفكرة إلى التنفيذ':'FROM IDEA TO IMPLEMENTATION'}</span>
              </div>
              <div className="about-copy">
                <h2>{t.about.title}</h2>
                <p className="about-lead">{t.about.lead}</p>
                <p>{t.about.detail}</p>
                <p>{t.about.close}</p>
                <div className="about-tags">{t.about.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          </div>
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
              <button className="button button-primary form-submit" type="submit" disabled={contactStatus==='sending'}>{contactStatus==='sending'?t.contact.sending:t.contact.send}<ArrowUpRight size={17}/></button>
              {contactStatus!=='idle' && <p className={'form-feedback '+contactStatus} role="status">{t.contact[contactStatus]}</p>}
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

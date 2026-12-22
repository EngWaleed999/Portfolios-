export type Language = 'en' | 'ar';

export type ProjectIconKey = 'perf' | 'worker' | 'auth' | 'byan';

export interface ProjectTheme {
  accent: string;
  secondary: string;
  glow: string;
  radial: string;
  cardBg: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  period: string;
  tag: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  stack: string[];
  highlight: string;
  codeLabel: string;
  iconKey: ProjectIconKey;
  iconImage?: string;
  theme: ProjectTheme;
  link?: string;
  linkLabel?: string;
}

export interface NavEntry {
  label: string;
  href: string;
}

export interface ExperienceItem {
  date: string;
  kind: string;
  title: string;
  organization: string;
  description: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ServiceItem {
  title: string;
  text: string;
}

export interface PortfolioLocale {
  nav: NavEntry[];
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    primary: string;
    secondary: string;
    availability: string;
    note: string;
    visualLabel: string;
    visualCaption: string;
  };
  about: {
    index: string;
    title: string;
    lead: string;
    detail: string;
    close: string;
    tags: string[];
  };
  work: {
    index: string;
    title: string;
    intro: string;
    challenge: string;
    approach: string;
    outcome: string;
    projects: ProjectItem[];
  };
  metrics: {
    label: string;
    title: string;
    note: string;
    items: MetricItem[];
  };
  openSource: {
    index: string;
    title: string;
    intro: string;
    project: string;
    category: string;
    prTitle: string;
    status: string;
    issueLabel: string;
    issueText: string;
    beforeTitle: string;
    beforeText: string;
    afterTitle: string;
    afterText: string;
    verification: string;
    caveat: string;
    prLink: string;
    issueLink: string;
    cta: string;
  };
  experience: {
    index: string;
    title: string;
    intro: string;
    items: ExperienceItem[];
  };
  skills: {
    index: string;
    title: string;
    intro: string;
    groups: SkillGroup[];
    cloud: string;
  };
  services: {
    index: string;
    title: string;
    intro: string;
    items: ServiceItem[];
    note: string;
  };
  contact: {
    index: string;
    title: string;
    intro: string;
    emailTitle: string;
    emailText: string;
    formTitle: string;
    name: string;
    email: string;
    topic: string;
    topicOptions: string[];
    details: string;
    placeholder: string;
    send: string;
    opened: string;
    formNote: string;
    footerNote: string;
  };
  misc: {
    github: string;
    email: string;
    loading: string;
    downloadError: string;
    top: string;
  };
}

export const EMAIL_ADDRESS = 'eng.waleed.alodiny@gmail.com';
export const GITHUB_URL = 'https://github.com/EngWaleed999';
export const CV_RELEASE_URL =
  import.meta.env.VITE_CV_RELEASE_URL?.trim() ||
  'https://github.com/EngWaleed999/Portfolios-/releases/latest/download/waleed_Alodiny_Backend_v3.pdf';

const projectThemes: Record<ProjectIconKey, ProjectTheme> = {
  perf: {
    accent: '#4895ff',
    secondary: '#55e4ef',
    glow: 'rgba(56, 136, 255, 0.34)',
    radial: 'radial-gradient(ellipse at 72% 18%, rgba(45, 118, 246, 0.28), transparent 48%)',
    cardBg: 'linear-gradient(145deg, #163e72 0%, #0d2242 52%, #081225 100%)',
  },
  worker: {
    accent: '#3ad7d8',
    secondary: '#64e1ac',
    glow: 'rgba(58, 215, 216, 0.32)',
    radial: 'radial-gradient(ellipse at 74% 18%, rgba(34, 186, 194, 0.24), transparent 48%)',
    cardBg: 'linear-gradient(145deg, #13515f 0%, #0c313f 52%, #071625 100%)',
  },
  auth: {
    accent: '#8a7cff',
    secondary: '#55e4ef',
    glow: 'rgba(138, 124, 255, 0.34)',
    radial: 'radial-gradient(ellipse at 72% 18%, rgba(124, 108, 245, 0.26), transparent 48%)',
    cardBg: 'linear-gradient(145deg, #35316a 0%, #1d1e46 52%, #0b0e24 100%)',
  },
  byan: {
    accent: '#47d6a6',
    secondary: '#55e4ef',
    glow: 'rgba(71, 214, 166, 0.32)',
    radial: 'radial-gradient(ellipse at 72% 18%, rgba(56, 184, 140, 0.24), transparent 48%)',
    cardBg: 'linear-gradient(145deg, #185848 0%, #0e3830 52%, #071b1c 100%)',
  },
};

export const portfolioContent: Record<Language, PortfolioLocale> = {
  en: {
    nav: [
      { label: 'Home', href: '#top' },
      { label: 'About', href: '#about' },
      { label: 'Projects', href: '#work' },
      { label: 'Open Source', href: '#open-source' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
    ],
    hero: {
      eyebrow: 'BACKEND ENGINEERING · PRACTICAL PROBLEM SOLVING',
      titleStart: 'I build backend systems',
      titleAccent: 'built for real product problems.',
      description:
        'I work on APIs, authentication, background processing, and performance — starting with the problem, then choosing the technology that fits.',
      primary: 'Explore selected work',
      secondary: 'Download CV',
      availability: 'Open to backend roles and focused development work',
      note: 'Good software is not just shipped. It stays understandable, secure, and dependable.',
      visualLabel: 'Featured system showcase',
      visualCaption: 'Interactive project spotlight',
    },
    about: {
      index: '01 / THE PERSON BEHIND THE SYSTEMS',
      title: 'Hi, I’m Waleed.',
      lead: 'I’m focused on backend engineering and enjoy turning real product needs into dependable systems.',
      detail:
        'I’ve worked on projects during professional training and client engagements, alongside independent builds in authentication, session management, background processing, and performance work. I also follow applied AI and explore where it can make products and everyday workflows more useful.',
      close:
        'If you’re building something or dealing with a backend problem, tell me about it. We can work out a practical next step.',
      tags: ['Backend APIs', 'Authentication', 'Background jobs', 'Performance', 'Applied AI'],
    },
    work: {
      index: '02 / SELECTED WORK',
      title: 'Systems built around real problems.',
      intro:
        'A closer look at the problem, the engineering choices, and the result — without pretending every project is a giant platform.',
      challenge: 'THE PROBLEM',
      approach: 'THE APPROACH',
      outcome: 'THE RESULT',
      projects: [
        {
          id: 'pos-performance',
          number: '01',
          period: 'OCT 2026',
          tag: 'PRIVATE PROJECT · NDA',
          title: 'POS backend performance',
          summary:
            'Improving response times and reducing database pressure across a supermarket point-of-sale backend.',
          challenge:
            'Authorization checks and frequently used API paths were doing more database work than necessary, affecting latency and resource usage.',
          approach:
            'Introduced Redis caching and SQL indexing, kept the application organized with Clean Architecture and CQRS, and added graceful cache fallback alongside RabbitMQ-based asynchronous processing.',
          outcome:
            'Load tests recorded a 95% latency reduction, 17–18 ms median responses, 2× throughput across 46K+ requests, 99% fewer authorization queries, and 70% lower PostgreSQL CPU per request.',
          stack: ['C#', 'ASP.NET Core', 'PostgreSQL', 'Redis', 'Keycloak', 'Hangfire', 'RabbitMQ', 'Docker'],
          highlight: '95% lower latency',
          codeLabel: 'PERF / 95%',
          iconKey: 'perf',
          theme: projectThemes.perf,
        },
        {
          id: 'media-processing',
          number: '02',
          period: 'AUG–SEP 2026',
          tag: 'KITSYS · TRAINING PROJECT',
          title: 'Media processing service',
          summary: 'A backend service that turns external media URLs into trackable background jobs.',
          challenge:
            'Long-running downloads needed durable job state, controlled retries, failure recovery, and protection against concurrent requests processing the same resource.',
          approach:
            'Built with ASP.NET Core and Clean Architecture. Hangfire handled background execution and retries; PostgreSQL persisted job state; Redis distributed locks protected critical sections; external process input was handled safely.',
          outcome:
            'Heavy work moved out of request handling, job execution became recoverable, and concurrent processing was coordinated instead of racing.',
          stack: ['C#', 'ASP.NET Core', 'Hangfire', 'PostgreSQL', 'EF Core', 'Redis', 'Docker', 'xUnit'],
          highlight: 'Reliable background jobs',
          codeLabel: 'WORKER / JOB',
          iconKey: 'worker',
          theme: projectThemes.worker,
        },
        {
          id: 'auth-service',
          number: '03',
          period: 'INDEPENDENT BUILD',
          tag: 'NODE.JS · TYPESCRIPT',
          title: 'Authentication & session service',
          summary: 'A standalone identity service focused on session security for distributed applications.',
          challenge:
            'A session must be revocable, refreshable, and resistant to token replay — without adding a database round-trip to every authenticated request.',
          approach:
            'Implemented cookie-based JWT sessions, refresh-token rotation and reuse detection, Redis-backed token-version caching, email OTP expiry, RBAC, and double-submit CSRF protection.',
          outcome:
            'A clear authentication boundary with immediate session invalidation, replay detection, and security controls that can be reused by multiple services.',
          stack: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'NGINX', 'Zod'],
          highlight: 'Session security by design',
          codeLabel: 'AUTH / JWT',
          iconKey: 'auth',
          theme: projectThemes.auth,
          link: 'https://github.com/EngWaleed999/remote-compute-platform',
          linkLabel: 'View repository',
        },
        {
          id: 'byan-quran',
          number: '04',
          period: '2026 · CLIENT PROJECT',
          tag: 'MOBILE PRODUCT · BYAN',
          title: 'Byan Quran app',
          summary:
            'A mobile reading and learning experience shaped around a real user need: making Quran recitation and revision easier to follow.',
          challenge:
            'The original need was simple and human: a learner who struggled to read accurately needed a calmer way to listen, repeat, understand, and keep track of progress.',
          approach:
            'Built a React Native and Expo app with Quran reading, recitation playback, listen-and-repeat flows, Al-Saadi tafsir, tajweed guidance, separate memorization / reading / revision bookmarks, search, reading themes, khatma tracking, and daily adhkar.',
          outcome:
            'Turned the learning need into a multi-feature mobile product, with focused tools for recitation practice, understanding, and personal reading routines. No usage or adoption figures are claimed.',
          stack: ['React Native', 'Expo', 'TypeScript', 'Audio', 'Offline Storage'],
          highlight: 'Client mobile application',
          codeLabel: 'BYAN / MOBILE',
          iconKey: 'byan',
          iconImage: '/byan-icon.png',
          theme: projectThemes.byan,
          link: 'https://expo.dev/artifacts/eas/tuczd62sUYigMEuCe3Sx2_yVr4AVcwpMP3XW1jF-zxM.apk',
          linkLabel: 'Download Android app',
        },
      ],
    },
    metrics: {
      label: 'MEASURED ENGINEERING OUTCOMES',
      title: 'The numbers behind the work.',
      note: 'POS figures are from the load-testing results stated in my CV. They are project measurements, not production SLAs.',
      items: [
        { value: '95%', label: 'lower API latency' },
        { value: '17–18 ms', label: 'median response time' },
        { value: '2×', label: 'throughput under load' },
        { value: '46K+', label: 'sustained load-test requests' },
        { value: '70%', label: 'lower PostgreSQL CPU per request' },
        { value: '99%', label: 'fewer authorization DB queries' },
      ],
    },
    openSource: {
      index: '03 / OPEN SOURCE',
      title: 'Contributing where real systems live.',
      intro:
        'I value contributions that improve how a system behaves for its users and maintainers — especially when the fix needs careful reasoning, not just more code.',
      project: 'Vendure',
      category: 'Telemetry plugin',
      prTitle: 'Respect custom instrumentations in getSdkConfiguration',
      status: 'OPEN · NOT MERGED',
      issueLabel: 'Reported issue',
      issueText:
        'Default OpenTelemetry instrumentation instances were still being constructed even when a caller supplied custom instrumentations. Their constructor side effects could override the caller’s configuration.',
      beforeTitle: 'BEFORE',
      beforeText:
        'Custom GraphQL instrumentation options could be silently ignored. The related issue reported around 9,000 spans in a single Admin API request in one production case.',
      afterTitle: 'AFTER THE CHANGE',
      afterText:
        'Default instrumentations are created only when no custom list is provided. A regression test checks that the default HttpInstrumentation constructor is not called when custom instrumentations are supplied.',
      verification: 'PR description reports 2 test files and 3 tests passing with bun run test.',
      caveat: 'The PR is currently open. No post-fix production span measurement is claimed.',
      prLink: 'https://github.com/vendurehq/vendure/pull/6368',
      issueLink: 'https://github.com/vendurehq/vendure/issues/6363',
      cta: 'Read the pull request',
    },
    experience: {
      index: '04 / EXPERIENCE & EDUCATION',
      title: 'The path behind the systems.',
      intro: 'A concise timeline of the work, training, and education that shaped my backend engineering practice.',
      items: [
        {
          date: 'OCT 2026',
          kind: 'BACKEND ENGINEERING',
          title: 'POS system · Performance & reliability',
          organization: 'Confidential project (NDA)',
          description:
            'Worked on API performance, authorization efficiency, caching, database indexing, and asynchronous processing for a supermarket POS backend.',
        },
        {
          date: 'MAY–SEP 2026',
          kind: 'PROFESSIONAL TRAINING',
          title: 'Backend Developer Trainee',
          organization: 'KitSys Information Technology',
          description:
            'Built a media-processing backend service with ASP.NET Core, PostgreSQL, Hangfire, and Redis. The service work was carried out during the training period, mainly in August–September.',
        },
        {
          date: 'MAY 2026',
          kind: 'EDUCATION',
          title: 'B.Sc. in Information Technology',
          organization: 'Yemeni University',
          description:
            'Graduation project: Sahatek — a Flutter application for managing healthcare sessions and diagnosis records.',
        },
      ],
    },
    skills: {
      index: '05 / TOOLBOX',
      title: 'Tools I work with.',
      intro: 'A practical toolkit for shipping and maintaining backend features. Familiarity levels vary by technology.',
      groups: [
        {
          title: 'Backend & APIs',
          items: ['C#', 'ASP.NET Core', 'Node.js', 'JavaScript', 'TypeScript', 'Express', 'NestJS', 'REST APIs', 'Swagger / OpenAPI'],
        },
        {
          title: 'Data & messaging',
          items: ['PostgreSQL', 'Redis', 'MongoDB', 'EF Core', 'Prisma', 'RabbitMQ', 'Message Brokers', 'Outbox Pattern', 'Saga Pattern', 'Hangfire', 'Background Jobs'],
        },
        {
          title: 'Security & reliability',
          items: ['JWT', 'Keycloak', 'RBAC', 'CSRF', 'Rate limiting', 'Distributed locking', 'Zod'],
        },
        {
          title: 'Testing & delivery',
          items: ['xUnit', 'Moq', 'k6', 'Docker', 'NGINX', 'Linux', 'Git', 'Serilog', 'Grafana', 'Jaeger'],
        },
      ],
      cloud: 'AWS · Familiar with',
    },
    services: {
      index: '06 / HOW I CAN HELP',
      title: 'Useful backend work, clearly scoped.',
      intro:
        'I focus on concrete engineering tasks and product features — not oversized promises or vague “digital transformation” packages.',
      items: [
        {
          title: 'Backend APIs & features',
          text: 'Build or extend REST endpoints, business workflows, and service boundaries.',
        },
        {
          title: 'Authentication & access',
          text: 'JWT sessions, roles and permissions, secure cookies, and identity-provider integration.',
        },
        {
          title: 'Background processing',
          text: 'Move long-running work into jobs and queues with retries, timeouts, and failure handling.',
        },
        {
          title: 'Performance & reliability',
          text: 'Investigate slow endpoints, unnecessary queries, caching strategy, and concurrency issues.',
        },
      ],
      note: 'Not sure which category fits? Describe the problem first. We can define a sensible scope together.',
    },
    contact: {
      index: '07 / START A CONVERSATION',
      title: 'What are you building or trying to fix?',
      intro:
        'Tell me what you are working on, what is getting in the way, and what a good outcome would look like. A short brief is enough to start.',
      emailTitle: 'Prefer email?',
      emailText: 'This link opens your default email app with my address ready as the recipient.',
      formTitle: 'Give me a little context.',
      name: 'Your name',
      email: 'Your email',
      topic: 'What do you need help with?',
      topicOptions: [
        'Backend feature or API',
        'Performance issue',
        'Authentication or security',
        'Background jobs or integrations',
        'Technical discussion / project scoping',
        'Something else',
      ],
      details: 'Tell me about the project or problem',
      placeholder: 'What are you building? What is not working as expected? What result are you aiming for?',
      send: 'Open email draft',
      opened: 'Your email draft is ready. Review it and press Send in your email app.',
      formNote:
        'Your default email app opens with the recipient, subject, and message filled in. Review the draft and send when ready.',
      footerNote: 'Built with care. Kept intentionally focused.',
    },
    misc: {
      github: 'GitHub profile',
      email: 'Email',
      loading: 'Opening CV release…',
      downloadError: 'The CV download is temporarily unavailable. Please contact me by email.',
      top: 'Back to top',
    },
  },
  ar: {
    nav: [
      { label: 'الرئيسية', href: '#top' },
      { label: 'من أنا', href: '#about' },
      { label: 'المشاريع', href: '#work' },
      { label: 'Open Source', href: '#open-source' },
      { label: 'الخبرات', href: '#experience' },
      { label: 'المهارات', href: '#skills' },
    ],
    hero: {
      eyebrow: 'Backend · حلول عملية لمشاكل حقيقية',
      titleStart: 'أبني أنظمة Backend',
      titleAccent: 'تخدم الناس وتتحمل الشغل.',
      description:
        'أشتغل على APIs والمصادقة والمهام اللي تشتغل بالخلفية وتحسين أداء الأنظمة. أبدأ بفهم المشكلة، وبعدها أختار التقنية اللي تخدم الحل.',
      primary: 'شوف شغلي',
      secondary: 'حمّل الـCV',
      availability: 'متاح لفرص Backend ومشاريع تطوير محددة',
      note: 'مو كفاية إن النظام يشتغل؛ المهم يكون آمن وواضح وسهل تطويره.',
      visualLabel: 'معرض المشروع المختار',
      visualCaption: 'استعراض تفاعلي للمشاريع',
    },
    about: {
      index: '01 / نبذة عني',
      title: 'هلا، أنا وليد.',
      lead: 'مهتم جدًا بمجال Backend، وأحب أبني أنظمة تحل مشاكل فعلية وتكون واضحة وسهلة التطوير.',
      detail:
        'اشتغلت على مشاريع خلال تدريبي ومع عملاء، وبنيت مشاريع مستقلة في المصادقة وإدارة الجلسات ومعالجة المهام وتحسين الأداء. وبرضه أتابع مجال الذكاء الاصطناعي وأجرب كيف ممكن يخدم المنتجات والشغل اليومي.',
      close: 'عندك فكرة أو نظام يحتاج تطوير؟ اكتب لي وش تحتاج، ونشوف كيف نقدر نحولها لخطوة عملية.',
      tags: ['Backend APIs', 'المصادقة', 'المهام الخلفية', 'تحسين الأداء', 'تطبيقات AI'],
    },
    work: {
      index: '02 / أعمال مختارة',
      title: 'مشاريع اشتغلت عليها عشان تحل مشاكل فعلية.',
      intro: 'بتشوف هنا المشكلة، وليش اخترت الحل، وإيش كانت النتيجة — بدون مبالغة.',
      challenge: 'وش كانت المشكلة؟',
      approach: 'كيف تعاملت معها؟',
      outcome: 'وش كانت النتيجة؟',
      projects: [
        {
          id: 'pos-performance',
          number: '01',
          period: 'أكتوبر 2026',
          tag: 'مشروع خاص · NDA',
          title: 'تحسين أداء Backend لنظام POS',
          summary:
            'اشتغلت على تقليل وقت استجابة الـAPI وتخفيف الضغط على قاعدة البيانات في نظام نقاط بيع لسوبرماركت.',
          challenge:
            'بعض طلبات API وفحوصات الصلاحيات كانت ترجع لقاعدة البيانات أكثر من اللازم، وهذا كان يرفع وقت الاستجابة ويستهلك موارد زيادة.',
          approach:
            'استخدمت Redis للكاش، وحسّنت SQL indexes، ونظّمت الكود بـ Clean Architecture وCQRS. كمان أضفت fallback للكاش ومعالجة غير متزامنة عبر RabbitMQ.',
          outcome:
            'في اختبارات الضغط، نزل وقت الاستجابة 95%، ووصل الـMedian إلى 17–18ms، وتضاعف معدل المعالجة عبر أكثر من 46 ألف طلب. وانخفضت استعلامات الصلاحيات 99% واستهلاك PostgreSQL لكل طلب 70%.',
          stack: ['C#', 'ASP.NET Core', 'PostgreSQL', 'Redis', 'Keycloak', 'Hangfire', 'RabbitMQ', 'Docker'],
          highlight: 'انخفاض 95% في زمن الاستجابة',
          codeLabel: 'PERF / 95%',
          iconKey: 'perf',
          theme: projectThemes.perf,
        },
        {
          id: 'media-processing',
          number: '02',
          period: 'أغسطس–سبتمبر 2026',
          tag: 'KitSys · مشروع خاص · NDA',
          title: 'خدمة معالجة الوسائط',
          summary: 'خدمة Backend تستقبل روابط وسائط وتحولها إلى مهام بالخلفية تقدر تتابع حالتها.',
          challenge:
            'تنزيل الوسائط يأخذ وقت، وما ينفع نخلي طلب المستخدم ينتظر. احتجنا نحفظ حالة كل مهمة، ونعيد المحاولة عند الفشل، وننظم الطلبات المتزامنة.',
          approach:
            'بنيت الخدمة بـ ASP.NET Core وClean Architecture. استخدمت Hangfire لتشغيل المهام وإعادة المحاولة، وPostgreSQL لحفظ حالتها، وRedis distributed locks لتنظيم الوصول للموارد، مع تشغيل الأوامر الخارجية بطريقة آمنة.',
          outcome:
            'صار تنزيل ومعالجة الوسائط يشتغل بالخلفية بدل ما يعلّق طلب المستخدم، وصارت حالة المهام محفوظة وقابلة للاستعادة، والطلبات المتزامنة تتنظم بدل ما تتعارض.',
          stack: ['C#', 'ASP.NET Core', 'Hangfire', 'PostgreSQL', 'EF Core', 'Redis', 'Docker', 'xUnit'],
          highlight: 'معالجة خلفية قابلة للاستعادة',
          codeLabel: 'WORKER / JOB',
          iconKey: 'worker',
          theme: projectThemes.worker,
        },
        {
          id: 'auth-service',
          number: '03',
          period: 'مشروع مستقل',
          tag: 'NODE.JS · TYPESCRIPT',
          title: 'خدمة المصادقة وإدارة الجلسات',
          summary: 'خدمة مستقلة لتسجيل الدخول وإدارة الجلسات، مع تركيز خاص على الأمان في التطبيقات الموزعة.',
          challenge:
            'الجلسة لازم تقدر تلغيها وتجددها، وتكتشف لو أحد حاول يستخدم Refresh Token مسروق مرة ثانية، بدون ما نرجع لقاعدة البيانات في كل طلب.',
          approach:
            'طبقت JWT عبر Cookies، وRefresh Token Rotation مع كشف إعادة الاستخدام، وخزنت Token Version في Redis، وأضفت OTP وRBAC وحماية CSRF.',
          outcome:
            'صار عندنا Auth boundary واضح، نقدر من خلاله نلغي الجلسات بسرعة ونكتشف إعادة استخدام الرموز، ونشارك نفس ضوابط الأمان بين الخدمات.',
          stack: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'NGINX', 'Zod'],
          highlight: 'أمان الجلسات من التصميم',
          codeLabel: 'AUTH / JWT',
          iconKey: 'auth',
          theme: projectThemes.auth,
          link: 'https://github.com/EngWaleed999/remote-compute-platform',
          linkLabel: 'عرض المستودع',
        },
        {
          id: 'byan-quran',
          number: '04',
          period: '2026 · مشروع عميل',
          tag: 'تطبيق جوال · بيان',
          title: 'تطبيق بيان القرآني',
          summary: 'تطبيق يساعد المستخدم يقرأ القرآن ويتابع التلاوة والحفظ والمراجعة بطريقة أسهل.',
          challenge:
            'الفكرة بدأت من شخص كان يواجه صعوبة في القراءة الصحيحة، وكان يحتاج طريقة يسمع فيها الآية ويردد بعدها ويتابع تقدمه.',
          approach:
            'طورت التطبيق بـ React Native وExpo. فيه قراءة واستماع للقرآن، وميزة «استمع وردد»، وتفسير السعدي وأحكام التجويد، وفواصل للحفظ والقراءة والمراجعة، والبحث والثيمات وختمتي والأذكار.',
          outcome:
            'تحولت الفكرة إلى تطبيق جوال يجمع أدوات القراءة والتلاوة والفهم وتنظيم الورد اليومي. ما أذكر أرقام استخدام أو انتشار لأنها غير متوفرة عندي.',
          stack: ['React Native', 'Expo', 'TypeScript', 'Audio', 'Offline Storage'],
          highlight: 'تطبيق جوال لعميل',
          codeLabel: 'BYAN / MOBILE',
          iconKey: 'byan',
          iconImage: '/byan-icon.png',
          theme: projectThemes.byan,
          link: 'https://expo.dev/artifacts/eas/tuczd62sUYigMEuCe3Sx2_yVr4AVcwpMP3XW1jF-zxM.apk',
          linkLabel: 'تنزيل تطبيق Android',
        },
      ],
    },
    metrics: {
      label: 'نتائج من اختبارات ومشاريع',
      title: 'أرقام توضّح أثر الشغل.',
      note: 'هذه أرقام من اختبارات الضغط لمشروع POS، وليست وعود أداء على بيئة إنتاجية.',
      items: [
        { value: '95%', label: 'انخفاض في زمن استجابة API' },
        { value: '17–18 ms', label: 'وسيط زمن الاستجابة (Median)' },
        { value: '2×', label: 'معدل المعالجة تحت الضغط' },
        { value: '+46 ألف', label: 'طلب ضمن اختبارات الضغط' },
        { value: '70%', label: 'انخفاض CPU في PostgreSQL لكل طلب' },
        { value: '99%', label: 'انخفاض استعلامات قاعدة البيانات للصلاحيات' },
      ],
    },
    openSource: {
      index: '03 / Open Source',
      title: 'أشارك في تحسين مشاريع يستخدمها المطورون.',
      intro: 'أحب أساهم في مشاريع فعلية، وأركز على فهم المشكلة وأثرها قبل ما أكتب الحل.',
      project: 'Vendure',
      category: 'إضافة Telemetry',
      prTitle: 'احترام إعدادات instrumentations المخصصة في getSdkConfiguration',
      status: 'مفتوح على GitHub · ما اندمج للحين',
      issueLabel: 'المشكلة اللي انبلغ عنها',
      issueText:
        'كان Vendure ينشئ إعدادات OpenTelemetry الافتراضية حتى لو المطور مرر إعداداته الخاصة. والـconstructors كانت تسوي side effects ممكن تتغلب على إعدادات المطور.',
      beforeTitle: 'قبل التعديل',
      beforeText:
        'بعض إعدادات GraphQL المخصصة كانت تنترك بدون ما تنطبق. وفي المشكلة الأصلية، طلب واحد لـAdmin API وصل إلى حوالي 9,000 span في حالة إنتاجية.',
      afterTitle: 'وش تغير في الحل؟',
      afterText:
        'إذا المطور مرر قائمة instrumentations خاصة فيه، ما عاد ننشئ الإعدادات الافتراضية. وأضفت Regression Test يتأكد إن HttpInstrumentation الافتراضي ما ينشأ في هالحالة.',
      verification: 'حسب وصف الـPR، ملفين اختبارات وثلاثة Tests نجحوا باستخدام bun run test.',
      caveat: 'الـPR للحين مفتوح وما اندمج. وما عندي قياس إنتاجي بعد الإصلاح عشان أذكره.',
      prLink: 'https://github.com/vendurehq/vendure/pull/6368',
      issueLink: 'https://github.com/vendurehq/vendure/issues/6363',
      cta: 'عرض Pull Request',
    },
    experience: {
      index: '04 / الخبرة والتعليم',
      title: 'محطات من رحلتي.',
      intro: 'هذي أبرز المحطات اللي تعلمت واشتغلت فيها، من التدريب إلى المشاريع.',
      items: [
        {
          date: 'أكتوبر 2026',
          kind: 'هندسة Backend',
          title: 'نظام POS · الأداء والاعتمادية',
          organization: 'مشروع خاص (NDA)',
          description:
            'اشتغلت على تحسين أداء الـAPI، وتسريع فحوصات الصلاحيات، والكاش وفهارس قاعدة البيانات، ومعالجة المهام بالخلفية لنظام نقاط بيع.',
        },
        {
          date: 'مايو–سبتمبر 2026',
          kind: 'تدريب مهني',
          title: 'متدرب تطوير Backend',
          organization: 'KitSys Information Technology',
          description:
            'خلال التدريب بنيت خدمة لمعالجة الوسائط باستخدام ASP.NET Core وPostgreSQL وHangfire وRedis، وكان الشغل الأساسي عليها خلال أغسطس وسبتمبر.',
        },
        {
          date: 'مايو 2026',
          kind: 'التعليم',
          title: 'بكالوريوس تقنية المعلومات',
          organization: 'الجامعة اليمنية',
          description: 'مشروع التخرج كان Sahatek، تطبيق Flutter يساعد في تنظيم جلسات الرعاية الصحية وسجلات التشخيص.',
        },
      ],
    },
    skills: {
      index: '05 / التقنيات',
      title: 'الأدوات اللي أشتغل فيها.',
      intro: 'هذي التقنيات اللي استخدمتها في بناء وتطوير مشاريع Backend، وخبرتي تختلف من تقنية للثانية.',
      groups: [
        {
          title: 'الخلفية وواجهات API',
          items: ['C#', 'ASP.NET Core', 'Node.js', 'JavaScript', 'TypeScript', 'Express', 'NestJS', 'REST APIs', 'Swagger / OpenAPI'],
        },
        {
          title: 'البيانات والرسائل',
          items: ['PostgreSQL', 'Redis', 'MongoDB', 'EF Core', 'Prisma', 'RabbitMQ', 'Message Brokers', 'Outbox Pattern', 'Saga Pattern', 'Hangfire', 'Background Jobs'],
        },
        {
          title: 'الأمان والاعتمادية',
          items: ['JWT', 'Keycloak', 'RBAC', 'CSRF', 'Rate Limiting', 'Distributed Locking', 'Zod'],
        },
        {
          title: 'الاختبار والتشغيل',
          items: ['xUnit', 'Moq', 'k6', 'Docker', 'NGINX', 'Linux', 'Git', 'Serilog', 'Grafana', 'Jaeger'],
        },
      ],
      cloud: 'AWS · أساسيات',
    },
    services: {
      index: '06 / وش أقدر أساعدك فيه',
      title: 'شغل Backend واضح وعلى قد الاحتياج.',
      intro: 'أركز على مهام تطوير محددة وواضحة، وما أقدم وعود أكبر من نطاق الشغل.',
      items: [
        {
          title: 'واجهات Backend وخصائص API',
          text: 'بناء REST endpoints جديدة أو تطوير الموجودة، وتنفيذ متطلبات العمل وربط الخدمات ببعض.',
        },
        {
          title: 'المصادقة والصلاحيات',
          text: 'إعداد جلسات JWT، وتنظيم الأدوار والصلاحيات، وحماية Cookies وربط مزود هوية مثل Keycloak.',
        },
        {
          title: 'المعالجة بالخلفية',
          text: 'تشغيل المهام الطويلة بالخلفية مع retries وtimeouts والتعامل مع الأخطاء.',
        },
        {
          title: 'الأداء والاعتمادية',
          text: 'فهم سبب بطء الـAPI، وتقليل الاستعلامات الزائدة، واختيار الكاش المناسب، وحل مشاكل التزامن.',
        },
      ],
      note: 'مو متأكد وش تحتاج بالضبط؟ اشرح لي المشكلة، ونحدد سوا وش الخطوة المناسبة.',
    },
    contact: {
      index: '07 / خلّنا نتكلم',
      title: 'وش المشروع أو المشكلة اللي في بالك؟',
      intro:
        'اكتب لي وش تشتغل عليه، وش اللي تحتاجه، وإيش النتيجة اللي تبي توصل لها. حتى لو التفاصيل بسيطة، نقدر نبدأ منها.',
      emailTitle: 'تفضّل تكتب لي على الإيميل؟',
      emailText: 'الرابط يفتح تطبيق البريد الافتراضي عندك ويجهّز عنواني كمستلم.',
      formTitle: 'علّمني أكثر عن فكرتك.',
      name: 'اسمك',
      email: 'إيميلك',
      topic: 'وش تحتاج مساعدة فيه؟',
      topicOptions: [
        'تطوير Backend أو API',
        'مشكلة في الأداء',
        'المصادقة أو الحماية',
        'مهام بالخلفية أو ربط خدمات',
        'مناقشة تقنية أو تحديد نطاق مشروع',
        'شيء ثاني',
      ],
      details: 'قول لي عن المشروع أو المشكلة',
      placeholder: 'وش تشتغل عليه؟ وإيش المشكلة اللي تواجهك؟ وإيش النتيجة اللي تتمنى توصل لها؟',
      send: 'افتح مسودة الإيميل',
      opened: 'جهزنا لك مسودة الرسالة. راجعها واضغط إرسال من تطبيق البريد.',
      formNote: 'يفتح تطبيق البريد الافتراضي عندك، مع تعبئة المستلم والعنوان والرسالة. راجعها واضغط إرسال.',
      footerNote: 'مبني بعناية، ومركز على اللي يهم.',
    },
    misc: {
      github: 'حساب GitHub',
      email: 'الإيميل',
      loading: 'جارٍ فتح رابط الـCV…',
      downloadError: 'تحميل السيرة الذاتية غير متاح مؤقتًا. تواصل معي على الإيميل.',
      top: 'ارجع للأعلى',
    },
  },
};

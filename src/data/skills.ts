import type { SkillCategory } from '../types';

export const skillsData: SkillCategory[] = [
  {
    category: 'الخوادم الخلفية والمعمارية (Backend & APIs)',
    description: 'بناء خدمات غير متزامنة، معمارية نظيفة، وهندسة APIs عالية التحمل والأداء.',
    iconName: 'Server',
    skills: [
      { name: 'C# / ASP.NET Core', highlight: true, description: 'Clean Architecture, Dependency Injection, Middleware Pipelines' },
      { name: 'Node.js & TypeScript', highlight: true, description: 'Asynchronous Services, Microservices, Robust Event Loop' },
      { name: 'Express.js', highlight: false, description: 'RESTful API Services & Security Middleware' },
      { name: 'Clean Architecture', highlight: true, description: 'Domain-Driven Separation, Low Coupling & High Cohesion' },
      { name: 'Hangfire', highlight: true, description: 'Background Processing, Recurring Jobs, Distributed Work Queues' },
      { name: 'RESTful APIs & OpenAPI', highlight: false, description: 'RFC 7807 Standardized Errors, Swagger Documentation' }
    ]
  },
  {
    category: 'قواعد البيانات والتخزين المؤقت (Databases & Caching)',
    description: 'تصميم مخططات متينة، منع تعارضات البيانات، وإدارة كفاءة الاستعلامات.',
    iconName: 'Database',
    skills: [
      { name: 'PostgreSQL', highlight: true, description: 'Relational Schemas, Constraints, Indexes & Transaction ACID' },
      { name: 'Redis (Distributed Locks & Cache)', highlight: true, description: 'Atomic SET NX, Lua Scripts, Cache-Aside, Session Store' },
      { name: 'Entity Framework Core (EF Core)', highlight: true, description: 'Code-First Migrations, LINQ Optimization, Tracking' },
      { name: 'Prisma ORM', highlight: false, description: 'Type-safe Database Access & Relations for TypeScript' },
      { name: 'MongoDB & SQL', highlight: false, description: 'Document Storage & Relational Querying' }
    ]
  },
  {
    category: 'الأمان والتحقق والتزامن (Security, Auth & Concurrency)',
    description: 'تطبيق دفاعات العمق وحماية الأنظمة من الثغرات وسرقات الجلسات.',
    iconName: 'ShieldCheck',
    skills: [
      { name: 'Redis Distributed Locking', highlight: true, description: 'Atomic Concurrency Protection against Race Conditions' },
      { name: 'JWT & Refresh Token Rotation', highlight: true, description: 'Token-Family Reuse Detection, Short-Lived Access Tokens' },
      { name: 'Keycloak IAM', highlight: true, description: 'Identity Federation, Single Sign-On, Realm Configuration' },
      { name: 'RBAC & CSRF Protection', highlight: false, description: 'Role-Based Access Control, Double-Submit Cookie Defense' },
      { name: 'Validation (FluentValidation & Zod)', highlight: false, description: 'Fail-Fast Schema Validation, Strict Sanitization' },
      { name: 'Rate Limiting & Helmet', highlight: false, description: 'DDoS & Brute Force Prevention, Secure HTTP Headers' }
    ]
  },
  {
    category: 'التطوير الشامل والواجهات (Fullstack & Mobile)',
    description: 'تسليم منتجات برمجية حقيقية للمستخدم النهائي بتجربة استثنائية.',
    iconName: 'Layout',
    skills: [
      { name: 'React Native & Expo (EAS)', highlight: true, description: 'Production Quran App, Offline State, Native Audio' },
      { name: 'React.js & TypeScript', highlight: true, description: 'Modern Component Systems, Hooks, State Management' },
      { name: 'HTML5, CSS3 & Responsive UI', highlight: false, description: 'Custom Dark Interfaces, Glassmorphism, Accessibility' },
      { name: 'Flutter', highlight: false, description: 'Cross-Platform Healthcare Application (Sahatek)' }
    ]
  },
  {
    category: 'الاختبارات، النشر والمراقبة (Testing & DevOps)',
    description: 'ضمان موثوقية الأنظمة عبر اختبارات مؤتمتة ومراقبة مستمرة.',
    iconName: 'Cpu',
    skills: [
      { name: 'xUnit & Moq & FluentAssertions', highlight: true, description: 'Unit & Integration Testing, AAA Pattern, Mocks & Stubs' },
      { name: 'Docker & Containerization', highlight: true, description: 'Multi-stage Builds, Containerized Environments' },
      { name: 'k6 Performance Testing', highlight: false, description: 'Load Testing, Stress Testing & API Benchmarking' },
      { name: 'NGINX & Reverse Proxy', highlight: false, description: 'SSL Termination, Load Balancing & Routing' },
      { name: 'Serilog & Winston & Rocket.Chat', highlight: false, description: 'Structured JSON Logging, Webhook Alerts & Tracing' },
      { name: 'Git & Linux CLI', highlight: false, description: 'Version Control, Branching, Server Administration' }
    ]
  }
];

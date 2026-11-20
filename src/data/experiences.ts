import type { Experience } from '../types';

export const experiencesData: Experience[] = [
  {
    id: 'kitsys-media-platform',
    role: 'مهندس خوادم خلفية متدرب (Backend Developer Trainee)',
    company: 'شركة كِت سيس لتقنية المعلومات (KitSys Information Technology Co. Ltd.)',
    period: '2026/05 — 2026/09',
    type: 'نظام معالجة وسائط غير متزامن (Media Processing Platform)',
    summary: 'هندسة وبناء خدمة خلفية غير متزامنة لتنزيل ومعالجة الوسائط المتعددة من روابط خارجية بكفاءة وأمان عاليين باستخدام عمال خلفيين (Background Workers)، وآليات إقفال موزع لمنع سباقات المزامنة (Race Conditions).',
    architectureStack: [
      'C# / ASP.NET Core',
      'Clean Architecture',
      'Hangfire Workers',
      'Redis Distributed Locks',
      'EF Core & PostgreSQL',
      'Docker',
      'xUnit & Moq',
      'Serilog & Rocket.Chat'
    ],
    responsibilities: [
      'تصميم وبناء خوادم C# / ASP.NET Core وفق معمارية Clean Architecture المنقسمة إلى (Domain, Application, Infrastructure, API).',
      'ترحيل مهام تنزيل الوسائط الثقيلة والطويلة الأمد (yt-dlp) إلى عمال Hangfire المدعومين بقاعدة PostgreSQL مع آليات إعادة المحاولة التلقائية والمهلات الزمنية وتتبع دورة حياة المهام.',
      'منع معضلات التزامن (Race Conditions) عبر الطلبات المتزامنة باستخدام الإقفال الموزع في Redis (اكتساب ذري عبر SET NX ونصوص Lua Scripts للتحقق من الرموز عند فك القفل).',
      'القضاء على مخاطر حقن الأوامر (Command Injection) وتفادي التجمد (Process Deadlocks) بتشغيل yt-dlp عبر ProcessStartInfo.ArgumentList مع مهلات زمنية صارمة وسحب غير متزامن لمخرجات stdout/stderr.',
      'كتابة اختبارات وحدة شاملة باستخدام xUnit و Moq و FluentAssertions لتغطية منطق النطاق (Domain Logic) ومسارات العمل الأساسية.',
      'توحيد معايير التحقق ومعالجة الأخطاء في الـ APIs باستخدام FluentValidation و IExceptionHandler و RFC 7807 ProblemDetails مع تنبيهات لحظية عبر Rocket.Chat Webhooks.'
    ],
    technicalSolutions: [
      {
        challenge: 'سباقات التزامن (Race Conditions) وتضارب معالجة نفس الوسائط المتعددة عند ورود طلبات متزامنة في نفس اللحظة.',
        solution: 'تنفيذ Redis Distributed Locking مع اكتساب ذري مفتاحه المعرف الموحد عبر أمر SET NX وسكريبت Lua ذري لفك القفل يضمن عدم تحرير القفل إلا بواسطة الخيط المالك له.',
        impact: 'ضمان دقة المعالجة 100% ومنع الازدواجية وإهدار موارد الخادم والشبكة.'
      },
      {
        challenge: 'مخاطر الثغرات الأمنية (Command Injection) وتجمد النظام (Deadlocks) جراء تشغيل العمليات الخارجية ذات المخرجات الضخمة.',
        solution: 'عزل الوسائط تماماً باستخدام ProcessStartInfo.ArgumentList بدلاً من السلاسل النصية المباشرة، مع تفريغ مخرجات الـ stdout والـ stderr بشكل غير متزامن ومستقل وتحديد Timeout صارم.',
        impact: 'تحصين النظام أمنياً ضد أي تلاعب بالمدخلات وحماية الخادم من نفاد الذاكرة والتجمد.'
      },
      {
        challenge: 'المهام الطويلة الأمد وفقدان حالة المعالجة عند انقطاع الاتصال أو إعادة تشغيل الخادم.',
        solution: 'اعتماد Hangfire مع قاعدة بيانات PostgreSQL لتخزين واستئناف المهام وتوفير Retries ذكية وسياسات مهلة دقيقة وتتبع بصري لحظي للحالات.',
        impact: 'استمرارية وموثوقية المعالجة بنسبة 99.9% مع إمكانية استئناف المهام دون تدخل بشري.'
      }
    ]
  }
];

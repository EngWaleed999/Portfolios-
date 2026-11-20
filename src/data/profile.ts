import type { Profile } from '../types';

export const profileData: Profile = {
  name: 'وليد خالد العُديني',
  title: 'مهندس نظم وخوادم خلفية (Backend Engineer) & معمار برمجيات',
  subtitle: 'متخصص في بناء المعماريات النظيفة (Clean Architecture)، الأنظمة الموزعة الآمنة، وحل معضلات التزامن ومعالجة البيانات المتزامنة بكفاءة عالية.',
  bio: 'مهندس برمجيات متخصص في بناء واجهات برمجة تطبيقات (APIs) غير متزامنة وعالية الأمان باستخدام C# / ASP.NET Core و Node.js / TypeScript وفق معايير Clean Architecture. خبرة عملية عميقة في معالجة الوسائط الخلفية، مجدولة المهام (Hangfire)، آليات الإقفال الموزع (Redis Distributed Locking)، وحماية الهوية وإدارة الجلسات المعقدة.',
  email: 'eng.waleed.alodiny@gmail.com',
  phone: '737-728-787',
  github: 'https://github.com/EngWaleed999',
 // location: 'صنعاء، اليمن | متاح للعمل عن بُعد عالمياً',
  status: 'متاح للفرص النوعية والمشاريع المتقدمة',
  stats: [
    {
      label: 'معمارية الأنظمة',
      value: 'Clean & Microservices',
      description: 'فصل صارم للمسؤوليات (Domain, Application, Infrastructure, API)'
    },
    {
      label: 'التزامن والأمان',
      value: 'Distributed Locking & JWT Rotation',
      description: 'حماية متقدمة من Race Conditions و Replay Attacks'
    },
    {
      label: 'محركات المعالجة',
      value: 'Hangfire & Background Workers',
      description: 'معالجة مهام ثقيلة وطويلة الأمد مع استرجاع تلقائي لحالات الفشل'
    },
    {
      label: 'تطوير التطبيقات',
      value: 'Production React Native / Expo',
      description: 'تطوير وتسليم تطبيقات حقيقية تعمل على أجهزة آلاف المستخدمين'
    }
  ]
};

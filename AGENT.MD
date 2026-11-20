بناء بروتوفول جميل متناسق قابل للتعديل والاضافه مريح للعينين هذه بعض القواعد التي اريدك ان تتبعها
1 - سوف نبني المشروع ب html + css + javascript + typescript +  react 
2 - الالتزام بفصل المسؤولييات 
3 - اتباع solid وخاصه open/close لانه سوف يكون دائما البروتوفول قابل للتعديل 
4 - موقع جميل ومناسب لي ك backend وقريبا fullstack 
5 - انيميشن جميل واحترافي 
6 - الموقع سوف يكون صفحه واحده landing page مع وجود فهرس للتنقلات السريعه 
7 - دائما استعمل مكتبات اخر اصدار مستقر  لتسهيل عملك
8 - استعمل خطوط thmanyah D:\projects\protfolios\thmanyah_fonts
9 - use always pnpm 
10 - بالنسبه للالوان استعمل دارك مود مناسب ومزيج من الالوان المتناسقه و الابيض 
 ===================================================
سوف ارسل لك بعض الصور للاستلهام في المجلد D:\projects\protfolios\examples 
===================================================
معلوماتي 

Waleed Khaled Alodiny
737-728-787 | eng.waleed.alodiny@gmail.com | GitHub https://github.com/EngWaleed999
SUMMARY
Backend Developer focused on building secure, asynchronous RESTful APIs using C#/ASP.NET Core and
Node.js/TypeScript following Clean Architecture. Completed backend training at KitSys, engineering a media-processing
service with background job workers (Hangfire), Redis distributed locking, PostgreSQL, and centralized error handling.
Proven capability in designing security-focused authentication services (JWT refresh-token rotation, RBAC, CSRF
protection) and Keycloak identity integration for a containerized (Docker) POS platform.
EXPERIENCE
Media Processing Platform | Backend Developer Trainee | KitSys Information Technology Co. Ltd. | 2026/5-2026/9
• An asynchronous backend service that downloads and processes media from URLs using background workers.
• Designed and built a C# / ASP.NET Core backend following Clean Architecture (Domain, Application, Infrastructure,
API), utilizing EF Core and PostgreSQL for job persistence.
• Offloaded long-running yt-dlp downloads to PostgreSQL-backed Hangfire workers with automatic retries, execution
timeouts, and persisted job state transitions.
• Prevented race conditions across concurrent requests using Redis distributed locking (atomic SET NX acquisition and
token-checked Lua release scripts).
• Mitigated command-injection risks and process deadlocks by launching yt-dlp via ProcessStartInfo.ArgumentList with
strict timeouts and asynchronous stdout/stderr draining.
• Implemented unit tests using xUnit, Moq, and FluentAssertions covering core domain logic and application workflows.
• Standardized API validation and error handling using FluentValidation, IExceptionHandler, and RFC 7807
ProblemDetails, integrated with Serilog logging and Rocket.Chat webhook alerts.
PROJECTS
• Authentication & Session Management Service | Node.js,TypeScript,Express, PostgreSQL, Prisma, Redis, NGINX
• A standalone identity microservice and API gateway layer designed for distributed architectures, implementing end-toend session security.
• Engineered cookie-based JWT authentication with short-lived access tokens, refresh-token rotation, and token-family
reuse detection to automatically revoke sessions when a stolen token is replayed.
• Enabled immediate session invalidation via token-version checks cached in Redis (cache-aside), eliminating
redundant PostgreSQL queries on per-request authentication.
• Implemented account verification workflows using email OTPs with Redis-backed expiry (TTL).
• Hardened the API with HttpOnly/SameSite cookies, double-submit CSRF protection, role-based access control
(RBAC), Redis-backed rate limiting, Zod input validation, Helmet, and audit logging.
EDUCATION
Bachelor of Science in Information Technology
Yemeni University | Graduated: May 2026
• Graduation Project: "Sahatek" – Developed a Flutter-based healthcare sessions and diagnosis management application.
Technical Skills
• Backend & APIs: C#, TypeScript, JavaScript, ASP.NET Core, Node.js, Express.js, RESTful APIs, Hangfire,
Swagger/OpenAPI
• Databases & Caching: SQL, PostgreSQL, MongoDB, EF Core, Prisma ORM, Redis
• Security & Validation: JWT, Keycloak, RBAC, CSRF Protection, Rate Limiting, FluentValidation, Zod
• Testing & DevOps: xUnit, Moq, FluentAssertions, k6, Docker, NGINX, Serilog, Winston, Git, Linux
• Languages: Arabic, English
=====================================================================================
طبعا راح يكون لدينا الرئيسيه 
الخبرات 
خدماتي او اعمالي  => انشأت تطبيق بيان لعميل راح اعطيك صور التطبيق + المميزات   + الوصف عليك  + ال stack الذي استعملته react dev 
مهاراتي 
تواصل معي 
هذا الذي فكرت فيه اذا لديك فكره افضل اضفها 
=================================================
لما تعرض مشاريعي او اعمالي يجب ان تعرضه بشكل احترافي مثلا بوكس فيه صور التطبيق ربما صوره او اكثر ثم يوجد الستاك المستعمل ثم الوصف اذا لديك فكره افضل نفذها 
اعمالي 

1 - تطبيق بيان 
2 - صور التطبيق سوف تكون في مجلد اسمه byan


كيف جات لي الفكرة بالضبط ؟
شفت شخص من كبار السن لديه مشكله في قراءة القرآن وتلاوته بشكل صحيح فخطرت لي فكره انني اسوي تطبيق يقدر يتعلم منه الشخص او يكون فيه شخص يقرأ القرآن بتدبر ثم تردد بعده هكذا كانت فكرتي بالاصح بعدين وسعتها واضفت مميزات اخرى بحيث يكون التطبيق شبه متكامل ووفرت فيه مميزات منها
1 - قراءة القرآن الكريم ( قراءة حفص )
2- ميزه التلاوه اذا تبغا تسمع قارئ بصوت شيخ معين مع وجود إعدادات مناسبه لها

3 - استمع وردد اذا عندك ضعف في قراءة القرآن وتبغا تقرأ وتتلوه بشكل صحيح مع اختيار القارئ المناسب
4- ميزه تفسير السعدي لكل آيه
5- ميزه التجويد لكل آيه مع معرفه الاحكام وتعريفاتها
6 - ميزه الفواصل ( حفظ - قراءة - مراجعة )
7 - ثلاث ثيمات مريحه
8 - ميزه فهرس القرآن
9 - ميزه البحث ( اسم السوره او الآيه او الرقم )
10 - ميزه ختمتي
11 - ميزه الاذكار
وبنيت التطبيق بأستعمال react.dev
رابط التنزيل التطبيق
https://expo.dev/artifacts/eas/tuczd62sUYigMEuCe3Sx2_yVr4AVcwpMP3XW1jF-zxM.apk

======================================================
لاتنسئ يجب عليك الالتزام بالمعايير التي في الملف ولا تنسئ ان الموقع هو عباره عن بروتوفول يعني راح يكون قابل للتعديل سواء صور او تصميم او روابط 
=============================================
دائما اذا لديك فكره افضل او فيه نواقص اضفها 
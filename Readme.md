# خطة بناء نظام ERP لشركة BME — النسخة الكاملة

كل الملفات في ملف واحد بالترتيب: نظرة عامة، معمارية، موديولات، مراحل، خطة يوم بيوم، نظام التصميم، برومبتات Stitch، برومبتات Claude، والجودة والاختبار.

| #   | القسم                      | الملف الأصلي                 |
| --- | -------------------------- | ---------------------------- |
| 1   | الفهرس                     | `README.md`                  |
| 2   | قواعد المشروع لـ Claude    | `CLAUDE.md`                  |
| 3   | نظرة عامة والقواعد الثابتة | `docs/00-overview.md`        |
| 4   | المعمارية والبنية التحتية  | `docs/01-architecture.md`    |
| 5   | خريطة الموديولات           | `docs/02-modules.md`         |
| 6   | المراحل                    | `docs/03-phases.md`          |
| 7   | خطة يوم بيوم               | `docs/04-daily-plan.md`      |
| 8   | هوية BME ونظام التصميم     | `docs/05-design-system.md`   |
| 9   | برومبتات Stitch            | `docs/06-stitch-prompts.md`  |
| 10  | برومبتات Claude            | `docs/07-claude-prompts.md`  |
| 11  | الجودة والاختبار           | `docs/08-testing-quality.md` |

---

# خطة بناء نظام ERP لشركة BME

خطة تنفيذ كاملة لنظام ERP لشركة BME، مبنية على المواصفات المكتوبة بخط اليد: الموديولات، الستاك، وطريقة الشغل.

الفولدر ده هو نسخة Markdown من الخطة، مظبوطة عشان تتحط في جوه الريبو وتتقرأ من Claude مباشرة.

> الخطة كلها داخلية للشركة. مفيش فيها أي ادعاء باعتماد أو شهادة تنظيمية، ولا إن النظام لوحده بيحقق متطلب تنظيمي.

## الملفات

| الملف                        | إيه فيه                                                        | امتى تفتحه                    |
| ---------------------------- | -------------------------------------------------------------- | ----------------------------- |
| `CLAUDE.md`                  | قواعد المشروع اللي Claude بيقرأها في كل جلسة                   | تحطه في جذر الريبو من أول يوم |
| `docs/00-overview.md`        | نظرة عامة على الخطة، القواعد الثابتة، الاصطلاحات، وطريقة الشغل | قبل ما تبدأ                   |
| `docs/01-architecture.md`    | المعمارية، هيكل الفولدرات، البنية التحتية، وإعدادات البيئة     | قبل المرحلة صفر               |
| `docs/02-modules.md`         | كل الموديولات: الشاشات والجداول والـ API                       | مرجع دائم وقت التنفيذ         |
| `docs/03-phases.md`          | المراحل الخمسة عشر: الهدف والمخرجات ومعيار «خلصت لما»          | بداية كل مرحلة                |
| `docs/04-daily-plan.md`      | خطة ٢٦٦ يوم عمل، يوم بيوم                                      | كل يوم شغل                    |
| `docs/05-design-system.md`   | هوية BME ونظام التصميم وبرومبت Stitch الأساسي                  | قبل أول شاشة                  |
| `docs/06-stitch-prompts.md`  | ٤٥ برومبت شاشة جاهز للنسخ في Stitch                            | قبل بناء شاشات أي مرحلة       |
| `docs/07-claude-prompts.md`  | برومبت جاهز لكل مرحلة                                          | أول رسالة في كل مرحلة         |
| `docs/08-testing-quality.md` | استراتيجية الاختبار ومعايير المراجعة قبل إغلاق المرحلة         | آخر كل مرحلة                  |

## ترتيب القراءة

1. `docs/00-overview.md` مرة واحدة، عشان تفهم الشكل العام والقواعد.
2. `docs/01-architecture.md` قبل ما تكتب أول سطر كود.
3. `docs/03-phases.md` عشان تشوف المراحل كلها وترتيبها.
4. `docs/02-modules.md` كمرجع، بترجع له كل ما تحتاج شاشة أو جدول أو endpoint.
5. `docs/04-daily-plan.md` كل يوم شغل: مهمة واحدة واضحة وآخرها حاجة شغالة.

## إزاي تستخدمها مع Claude

1. حط `CLAUDE.md` في جذر الريبو، ومعاه فولدر `docs/` زي ما هو.
2. في بداية كل مرحلة: افتح محادثة جديدة، والصق برومبت المرحلة من `docs/07-claude-prompts.md` كأول رسالة.
3. Claude بيرد بخطة مرقمة. راجعها، وبعدين قوله «تمام، ابدأ بالخطوة ١».
4. خطوة واحدة في المرة. بعد كل خطوة بيشغل lint و typecheck و test، وبيقولك تجرب إيه في المتصفح.
5. نفّذ أيام المرحلة من `docs/04-daily-plan.md`. اليوم بيخلص لما الحاجة اللي في آخر سطر بتشتغل فعليًا.
6. آخر المرحلة: امشِ على قائمة «خلصت لما» في `docs/03-phases.md` ومعاها مراجعة `docs/08-testing-quality.md`.
7. الشاشات: خد برومبت الشاشة من `docs/06-stitch-prompts.md`، ولّد التصميم في Stitch، وحطه في `docs/designs/`.

## ملاحظات

- التواريخ في `docs/03-phases.md` و `docs/04-daily-plan.md` محسوبة على ٥ أيام عمل في الأسبوع (الجمعة والسبت أجازة)، وبداية الأحد ١٣ ديسمبر ٢٠٢٦. الإجمالي 266 يوم عمل، يعني حوالي 53 أسبوع. العطلات الرسمية مش محسوبة، فحط هامش أسبوعين على الأقل في السنة.
- الترتيب مش اختياري: الأساس الأول، وبعده اللي كل الموديولات بتستخدمه، وبعده التجاري، فالمالية والموارد البشرية، فالمخزون والمشتريات، فالتصنيع، فالجودة، فالتقارير، والمتجر الإلكتروني آخر حاجة.
- لو يوم خلص واللي مكتوب فيه مش شغال، متكملش لليوم اللي بعده. خد يوم إضافي وصلّح.

---

# CLAUDE.md - BME ERP

## What this project is

Internal ERP for BME, a pharmaceutical company. Monorepo: apps/api (NestJS), apps/web (Next.js), packages/ui, packages/types. PostgreSQL + Prisma. Arabic-first UI with English support (RTL default).

## Non-negotiable rules

1. Never change a shared type, Prisma model, or a public API contract without telling me first and getting my OK.
2. Every endpoint must be protected by a permission, not only by login. Use @RequirePermissions.
3. Every write operation must write an audit log entry.
4. Money is Decimal(18,4) in the database and a string in JSON. Never use float.
5. All dates are stored in UTC and displayed in Africa/Cairo.
6. Every list endpoint supports pagination, filtering and sorting, and never returns everything.
7. Every mutation runs inside a database transaction when it touches more than one table.
8. No business logic inside controllers or React components. Services and hooks only.
9. No any in TypeScript. No console.log in committed code. No commented-out code.
10. Prisma migrations are generated, reviewed and committed. Never edit a migration by hand.

## Working agreement

- Before coding a module: give me a numbered plan (files, endpoints, screens, tests) and wait for my OK.
- Then implement one step at a time and tell me what to check after each step.
- After each step run: pnpm lint, pnpm typecheck, pnpm test. Fix before moving on.
- Keep the diff small and focused. One module per session.
- When something is ambiguous, ask me one clear question instead of guessing.
- At the end of a session, write a short summary: what was done, what is left, what I should test.

## Commands

pnpm dev, pnpm lint, pnpm typecheck, pnpm test, pnpm test:e2e, pnpm prisma migrate dev, pnpm prisma studio

## Structure of a backend module

src/modules/<name>/ with: <name>.module.ts, controller, service, dto/, entities or repository, tests.

## Structure of a frontend feature

app/(app)/<route>/ with page.tsx, components/, hooks/, api.ts, schema.ts.

---

# نظرة عامة والقواعد الثابتة

## الخطة في سطرين

خطة تنفيذ كاملة لنظام ERP لشركة BME على 15 مرحلة و266 يوم عمل، من تجهيز الريبو لحد الإطلاق، وكل مرحلة فيها الهدف والمخرجات ومعيار «خلصت لما». ومعاها خريطة الموديولات بالشاشات والجداول والـ API، وبرومبتات Stitch و Claude جاهزة.

## طريقة الاستخدام

1. اقرأ القسم ده مرة واحدة. بعد كده ارجع لخريطة الموديولات كل ما تحتاج تعرف شاشة أو جدول أو endpoint.
2. في بداية كل مرحلة: افتح صفحة برومبتات Claude، انسخ برومبت المرحلة، والصقه كأول رسالة في المحادثة.
3. قبل ما تبرمج شاشات المرحلة: خد برومبتات Stitch بتاعتها، ولّد التصميم، واعتمده.
4. نفّذ يوم بيوم. اليوم بيخلص لما الحاجة اللي في آخر سطر بتشتغل فعليًا، مش لما الكود يتكتب.
5. آخر كل مرحلة: امشِ على قائمة «خلصت لما». لو بند مش متحقق، المرحلة لسه مخلصة.
6. سجّل كل يوم خلصته. لو يوم اتأخر، خليه يوم إضافي في نفس المرحلة ومتسحبوش على اللي بعده.

## القواعد الثابتة

القواعد دي بتتكتب في `CLAUDE.md` من أول يوم، وبتتطبق على كل موديول. لو قاعدة اتكسرت، الشغل بيترجع مش بيكمل.

1. كل endpoint محمي بصلاحية، مش بمجرد إن المستخدم عامل دخول.
2. كل عملية كتابة بتتسجل في audit log: مين، إيه، قبل وبعد، وامتى.
3. الفلوس Decimal(18,4) في قاعدة البيانات ونص في الـ JSON. ممنوع float في أي حساب مالي.
4. التواريخ UTC في القاعدة، وبتتعرض بتوقيت القاهرة.
5. كل قائمة فيها pagination وفلاتر وترتيب. مفيش endpoint بيرجع كل حاجة.
6. أي عملية بتلمس أكتر من جدول بتشتغل جوه transaction واحد.
7. مفيش منطق أعمال في controller ولا في كومبوننت React. الخدمات والهوكس بس.
8. مفيش any في TypeScript، ومفيش console.log في كود متسجل، ومفيش كود متعلق بالتعليق.
9. الـ migrations بتتولد وتتراجع وتتسجل في الريبو. ممنوع تعديل migration بإيدك.
10. كل مبلغ أو رصيد مخزون لازم يكون له مصدر: مستند أو حركة. مفيش رقم بيتكتب على الهوا.

## الاصطلاحات

| البند                | القاعدة                                                     |
| -------------------- | ----------------------------------------------------------- |
| جداول قاعدة البيانات | snake_case وجمع: `sales_orders`، `stock_movements`          |
| موديلات Prisma       | PascalCase مفرد: `SalesOrder`، `StockMovement`              |
| حقول الـ API         | camelCase، والمسارات `/api/v1/sales/orders`                 |
| ملفات الكود          | kebab-case: `sales-order.service.ts`                        |
| كومبوننتات الواجهة   | PascalCase: `SalesOrderTable.tsx`                           |
| الصلاحيات            | module.action: `sales.create`، `payroll.approve`            |
| الفروع               | `feat/sales-orders`، `fix/stock-balance`، والدمج على `main` |
| الكوميتات            | conventional: `feat(sales): add order confirmation`         |

## طريقة الشغل مع Claude

الخطة مبنية على خطوة خطوة مع تأكيد كل خطوة:

- قبل أي كود: خطة مرقمة بالملفات والـ endpoints والشاشات والاختبارات، وموافقتك.
- خطوة واحدة في المرة. لو رد بكود كتير مرة واحدة، قوله «قسّمها» وارجع للخطوة اللي انت فيها.
- بعد كل خطوة: lint و typecheck و test. لو في خطأ، يتصلح قبل ما نكمل.
- أي تغيير في نوع مشترك أو موديل Prisma أو عقد API: يقولك قبل ما يعمله.
- آخر كل جلسة: ملخص قصير (اللي تم، اللي فاضل، اللي المفروض تجربه).
- `CLAUDE.md` بيتحدث مع كل مرحلة، عشان الجلسة الجديدة تبدأ وهي عارفة القواعد.

## قرارات مفتوحة

| القرار                 | الحالة                                                     | بيأثر على               |
| ---------------------- | ---------------------------------------------------------- | ----------------------- |
| تذكيرات الإيجارات      | مفتوح: مفهومة كإيجارات المقرات والمخازن والعقود وتجديداتها | شاشة التقويم والتذكيرات |
| العملة والضريبة        | الجنيه المصري وضريبة القيمة المضافة، ومفيش فروع خارج مصر   | المالية والتقارير       |
| مزود الدفع للمتجر      | مفتوح، لازم يتحدد قبل المرحلة ١٣                           | المتجر الإلكتروني       |
| مسؤول مراجعة كل موديول | مفتوح: مين هيراجع شاشات المخازن والجودة والمالية           | إغلاق كل مرحلة          |

> الهوية البصرية محسومة: كحلي `#01224B` وأزرق `#1F9CF8` على أرضية `#F7F7F7`، واللوجو في الشريط الجانبي وشاشة الدخول وترويسة المطبوعات. التفاصيل في `docs/05-design-system.md`.

---

# المعمارية والبنية التحتية

## الشكل العام

monorepo واحد فيه تطبيقين: واجهة Next.js و API بـ NestJS، ومعاهم باكدجات مشتركة. الـ API monolith بوحدات (modular monolith)، يعني كل موديول فولدر مستقل جوه الـ API، ولو احتجت تفصل حاجة لخدمة منفصلة بعدين، الفصل بيبقى سهل لأن الحدود موجودة من الأول.

```text
bme-erp/
  apps/
    api/        NestJS REST API
    web/        Next.js ERP UI
    storefront/ Next.js store (P13)
  packages/
    ui/         shadcn/ui + tokens
    types/      DTOs, zod, client
  prisma/       schema + migrations
  docker/       compose + Dockerfiles
  docs/         decisions, guides
  CLAUDE.md     project rules
```

قاعدة بيانات واحدة PostgreSQL، ومفيش تعدد شركات (multi-tenant) لأن النظام لشركة واحدة بفروع، وده بيبسّط كل حاجة: التقارير المالية، المخزون، والصلاحيات. Redis للـ jobs (تذكيرات، تنبيهات الصلاحية، تقارير مجدولة). الملفات على MinIO محليًا وعلى S3 أو أي تخزين متوافق في الإنتاج.

المصادقة JWT مع access token قصير و refresh token بدوران، والصلاحيات على مستوى كل endpoint مش على مستوى الصفحة بس. الواجهة Next.js App Router، والقراءة الثقيلة على السيرفر، والتفاعل مع React Query. اللغة عربي أولًا واتجاه RTL افتراضي، وإنجليزي اختياري بنفس الشاشات.

> ليه القرارات دي: فريق صغير + Claude. أي تعقيد زيادة (microservices أو تعدد شركات) هيضاعف الوقت من غير فايدة حقيقية دلوقتي. monolith منظم وقاعدة واحدة بيخلوا التقارير المالية والمخزون دقيقة، وده أهم من أي شكل هندسي.

## هيكل موديول في الـ API

```text
src/modules/<name>/
  <name>.module.ts
  <name>.controller.ts      // HTTP only, no business logic
  <name>.service.ts         // business logic + transactions
  dto/                      // zod schemas + types
  guards/ or policies/      // permissions for this module
  <name>.service.spec.ts    // unit tests
  <name>.e2e-spec.ts        // integration tests
```

## هيكل فيتشر في الواجهة

```text
app/(app)/<route>/
  page.tsx                  // screen composition
  components/               // screen-only components
  hooks/                    // react-query hooks
  api.ts                    // calls to the typed client
  schema.ts                 // zod form schemas
```

## البنية التحتية

| الخدمة         | الاستخدام                                             | محليًا          | في الإنتاج     |
| -------------- | ----------------------------------------------------- | --------------- | -------------- |
| PostgreSQL     | قاعدة البيانات الوحيدة                                | Docker          | managed أو VPS |
| Redis          | jobs وطوابير (تذكيرات، تنبيهات صلاحية، تقارير مجدولة) | Docker          | managed أو VPS |
| MinIO / S3     | الملفات والمستندات والصور                             | MinIO في Docker | S3 متوافق      |
| Docker Compose | تشغيل كل الخدمات بأمر واحد                            | نعم             | نعم في البداية |
| GitHub Actions | lint و typecheck و test و build                       | -               | على كل PR      |

## إعدادات البيئة

كل الإعدادات من env، والتحقق منها بـ zod عند تشغيل الـ API. مفيش سر في الريبو، و`.env` مستثنى من git.

| المتغير                                              | إيه فيه                                 |
| ---------------------------------------------------- | --------------------------------------- |
| `DATABASE_URL`                                       | رابط PostgreSQL                         |
| `REDIS_URL`                                          | رابط Redis للـ jobs                     |
| `JWT_SECRET` / `JWT_REFRESH_SECRET`                  | مفاتيح التوقيع، مختلفة لكل بيئة         |
| `S3_ENDPOINT` / `S3_BUCKET` / `S3_KEY` / `S3_SECRET` | تخزين الملفات (MinIO محليًا)            |
| `API_PORT`                                           | بورت الـ API، افتراضي 4000              |
| `NEXT_PUBLIC_API_URL`                                | عنوان الـ API من الواجهة                |
| `TZ`                                                 | Africa/Cairo للعرض، والتخزين UTC دايمًا |

## قواعد الـ API

- المسارات كلها تحت `/api/v1`، والتوثيق على `/docs` بـ Swagger.
- شكل موحد للردود، وصفحات موحدة للقوائم: `page`، `pageSize`، `sort`، والفلاتر.
- أخطاء بأكواد واضحة (`SALES_ORDER_NOT_BALANCED`)، والرسائل العامة في الإنتاج والتفاصيل في الـ logs.
- الصلاحيات على مستوى الـ endpoint بـ decorator، والتحقق من نطاق البيانات (فرع، قسم) في الخدمة.
- أي عملية بتلمس أكتر من جدول بتشتغل في transaction واحد.

---

# خريطة الموديولات

49 موديول في 11 مجموعات، وكل بند في المواصفات موجود جوه واحد منهم. تحت كل موديول: الشاشات اللي بيحتاجها، الجداول الأساسية، والـ API الرئيسية.

أسماء الجداول والـ endpoints مقترحة للتوضيح، والتفاصيل النهائية بتتظبط في مرحلة كل موديول. القاعدة الوحيدة: مفيش شاشة تتبني من غير ما يكون لها endpoint، ومفيش endpoint من غير صلاحية.

## الموديولات في نظرة واحدة

| المجموعة                                                  | العدد | الموديولات                                                                                                                                |
| --------------------------------------------------------- | ----- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| النظام الأساسي (Core System)                              | 7     | Auth & Sessions، Users, Roles & Permissions، Organization Structure، Notifications، Activity & Audit Logs، Global Search، System Settings |
| الإدارة والعمل اليومي (Management)                        | 7     | Dashboard، Tasks، Projects، Calendar & Reminders، Approval Center، Document Management، Sales Tracker                                     |
| العملاء والمبيعات والتسويق (Commercial)                   | 6     | Clients، CRM، Field Visits، Sales، Sales Reps, Targets & Territories، Marketing & Campaigns                                               |
| المالية والحسابات (Finance)                               | 5     | Accounting & General Ledger، Accounts Payable، Accounts Receivable، Expenses & Payments، Financial Reports                                |
| الموارد البشرية (Human Resources)                         | 5     | Employees، Recruitment، Attendance & Leaves، Payroll، Performance & Trainings                                                             |
| التشغيل والمخازن والإنتاج (Operations)                    | 4     | Warehouses & Inventory، Batch & Expiry، Purchasing & Suppliers، Manufacturing                                                             |
| الجودة والمطابقة (Quality & Compliance)                   | 4     | Quality Control، Quality Management System، Regulatory Affairs & Product Registration، Document Control                                   |
| المنتجات والاستوديو الإبداعي (Products & Creative Studio) | 4     | Product Management، Product Content، Brochures, Materials & Brand Assets، Design Requests & Creative Approval                             |
| الرقمنة والتكاملات (Digital)                              | 2     | E-commerce Store، API Management, Webhooks & Integration Logs                                                                             |
| إدارة تكنولوجيا المعلومات (IT Management)                 | 3     | IT Helpdesk & Tickets، IT Assets & Licenses، IT Requests & Knowledge Base                                                                 |
| ذكاء الأعمال (Business Intelligence)                      | 2     | Reports & Analytics، KPI Dashboards                                                                                                       |

## النظام الأساسي — Core System

أي موديول تاني بيقف على القسم ده. مفيش شاشة بتتبني قبل ما الصلاحيات والهيكل التنظيمي يخلصوا.

### Auth & Sessions

- **يغطي:** Authentication
- **الشاشات:** تسجيل الدخول (بريد أو موبايل + كلمة سر)، نسيت كلمة المرور / إعادة التعيين، تغيير كلمة المرور، جلساتي والأجهزة المسجلة
- **الجداول:** `users`، `user_sessions`، `password_reset_tokens`، `login_attempts`
- **الـ API:** `POST /auth/login`، `POST /auth/refresh`، `POST /auth/logout`، `POST /auth/forgot-password`، `POST /auth/reset-password`، `GET /auth/me`

### Users, Roles & Permissions

- **يغطي:** Users، Roles، Permissions
- **الشاشات:** قائمة المستخدمين، إنشاء وتعديل مستخدم، الأدوار، مصفوفة الصلاحيات (Role × Permission)
- **الجداول:** `users`، `roles`، `permissions`، `role_permissions`، `user_roles`، `user_branches`
- **الـ API:** `GET /users`، `POST /users`، `PATCH /users/:id`، `GET /roles`، `POST /roles`، `PUT /roles/:id/permissions`، `GET /permissions`

### Organization Structure

- **يغطي:** Organization Structure، Departments، Branches
- **الشاشات:** شجرة الهيكل التنظيمي، إدارة الأقسام، إدارة الفروع، مراكز التكلفة
- **الجداول:** `branches`، `departments`، `positions`، `cost_centers`
- **الـ API:** `GET /org/tree`، `CRUD /branches`، `CRUD /departments`، `CRUD /positions`، `CRUD /cost-centers`

### Notifications

- **يغطي:** Notifications
- **الشاشات:** مركز الإشعارات (in-app)، إعدادات الإشعارات لكل مستخدم، قوالب الرسائل (in-app / email)
- **الجداول:** `notifications`، `notification_templates`، `notification_preferences`
- **الـ API:** `GET /notifications`، `PATCH /notifications/:id/read`، `POST /notifications/broadcast`، `CRUD /notification-templates`

### Activity & Audit Logs

- **يغطي:** Activity Logs، Audit Logs
- **الشاشات:** سجل النشاط (من عمل إيه وامتى)، سجل التدقيق بفلاتر (مستخدم / كيان / نوع العملية / تاريخ)، تفاصيل التغيير قبل وبعد
- **الجداول:** `activity_logs`، `audit_logs`
- **الـ API:** `GET /logs/activity`، `GET /logs/audit`، `GET /logs/audit/:id`

### Global Search

- **يغطي:** Global Search
- **الشاشات:** شريط البحث العام (Ctrl + K) من أي شاشة، صفحة نتائج مجمعة بالتصنيف
- **الجداول:** `search_documents (view + tsvector)`
- **الـ API:** `GET /search?q=`، `GET /search/suggest?q=`

### System Settings

- **يغطي:** System Settings
- **الشاشات:** بيانات الشركة، السنة المالية والعملة والضريبة، مسلسلات الترقيم (فواتير، أوامر، قيود)، إعدادات اللغة والمنطقة الزمنية، إعدادات التكاملات
- **الجداول:** `settings`، `number_sequences`، `currencies`، `tax_rates`، `fiscal_years`
- **الـ API:** `GET /settings`، `PATCH /settings`، `CRUD /number-sequences`، `CRUD /tax-rates`، `CRUD /fiscal-years`

## الإدارة والعمل اليومي — Management

ده اللي بيخلي النظام مستخدم كل يوم: مهام، مشاريع، تقويم، موافقات، مستندات، ومتابعة مبيعات.

### Dashboard

- **يغطي:** Dashboard
- **الشاشات:** داشبورد الموديولات (زي رسمتك: بلوكات لكل موديول حسب صلاحية المستخدم)، داشبورد تشغيلي بالـ KPIs حسب الدور، تخصيص الودجات وترتيبها
- **الجداول:** `dashboard_widgets`، `user_dashboard_layout`
- **الـ API:** `GET /dashboard/modules`، `GET /dashboard/summary`، `GET /dashboard/widgets/:key`، `PUT /dashboard/layout`

### Tasks

- **يغطي:** Tasks
- **الشاشات:** مهامي، لوحة المهام (kanban + قائمة)، تفاصيل مهمة (تعليقات، مرفقات، مسؤول، موعد)
- **الجداول:** `tasks`، `task_comments`، `task_attachments`، `task_watchers`
- **الـ API:** `CRUD /tasks`، `PATCH /tasks/:id/status`، `POST /tasks/:id/comments`، `GET /tasks/my`

### Projects

- **يغطي:** Projects
- **الشاشات:** قائمة المشاريع، تفاصيل مشروع (مراحل + مهام + فريق + ميزانية)، خط زمني مبسط (Gantt)
- **الجداول:** `projects`، `project_members`، `project_milestones`، `project_tasks`
- **الـ API:** `CRUD /projects`، `CRUD /projects/:id/milestones`، `POST /projects/:id/members`، `GET /projects/:id/timeline`

### Calendar & Reminders

- **يغطي:** Calendar، Rental Reminders
- **الشاشات:** تقويم شهري / أسبوعي / يومي، إنشاء حدث ودعوة، قائمة التذكيرات (إيجارات، عقود، تجديدات، رخص)، إعداد التذكير (قبل بكام يوم، لمين)
- **الجداول:** `calendar_events`، `calendar_attendees`، `reminders`، `reminder_recipients`، `recurring_rules`
- **الـ API:** `CRUD /calendar/events`، `CRUD /reminders`، `GET /reminders/due`، `POST /reminders/:id/snooze`

### Approval Center

- **يغطي:** Approval Center
- **الشاشات:** صندوق الموافقات (inbox)، تفاصيل الطلب + سجل الموافقات والتعليقات، إعداد مسارات الموافقة (شروط + خطوات + حدود مبلغ)
- **الجداول:** `approval_workflows`، `approval_steps`، `approval_requests`، `approval_actions`
- **الـ API:** `GET /approvals/inbox`، `POST /approvals/:id/approve`، `POST /approvals/:id/reject`، `CRUD /approval-workflows`، `GET /approvals/:id/history`

### Document Management

- **يغطي:** Document Management
- **الشاشات:** مستودع المستندات (فولدرات وشجرة)، رفع مستند وإصدار جديد، تفاصيل مستند + الإصدارات + المعاينة، صلاحيات الوصول والمشاركة الداخلية
- **الجداول:** `document_folders`، `documents`، `document_versions`، `document_permissions`
- **الـ API:** `GET /documents`، `POST /documents`، `POST /documents/:id/versions`، `GET /documents/:id/download`، `PUT /documents/:id/permissions`

### Sales Tracker

- **يغطي:** Sales Tracker
- **الشاشات:** متابعة المبيعات اليومية (هدف / فعلي / نسبة)، خط سير المندوب اليومي، متابعة الأهداف الشهرية مقابل الفعلي
- **الجداول:** `sales_targets`، `sales_daily_snapshots (view)`
- **الـ API:** `GET /sales-tracker/daily`، `GET /sales-tracker/rep/:id`، `GET /sales-tracker/team`

## العملاء والمبيعات والتسويق — Commercial

قلب الشغل التجاري: من lead لحد أمر بيع وهدف مندوب. كل موديول هنا بيعتمد على العملاء والمنتجات.

### Clients

- **يغطي:** Clients
- **الشاشات:** قائمة العملاء بفلاتر (نوع، منطقة، مندوب، حالة)، ملف العميل 360 (بيانات، فواتير، زيارات، مرفقات، كشف حساب)، إضافة وتعديل عميل، حدود الائتمان وحالة الحساب
- **الجداول:** `clients`، `client_contacts`، `client_addresses`، `client_documents`، `client_credit_limits`
- **الـ API:** `CRUD /clients`، `GET /clients/:id/360`، `POST /clients/:id/contacts`، `GET /clients/:id/statement`

### CRM

- **يغطي:** CRM
- **الشاشات:** Pipeline بالمراحل (kanban)، تفاصيل الفرصة (قيمة، احتمال، منافسين، مرفقات)، الأنشطة والمتابعات، مصادر العملاء وتقارير التحويل
- **الجداول:** `leads`، `opportunities`، `opportunity_stages`، `crm_activities`، `lead_sources`
- **الـ API:** `CRUD /leads`، `CRUD /opportunities`، `PATCH /opportunities/:id/stage`، `CRUD /crm/activities`، `GET /crm/funnel`

### Field Visits

- **يغطي:** Field Visits
- **الشاشات:** خطة الزيارات الأسبوعية، تسجيل زيارة (موقع GPS، صور، ملاحظات، نتيجة)، تقرير الزيارات (per rep / per client)
- **الجداول:** `field_visits`، `visit_checkins`، `visit_photos`، `visit_plans`
- **الـ API:** `CRUD /visits`، `POST /visits/:id/checkin`، `GET /visits/report`، `GET /visits/plan`

### Sales

- **يغطي:** Sales
- **الشاشات:** إنشاء أمر بيع (بنود، خصم، ضريبة، مخزن)، قائمة أوامر البيع وحالاتها، تفاصيل أمر + الطباعة، مرتجعات البيع، فاتورة بيع وإيصال
- **الجداول:** `sales_orders`، `sales_order_items`، `sales_invoices`، `sales_returns`، `sales_return_items`، `price_lists`
- **الـ API:** `CRUD /sales/orders`، `POST /sales/orders/:id/confirm`، `POST /sales/invoices`، `POST /sales/returns`، `GET /sales/orders/:id/pdf`

### Sales Reps, Targets & Territories

- **يغطي:** Sales Representatives، Targets، Territories
- **الشاشات:** قائمة المناديب وبياناتهم، تعيين المناطق (territories) للمندوبين، إدخال الأهداف الشهرية (بالمنتج / بالعميل)، لوحة تحقيق الهدف
- **الجداول:** `sales_reps`، `territories`، `territory_assignments`، `sales_targets`، `target_lines`
- **الـ API:** `CRUD /sales-reps`، `CRUD /territories`، `CRUD /sales-targets`، `GET /sales-targets/achievement`

### Marketing & Campaigns

- **يغطي:** Marketing، Campaign Management
- **الشاشات:** قائمة الحملات، تفاصيل حملة (ميزانية، شريحة، قنوات، جدول)، متابعة النتائج (leads، تكلفة، ROI)، تقويم الحملات
- **الجداول:** `campaigns`، `campaign_channels`، `campaign_budgets`، `campaign_results`، `marketing_segments`
- **الـ API:** `CRUD /campaigns`، `POST /campaigns/:id/results`، `GET /campaigns/:id/roi`، `GET /campaigns/calendar`

## المالية والحسابات — Finance

أي موديول بيصرف أو بيحصّل بيمر من هنا. القاعدة: مفيش حركة مالية من غير قيد.

### Accounting & General Ledger

- **يغطي:** Accounting، General Ledger
- **الشاشات:** دليل الحسابات (شجرة)، قيود اليومية (إدخال، ترحيل، عكس)، ميزان المراجعة، دفتر الأستاذ لحساب، إقفال الفترة
- **الجداول:** `accounts`، `journal_entries`، `journal_lines`، `fiscal_periods`
- **الـ API:** `CRUD /accounts`، `CRUD /journal-entries`، `POST /journal-entries/:id/post`، `POST /journal-entries/:id/reverse`، `GET /reports/trial-balance`، `GET /reports/ledger/:accountId`

### Accounts Payable

- **يغطي:** Accounts Payable
- **الشاشات:** فواتير الموردين، أعمار الديون (aging)، أوامر الدفع وتخصيص المدفوعات، تسوية الفروق
- **الجداول:** `supplier_invoices`، `supplier_invoice_lines`، `payment_allocations`
- **الـ API:** `CRUD /ap/invoices`، `GET /ap/aging`، `POST /ap/payments`، `GET /ap/supplier/:id/statement`

### Accounts Receivable

- **يغطي:** Accounts Receivable
- **الشاشات:** فواتير العملاء، أعمار الديون، التحصيلات والإيصالات، إشعارات دائنة ومدينة
- **الجداول:** `customer_invoices`، `customer_invoice_lines`، `receipts`، `credit_notes`
- **الـ API:** `CRUD /ar/invoices`، `GET /ar/aging`، `POST /ar/receipts`، `POST /ar/credit-notes`، `GET /ar/client/:id/statement`

### Expenses & Payments

- **يغطي:** Expenses، Payments
- **الشاشات:** طلب مصروف (بنود + مرفقات + موافقة)، قائمة المصروفات، سجل المدفوعات (صادر ووارد)، تسجيل دفعة وإيصال
- **الجداول:** `expense_categories`، `expenses`، `expense_items`، `expense_attachments`، `payments`، `payment_methods`
- **الـ API:** `CRUD /expenses`، `POST /expenses/:id/submit`، `CRUD /payments`، `GET /payments/:id/receipt`

### Financial Reports

- **يغطي:** Financial Reports
- **الشاشات:** مركز التقارير المالية، قائمة الدخل، الميزانية العمومية، التدفقات النقدية، تقرير الضريبة (VAT)
- **الجداول:** `report_definitions`، `report_runs`
- **الـ API:** `GET /reports/income-statement`، `GET /reports/balance-sheet`، `GET /reports/cashflow`، `GET /reports/vat`، `POST /reports/:key/export`

## الموارد البشرية — Human Resources

الموظف هو المستخدم في النظام. اربط ملف الموظف بحساب المستخدم من أول يوم في الموديول.

### Employees

- **يغطي:** Employees
- **الشاشات:** قائمة الموظفين، ملف الموظف (بيانات، عقد، مستندات، راتب، إجازات)، الهيكل الوظيفي (org chart)، انتهاء الخدمة
- **الجداول:** `employees`، `employee_contracts`، `employee_documents`، `employee_bank_accounts`، `employee_history`
- **الـ API:** `CRUD /employees`، `GET /employees/:id`، `POST /employees/:id/documents`، `POST /employees/:id/terminate`، `GET /employees/org-chart`

### Recruitment

- **يغطي:** Recruitment
- **الشاشات:** طلبات التوظيف (requisitions)، الوظائف المفتوحة، المرشحين ومراحلهم (pipeline)، جدولة المقابلات وتقييمها
- **الجداول:** `job_requisitions`، `job_postings`، `candidates`، `candidate_stages`، `interviews`، `interview_feedback`
- **الـ API:** `CRUD /recruitment/requisitions`، `CRUD /recruitment/candidates`، `PATCH /candidates/:id/stage`، `CRUD /recruitment/interviews`

### Attendance & Leaves

- **يغطي:** Attendance، Leave Management
- **الشاشات:** تسجيل حضور وانصراف، تقرير الحضور الشهري، طلب إجازة وموافقتها، أرصدة الإجازات، العطلات الرسمية والورديات
- **الجداول:** `attendance_records`، `shifts`، `leave_types`، `leave_requests`، `leave_balances`، `holidays`
- **الـ API:** `POST /attendance/check-in`، `POST /attendance/check-out`، `GET /attendance/monthly`، `CRUD /leaves`، `GET /leaves/balances`، `CRUD /holidays`

### Payroll

- **يغطي:** Payroll
- **الشاشات:** مكونات الراتب (بدلات وخصومات)، إعداد مسير الرواتب الشهري، مسير الشهر (مراجعة واعتماد)، كشف راتب الموظف، ترحيل المسير إلى قيد
- **الجداول:** `salary_components`، `employee_salaries`، `payroll_runs`، `payroll_items`، `payroll_adjustments`
- **الـ API:** `CRUD /payroll/components`، `POST /payroll/runs`، `POST /payroll/runs/:id/calculate`، `POST /payroll/runs/:id/approve`، `GET /payroll/payslip/:itemId`، `POST /payroll/runs/:id/post-to-gl`

### Performance & Trainings

- **يغطي:** Performance Management، Trainings
- **الشاشات:** دورات التقييم (KPIs وأهداف)، تقييم موظف (ذاتي ثم مدير)، خطط التدريب السنوية، جلسات تدريب وحضور وتقييم أثر
- **الجداول:** `performance_cycles`، `performance_reviews`، `review_items`، `trainings`، `training_sessions`، `training_attendees`
- **الـ API:** `CRUD /performance/cycles`، `POST /performance/reviews`، `POST /performance/reviews/:id/submit`، `CRUD /trainings`، `POST /trainings/:id/attendance`

## التشغيل والمخازن والإنتاج — Operations

أثقل جزء في النظام لأنه بيتعامل مع كميات وباتشات وصلاحية. اعمل حسابك إنه بياخد وقت أكبر من المتوقع.

### Warehouses & Inventory

- **يغطي:** Warehouses، Inventory، Stocks & Transfers
- **الشاشات:** قائمة المخازن والمواقع، أرصدة المخزون لكل مخزن، كارت الصنف وحركته، تحويل بين مخازن، جرد وتسويات
- **الجداول:** `warehouses`، `stock_balances`، `stock_movements`، `stock_transfers`، `stock_transfer_items`، `stock_counts`، `stock_count_items`
- **الـ API:** `CRUD /warehouses`، `GET /inventory/balances`، `GET /inventory/movements/:itemId`، `POST /inventory/transfers`، `POST /inventory/adjustments`، `CRUD /inventory/counts`

### Batch & Expiry

- **يغطي:** Batch Tracking، Expiry Management
- **الشاشات:** قائمة الباتشات، تتبع باتش من الاستلام للمريض، تقرير الصلاحية (30 / 60 / 90 يوم)، حجز أو إتلاف باتش
- **الجداول:** `batches`، `batch_movements`، `batch_holds`، `expiry_alerts`
- **الـ API:** `GET /batches`، `GET /batches/:id/trace`، `GET /expiry/alerts`، `POST /batches/:id/hold`، `POST /batches/:id/dispose`

### Purchasing & Suppliers

- **يغطي:** Purchasing، Suppliers
- **الشاشات:** طلب شراء وموافقته، أمر شراء، استلام بضاعة (GRN) وفحص أولي، ملف المورد، تقييم المورد
- **الجداول:** `purchase_requests`، `purchase_orders`، `purchase_order_items`، `goods_receipts`، `goods_receipt_items`، `suppliers`، `supplier_contacts`، `supplier_evaluations`
- **الـ API:** `CRUD /purchasing/requests`، `CRUD /purchasing/orders`، `POST /purchasing/receipts`، `CRUD /suppliers`، `POST /suppliers/:id/evaluations`

### Manufacturing

- **يغطي:** Manufacturing، Production Planning، Bills of Materials
- **الشاشات:** قائمة BOMs، محرر BOM (مواد + عمليات + هدر)، خطة الإنتاج الأسبوعية والشهرية، أمر تشغيل (work order)، صرف مواد واستلام إنتاج
- **الجداول:** `boms`، `bom_items`، `bom_operations`، `production_plans`، `work_orders`، `work_order_materials`، `work_order_outputs`
- **الـ API:** `CRUD /manufacturing/boms`، `CRUD /manufacturing/plans`، `POST /manufacturing/work-orders`، `POST /work-orders/:id/issue-materials`، `POST /work-orders/:id/complete`، `GET /work-orders/:id/cost`

## الجودة والمطابقة — Quality & Compliance

النظام بيسجّل ويوثّق ويمنع الشغل على باتش مرفوض. مفيش ادعاء شهادة أو اعتماد تنظيمي من النظام نفسه.

### Quality Control

- **يغطي:** Quality Control، Batch Quality Checks
- **الشاشات:** خطة الفحص وحدود القبول، تنفيذ فحص (باراميتر، نتيجة، مرفق)، سجل نتائج الباتش، قرار الإفراج أو الحجز
- **الجداول:** `qc_specs`، `qc_parameters`، `qc_tests`، `qc_test_results`، `batch_releases`
- **الـ API:** `CRUD /qc/specs`، `POST /qc/tests`، `POST /qc/tests/:id/results`، `POST /qc/batches/:id/release`، `GET /qc/batches/:id/history`

### Quality Management System

- **يغطي:** Quality Management System
- **الشاشات:** إجراءات التشغيل (SOPs)، الانحرافات (deviations)، الإجراءات التصحيحية (CAPA)، الشكاوى، التدقيق الداخلي
- **الجداول:** `qms_procedures`، `deviations`، `capas`، `complaints`، `internal_audits`
- **الـ API:** `CRUD /qms/procedures`، `CRUD /qms/deviations`، `CRUD /qms/capas`، `CRUD /qms/complaints`، `CRUD /qms/audits`

### Regulatory Affairs & Product Registration

- **يغطي:** Regulatory Affairs، Product Registration
- **الشاشات:** سجل المنتجات المسجلة، ملف تسجيل منتج (جهة، رقم، تاريخ، مرفقات)، تنبيهات التجديد، متابعة الطلبات المقدمة
- **الجداول:** `regulatory_bodies`، `registrations`، `registration_documents`، `registration_renewals`
- **الـ API:** `CRUD /regulatory/registrations`، `GET /regulatory/renewals-due`، `POST /registrations/:id/documents`، `GET /regulatory/products/:id/status`

### Document Control

- **يغطي:** Document Control
- **الشاشات:** سجل الوثائق الخاضعة للرقابة (كود، إصدار، سريان)، دورة المراجعة والاعتماد، سجل التوزيع والإقرار بالاستلام، أرشيف الإصدارات القديمة
- **الجداول:** `controlled_documents`، `document_revisions`، `document_distributions`، `document_acknowledgements`
- **الـ API:** `CRUD /document-control`، `POST /document-control/:id/revisions`، `POST /document-control/:id/approve`، `POST /document-control/:id/acknowledge`

## المنتجات والاستوديو الإبداعي — Products & Creative Studio

بيتبني بدري لأنه مرجع لكل الموديولات: مفيش أمر بيع ولا إنتاج من غير منتج كامل البيانات.

### Product Management

- **يغطي:** Product Management، Categories
- **الشاشات:** قائمة المنتجات بفلاتر، إنشاء وتعديل منتج (باركود، وحدة، سعر، ضريبة، حالة التسجيل)، شجرة الفئات، استيراد وتصدير Excel
- **الجداول:** `products`، `product_categories`، `product_units`، `product_prices`، `product_barcodes`
- **الـ API:** `CRUD /products`، `CRUD /product-categories`، `POST /products/import`، `GET /products/export`، `GET /products/:id`

### Product Content

- **يغطي:** Product Specifications، Product Images، Documents
- **الشاشات:** محرر المواصفات (خصائص ديناميكية لكل فئة)، معرض صور المنتج، مستندات المنتج (نشرات، شهادات، مواصفات)
- **الجداول:** `product_attributes`، `product_attribute_values`، `product_media`، `product_documents`
- **الـ API:** `GET /products/:id/specs`، `PUT /products/:id/specs`، `POST /products/:id/media`، `CRUD /products/:id/documents`

### Brochures, Materials & Brand Assets

- **يغطي:** Brochure Management، Marketing Materials، Brand Assets
- **الشاشات:** مكتبة البروشورات وإصداراتها، مكتبة المواد التسويقية، مكتبة الأصول (لوجو، ألوان، خطوط، صور)
- **الجداول:** `brochures`، `brochure_versions`، `marketing_materials`، `brand_assets`، `asset_collections`
- **الـ API:** `CRUD /brochures`، `POST /brochures/:id/versions`، `CRUD /marketing-materials`، `CRUD /brand-assets`، `GET /brand-assets/download/:id`

### Design Requests & Creative Approval

- **يغطي:** Poster Design Requests، Creative Approval Workflow
- **الشاشات:** طلب تصميم (بريف، مقاس، مرفقات، موعد تسليم)، لوحة استوديو التصميم (kanban)، مراجعة وتعليقات على التسليمات، اعتماد نهائي وأرشفة
- **الجداول:** `design_requests`، `design_request_comments`، `design_deliverables`، `creative_approvals`
- **الـ API:** `CRUD /design-requests`، `PATCH /design-requests/:id/status`، `POST /design-requests/:id/deliverables`، `POST /deliverables/:id/approve`، `POST /deliverables/:id/request-changes`

## الرقمنة والتكاملات — Digital

المتجر الإلكتروني هو آخر حاجة بتتبني، لأنه بيستهلك كل حاجة قبله: منتجات، أسعار، مخزون، أوردرات.

### E-commerce Store

- **يغطي:** E-commerce store website، E-commerce Integration
- **الشاشات:** واجهة المتجر (رئيسية، فئة، منتج، سلة، دفع)، حساب العميل وطلباته، لوحة إدارة المتجر (منتجات معروضة، أسعار، أوردرات)، مزامنة المخزون والأسعار
- **الجداول:** `store_products`، `store_orders`، `store_order_items`، `store_customers`، `sync_jobs`
- **الـ API:** `GET /store/catalog`، `CRUD /store/products`، `POST /store/orders`، `POST /store/orders/:id/fulfill`، `POST /integration/sync`

### API Management, Webhooks & Integration Logs

- **يغطي:** API Management، Webhooks، Integration Logs
- **الشاشات:** مفاتيح الـ API وصلاحياتها، إدارة الـ Webhooks (URL، الأحداث، السر)، سجل التكاملات (request / response)، إعادة إرسال محاولة فاشلة
- **الجداول:** `api_keys`، `webhook_endpoints`، `webhook_deliveries`، `integration_logs`
- **الـ API:** `CRUD /api-keys`، `CRUD /webhooks`، `GET /webhooks/:id/deliveries`، `GET /integration-logs`، `POST /integration-logs/:id/retry`

## إدارة تكنولوجيا المعلومات — IT Management

موديول داخلي خفيف. ممكن يتأجل من غير ما يأثر على باقي النظام، لكنه بيوفر وقت فريق الـ IT.

### IT Helpdesk & Tickets

- **يغطي:** IT Helpdesk، Technical Support Tickets
- **الشاشات:** بوابة تقديم تذكرة، قائمة التذاكر مع SLA، تفاصيل تذكرة ومحادثة، تقرير الأداء والـ SLA
- **الجداول:** `ticket_categories`، `tickets`، `ticket_messages`، `sla_policies`
- **الـ API:** `CRUD /it/tickets`، `POST /it/tickets/:id/messages`، `PATCH /it/tickets/:id/status`، `GET /it/sla-report`

### IT Assets & Licenses

- **يغطي:** Hardware Assets، Software Licenses
- **الشاشات:** سجل الأصول والعهد، تسليم واستلام عهدة، سجل التراخيص (عدد المقاعد، الانتهاء)، تنبيهات التجديد
- **الجداول:** `it_assets`، `asset_assignments`، `software_licenses`، `license_seats`
- **الـ API:** `CRUD /it/assets`، `POST /it/assets/:id/assign`، `POST /it/assets/:id/return`، `CRUD /it/licenses`، `GET /it/licenses/expiring`

### IT Requests & Knowledge Base

- **يغطي:** IT Requests، Knowledge Base
- **الشاشات:** طلب IT (صلاحية، برنامج، جهاز) وموافقته، مكتبة المعرفة والبحث، مقال مساعد وتقييمه
- **الجداول:** `it_requests`، `kb_categories`، `kb_articles`، `kb_feedback`
- **الـ API:** `CRUD /it/requests`، `CRUD /kb/articles`، `GET /kb/search`، `POST /kb/articles/:id/feedback`

## ذكاء الأعمال — Business Intelligence

بيتبني على داتا حقيقية من المراحل اللي قبله. أي تقرير بيتبني قبل ما الداتا تكون موجودة بيطلع فاضي.

### Reports & Analytics

- **يغطي:** Management Reports، Sales Analytics، Financial Analytics، Employee Performance، Product Performance، Cashflow Reports
- **الشاشات:** مركز التقارير، تحليلات المبيعات (منطقة، مندوب، منتج، عميل)، تحليلات مالية، أداء الموظفين، أداء المنتجات، تقرير التدفق النقدي
- **الجداول:** `report_definitions`، `report_runs`، `analytics_daily (view)`
- **الـ API:** `GET /bi/sales`، `GET /bi/finance`، `GET /bi/products`، `GET /bi/hr`، `GET /bi/cashflow`، `POST /bi/export`

### KPI Dashboards

- **يغطي:** KPI Dashboards
- **الشاشات:** لوحة KPIs تنفيذية، لوحة مبيعات، لوحة تشغيل ومخزون، إعداد مؤشر (مقياس، هدف، دورية، مسؤول)
- **الجداول:** `kpis`، `kpi_targets`، `kpi_snapshots`
- **الـ API:** `CRUD /kpis`، `GET /kpis/dashboard`، `GET /kpis/:id/history`، `PUT /kpis/:id/targets`

---

# المراحل

الترتيب مش اختياري: الأساس الأول (مستخدمين وصلاحيات وهيكل تنظيمي)، وبعده اللي بيستخدمه كل الموديولات (منتجات ومستندات وموافقات)، وبعده التجاري، فالمالية والموارد البشرية، فالمخازن والمشتريات، فالتصنيع، فالجودة، فالتقارير، والمتجر الإلكتروني آخر حاجة.

الجدول محسوب على أساس ٥ أيام عمل في الأسبوع، والأجازة الجمعة والسبت. الإجمالي 266 يوم عمل، يعني حوالي 53 أسبوع. التواريخ تقريبية وبتفترض بداية من غير عطلات رسمية، فحط هامش أسبوعين على الأقل في السنة.

## كل المراحل

| #   | المرحلة                                                          | المدة  | الأسابيع | من             | إلى            | الموديولات                                                                                                                                |
| --- | ---------------------------------------------------------------- | ------ | -------- | -------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 0   | التأسيس (Foundation)                                             | 10 يوم | 2        | 13 ديسمبر 2026 | 24 ديسمبر 2026 | Monorepo، Docker، Prisma، CI، Design System                                                                                               |
| 1   | النظام الأساسي (Core System)                                     | 24 يوم | 5        | 27 ديسمبر 2026 | 27 يناير 2027  | Auth & Sessions، Users, Roles & Permissions، Organization Structure، Notifications، Activity & Audit Logs، Global Search، System Settings |
| 2   | مساحة العمل اليومية (Workspace & Management)                     | 18 يوم | 4        | 28 يناير 2027  | 22 فبراير 2027 | Dashboard، Tasks، Projects، Calendar & Reminders، Approval Center، Document Management، Sales Tracker                                     |
| 3   | المنتجات والاستوديو الإبداعي (Products & Creative Studio)        | 18 يوم | 4        | 23 فبراير 2027 | 18 مارس 2027   | Product Management، Product Content، Brochures, Materials & Brand Assets، Design Requests & Creative Approval                             |
| 4   | العملاء والـ CRM والمبيعات (Clients, CRM & Sales)                | 24 يوم | 5        | 21 مارس 2027   | 21 أبريل 2027  | Clients، CRM، Field Visits، Sales، Sales Reps, Targets & Territories                                                                      |
| 5   | التسويق والحملات (Marketing & Campaigns)                         | 10 يوم | 2        | 22 أبريل 2027  | 5 مايو 2027    | Marketing & Campaigns                                                                                                                     |
| 6   | المالية (Finance)                                                | 24 يوم | 5        | 6 مايو 2027    | 8 يونيو 2027   | Accounting & General Ledger، Accounts Payable، Accounts Receivable، Expenses & Payments، Financial Reports                                |
| 7   | الموارد البشرية (Human Resources)                                | 24 يوم | 5        | 9 يونيو 2027   | 12 يوليو 2027  | Employees، Recruitment، Attendance & Leaves، Payroll، Performance & Trainings                                                             |
| 8   | المخازن والمشتريات والموردين (Inventory, Purchasing & Suppliers) | 24 يوم | 5        | 13 يوليو 2027  | 15 أغسطس 2027  | Warehouses & Inventory، Batch & Expiry، Purchasing & Suppliers                                                                            |
| 9   | التصنيع والإنتاج (Manufacturing)                                 | 14 يوم | 3        | 16 أغسطس 2027  | 2 سبتمبر 2027  | Manufacturing                                                                                                                             |
| 10  | الجودة والمطابقة (Quality & Compliance)                          | 18 يوم | 4        | 5 سبتمبر 2027  | 28 سبتمبر 2027 | Quality Control، Quality Management System، Regulatory Affairs & Product Registration، Document Control                                   |
| 11  | إدارة الـ IT (IT Management)                                     | 10 يوم | 2        | 29 سبتمبر 2027 | 12 أكتوبر 2027 | IT Helpdesk & Tickets، IT Assets & Licenses، IT Requests & Knowledge Base                                                                 |
| 12  | ذكاء الأعمال والتقارير (Business Intelligence)                   | 14 يوم | 3        | 13 أكتوبر 2027 | 1 نوفمبر 2027  | Reports & Analytics، KPI Dashboards                                                                                                       |
| 13  | المتجر الإلكتروني والتكاملات (E-commerce & Integrations)         | 22 يوم | 4        | 2 نوفمبر 2027  | 1 ديسمبر 2027  | E-commerce Store، API Management, Webhooks & Integration Logs                                                                             |
| 14  | التثبيت والإطلاق (Hardening & Launch)                            | 12 يوم | 2        | 2 ديسمبر 2027  | 19 ديسمبر 2027 | Performance، Backup، Docs، Training، Launch                                                                                               |

## المرحلة 0 — التأسيس (Foundation)

10 يوم عمل، من 13 ديسمبر 2026 إلى 24 ديسمبر 2026.

**الهدف:** ريبو واحد شغال، Docker بيرفع قاعدة البيانات، الـ API والواجهة بيتكلموا مع بعض، ونظام تصميم واحد مثبت قبل أي شاشة.

**المخرجات:**

- Monorepo فيه apps/api و apps/web و packages/ui و packages/types
- Docker Compose فيه PostgreSQL و Redis و MinIO للتخزين
- Prisma متصل بقاعدة البيانات + أول migration
- Health check من الواجهة للـ API
- ملف CLAUDE.md فيه قواعد المشروع
- Design System متسجل في Stitch ومعاه شاشة login وداشبورد كنموذج

**خلصت لما:**

- docker compose up يرفع كل الخدمات بأمر واحد
- pnpm dev يشغل الـ API على 4000 والواجهة على 3000
- pnpm lint و pnpm typecheck و pnpm test بيعدوا من غير أخطاء
- Swagger مفتوح على /docs وفيه endpoint واحد على الأقل
- أول commit مدفوع على GitHub مع README فيه خطوات التشغيل

## المرحلة 1 — النظام الأساسي (Core System)

24 يوم عمل، من 27 ديسمبر 2026 إلى 27 يناير 2027.

**الهدف:** نظام مستخدمين وصلاحيات وهيكل تنظيمي كامل، بحيث أي موديول بعده يتبني على قواعد أمان جاهزة.

**المخرجات:**

- Auth كامل (تسجيل دخول، refresh، إعادة تعيين كلمة السر)
- Users و Roles و Permissions بمصفوفة صلاحيات
- الهيكل التنظيمي والأقسام والفروع ومراكز التكلفة
- الإشعارات الداخلية وقوالبها
- سجلات النشاط والتدقيق
- البحث العام والإعدادات ومسلسلات الترقيم

**خلصت لما:**

- أي endpoint جديد محمي بـ permission مش بس بـ login
- اختبار e2e: مستخدم بدون صلاحية بياخد 403
- كل عملية كتابة بتتسجل في audit log
- الواجهة فيها قائمة مستخدمين ومصفوفة صلاحيات شغالة فعليًا
- شاشة الدخول والداشبورد مطابقة لتصميم Stitch

## المرحلة 2 — مساحة العمل اليومية (Workspace & Management)

18 يوم عمل، من 28 يناير 2027 إلى 22 فبراير 2027.

**الهدف:** النظام يبقى قابل للاستخدام اليومي: مهام، مشاريع، تقويم، موافقات، مستندات، ومتابعة مبيعات.

**المخرجات:**

- الداشبورد الرئيسي بداشبورد الموديولات
- Tasks و Projects
- Calendar و Reminders (إيجارات وعقود وتجديدات)
- Approval Center بمسارات موافقة قابلة للإعداد
- Document Management بإصدارات وصلاحيات
- Sales Tracker

**خلصت لما:**

- دورة موافقة كاملة: طلب من موظف، موافقة مدير، إشعار للطرفين
- رفع مستند وإصدار جديد وفتح الإصدار القديم شغال
- تذكير إيجار بيظهر في التقويم وفي مركز الإشعارات
- الداشبورد بيظهر موديولات المستخدم حسب صلاحياته فقط

## المرحلة 3 — المنتجات والاستوديو الإبداعي (Products & Creative Studio)

18 يوم عمل، من 23 فبراير 2027 إلى 18 مارس 2027.

**الهدف:** كتالوج منتجات كامل بمواصفاته وصوره ومستنداته، ومكتبة مواد تسويقية واستوديو طلبات تصميم.

**المخرجات:**

- Products و Categories مع استيراد Excel
- المواصفات الديناميكية والصور والمستندات
- مكتبة البروشورات والمواد والأصول
- طلبات التصميم ودورة اعتمادها

**خلصت لما:**

- إضافة منتج كامل من الواجهة بمواصفاته وصوره في أقل من دقيقة
- المواصفات بتتغير حسب الفئة بدون تعديل كود
- طلب تصميم بيمشي من الطلب للاعتماد النهائي
- كل ملف مرفوع له نسخة واحدة على الأقل قابلة للتحميل

## المرحلة 4 — العملاء والـ CRM والمبيعات (Clients, CRM & Sales)

24 يوم عمل، من 21 مارس 2027 إلى 21 أبريل 2027.

**الهدف:** دورة بيع كاملة: عميل، فرصة، زيارة، أمر بيع، فاتورة، وهدف مندوب.

**المخرجات:**

- العملاء وملف 360
- CRM Pipeline والأنشطة
- الزيارات الميدانية
- أوامر البيع والفواتير والمرتجعات
- المناديب والمناطق والأهداف

**خلصت لما:**

- أمر بيع بيمر من مسودة لتأكيد لفاتورة، وبيأثر على المخزون والحساب
- ملف العميل 360 بيعرض فواتيره وزياراته وفرصه في شاشة واحدة
- لوحة تحقيق الهدف بتطلع نسبة صح مقابل الفعلي
- e2e: من إنشاء عميل لأمر بيع مؤكد في اختبار واحد

## المرحلة 5 — التسويق والحملات (Marketing & Campaigns)

10 يوم عمل، من 22 أبريل 2027 إلى 5 مايو 2027.

**الهدف:** حملات تسويقية بميزانية ونتائج، ومربوطة بالعملاء والفرص اللي جابتهم.

**المخرجات:**

- إدارة الحملات والقنوات
- الميزانية والمصروف الفعلي
- النتائج والـ ROI
- تقويم الحملات

**خلصت لما:**

- حملة بتسجل leads وبتتحسب تكلفتها وROI
- الحملة مرتبطة بمصدر العميل في الـ CRM

## المرحلة 6 — المالية (Finance)

24 يوم عمل، من 6 مايو 2027 إلى 8 يونيو 2027.

**الهدف:** دفتر أستاذ حقيقي وقيد مزدوج، وكل حركة مالية في النظام بتعمل قيد تلقائي.

**المخرجات:**

- دليل الحسابات والقيود والترحيل
- الحسابات الدائنة والمدينة وأعمار الديون
- المصروفات والمدفوعات
- التقارير المالية الأساسية

**خلصت لما:**

- كل قيد متوازن (مدين = دائن) ومستحيل يترحل لو مش متوازن
- فاتورة بيع بتعمل قيد تلقائي، ودفعة بتقفلها
- ميزان المراجعة بيطلع متوازن على داتا الاختبار
- إقفال فترة بيمنع الترحيل فيها

## المرحلة 7 — الموارد البشرية (Human Resources)

24 يوم عمل، من 9 يونيو 2027 إلى 12 يوليو 2027.

**الهدف:** من التوظيف للحضور للإجازات للراتب، وكل موظف مربوط بحساب مستخدم.

**المخرجات:**

- ملفات الموظفين والعقود
- التوظيف والمرشحين
- الحضور والإجازات
- مسير الرواتب وكشوف الرواتب
- التقييم والتدريب

**خلصت لما:**

- مسير رواتب شهر كامل بيتحسب ويترحل لقيد
- طلب إجازة بيخصم من الرصيد بعد الموافقة
- كشف راتب PDF بيتطبع صح بالعربي

## المرحلة 8 — المخازن والمشتريات والموردين (Inventory, Purchasing & Suppliers)

24 يوم عمل، من 13 يوليو 2027 إلى 15 أغسطس 2027.

**الهدف:** حركة مخزون دقيقة بالباتش والصلاحية، ودورة شراء من الطلب للاستلام.

**المخرجات:**

- المخازن والأرصدة والحركات
- التحويلات والجرد والتسويات
- الباتشات وتتبعها وتنبيهات الصلاحية
- طلبات وأوامر الشراء والاستلام
- ملفات الموردين وتقييمهم

**خلصت لما:**

- أي حركة مخزون ليها سجل ومصدر (مبيعات، شراء، تحويل، تسوية)
- الرصيد بيطابق مجموع الحركات في اختبار
- باتش قريب الانتهاء بيظهر في التقرير قبل 90 يوم
- استلام بضاعة بيزود الرصيد وبيعمل قيد ومستحق للمورد

## المرحلة 9 — التصنيع والإنتاج (Manufacturing)

14 يوم عمل، من 16 أغسطس 2027 إلى 2 سبتمبر 2027.

**الهدف:** من BOM لخطة إنتاج لأمر تشغيل بيصرف مواد ويستلم إنتاج بتكلفة.

**المخرجات:**

- BOMs بموادها وعملياتها
- خطة إنتاج
- أوامر تشغيل وصرف واستلام
- تكلفة الأمر

**خلصت لما:**

- أمر تشغيل بيصرف مواد من المخزن وبيستلم إنتاج بباتش جديد
- التكلفة بتتحسب من المواد + التشغيل
- مفيش صرف من غير رصيد كافي (validation)

## المرحلة 10 — الجودة والمطابقة (Quality & Compliance)

18 يوم عمل، من 5 سبتمبر 2027 إلى 28 سبتمبر 2027.

**الهدف:** فحص جودة موثّق، وإفراج على الباتشات، وسجل وثائق وإجراءات وملفات تسجيل.

**المخرجات:**

- حدود الفحص ونتائجه وقرار الإفراج
- إجراءات QMS والانحرافات والـ CAPA والشكاوى
- سجل التسجيلات وتنبيهات التجديد
- ضبط الوثائق وإصداراتها وتوزيعها

**خلصت لما:**

- باتش مرفوض في الفحص مش بيتصرف منه مخزون
- كل قرار إفراج له مستخدم وتاريخ وسبب
- وثيقة خاضعة للرقابة ليها إصدار ساري وإصدار مؤرشف

## المرحلة 11 — إدارة الـ IT (IT Management)

10 يوم عمل، من 29 سبتمبر 2027 إلى 12 أكتوبر 2027.

**الهدف:** تذاكر دعم وأصول وتراخيص ومكتبة معرفة داخلية.

**المخرجات:**

- التذاكر والـ SLA
- الأصول والعهد
- التراخيص وتجديدها
- طلبات IT ومكتبة المعرفة

**خلصت لما:**

- تذكرة بتمشي من الفتح للإغلاق مع SLA محسوب
- عهدة متسلمة ومرتجعة مسجلة على الموظف

## المرحلة 12 — ذكاء الأعمال والتقارير (Business Intelligence)

14 يوم عمل، من 13 أكتوبر 2027 إلى 1 نوفمبر 2027.

**الهدف:** تقارير ولوحات KPI مبنية على داتا الموديولات الحقيقية، بتصدير Excel وPDF.

**المخرجات:**

- تقارير إدارية ومبيعات ومالية وأداء
- تقرير تدفق نقدي
- لوحات KPI قابلة للإعداد
- التصدير والجدولة

**خلصت لما:**

- كل رقم في التقرير ليه نفس النتيجة لو اتحسب من الشاشة التفصيلية
- تقرير كبير (100 ألف صف) بيفتح في أقل من 3 ثواني
- تصدير Excel وPDF شغال بالعربي

## المرحلة 13 — المتجر الإلكتروني والتكاملات (E-commerce & Integrations)

22 يوم عمل، من 2 نوفمبر 2027 إلى 1 ديسمبر 2027.

**الهدف:** متجر بيبيع من نفس المخزون والأسعار، وواجهات تكامل موثقة بمفاتيح وwebhooks وسجلات.

**المخرجات:**

- واجهة المتجر والسلة والدفع
- حساب العميل وطلباته
- مزامنة المنتجات والأسعار والمخزون
- API keys و Webhooks و Integration logs

**خلصت لما:**

- أوردر من المتجر بينزل أمر بيع في النظام ويخصم مخزون
- الكمية المعروضة في المتجر بتتحدث بعد أي بيع
- webhook فاشل بيتسجل وبيتعاد إرساله

## المرحلة 14 — التثبيت والإطلاق (Hardening & Launch)

12 يوم عمل، من 2 ديسمبر 2027 إلى 19 ديسمبر 2027.

**الهدف:** النظام جاهز للاستخدام اليومي: أداء، نسخ احتياطي، مراجعة صلاحيات، تدريب، وإطلاق.

**المخرجات:**

- مراجعة أداء وفهارس
- نسخ احتياطي واستعادة مجربة
- دليل مستخدم مختصر لكل موديول
- بيانات أولية (seed) حقيقية
- خطة إطلاق تدريجي

**خلصت لما:**

- استعادة نسخة احتياطية مجربة على بيئة نظيفة
- كل شاشة رئيسية اتجربت على موبايل وتابлет
- مفيش خطأ في logs لمدة أسبوع تجربة داخلية
- مستخدمين حقيقيين دخلوا وعملوا عمليات فعلية

---

# خطة يوم بيوم

كل يوم فيه مهمة واحدة واضحة، وآخرها الحاجة اللي لازم تكون شغالة قبل ما تقفل اليوم. اليوم مش «كتبت كود»، اليوم «حاجة بتشتغل»: شاشة بتفتح، endpoint بيرد، اختبار بيعدي، تقرير بيطلع أرقام صح.

الترقيم متصل من ١ لـ 266 على طول الخطة، وجنبه تاريخ اليوم الفعلي على أساس بداية الأحد ١٣ ديسمبر ٢٠٢٦ و٥ أيام عمل في الأسبوع. لو اتأخرت يوم، التاريخ بيتزح، والترقيم بيفضل زي ما هو.

> لو اليوم خلص واللي مكتوب فيه مش شغال، متكملش لليوم اللي بعده. خد يوم إضافي في نفس المرحلة وصلّح.

## المرحلة 0 — التأسيس

10 يوم، من اليوم 1 إلى اليوم 10.

### الأسبوع 1

- **اليوم 1 — الأحد 13 ديسمبر 2026:** تهيئة monorepo: pnpm workspaces + Turborepo، ومجلدات apps/api و apps/web و packages/ui و packages/types. ينتهي اليوم بـ pnpm install و pnpm build بيعدوا.
- **اليوم 2 — الاثنين 14 ديسمبر 2026:** Docker Compose: PostgreSQL و Redis و MinIO و pgAdmin، ومعاهم .env.example. ينتهي اليوم بـ docker compose up و psql بيدخل على القاعدة.
- **اليوم 3 — الثلاثاء 15 ديسمبر 2026:** سكافولد NestJS: AppModule و main.ts و validation للـ env بـ zod و helmet و CORS و global prefix api/v1. ينتهي بـ GET /api/v1/health بيرجع ok.
- **اليوم 4 — الأربعاء 16 ديسمبر 2026:** Prisma: schema أولي بجدول users، وأول migration، و PrismaService، و seed بمستخدم أدمن. ينتهي بـ prisma migrate dev و Prisma Studio شغال.
- **اليوم 5 — الخميس 17 ديسمبر 2026:** Swagger على /docs، وشكل موحد للردود، و exception filter، و ValidationPipe عام. ينتهي بـ /docs فيه health و users متجربين من المتصفح.

### الأسبوع 2

- **اليوم 6 — الأحد 20 ديسمبر 2026:** سكافولد Next.js (App Router) + TypeScript + Tailwind + shadcn/ui + Lucide + next-intl للعربي والإنجليزي + RTL. ينتهي بصفحة عربية RTL بتتقلب للإنجليزي.
- **اليوم 7 — الاثنين 21 ديسمبر 2026:** packages/ui: مكونات shadcn الأساسية (Button, Input, Table, Dialog, Select, Tabs, Badge, Toast) + tokens الألوان والخطوط. ينتهي بصفحة /design بتعرض كل مكون بحالاته.
- **اليوم 8 — الثلاثاء 22 ديسمبر 2026:** packages/types: DTOs مشتركة و zod schemas و api client و React Query provider. ينتهي بـ health check بيتنادى من الواجهة وبيظهر نتيجته على الشاشة.
- **اليوم 9 — الأربعاء 23 ديسمبر 2026:** ESLint و Prettier و Husky و lint-staged، و GitHub Actions (lint, typecheck, test, build)، و README بخطوات التشغيل. ينتهي بـ PR صغير و CI أخضر.
- **اليوم 10 — الخميس 24 ديسمبر 2026:** ملف CLAUDE.md بقواعد المشروع، وتسجيل Design System في Stitch وتوليد شاشة login وشاشة داشبورد كنموذج. ينتهي بملف CLAUDE.md مدفوع ولقطتي تصميم محفوظتين.

## المرحلة 1 — النظام الأساسي

24 يوم، من اليوم 11 إلى اليوم 34.

### الأسبوع 1

- **اليوم 11 — الأحد 27 ديسمبر 2026:** موديلات الـ core في Prisma: User و Role و Permission و RolePermission و UserRole و Branch و Department و Position و Session، مع migration.
- **اليوم 12 — الاثنين 28 ديسمبر 2026:** Auth: تسجيل دخول بالبريد وكلمة السر بـ Argon2، و access token قصير و refresh token بدوران، مع endpoint /auth/me. ينتهي باختبار unit للـ auth service.
- **اليوم 13 — الثلاثاء 29 ديسمبر 2026:** Auth: نسيت كلمة المرور وإعادة التعيين، و rate limiting على محاولات الدخول، وتسجيل المحاولات في login_attempts.
- **اليوم 14 — الأربعاء 30 ديسمبر 2026:** Guards: JwtAuthGuard و PermissionsGuard و decorator باسم RequirePermissions، مع اختبارات بتغطي الحالات الثلاثة (بدون توكن، توكن بدون صلاحية، صلاحية كاملة).
- **اليوم 15 — الخميس 31 ديسمبر 2026:** Users module: CRUD و فلاتر و pagination و تعطيل وتفعيل وربط المستخدم بفرع وأقسام. ينتهي بـ Swagger محدث واختبارات integration للـ endpoints.

### الأسبوع 2

- **اليوم 16 — الأحد 3 يناير 2027:** شاشة تسجيل الدخول في الواجهة بـ React Hook Form و Zod، وتخزين التوكن، وتحويل لصفحة الداشبورد بعد الدخول.
- **اليوم 17 — الاثنين 4 يناير 2027:** Layout الأساسي: sidebar و topbar و breadcrumbs، والتنقل بيظهر حسب صلاحيات المستخدم. ينتهي بتسجيل خروج ودخول بيشتغلوا من الواجهة.
- **اليوم 18 — الثلاثاء 5 يناير 2027:** شاشة قائمة المستخدمين: جدول بفلاتر وبحث و pagination، وديلوج إضافة وتعديل، وتأكيد قبل التعطيل.
- **اليوم 19 — الأربعاء 6 يناير 2027:** Roles: CRUD في الباك إند، وشاشة الأدوار، و seed لكل الصلاحيات المتوقعة في الموديولات الجاية (products.read و sales.create مثلًا).
- **اليوم 20 — الخميس 7 يناير 2027:** شاشة مصفوفة الصلاحيات: كل دور × كل صلاحية، مع بحث وتحديد الكل، وحفظ بيتم في طلب واحد.

### الأسبوع 3

- **اليوم 21 — الأحد 10 يناير 2027:** اختبار e2e أول: مستخدم بدون صلاحية بياخد 403، ومستخدم بصلاحية بيدخل. ينتهي بتشغيل Playwright من CI.
- **اليوم 22 — الاثنين 11 يناير 2027:** Organization: branches و departments و positions و cost_centers في الباك إند، بفلاتر وحالات تفعيل.
- **اليوم 23 — الثلاثاء 12 يناير 2027:** شاشة الهيكل التنظيمي كشجرة تفاعلية، وشاشات الأقسام والفروع ومراكز التكلفة.
- **اليوم 24 — الأربعاء 13 يناير 2027:** الإشعارات في الباك إند: جدول، و service موحد، وقوالب، وإرسال in-app عند أحداث محددة (إنشاء مستخدم، تعيين مهمة).
- **اليوم 25 — الخميس 14 يناير 2027:** مركز الإشعارات في الواجهة: قائمة، عداد غير مقروء، تعليم الكل كمقروء، وإعدادات لكل مستخدم.

### الأسبوع 4

- **اليوم 26 — الأحد 17 يناير 2027:** Audit log: interceptor بيسجل كل عملية كتابة (مين، إيه، قبل وبعد) مع تجاهل الحقول الحساسة مثل كلمة السر.
- **اليوم 27 — الاثنين 18 يناير 2027:** شاشة سجل التدقيق بفلاتر (مستخدم، كيان، نوع العملية، تاريخ) وشاشة تفاصيل التغيير قبل وبعد.
- **اليوم 28 — الثلاثاء 19 يناير 2027:** Activity log للقراءات المهمة والتصديرات، وشاشته، مع سياسة احتفاظ واضحة للداتا القديمة.
- **اليوم 29 — الأربعاء 20 يناير 2027:** Global search: tsvector على الجداول الأساسية، و endpoint موحد بيرجع نتائج مصنفة، وشريط Ctrl+K في الواجهة.
- **اليوم 30 — الخميس 21 يناير 2027:** Settings: بيانات الشركة والسنة المالية والعملة والضريبة، وشاشاتها، مع cache بسيط للإعدادات.

### الأسبوع 5

- **اليوم 31 — الأحد 24 يناير 2027:** Numbering service: توليد أرقام مسلسلة لكل نوع مستند بشكل آمن مع التزامن، واختبار concurrency عليه.
- **اليوم 32 — الاثنين 25 يناير 2027:** شاشة بياناتي: تعديل البيانات، تغيير كلمة السر، وجلساتي مع إمكانية إنهاء جلسة.
- **اليوم 33 — الثلاثاء 26 يناير 2027:** تمرير كل نصوص الـ core على العربي والإنجليزي، ومراجعة RTL لكل شاشة على الموبايل والديسكتوب.
- **اليوم 34 — الأربعاء 27 يناير 2027:** اختبارات المرحلة: unit للـ guards و services، و integration لكل endpoint، و e2e للدخول والصلاحيات. ثم مراجعة، تحديث CLAUDE.md، و tag phase-1.

## المرحلة 2 — مساحة العمل اليومية

18 يوم، من اليوم 35 إلى اليوم 52.

### الأسبوع 1

- **اليوم 35 — الخميس 28 يناير 2027:** Dashboard backend: endpoint بيرجع الموديولات المسموحة للمستخدم، و endpoint summary بعدادات لكل موديول (مهامي، موافقاتي، إشعاراتي).
- **اليوم 36 — الأحد 31 يناير 2027:** شاشة داشبورد الموديولات: بلوكات لكل موديول بأيقونة وعدد، وترتيب حسب الاستخدام، ومتوافقة مع الموبايل.
- **اليوم 37 — الاثنين 1 فبراير 2027:** Tasks backend: CRUD و حالات و assignee و watchers و comments، مع صلاحيات على مستوى المهمة.
- **اليوم 38 — الثلاثاء 2 فبراير 2027:** شاشتين للمهام: مهامي وقائمة المهام بفلاتر (مسؤول، حالة، مشروع، تاريخ).
- **اليوم 39 — الأربعاء 3 فبراير 2027:** لوحة المهام kanban بسحب وإفلات، وتفاصيل المهمة بمحادثة ومرفقات.

### الأسبوع 2

- **اليوم 40 — الخميس 4 فبراير 2027:** Projects backend: CRUD و members و milestones وربط المهام بالمشروع.
- **اليوم 41 — الأحد 7 فبراير 2027:** شاشات المشاريع: قائمة، وتفاصيل المشروع بمراحله وفريقه، وخط زمني مبسط.
- **اليوم 42 — الاثنين 8 فبراير 2027:** Calendar backend: أحداث و attendees و recurring rules، مع التحقق من التعارض.
- **اليوم 43 — الثلاثاء 9 فبراير 2027:** شاشة التقويم (شهري وأسبوعي) وإنشاء حدث، وربطها بالإشعارات.
- **اليوم 44 — الأربعاء 10 فبراير 2027:** Reminders backend: جدول تذكيرات، و job مجدول على BullMQ، و endpoint للتذكيرات المستحقة.

### الأسبوع 3

- **اليوم 45 — الخميس 11 فبراير 2027:** شاشة التذكيرات: إيجارات وعقود وتجديدات، مع إعداد قبلها بكام يوم ولمين، و snooze.
- **اليوم 46 — الأحد 14 فبراير 2027:** Approval engine backend: workflows و steps و requests و actions، بشرط مبلغ ومسؤول لكل خطوة.
- **اليوم 47 — الاثنين 15 فبراير 2027:** Approval Center في الواجهة: صندوق الموافقات، وتفاصيل الطلب، وأزرار اعتماد ورفض بردّ مكتوب.
- **اليوم 48 — الثلاثاء 16 فبراير 2027:** شاشة إعداد مسارات الموافقة، وربط المسار بأنواع الطلبات (مصروف، شراء، إجازة).
- **اليوم 49 — الأربعاء 17 فبراير 2027:** Documents backend: فولدرات، ورفع على MinIO، وإصدارات، وصلاحيات وصول.

### الأسبوع 4

- **اليوم 50 — الخميس 18 فبراير 2027:** شاشة مستودع المستندات: شجرة فولدرات، رفع، معاينة، وإصدارات، وتحميل.
- **اليوم 51 — الأحد 21 فبراير 2027:** Sales Tracker: endpoint متابعة يومية وشاشته (بتفضل فاضية لحد ما المبيعات تتبني في المرحلة الرابعة).
- **اليوم 52 — الاثنين 22 فبراير 2027:** اختبارات المرحلة 2: دورة موافقة كاملة، رفع مستند وإصدار جديد، وتذكير بيظهر في الإشعارات. ثم مراجعة و tag phase-2.

## المرحلة 3 — المنتجات والاستوديو الإبداعي

18 يوم، من اليوم 53 إلى اليوم 70.

### الأسبوع 1

- **اليوم 53 — الثلاثاء 23 فبراير 2027:** Products backend: موديل المنتج (كود، باركود، اسم عربي وإنجليزي، وحدة، سعر، ضريبة، حالة)، و CRUD، وقواعد تحقق على التكرار.
- **اليوم 54 — الأربعاء 24 فبراير 2027:** Categories: شجرة فئات بعمق غير محدود، مع منع الحذف لو فيه منتجات، ومنع الدوران في الشجرة.
- **اليوم 55 — الخميس 25 فبراير 2027:** شاشة قائمة المنتجات: جدول بفلاتر (فئة، حالة، سعر) وبحث بالباركود، وصفحة تفاصيل المنتج.
- **اليوم 56 — الأحد 28 فبراير 2027:** فورم المنتج بتبويبات (أساسي، أسعار، مخزون، مواصفات، وسائط) بـ React Hook Form و Zod، مع حفظ تدريجي.
- **اليوم 57 — الاثنين 1 مارس 2027:** استيراد وتصدير Excel: قالب جاهز، ومعالجة أخطاء صف بصف، وتقرير بالصفوف اللي فشلت وسببها.

### الأسبوع 2

- **اليوم 58 — الثلاثاء 2 مارس 2027:** Product attributes: تعريف خصائص لكل فئة (نوع، إلزامي، قائمة قيم)، وقيمها للمنتج.
- **اليوم 59 — الأربعاء 3 مارس 2027:** محرر المواصفات في الواجهة بيتبني ديناميكيًا حسب الفئة، من غير أي كود جديد لكل فئة.
- **اليوم 60 — الخميس 4 مارس 2027:** Product media: رفع صور، ترتيب بالسحب، صورة رئيسية، وتصغير الصور قبل الرفع.
- **اليوم 61 — الأحد 7 مارس 2027:** معرض صور المنتج في الواجهة مع معاينة وتحميل.
- **اليوم 62 — الاثنين 8 مارس 2027:** Product documents: رفع نشرات وشهادات ومواصفات، مع نوع المستند وصلاحية الوصول.

### الأسبوع 3

- **اليوم 63 — الثلاثاء 9 مارس 2027:** Brochures backend: بروشور بإصدارات وحالة نشر، ومربوط بمنتجات.
- **اليوم 64 — الأربعاء 10 مارس 2027:** شاشة مكتبة البروشورات: قائمة، إصدارات، وتحميل آخر إصدار.
- **اليوم 65 — الخميس 11 مارس 2027:** Marketing materials و Brand assets backend: مكتبات، تصنيفات، وأصول (لوجو، ألوان، خطوط، صور).
- **اليوم 66 — الأحد 14 مارس 2027:** شاشة مكتبة الأصول: عرض شبكي، تصفية، وتحميل، مع ألوان المشروع وقيمها HEX.
- **اليوم 67 — الاثنين 15 مارس 2027:** Design requests backend: بريف (نوع التصميم، المقاس، الوصف، مرفقات، موعد التسليم)، وحالة، ومسؤول.

### الأسبوع 4

- **اليوم 68 — الثلاثاء 16 مارس 2027:** لوحة استوديو التصميم kanban، وتفاصيل الطلب بمرفقاته وتعليقاته.
- **اليوم 69 — الأربعاء 17 مارس 2027:** Deliverables: رفع التسليمات، طلب تعديلات، واعتماد نهائي بيقفل الطلب.
- **اليوم 70 — الخميس 18 مارس 2027:** اختبارات المرحلة 3: إضافة منتج كامل بمواصفاته وصوره، واستيراد Excel، ودورة طلب تصميم كاملة. ثم مراجعة و tag phase-3.

## المرحلة 4 — العملاء والـ CRM والمبيعات

24 يوم، من اليوم 71 إلى اليوم 94.

### الأسبوع 1

- **اليوم 71 — الأحد 21 مارس 2027:** Clients backend: موديل العميل (نوع، تصنيف، منطقة، رقم ضريبي، حد ائتمان) و CRUD و contacts و addresses.
- **اليوم 72 — الاثنين 22 مارس 2027:** شاشة قائمة العملاء بفلاتر متقدمة (نوع، منطقة، مندوب، حالة الحساب) وتصدير.
- **اليوم 73 — الثلاثاء 23 مارس 2027:** فورم العميل مع كشف التكرار بالاسم والرقم الضريبي والموبايل قبل الحفظ.
- **اليوم 74 — الأربعاء 24 مارس 2027:** ملف العميل 360: تبويبات بيانات وفواتير وزيارات وفرص ومرفقات وكشف حساب، كله في شاشة واحدة.
- **اليوم 75 — الخميس 25 مارس 2027:** حدود الائتمان: حساب الرصيد المستحق، وتحذير عند تجاوز الحد، ومنع التأكيد لو الإعدادات كده.

### الأسبوع 2

- **اليوم 76 — الأحد 28 مارس 2027:** CRM backend: leads و lead_sources و opportunities و stages، مع تحويل lead لعميل بضغطة.
- **اليوم 77 — الاثنين 29 مارس 2027:** شاشة Pipeline بالمراحل (kanban) بانتقال بالسحب، ومجموع القيمة لكل مرحلة.
- **اليوم 78 — الثلاثاء 30 مارس 2027:** تفاصيل الفرصة: القيمة، الاحتمال، تاريخ الإغلاق المتوقع، المنافس، والمرفقات.
- **اليوم 79 — الأربعاء 31 مارس 2027:** CRM activities: مكالمات واجتماعات ومتابعات، مع تذكير تلقائي في التقويم.
- **اليوم 80 — الخميس 1 أبريل 2027:** Field visits backend: خطة أسبوعية، زيارة، check-in بموقع GPS، صور، ونتيجة الزيارة.

### الأسبوع 3

- **اليوم 81 — الأحد 4 أبريل 2027:** شاشة خطة الزيارات الأسبوعية لكل مندوب، مع إعادة ترتيب الزيارات.
- **اليوم 82 — الاثنين 5 أبريل 2027:** شاشة تسجيل زيارة موبايل أولاً: موقع، صور، ملاحظات، وتوقيع العميل (اختياري).
- **اليوم 83 — الثلاثاء 6 أبريل 2027:** تقرير الزيارات: عدد لكل مندوب وعميل وفترة، ونسبة الزيارات اللي تمت مقابل المخططة.
- **اليوم 84 — الأربعاء 7 أبريل 2027:** Sales backend: أوامر بيع وبنود، وتسعير من price_lists، وخصم وضريبة على مستوى البند والأمر.
- **اليوم 85 — الخميس 8 أبريل 2027:** شاشة إنشاء أمر بيع: بحث منتج بالباركود، إضافة بنود، حساب الإجمالي لحظيًا، وحفظ كمسودة.

### الأسبوع 4

- **اليوم 86 — الأحد 11 أبريل 2027:** تأكيد الأمر: حجز مخزون، وتوليد رقم المستند من numbering service، وتجهيز الفاتورة.
- **اليوم 87 — الاثنين 12 أبريل 2027:** فواتير البيع وطباعة PDF عربي (قالب A4) مع إيصال حراري اختياري.
- **اليوم 88 — الثلاثاء 13 أبريل 2027:** مرتجعات البيع: إرجاع كلي أو جزئي، وأثره على المخزون والحساب.
- **اليوم 89 — الأربعاء 14 أبريل 2027:** Sales reps و territories backend: بيانات المندوب، والمناطق، وتعيينها، وتواريخ السريان.
- **اليوم 90 — الخميس 15 أبريل 2027:** شاشات المناديب والمناطق: قائمة، خريطة بسيطة أو قائمة مناطق، وتعيين.

### الأسبوع 5

- **اليوم 91 — الأحد 18 أبريل 2027:** Targets backend: هدف شهري بالمنتج أو بالعميل أو بالإجمالي، لكل مندوب ولكل فريق.
- **اليوم 92 — الاثنين 19 أبريل 2027:** شاشة الأهداف ولوحة تحقيق الهدف (هدف مقابل فعلي ونسبة) مع فلترة بالفترة.
- **اليوم 93 — الثلاثاء 20 أبريل 2027:** تحديث Sales Tracker بداتا المبيعات الحقيقية، وربط الداشبورد بعدادات المبيعات.
- **اليوم 94 — الأربعاء 21 أبريل 2027:** اختبارات المرحلة 4: e2e من إنشاء عميل لأمر بيع مؤكد لفاتورة، واختبار منع تجاوز حد الائتمان. ثم مراجعة و tag phase-4.

## المرحلة 5 — التسويق والحملات

10 يوم، من اليوم 95 إلى اليوم 104.

### الأسبوع 1

- **اليوم 95 — الخميس 22 أبريل 2027:** Campaigns backend: حملة (اسم، نوع، فترة، ميزانية، حالة) وقنواتها (سوشيال، معرض، مندوب، إيميل).
- **اليوم 96 — الأحد 25 أبريل 2027:** شاشة قائمة الحملات وتفاصيل الحملة بميزانيتها وقنواتها.
- **اليوم 97 — الاثنين 26 أبريل 2027:** Campaign results: تسجيل نتائج (leads، مبيعات، تكلفة فعلية) وحساب ROI لكل حملة.
- **اليوم 98 — الثلاثاء 27 أبريل 2027:** ربط الحملة بمصدر العميل في الـ CRM، بحيث كل lead بيتعرف جاي من أي حملة.
- **اليوم 99 — الأربعاء 28 أبريل 2027:** شاشة نتائج الحملة وROI مع رسم بياني للميزانية مقابل النتائج.

### الأسبوع 2

- **اليوم 100 — الخميس 29 أبريل 2027:** Marketing segments: شرائح عملاء بفلاتر محفوظة (منطقة، تصنيف، آخر عملية شراء) للاستهداف.
- **اليوم 101 — الأحد 2 مايو 2027:** تقويم الحملات: عرض الحملات على التقويم حسب فترة النشاط.
- **اليوم 102 — الاثنين 3 مايو 2027:** تقرير حملات: عدد leads لكل حملة، تكلفة الـ lead، والتحويل لمبيعات.
- **اليوم 103 — الثلاثاء 4 مايو 2027:** مراجعة شاشات التسويق على الموبايل و RTL، وتوحيد المصطلحات.
- **اليوم 104 — الأربعاء 5 مايو 2027:** اختبارات المرحلة 5: حملة بتسجل leads وبيتحسب ROI. ثم مراجعة و tag phase-5.

## المرحلة 6 — المالية

24 يوم، من اليوم 105 إلى اليوم 128.

### الأسبوع 1

- **اليوم 105 — الخميس 6 مايو 2027:** Chart of accounts: موديل الحساب (كود، نوع، طبيعة، أب)، وشجرة، و seed بدليل حسابات قياسي لشركة أدوية.
- **اليوم 106 — الأحد 9 مايو 2027:** شاشة دليل الحسابات: شجرة، إضافة حساب، ومنع الحذف لو عليه حركة.
- **اليوم 107 — الاثنين 10 مايو 2027:** Journal entries backend: مسودة وبنود، وتحقق إن مدين = دائن قبل أي ترحيل.
- **اليوم 108 — الثلاثاء 11 مايو 2027:** شاشة قيد اليومية: إدخال بنود، اختيار حساب، مركز تكلفة، ومرجع.
- **اليوم 109 — الأربعاء 12 مايو 2027:** ترحيل القيد وعكسه، ومنع التعديل بعد الترحيل، وترقيم القيود من numbering service.

### الأسبوع 2

- **اليوم 110 — الخميس 13 مايو 2027:** Fiscal periods: فتح وإقفال فترة، ومنع الترحيل في فترة مقفولة.
- **اليوم 111 — الأحد 16 مايو 2027:** Trial balance و ledger endpoints مع فلترة بالفترة والحساب ومركز التكلفة.
- **اليوم 112 — الاثنين 17 مايو 2027:** شاشتي ميزان المراجعة ودفتر الأستاذ، مع تصدير Excel.
- **اليوم 113 — الثلاثاء 18 مايو 2027:** AR: فواتير العملاء بتتولد من فواتير البيع، وأعمار الديون بفئات 30/60/90.
- **اليوم 114 — الأربعاء 19 مايو 2027:** شاشة فواتير العملاء وشاشة أعمار الديون.

### الأسبوع 3

- **اليوم 115 — الخميس 20 مايو 2027:** التحصيلات: تسجيل إيصال وتخصيصه على فواتير، وكشف حساب عميل مطبوع.
- **اليوم 116 — الأحد 23 مايو 2027:** AP: فواتير الموردين وأعمار ديونها، مربوطة باستلامات المشتريات لما تتبني.
- **اليوم 117 — الاثنين 24 مايو 2027:** شاشة فواتير الموردين وأعمار الديون.
- **اليوم 118 — الثلاثاء 25 مايو 2027:** Payments: صادر ووارد، طرق دفع، وإيصال PDF لكل دفعة.
- **اليوم 119 — الأربعاء 26 مايو 2027:** شاشة تسجيل دفعة مع تخصيص تلقائي لأقدم فاتورة.

### الأسبوع 4

- **اليوم 120 — الخميس 27 مايو 2027:** Expenses: طلب مصروف ببنود ومرفقات، وبيمشي في Approval Center، وبيتحول لمصروف معتمد.
- **اليوم 121 — الأحد 30 مايو 2027:** شاشة المصروفات وفورم الطلب، وقائمة بانتظار الموافقة.
- **اليوم 122 — الاثنين 31 مايو 2027:** خدمة الترحيل التلقائي: مستند مالي واحد (فاتورة بيع، استلام شراء، دفعة، مسير رواتب) بيعمل قيد متوازن بنفس قواعد الحسابات.
- **اليوم 123 — الثلاثاء 1 يونيو 2027:** اختبارات الترحيل التلقائي: كل نوع مستند بيعمل قيد صح، وميزان المراجعة متوازن على داتا الاختبار.
- **اليوم 124 — الأربعاء 2 يونيو 2027:** تقرير قائمة الدخل (بالفترة ومركز التكلفة والمقارنة بالسنة السابقة).

### الأسبوع 5

- **اليوم 125 — الخميس 3 يونيو 2027:** تقرير الميزانية العمومية.
- **اليوم 126 — الأحد 6 يونيو 2027:** تقرير التدفق النقدي وتقرير الضريبة (VAT) للفترة.
- **اليوم 127 — الاثنين 7 يونيو 2027:** شاشات التقارير المالية مع تصدير Excel و PDF.
- **اليوم 128 — الثلاثاء 8 يونيو 2027:** اختبارات المرحلة 6 ومراجعة الحسابات مع محاسب حقيقي على داتا تجريبية، ثم tag phase-6.

## المرحلة 7 — الموارد البشرية

24 يوم، من اليوم 129 إلى اليوم 152.

### الأسبوع 1

- **اليوم 129 — الأربعاء 9 يونيو 2027:** Employees backend: موديل الموظف (كود، بيانات شخصية، وظيفة، قسم، فرع، تاريخ تعيين، حالة) و CRUD.
- **اليوم 130 — الخميس 10 يونيو 2027:** شاشة قائمة الموظفين بفلاتر (قسم، وظيفة، حالة) وبحث.
- **اليوم 131 — الأحد 13 يونيو 2027:** ملف الموظف بتبويبات: بيانات، عقد، مستندات، راتب، إجازات، تاريخ وظيفي.
- **اليوم 132 — الاثنين 14 يونيو 2027:** ربط الموظف بحساب مستخدم: إنشاء حساب من ملف الموظف، وتوريث الصلاحيات من الوظيفة.
- **اليوم 133 — الثلاثاء 15 يونيو 2027:** الهيكل الوظيفي (org chart) في الواجهة، مبني على تقارير المدير المباشر.

### الأسبوع 2

- **اليوم 134 — الأربعاء 16 يونيو 2027:** Recruitment backend: طلب توظيف (requisition) ووظيفة مفتوحة، وموافقة على الطلب.
- **اليوم 135 — الخميس 17 يونيو 2027:** شاشة طلبات التوظيف والوظائف المفتوحة.
- **اليوم 136 — الأحد 20 يونيو 2027:** Candidates و stages و interviews: مرشح بمراحل، ومقابلات بمواعيد وتقييمات.
- **اليوم 137 — الاثنين 21 يونيو 2027:** شاشة المرشحين pipeline، وجدولة مقابلة بتظهر في تقويم المسؤول.
- **اليوم 138 — الثلاثاء 22 يونيو 2027:** Attendance backend: ورديات، تسجيل حضور وانصراف، وحساب التأخير والإضافي.

### الأسبوع 3

- **اليوم 139 — الأربعاء 23 يونيو 2027:** شاشة تسجيل الحضور وتقرير الحضور الشهري مع تصدير.
- **اليوم 140 — الخميس 24 يونيو 2027:** Leaves backend: أنواع إجازات، أرصدة سنوية، وطلبات، مع خصم الرصيد بعد الموافقة.
- **اليوم 141 — الأحد 27 يونيو 2027:** شاشة طلب إجازة وأرصدة الإجازات وصندوق موافقات الإجازات.
- **اليوم 142 — الاثنين 28 يونيو 2027:** تقويم الفريق والعطلات الرسمية، ومنع الطلب في يوم عطلة.
- **اليوم 143 — الثلاثاء 29 يونيو 2027:** Payroll: مكونات الراتب (أساسي، بدلات، خصومات) وربطها بالموظف.

### الأسبوع 4

- **اليوم 144 — الأربعاء 30 يونيو 2027:** شاشة إعداد مكونات الراتب ورواتب الموظفين.
- **اليوم 145 — الخميس 1 يوليو 2027:** Payroll run: إنشاء مسير شهر، حساب تلقائي من الحضور والإجازات والإضافي.
- **اليوم 146 — الأحد 4 يوليو 2027:** شاشة مسير الشهر: مراجعة كل موظف، تعديلات يدوية مسجلة، واعتماد.
- **اليوم 147 — الاثنين 5 يوليو 2027:** كشف راتب PDF عربي، وترحيل المسير لقيد في المالية.
- **اليوم 148 — الثلاثاء 6 يوليو 2027:** Performance: دورات تقييم و KPIs وأهداف، وتقييم ذاتي ثم مدير.

### الأسبوع 5

- **اليوم 149 — الأربعاء 7 يوليو 2027:** شاشة التقييم ودورة الاعتماد، وسجل تقييمات الموظف.
- **اليوم 150 — الخميس 8 يوليو 2027:** Trainings: خطة تدريب، جلسات، حضور، وتقييم أثر.
- **اليوم 151 — الأحد 11 يوليو 2027:** شاشة التدريب والحضور.
- **اليوم 152 — الاثنين 12 يوليو 2027:** اختبارات المرحلة 7: مسير رواتب شهر كامل بيتحسب ويترحل، وطلب إجازة بيخصم رصيد. ثم مراجعة و tag phase-7.

## المرحلة 8 — المخازن والمشتريات والموردين

24 يوم، من اليوم 153 إلى اليوم 176.

### الأسبوع 1

- **اليوم 153 — الثلاثاء 13 يوليو 2027:** قرار التصميم الأساسي: stock_movements هي مصدر الحقيقة، والأرصدة جدول محسوب بيتحدث في نفس transaction مع كل حركة.
- **اليوم 154 — الأربعاء 14 يوليو 2027:** Warehouses backend: مخازن وأنواعها ومواقعها، ومنع الحذف لو فيه رصيد.
- **اليوم 155 — الخميس 15 يوليو 2027:** شاشة المخازن.
- **اليوم 156 — الأحد 18 يوليو 2027:** شاشة أرصدة المخزون بفلاتر (مخزن، فئة، حالة، باتش) مع إجمالي القيمة.
- **اليوم 157 — الاثنين 19 يوليو 2027:** كارت الصنف: كل حركة بمصدرها (بيع، شراء، تحويل، تسوية) وتاريخها ومستخدمها.

### الأسبوع 2

- **اليوم 158 — الثلاثاء 20 يوليو 2027:** Transfers backend: تحويل بين مخازن ببنود، وحالة (مسودة، مرسل، مستلم)، وتحقق من الرصيد.
- **اليوم 159 — الأربعاء 21 يوليو 2027:** شاشة تحويل بين مخازن.
- **اليوم 160 — الخميس 22 يوليو 2027:** Stock counts: جرد، إدخال كميات فعلية، وحساب الفروق، واعتماد التسوية.
- **اليوم 161 — الأحد 25 يوليو 2027:** شاشة الجرد واعتماد التسوية.
- **اليوم 162 — الاثنين 26 يوليو 2027:** Batches: موديل الباتش (رقم، إنتاج، انتهاء، مصدر)، واستلام بباتش، وحركة باتش.

### الأسبوع 3

- **اليوم 163 — الثلاثاء 27 يوليو 2027:** شاشة الباتشات وشاشة تتبع الباتش من الاستلام للعميل.
- **اليوم 164 — الأربعاء 28 يوليو 2027:** Expiry: job يومي بيحسب الباتشات القريبة من الانتهاء (30/60/90) وبيبعت إشعار.
- **اليوم 165 — الخميس 29 يوليو 2027:** شاشة الصلاحية وتقريرها، مع حجز أو إتلاف باتش.
- **اليوم 166 — الأحد 1 أغسطس 2027:** Suppliers backend: بيانات المورد، جهات الاتصال، وشروط الدفع، وتقييم دوري.
- **اليوم 167 — الاثنين 2 أغسطس 2027:** شاشة الموردين وملف المورد.

### الأسبوع 4

- **اليوم 168 — الثلاثاء 3 أغسطس 2027:** Purchase requests: طلب شراء ببنود، وبيمشي في Approval Center.
- **اليوم 169 — الأربعاء 4 أغسطس 2027:** شاشة طلبات الشراء.
- **اليوم 170 — الخميس 5 أغسطس 2027:** Purchase orders: أمر شراء من طلب معتمد، مع شروط وأسعار.
- **اليوم 171 — الأحد 8 أغسطس 2027:** شاشة أمر الشراء وطباعته.
- **اليوم 172 — الاثنين 9 أغسطس 2027:** Goods receipt (GRN): استلام ببنود وباتشات، بيزود الرصيد وبيعمل مستحق للمورد وقيد.

### الأسبوع 5

- **اليوم 173 — الثلاثاء 10 أغسطس 2027:** شاشة استلام بضاعة وفحص أولي للكميات.
- **اليوم 174 — الأربعاء 11 أغسطس 2027:** ربط البيع بالمخزون: صرف تلقائي من أمر البيع مع اختيار الباتش الأقرب انتهاءً والتحقق من الصلاحية.
- **اليوم 175 — الخميس 12 أغسطس 2027:** تقارير المخزون: رصيد حالي، حركة فترة، وبطيء الحركة.
- **اليوم 176 — الأحد 15 أغسطس 2027:** اختبارات المرحلة 8: الرصيد = مجموع الحركات، واستلام بضاعة بيزود الرصيد ويعمل قيد، وباتش قريب الانتهاء بيظهر. ثم مراجعة و tag phase-8.

## المرحلة 9 — التصنيع والإنتاج

14 يوم، من اليوم 177 إلى اليوم 190.

### الأسبوع 1

- **اليوم 177 — الاثنين 16 أغسطس 2027:** BOM backend: رأس BOM (منتج تام، كمية أساس، إصدار) وبنود المواد ونسب الهدر.
- **اليوم 178 — الثلاثاء 17 أغسطس 2027:** محرر BOM في الواجهة مع حساب تكلفة المواد المتوقعة.
- **اليوم 179 — الأربعاء 18 أغسطس 2027:** عمليات التصنيع في الـ BOM (مراحل، وقت، تكلفة تشغيل) وربطها بمراكز العمل.
- **اليوم 180 — الخميس 19 أغسطس 2027:** Production plan backend: خطة أسبوعية أو شهرية بالكميات المطلوبة لكل منتج.
- **اليوم 181 — الأحد 22 أغسطس 2027:** شاشة خطة الإنتاج ومقارنتها بالمخزون والطلبات.

### الأسبوع 2

- **اليوم 182 — الاثنين 23 أغسطس 2027:** Work orders: إنشاء أمر تشغيل من الخطة أو من BOM مباشرة، بحالة ومسؤول.
- **اليوم 183 — الثلاثاء 24 أغسطس 2027:** شاشة أمر التشغيل بمراحله ومواده.
- **اليوم 184 — الأربعاء 25 أغسطس 2027:** صرف مواد (issue): خصم من المخزن بباتشات، مع تحقق من الكفاية.
- **اليوم 185 — الخميس 26 أغسطس 2027:** استلام إنتاج: إضافة الكمية المنتجة كباتش جديد بتاريخ إنتاج وانتهاء.
- **اليوم 186 — الأحد 29 أغسطس 2027:** حساب تكلفة الأمر: مواد + تشغيل + هدر، وتوزيعها على الوحدة.

### الأسبوع 3

- **اليوم 187 — الاثنين 30 أغسطس 2027:** شاشة تكلفة الأمر ومقارنتها بالتكلفة المعيارية.
- **اليوم 188 — الثلاثاء 31 أغسطس 2027:** قيود الإنتاج: قيد صرف المواد وقيد استلام الإنتاج، مربوطين بأمر التشغيل.
- **اليوم 189 — الأربعاء 1 سبتمبر 2027:** اختبار دورة إنتاج كاملة: أمر تشغيل بيصرف ويستلم وبيعمل قيد وتكلفة صح.
- **اليوم 190 — الخميس 2 سبتمبر 2027:** تقارير الإنتاج (أوامر مفتوحة، كفاءة، هدر) ومراجعة المرحلة 9 ثم tag phase-9.

## المرحلة 10 — الجودة والمطابقة

18 يوم، من اليوم 191 إلى اليوم 208.

### الأسبوع 1

- **اليوم 191 — الأحد 5 سبتمبر 2027:** QC specs backend: حدود الفحص لكل منتج (باراميتر، حد أدنى، حد أقصى، وحدة).
- **اليوم 192 — الاثنين 6 سبتمبر 2027:** شاشة حدود الفحص لكل منتج بفئات الباراميترات.
- **اليوم 193 — الثلاثاء 7 سبتمبر 2027:** QC tests backend: فحص لباتش بباراميتراته، ونتائج لكل باراميتر، وتقييم مطابق أو غير مطابق.
- **اليوم 194 — الأربعاء 8 سبتمبر 2027:** شاشة تنفيذ فحص: إدخال النتائج، مرفقات، وملاحظات.
- **اليوم 195 — الخميس 9 سبتمبر 2027:** Batch release: قرار إفراج أو حجز، بمستخدم وتاريخ وسبب، وبيعكس الحالة على المخزون.

### الأسبوع 2

- **اليوم 196 — الأحد 12 سبتمبر 2027:** اختبار حرج: باتش محجوز أو مرفوض مش بيظهر للصرف ولا للبيع.
- **اليوم 197 — الاثنين 13 سبتمبر 2027:** QMS: إجراءات (SOPs) بكود وإصدار وحالة اعتماد.
- **اليوم 198 — الثلاثاء 14 سبتمبر 2027:** شاشة الإجراءات وإصداراتها.
- **اليوم 199 — الأربعاء 15 سبتمبر 2027:** Deviations و CAPA: تسجيل انحراف، وتحقيق، وإجراء تصحيحي بمسؤول وموعد.
- **اليوم 200 — الخميس 16 سبتمبر 2027:** شاشة الانحرافات والـ CAPA مع متابعة المفتوح والمتأخر.

### الأسبوع 3

- **اليوم 201 — الأحد 19 سبتمبر 2027:** Complaints: شكوى مرتبطة بمنتج وباتش، وتتبع حتى الإغلاق.
- **اليوم 202 — الاثنين 20 سبتمبر 2027:** شاشة الشكاوى.
- **اليوم 203 — الثلاثاء 21 سبتمبر 2027:** Internal audits: تدقيق داخلي ببنود وملاحظات وإجراءات.
- **اليوم 204 — الأربعاء 22 سبتمبر 2027:** Regulatory: جهات تنظيمية، تسجيلات منتجات، مستندات، وتواريخ سريان.
- **اليوم 205 — الخميس 23 سبتمبر 2027:** شاشة التسجيلات وتنبيهات التجديد قبل الانتهاء.

### الأسبوع 4

- **اليوم 206 — الأحد 26 سبتمبر 2027:** Document control: وثيقة خاضعة للرقابة بإصدارات، دورة اعتماد، وتوزيع.
- **اليوم 207 — الاثنين 27 سبتمبر 2027:** شاشة ضبط الوثائق وإقرار الاستلام والأرشيف.
- **اليوم 208 — الثلاثاء 28 سبتمبر 2027:** اختبارات المرحلة 10 ومراجعة الشاشات مع مسؤول جودة، ثم tag phase-10.

## المرحلة 11 — إدارة الـ IT

10 يوم، من اليوم 209 إلى اليوم 218.

### الأسبوع 1

- **اليوم 209 — الأربعاء 29 سبتمبر 2027:** Tickets backend: تصنيفات، تذاكر، أولوية، و SLA policies.
- **اليوم 210 — الخميس 30 سبتمبر 2027:** بوابة تقديم تذكرة وشاشة قائمة التذاكر.
- **اليوم 211 — الأحد 3 أكتوبر 2027:** تفاصيل التذكرة: محادثة، مرفقات، تغيير حالة، وإغلاق.
- **اليوم 212 — الاثنين 4 أكتوبر 2027:** تقرير SLA: زمن أول رد، زمن الحل، والتذاكر المتأخرة.
- **اليوم 213 — الثلاثاء 5 أكتوبر 2027:** IT assets: أصول وعهد، وتعيين لموظف، وسجل حركة.

### الأسبوع 2

- **اليوم 214 — الأربعاء 6 أكتوبر 2027:** شاشة الأصول وتسليم واستلام العهدة.
- **اليوم 215 — الخميس 7 أكتوبر 2027:** Software licenses: تراخيص بعدد مقاعد وتواريخ انتهاء وتنبيهات.
- **اليوم 216 — الأحد 10 أكتوبر 2027:** شاشة التراخيص والمقاعد المستخدمة.
- **اليوم 217 — الاثنين 11 أكتوبر 2027:** IT requests: طلب صلاحية أو برنامج بموافقة، و KB articles ببحث.
- **اليوم 218 — الثلاثاء 12 أكتوبر 2027:** شاشة مكتبة المعرفة والبحث فيها، ومراجعة المرحلة 11 ثم tag phase-11.

## المرحلة 12 — ذكاء الأعمال والتقارير

14 يوم، من اليوم 219 إلى اليوم 232.

### الأسبوع 1

- **اليوم 219 — الأربعاء 13 أكتوبر 2027:** قرار التقارير: views محسوبة في قاعدة البيانات للتقارير الثقيلة، وممنوع أي تقرير يعمل join على كل الجداول لحظيًا.
- **اليوم 220 — الخميس 14 أكتوبر 2027:** BI sales endpoints: مبيعات حسب الفترة والمنطقة والمندوب والمنتج والعميل.
- **اليوم 221 — الأحد 17 أكتوبر 2027:** شاشة تحليلات المبيعات بالرسوم (Recharts) وجدول تفصيلي.
- **اليوم 222 — الاثنين 18 أكتوبر 2027:** BI finance: إيراد، مصروف، هامش، ومقارنة بالفترة السابقة، وشاشته.
- **اليوم 223 — الثلاثاء 19 أكتوبر 2027:** BI products: أداء المنتج (كمية، قيمة، هامش، معدل دوران) وشاشته.

### الأسبوع 2

- **اليوم 224 — الأربعاء 20 أكتوبر 2027:** BI HR: أداء الموظفين (مبيعات، حضور، تقييم) وشاشته.
- **اليوم 225 — الخميس 21 أكتوبر 2027:** تقرير التدفق النقدي المتوقع مقابل الفعلي وشاشته.
- **اليوم 226 — الأحد 24 أكتوبر 2027:** KPI model: مقياس، هدف، دورية، مسؤول، ومصدر البيانات.
- **اليوم 227 — الاثنين 25 أكتوبر 2027:** شاشة إعداد KPI وربطه بمصدر بيانات.
- **اليوم 228 — الثلاثاء 26 أكتوبر 2027:** لوحات KPI: تنفيذية، مبيعات، وتشغيل ومخزون.

### الأسبوع 3

- **اليوم 229 — الأربعاء 27 أكتوبر 2027:** تصدير كل تقرير Excel و PDF، بترويسة الشركة والتاريخ.
- **اليوم 230 — الخميس 28 أكتوبر 2027:** جدولة التقارير: تقرير أسبوعي أو شهري بيتبعت بالإيميل لمسؤول.
- **اليوم 231 — الأحد 31 أكتوبر 2027:** تحسين أداء التقارير: فهارس، materialized views، وكاش للنتائج المتكررة.
- **اليوم 232 — الاثنين 1 نوفمبر 2027:** اختبارات المرحلة 12: كل رقم في التقرير مطابق للشاشة التفصيلية، وتقرير كبير بيفتح في أقل من 3 ثواني. ثم tag phase-12.

## المرحلة 13 — المتجر الإلكتروني والتكاملات

22 يوم، من اليوم 233 إلى اليوم 254.

### الأسبوع 1

- **اليوم 233 — الثلاثاء 2 نوفمبر 2027:** قرار بنية المتجر: تطبيق Next.js منفصل apps/storefront في نفس الـ monorepo، بيقرأ من API عام محدود.
- **اليوم 234 — الأربعاء 3 نوفمبر 2027:** سكافولد المتجر بنفس نظام التصميم، وصفحة رئيسية بمنتجات مميزة وفئات.
- **اليوم 235 — الخميس 4 نوفمبر 2027:** صفحة الفئة وصفحة المنتج (صور، مواصفات، سعر، حالة توفر).
- **اليوم 236 — الأحد 7 نوفمبر 2027:** بحث وتصفية وترتيب في المتجر.
- **اليوم 237 — الاثنين 8 نوفمبر 2027:** السلة وصفحة الدفع (بيانات الشحن والفاتورة).

### الأسبوع 2

- **اليوم 238 — الثلاثاء 9 نوفمبر 2027:** حساب العميل: تسجيل، دخول، وطلباتي.
- **اليوم 239 — الأربعاء 10 نوفمبر 2027:** تكامل الدفع: اختيار مزود، وصفحة دفع، ومعالجة webhook التأكيد.
- **اليوم 240 — الخميس 11 نوفمبر 2027:** تحويل أوردر المتجر لأمر بيع في النظام، مع حالة مزامنة واضحة.
- **اليوم 241 — الأحد 14 نوفمبر 2027:** مزامنة المنتجات والأسعار من الـ ERP للمتجر (job + endpoint).
- **اليوم 242 — الاثنين 15 نوفمبر 2027:** مزامنة المخزون بعد كل حركة مؤثرة، مع كاش قصير لصفحات المتجر.

### الأسبوع 3

- **اليوم 243 — الثلاثاء 16 نوفمبر 2027:** لوحة إدارة المتجر في الـ ERP: المنتجات المعروضة، الأسعار، والأوردرات.
- **اليوم 244 — الأربعاء 17 نوفمبر 2027:** API keys: إنشاء مفتاح، صلاحيات محددة، وإبطال.
- **اليوم 245 — الخميس 18 نوفمبر 2027:** Webhooks: تسجيل endpoint وأحداث وسر توقيع، وإعادة محاولة بترتيب زمني.
- **اليوم 246 — الأحد 21 نوفمبر 2027:** Integration logs: تسجيل كل نداء خارجي بالطلب والرد والحالة.
- **اليوم 247 — الاثنين 22 نوفمبر 2027:** شاشة سجل التكاملات وإعادة الإرسال.

### الأسبوع 4

- **اليوم 248 — الثلاثاء 23 نوفمبر 2027:** توثيق الـ API العام للعملاء الخارجيين (Swagger عام محدود).
- **اليوم 249 — الأربعاء 24 نوفمبر 2027:** اختبارات تكامل: أوردر من المتجر بينزل أمر بيع ويخصم مخزون.
- **اليوم 250 — الخميس 25 نوفمبر 2027:** أداء المتجر: صفحات المنتج بتفتح في أقل من ثانيتين على موبايل.
- **اليوم 251 — الأحد 28 نوفمبر 2027:** مراجعة أمنية للمتجر: تحقق مدخلات، rate limiting، ورفع صور آمن.
- **اليوم 252 — الاثنين 29 نوفمبر 2027:** SEO أساسي: عناوين، وصف، sitemap، وروابط صديقة.

### الأسبوع 5

- **اليوم 253 — الثلاثاء 30 نوفمبر 2027:** مراجعة شاملة للمتجر على الموبايل والديسكتوب.
- **اليوم 254 — الأربعاء 1 ديسمبر 2027:** اختبارات المرحلة 13 ومراجعة، ثم tag phase-13.

## المرحلة 14 — التثبيت والإطلاق

12 يوم، من اليوم 255 إلى اليوم 266.

### الأسبوع 1

- **اليوم 255 — الخميس 2 ديسمبر 2027:** مراجعة أداء شاملة: أبطأ 20 استعلام، فهارس مطلوبة، وتحسين صفحات القوائم.
- **اليوم 256 — الأحد 5 ديسمبر 2027:** نسخ احتياطي آلي يومي، وتجربة استعادة كاملة على بيئة نظيفة.
- **اليوم 257 — الاثنين 6 ديسمبر 2027:** مراجعة صلاحيات كل موديول ومصفوفة نهائية للأدوار الحقيقية في الشركة.
- **اليوم 258 — الثلاثاء 7 ديسمبر 2027:** مراجعة أمنية: headers، rate limits، رفع ملفات، وإدارة الأسرار.
- **اليوم 259 — الأربعاء 8 ديسمبر 2027:** مراجعة كل الشاشات الرئيسية على 320 و 390 و 1280 وإصلاح أي كسر.

### الأسبوع 2

- **اليوم 260 — الخميس 9 ديسمبر 2027:** دليل مستخدم مختصر لكل موديول (شاشات وشرح خطوة بخطوة).
- **اليوم 261 — الأحد 12 ديسمبر 2027:** داتا أولية حقيقية: منتجات، عملاء، مخازن، حسابات، وأرصدة افتتاحية.
- **اليوم 262 — الاثنين 13 ديسمبر 2027:** تدريب المستخدمين: جلسة لكل فريق (مبيعات، مخازن، مالية، HR).
- **اليوم 263 — الثلاثاء 14 ديسمبر 2027:** إطلاق تجريبي لمستخدمين مختارين لمدة أسبوع مع متابعة الـ logs يوميًا.
- **اليوم 264 — الأربعاء 15 ديسمبر 2027:** إصلاح ملاحظات الإطلاق التجريبي وترتيبها بالأولوية.

### الأسبوع 3

- **اليوم 265 — الخميس 16 ديسمبر 2027:** الإطلاق الكامل وإعلان داخلي بخطوات الاستخدام.
- **اليوم 266 — الأحد 19 ديسمبر 2027:** تسليم المشروع: توثيق، حسابات، خطة صيانة، ومراجعة ما بعد الإطلاق.

---

# هوية BME ونظام التصميم

الهوية الرسمية للشركة، وهي المرجع الوحيد لكل شاشة في النظام وفي المتجر. برومبت Stitch الأساسي تحت، وبيتنسخ مرة واحدة في أول مشروع.

## الهوية

| العنصر         | القيمة                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------ |
| اللوجو         | كلمة BME مع مونوجرام هندسي كحلي وأزرق                                                            |
| التاجلاين      | Healthcare Every day                                                                             |
| استخدام اللوجو | 32px في الشريط الجانبي، 96px في شاشة الدخول، وفي ترويسة المطبوعات. مربع، وبيشتغل على أرضية فاتحة |
| ممنوع          | إعادة تلوين اللوجو، تمديده، أو وضعه على صورة داكنة أو مزدحمة                                     |

## الألوان

| الاستخدام          | القيمة                                            | ملاحظة                                                   |
| ------------------ | ------------------------------------------------- | -------------------------------------------------------- |
| الأساسي (Primary)  | `#01224B`                                         | كحلي غامق: أزرار أساسية، الشريط الجانبي، العناوين المهمة |
| الأساسي عند المرور | `#011A3A`                                         | hover                                                    |
| الأساسي الناعم     | `#E7EDF5`                                         | خلفية تحديد أو تمييز                                     |
| الثانوي (Accent)   | `#1F9CF8`                                         | أزرق: روابط، أيقونات نشطة، مؤشرات، رسوم                  |
| الثانوي الناعم     | `#E8F4FE`                                         | خلفية عنصر مختار أو نتيجة بحث                            |
| النص الأساسي (Ink) | `#1F2937`                                         | العناوين والنصوص                                         |
| النص الثانوي       | `#5B6672`                                         | تسميات، بيانات وصفية، تلميحات                            |
| الخطوط الفاصلة     | `#E4E7EB`                                         | كل divider وحد جدول                                      |
| السطح              | `#FFFFFF`                                         | الكروت والنماذج                                          |
| أرضية الصفحة       | `#F7F7F7`                                         | خلفية الشاشة                                             |
| نجاح               | `#157F3D`                                         | مكتمل، معتمد                                             |
| تحذير              | `#B45309`                                         | قارب على الانتهاء، متأخر                                 |
| خطر                | `#C02626`                                         | خطأ، مرفوض، محجوز                                        |
| رسوم بيانية        | `#01224B` `#1F9CF8` `#B45309` `#7C3AED` `#C02626` | بالترتيب، ولون واحد مميز والباقي محايد                   |

## الخطوط

| الاستخدام      | الخط                                               |
| -------------- | -------------------------------------------------- |
| واجهة عربية    | IBM Plex Sans Arabic                               |
| واجهة إنجليزية | Inter                                              |
| المقاسات       | 12، 14، 16، 20، 24، 32                             |
| الأوزان        | عناوين 600، نص 400                                 |
| الأرقام        | tabular figures، والمبالغ على اليمين (يسار في LTR) |

## القواعد السريعة

- الشريط الجانبي 264px بمجموعات تنقل، والشريط العلوي 64px فيه البحث العام والإشعارات واللغة والمستخدم.
- شبكة 12 عمود، مسافات على مضاعفات 8، أقصى عرض للمحتوى 1440 مع padding 24.
- الكروت radius 12px بحد 1px، ومفيش ظل تقيل.
- الجداول: صف 44px، رأس ثابت، مفيش zebra، hover `#F2F5F9`، فلاتر أعمدة، وترقيم صفحات.
- الأزرار: أساسي كحلي، ثانوي بحد، ghost، وخطر. الحقول 40px والليبل 12px فوقها.
- شارات الحالة بخلفية ناعمة ونص غامق (Draft, Pending, Approved, Rejected, Posted, Closed).
- لوحة جانبية 480px للإنشاء والتعديل، وديلوج تأكيد قبل أي عملية مدمّرة.
- كل شاشة لازم يكون فيها: تحميل (skeleton)، فاضي، خطأ، وبدون صلاحية.
- عربي RTL افتراضي بمرايا كاملة، وإنجليزي LTR لنفس الشاشة. الأرقام والأكواد تفضل LTR.
- تباين AA، focus ring أزرق 2px، وأهداف لمس 44px على الموبايل.
- ممنوع: تدرجات بنفسجي، glassmorphism، صور أشخاص، إيموجي كأيقونات، وأكتر من خطين.

## برومبت نظام التصميم (مرة واحدة في Stitch)

```text
Design system for BME ERP, an internal ERP for a pharmaceutical company (BME). It is a daily work tool used by sales reps, warehouse staff, accountants, HR and management, on desktop and mobile. Style: clean, dense, professional, calm. No marketing gradients, no decorative illustrations, no photos of people.

Brand
BME wordmark with a geometric navy and blue monogram, tagline "Healthcare Every day". The logo is square and works on a light ground: 32px in the sidebar header, 96px on the login card, and on printed document headers. Never recolor it, stretch it, or place it on a dark or busy photo.

Colors
Primary deep navy #01224B (hover #011A3A, soft #E7EDF5). Accent bright blue #1F9CF8 (soft #E8F4FE). Ink #1F2937. Secondary text #5B6672. Hairline #E4E7EB. Surface #FFFFFF. Page background #F7F7F7. Success #157F3D. Warning #B45309. Danger #C02626. Info #1F9CF8. Chart series: #01224B, #1F9CF8, #B45309, #7C3AED, #C02626.

Typography
Arabic UI: IBM Plex Sans Arabic. Latin UI: Inter. Sizes 12, 14, 16, 20, 24, 32. Headings weight 600, body 400, numbers tabular figures, money right-aligned (left in LTR).

Layout
Fixed sidebar 264px with grouped navigation and a company switcher at the top; top bar 64px with global search, notifications bell, language toggle and user menu. Content area padding 24px, max width 1440px, 12-column grid, 8px spacing scale. Cards: radius 12px, 1px hairline border, no shadow heavier than 8%. Page header pattern: title, one-line description, primary action on the far side.

Tables
44px row height, sticky header with 12px uppercase secondary labels, no zebra, hover row #F2F5F9, sortable columns, column filters, pagination with page size, row actions in an overflow menu, bulk selection with a sticky action bar.

Components
Buttons: primary (navy fill), secondary (hairline border), ghost, danger. Inputs 40px high with a 12px label above and helper text below. Selects with search. Date range picker. Status badges as soft background with darker text (Draft, Pending, Approved, Rejected, Posted, Closed). Tabs. Side drawer 480px for create and edit. Confirmation dialog. Empty state with an icon, one sentence and one action. Skeleton loading rows. Toast notifications top-start.

States
Every screen must show loading (skeleton), empty, error and no-permission states, plus long-text truncation with tooltip and disabled states.

RTL and accessibility
Arabic is the default direction with a full RTL mirror: sidebar on the right, icons flipped where directional, numbers and codes stay LTR. Provide an English LTR variant of the same screen. Contrast AA, 2px accent blue focus ring, 44px touch targets on mobile.

Avoid
Purple or multicolor gradients, glassmorphism, oversized hero sections, emoji as icons, drop shadows, and more than two font families.
```

> لما تحب تغيّر أي قاعدة، غيّرها هنا مرة واحدة وبعدها أعد توليد الشاشات الأساسية بس.

---

# برومبتات Stitch

45 برومبت شاشة، كل واحد في code block لوحده عشان يتنسخ بسهولة، ومعاهم برومبت نظام التصميم اللي بيتنسخ مرة واحدة في أول المشروع.

## إزاي تستخدمها

1. افتح مشروع جديد في Stitch، والصق برومبت نظام التصميم مرة واحدة في أول المحادثة.
2. بعد كده شاشة واحدة في كل برومبت. شاشتين مع بعض بيطلعوا نتيجة متوسطة.
3. لما تعجبك شاشة، قول له يستخدمها كمرجع للشكل في الشاشات اللي بعدها.
4. أي تعديل صغير (كثافة الجدول، حالة فاضية، اتجاه RTL) اطلبه في رسالة قصيرة بعد الشاشة.
5. نزّل الشاشة كصورة أو كود، وحطها في `docs/designs/` جوه الريبو عشان Claude يشتغل عليها.
6. لو الشاشة عربية، راجع الأرقام والأكواد: لازم تفضل LTR جوه نص RTL.

## فهرس الشاشات

| #   | الشاشة                       | المسار                              | المجموعة            |
| --- | ---------------------------- | ----------------------------------- | ------------------- |
| 1   | Splash screen                | `/`                                 | النظام الأساسي      |
| 2   | Sign in                      | `/login`                            | النظام الأساسي      |
| 3   | Modules dashboard            | `/dashboard`                        | النظام الأساسي      |
| 4   | Users list                   | `/settings/users`                   | النظام الأساسي      |
| 5   | Role permission matrix       | `/settings/roles/1`                 | النظام الأساسي      |
| 6   | Organization structure       | `/organization`                     | النظام الأساسي      |
| 7   | Notification center          | `/notifications`                    | النظام الأساسي      |
| 8   | Audit log                    | `/settings/audit`                   | النظام الأساسي      |
| 9   | Global search                | `/search`                           | النظام الأساسي      |
| 10  | System settings              | `/settings`                         | النظام الأساسي      |
| 11  | Tasks board                  | `/tasks`                            | مساحة العمل اليومية |
| 12  | Project detail               | `/projects/1`                       | مساحة العمل اليومية |
| 13  | Calendar                     | `/calendar`                         | مساحة العمل اليومية |
| 14  | Approval center              | `/approvals`                        | مساحة العمل اليومية |
| 15  | Document library             | `/documents`                        | مساحة العمل اليومية |
| 16  | Sales tracker                | `/sales-tracker`                    | مساحة العمل اليومية |
| 17  | Clients list                 | `/clients`                          | العملاء والمبيعات   |
| 18  | Client 360                   | `/clients/1`                        | العملاء والمبيعات   |
| 19  | CRM pipeline                 | `/crm`                              | العملاء والمبيعات   |
| 20  | Field visit capture (mobile) | `/visits/new`                       | العملاء والمبيعات   |
| 21  | Create sales order           | `/sales/orders/new`                 | العملاء والمبيعات   |
| 22  | Invoice print layout         | `/sales/invoices/1/print`           | العملاء والمبيعات   |
| 23  | Targets and territories      | `/sales/targets`                    | العملاء والمبيعات   |
| 24  | Campaign detail              | `/marketing/campaigns/1`            | العملاء والمبيعات   |
| 25  | Chart of accounts            | `/finance/accounts`                 | المالية             |
| 26  | Journal entry                | `/finance/journal/new`              | المالية             |
| 27  | Trial balance and ledger     | `/finance/reports/trial-balance`    | المالية             |
| 28  | AR aging                     | `/finance/ar/aging`                 | المالية             |
| 29  | Expense request              | `/finance/expenses/new`             | المالية             |
| 30  | Income statement             | `/finance/reports/income-statement` | المالية             |
| 31  | Employee profile             | `/hr/employees/1`                   | الموارد البشرية     |
| 32  | Attendance report            | `/hr/attendance`                    | الموارد البشرية     |
| 33  | Leave request                | `/hr/leaves/new`                    | الموارد البشرية     |
| 34  | Payroll run                  | `/hr/payroll/runs/1`                | الموارد البشرية     |
| 35  | Inventory balances           | `/inventory`                        | المخازن والإنتاج    |
| 36  | Batch trace                  | `/inventory/batches/1`              | المخازن والإنتاج    |
| 37  | Expiry management            | `/inventory/expiry`                 | المخازن والإنتاج    |
| 38  | Purchase order               | `/purchasing/orders/1`              | المخازن والإنتاج    |
| 39  | Work order                   | `/manufacturing/work-orders/1`      | المخازن والإنتاج    |
| 40  | QC test                      | `/quality/tests/1`                  | الجودة والمطابقة    |
| 41  | Document control register    | `/quality/document-control`         | الجودة والمطابقة    |
| 42  | IT ticket detail             | `/it/tickets/1`                     | إدارة الـ IT        |
| 43  | Storefront product page      | `/store/product/1`                  | المتجر والتكاملات   |
| 44  | Store orders admin           | `/ecommerce/orders`                 | المتجر والتكاملات   |
| 45  | Executive KPI dashboard      | `/bi/dashboard`                     | التقارير والمؤشرات  |

## برومبت نظام التصميم

```text
Design system for BME ERP, an internal ERP for a pharmaceutical company (BME). It is a daily work tool used by sales reps, warehouse staff, accountants, HR and management, on desktop and mobile. Style: clean, dense, professional, calm. No marketing gradients, no decorative illustrations, no photos of people.

Brand
BME wordmark with a geometric navy and blue monogram, tagline "Healthcare Every day". The logo is square and works on a light ground: 32px in the sidebar header, 96px on the login card, and on printed document headers. Never recolor it, stretch it, or place it on a dark or busy photo.

Colors
Primary deep navy #01224B (hover #011A3A, soft #E7EDF5). Accent bright blue #1F9CF8 (soft #E8F4FE). Ink #1F2937. Secondary text #5B6672. Hairline #E4E7EB. Surface #FFFFFF. Page background #F7F7F7. Success #157F3D. Warning #B45309. Danger #C02626. Info #1F9CF8. Chart series: #01224B, #1F9CF8, #B45309, #7C3AED, #C02626.

Typography
Arabic UI: IBM Plex Sans Arabic. Latin UI: Inter. Sizes 12, 14, 16, 20, 24, 32. Headings weight 600, body 400, numbers tabular figures, money right-aligned (left in LTR).

Layout
Fixed sidebar 264px with grouped navigation and a company switcher at the top; top bar 64px with global search, notifications bell, language toggle and user menu. Content area padding 24px, max width 1440px, 12-column grid, 8px spacing scale. Cards: radius 12px, 1px hairline border, no shadow heavier than 8%. Page header pattern: title, one-line description, primary action on the far side.

Tables
44px row height, sticky header with 12px uppercase secondary labels, no zebra, hover row #F2F5F9, sortable columns, column filters, pagination with page size, row actions in an overflow menu, bulk selection with a sticky action bar.

Components
Buttons: primary (navy fill), secondary (hairline border), ghost, danger. Inputs 40px high with a 12px label above and helper text below. Selects with search. Date range picker. Status badges as soft background with darker text (Draft, Pending, Approved, Rejected, Posted, Closed). Tabs. Side drawer 480px for create and edit. Confirmation dialog. Empty state with an icon, one sentence and one action. Skeleton loading rows. Toast notifications top-start.

States
Every screen must show loading (skeleton), empty, error and no-permission states, plus long-text truncation with tooltip and disabled states.

RTL and accessibility
Arabic is the default direction with a full RTL mirror: sidebar on the right, icons flipped where directional, numbers and codes stay LTR. Provide an English LTR variant of the same screen. Contrast AA, 2px accent blue focus ring, 44px touch targets on mobile.

Avoid
Purple or multicolor gradients, glassmorphism, oversized hero sections, emoji as icons, drop shadows, and more than two font families.
```

## النظام الأساسي — Core System

### 1. Splash screen

المسار: `/`

```text
Design the splash screen for BME ERP.
Layout: full-screen centered, page background #F7F7F7, the BME logo 120px, product name "BME ERP" in 32px weight 600, one line under it: "نظام إدارة موارد الشركة" in 16px secondary text.
Components: thin 2px accent blue progress bar under the text, version number bottom-start in 12px secondary, and a small "جارٍ التحضير..." label.
Content: welcome message "أهلًا بك في نظام BME" appears after the logo with a 200ms fade.
States: show the loading state only; add a compact error variant with a retry button when the session check fails.
Rules: RTL Arabic default with an EN toggle, no photos, no illustration, generous whitespace, this screen lasts under two seconds.
```

### 2. Sign in

المسار: `/login`

```text
Design the sign-in screen for BME ERP.
Layout: split screen. On the visual side (left in LTR, right in RTL): a deep navy #01224B panel with the BME logo in white, the product name, one line "نظام إدارة موارد شركة BME" and three short feature lines in off-white text. On the other side: a 420px white card centered vertically with the BME logo 48px above the form.
Components: email or mobile input, password input with show/hide, "تذكرني" checkbox, primary button "تسجيل الدخول" full width, ghost link "نسيت كلمة المرور؟", language toggle in the top corner.
Content: title "تسجيل الدخول" 24px, subtitle "استخدم بيانات حساب العمل".
States: default, field errors inline in red under the input, wrong credentials as a red alert above the button, loading with a spinner inside the button, and a locked-account variant.
Rules: RTL Arabic, no social login, no sign-up link (accounts are created by an admin).
```

### 3. Modules dashboard

المسار: `/dashboard`

```text
Design the main dashboard of BME ERP: a dashboard of modules.
Layout: top bar with global search and notifications, sidebar with module groups. Page header "لوحة التحكم" with a date range filter. Under it a row of four summary cards: مبيعات الشهر, أوامر بيع مفتوحة, مخزون قارب الانتهاء, موافقات بانتظاري, each with a value, a delta and a small sparkline.
Then a grid of module cards, 4 columns on desktop and 2 on mobile: CRM, المبيعات, المخازن, المالية, الموارد البشرية, التصنيع, الجودة, التسويق, التقارير, الـ IT. Each card has an icon in a soft blue square, the module name, one line of description and a count badge.
Below: two panels, "أحدث النشاط" list and "مهامي اليوم" checklist.
States: empty state for a user with no permissions, and skeleton cards while loading.
Rules: RTL, icons are outline Lucide style, no photos, cards are quiet with hairline borders.
```

### 4. Users list

المسار: `/settings/users`

```text
Design the users list screen for BME ERP.
Layout: page header "المستخدمون" with a description line and a primary button "إضافة مستخدم". A filter bar with search, role select, branch select, status select and a "تصفية" ghost button.
Components: data table with columns: checkbox, الاسم (with 32px avatar initials and email under it), الدور, الفرع, آخر دخول, الحالة as a badge, and an overflow menu. Bulk action bar appears when rows are selected with "تعطيل" and "تصدير".
Content: 8 sample rows with Arabic names, roles like مدير مبيعات, محاسب, أمين مخزن, and states نشط / موقوف.
States: loading skeleton, empty state "لا يوجد مستخدمون مطابقون" with a clear-filters action, and a no-permission variant.
Rules: RTL, pagination bottom-end, 44px rows, sticky header.
```

### 5. Role permission matrix

المسار: `/settings/roles/1`

```text
Design the role permission matrix screen for BME ERP.
Layout: page header with the role name "مدير المبيعات" and a save button. A search field for permissions. Then a matrix: rows are permission groups (العملاء, المبيعات, المخزون, التقارير), each expandable into individual permissions; columns are عرض, إنشاء, تعديل, حذف, اعتماد. Checkboxes aligned in a grid, with a group-level toggle.
Components: sticky first column with the group name, sticky header row, "تحديد الكل" per group, a counter chip showing "12 صلاحية مختارة", and an unsaved-changes bar at the bottom with حفظ and تجاهل.
Content: include a locked row for permissions the role cannot lose, shown with a lock icon and tooltip.
States: loading, saving, and a warning when a change grants approval rights.
Rules: RTL, dense table, navy checkbox accents, clear visual separation between groups.
```

### 6. Organization structure

المسار: `/organization`

```text
Design the organization structure screen for BME ERP.
Layout: page header "الهيكل التنظيمي" with buttons "إضافة قسم" and "تصدير". A two-pane layout: left 320px tree of branches and departments with expand/collapse and search; right the details panel of the selected node showing department name, manager card, headcount, cost center and a list of employees.
Components: tree with indentation lines and counts per node, employee rows with avatar initials and job title, a small org chart preview of the selected department, and a tab switch between الشجرة and الرسم البياني.
Content: branches like القاهرة, الإسكندرية, أسيوط; departments like المبيعات, المخازن, الجودة, المالية.
States: empty branch, loading, and a node with no employees yet.
Rules: RTL, connector lines hairline #E4E7EB, no colors per node except the selected one in soft navy.
```

### 7. Notification center

المسار: `/notifications`

```text
Design the notification center for BME ERP.
Layout: page header "الإشعارات" with "تعليم الكل كمقروء" as a ghost button and a filter row of tabs: الكل, غير مقروء, الموافقات, المخزون, النظام.
Components: list of notification rows, each with a small icon in a soft circle, title in 14px weight 600, one-line body, relative time on the far side, and an unread accent blue dot. Group rows under date headers اليوم / أمس / أقدم.
Content: samples like "طلب إجازة بانتظار موافقتك", "الباتش B-2291 ينتهي خلال 30 يوم", "تم اعتماد أمر الشراء PO-1042".
States: unread versus read styling, empty state "لا توجد إشعارات", and a loading skeleton list.
Rules: RTL, clickable rows with hover background, no avatars, keep it scannable at a glance.
```

### 8. Audit log

المسار: `/settings/audit`

```text
Design the audit log screen for BME ERP.
Layout: page header "سجل التدقيق" with an export button. A filter bar: user select, entity select, action select, date range, and search.
Components: dense table with columns الوقت, المستخدم, العملية as a badge (إنشاء / تعديل / حذف / ترحيل), الكيان, المرجع, and a "التفاصيل" link. Selecting a row opens a right drawer 560px showing a before/after diff of the changed fields with old values struck in red and new values in green, plus metadata: IP, device, timestamp.
Content: sample rows for editing a sales order, posting a journal entry and deleting a draft purchase request.
States: loading, empty range, and a truncated-value state.
Rules: RTL, monospace for IDs and field names, read-only screen with no edit actions anywhere.
```

### 9. Global search

المسار: `/search`

```text
Design the global search experience for BME ERP.
Layout: a command palette overlay 640px wide, centered near the top, opened from the top bar search field or Ctrl + K. Search input 48px with a search icon and a "ESC للإغلاق" hint on the far side.
Components: grouped results under headers: العملاء, المنتجات, أوامر البيع, الفواتير, المستندات. Each result row has an icon, the name in 14px, a secondary line with the code or phone, and the matched text highlighted in the accent blue soft background. Keyboard hints at the bottom: arrows to move, Enter to open.
Content: sample results for the query "أموكس".
States: recent searches when empty, no-results state with a suggestion, and loading with a thin progress line.
Rules: RTL, dark scrim at 40% opacity behind the palette, no page reload feeling.
```

### 10. System settings

المسار: `/settings`

```text
Design the system settings screen for BME ERP.
Layout: two columns. Left 240px vertical settings nav: بيانات الشركة, السنة المالية, العملات والضرائب, مسلسلات الترقيم, الإشعارات, التكاملات, اللغة. Right: the form for the selected section, grouped in cards with a section title and one line of help text.
Components: labeled inputs, logo upload with a preview square, currency select, VAT rate input with percentage suffix, fiscal year date range, a numbering series table with prefix, next number and padding, and a sticky save bar at the bottom with حفظ التغييرات and إلغاء.
Content: company name "شركة BME للأدوية", tax registration number, address, default branch.
States: saved toast, validation errors, and a warning callout when changing the fiscal year.
Rules: RTL, forms in a single column max 640px, help text in secondary 12px.
```

## مساحة العمل اليومية — Management

### 11. Tasks board

المسار: `/tasks`

```text
Design the tasks board for BME ERP.
Layout: page header "المهام" with a view switch (لوحة / قائمة), a filter row (المسؤول, المشروع, الأولوية, تاريخ الاستحقاق) and a primary button "مهمة جديدة".
Components: four kanban columns: جديد, قيد التنفيذ, للمراجعة, مكتمل, each with a count and a column total. Cards show title, project tag, due date, priority dot, assignee avatar initials and a comment count. Drag handle on card hover.
Content: 8 sample tasks about stock counts, a supplier follow-up, a marketing brochure and a payroll review.
States: empty column with a dashed drop zone, dragging state with a lifted card and 8% shadow, and a loading skeleton.
Rules: RTL, columns scroll horizontally on mobile with snapping, cards quiet with hairline borders.
```

### 12. Project detail

المسار: `/projects/1`

```text
Design the project detail screen for BME ERP.
Layout: a project header block with name "تجهيز فرع أسيوط", status badge, owner, progress bar 62%, start and end dates, and a budget summary. Tabs under it: نظرة عامة, المهام, المراحل, الفريق, الملفات, النشاط.
Components: overview tab with three cards: مراحل المشروع as a vertical timeline with dates, مهام قادمة as a short list, وفريق المشروع as avatar stack with roles. A Gantt strip showing milestones across months.
Content: milestones like اعتماد الموقع, تجهيز المخزن, تدريب الفريق.
States: behind-schedule milestone highlighted with a warning badge, empty files tab, and loading.
Rules: RTL, timeline vertical line hairline, no photos.
```

### 13. Calendar

المسار: `/calendar`

```text
Design the calendar screen for BME ERP.
Layout: page header "التقويم" with view switch (شهري / أسبوعي / يومي), a month selector, and "حدث جديد" primary button. Left rail 240px with a mini month picker and a list of calendars with colored checkboxes: الزيارات, التذكيرات, الموافقات, التدريب.
Components: month grid with weekday headers, day cells showing up to three event chips and a "+2" overflow, today highlighted with an accent blue ring, weekends in a slightly muted background. Event chips use the calendar color at 12% background with darker text.
Content: samples for field visits in Cairo, a rent reminder, and a training session.
States: empty day, event tooltip on hover with time and owner, loading, and an agenda list on mobile instead of the grid.
Rules: RTL week starts on Saturday, Arabic month names, no emoji.
```

### 14. Approval center

المسار: `/approvals`

```text
Design the approval center inbox for BME ERP.
Layout: page header "مركز الموافقات" with tabs: بانتظاري, أرسلتها, المعتمدة, المرفوضة. A filter row for type (مصروف, شراء, إجازة, خصم) and date.
Components: list of request cards, each with a type badge, requester avatar and name, amount or summary, submitted time, and two inline actions "اعتماد" and "رفض" plus "عرض التفاصيل". Selecting a card opens a right drawer with the full request: fields, attachments, approval chain as a vertical stepper with who approved and when, and a comment box.
Content: samples like "طلب مصروف 4,500 ج.م - وقود سيارات", "أمر شراء PO-1042 من مورد الشرق", "إجازة سنوية 3 أيام".
States: rejection requires a reason and shows an error if empty, approved rows become read-only, empty inbox with a friendly line.
Rules: RTL, amounts tabular, danger color only on reject.
```

### 15. Document library

المسار: `/documents`

```text
Design the document library for BME ERP.
Layout: page header "المستندات" with a breadcrumb of folders, a search field, a view switch (شبكة / قائمة) and "رفع مستند". Left rail 240px folder tree with counts.
Components: grid of document cards, each with a file-type icon, name, owner, updated date and a small overflow menu; list view shows a table with columns الاسم, النوع, الحجم, المالك, آخر تحديث, الإصدار. Selecting a document opens a preview drawer with metadata, version history list, download and share actions.
Content: folders like العقود, السجلات التنظيمية, سياسات الجودة, قوالب.
States: drag-and-drop upload area with progress per file, empty folder, and an upload error state for unsupported types.
Rules: RTL, file icons outline, no thumbnails of documents.
```

### 16. Sales tracker

المسار: `/sales-tracker`

```text
Design the daily sales tracker for BME ERP.
Layout: page header "متابعة المبيعات" with a date picker for the day and a rep filter. Three summary tiles on top: هدف اليوم, المحقق, نسبة التحقيق with a circular progress.
Components: a table of reps with columns المندوب, المنطقة, عدد الزيارات, أوامر اليوم, القيمة, نسبة الهدف, and a small progress bar per row. Right side panel "أفضل 5 عملاء اليوم" as a ranked list with values.
Content: six sample reps with Arabic names and Cairo areas, values in EGP with tabular figures.
States: day with no data shows a neutral empty state, and a rep below 50% shows a warning-colored progress bar.
Rules: RTL, no photos, navy for achieved values, dense but readable table.
```

## العملاء والمبيعات — Commercial

### 17. Clients list

المسار: `/clients`

```text
Design the clients list screen for BME ERP.
Layout: page header "العملاء" with a count chip and a primary button "عميل جديد". A filter bar: search, client type (صيدلية, مستشفى, موزع, عيادة), area, sales rep, account status, and a "تصفية" button.
Components: table with columns العميل (name plus code), النوع, المنطقة, المندوب, الرصيد المستحق, حد الائتمان as a thin usage bar, الحالة badge, and row actions. Above the table, four compact stat tiles: إجمالي العملاء, عملاء نشطون, متأخرات, عملاء جدد هذا الشهر.
Content: 8 sample rows with Egyptian pharmacy and hospital names, amounts in EGP.
States: loading skeleton rows, empty filter result, and an over-limit row flagged with a small danger badge.
Rules: RTL, sticky header, export button in the header, dense 44px rows.
```

### 18. Client 360

المسار: `/clients/1`

```text
Design the client 360 profile for BME ERP.
Layout: a header card with the client name, type badge, area, assigned rep, phone and a row of quick actions (اتصال, زيارة جديدة, أمر بيع, كشف حساب). Under it a KPI strip: إجمالي المشتريات, الرصيد المستحق, آخر زيارة, عدد الفواتير المفتوحة.
Components: tabs: نظرة عامة, الفواتير, الزيارات, الفرص, المرفقات, كشف الحساب. Overview shows two columns: last five transactions as a table and a small line chart of monthly purchases; a credit limit panel with usage bar; and contact persons list with roles.
Content: realistic values in EGP, dates in Arabic format, invoice numbers like INV-2041.
States: client with no purchases yet, loading, and a blocked-account warning callout.
Rules: RTL, charts in navy and accent blue only, no photos.
```

### 19. CRM pipeline

المسار: `/crm`

```text
Design the CRM pipeline screen for BME ERP.
Layout: page header "الفرص البيعية" with a total value chip, owner filter, and a view switch (لوحة / قائمة). A kanban board with five stages: عميل محتمل, تم التواصل, عرض سعر, تفاوض, مغلق بنجاح, each column headed by the stage name, deal count and total value.
Components: opportunity cards with client name, product line, value, probability chip, expected close date, owner avatar initials and a next-activity line. A card opens a drawer with details, activity timeline, products list and stage change.
Content: 10 sample opportunities for pharma products, values in EGP.
States: drag-over highlight, empty stage with dashed placeholder, won column with a soft success tint, and a lost reason modal.
Rules: RTL, columns scroll horizontally, no photos, quiet color use.
```

### 20. Field visit capture (mobile)

المسار: `/visits/new`

```text
Design a mobile-first field visit capture screen for BME ERP, width 390px.
Layout: a compact top bar with back arrow, title "تسجيل زيارة" and a save icon. Body: client card with name, area and last visit date; a large primary button "تسجيل الوصول" that becomes a green "تم الوصول 10:42 ص" state with the GPS address under it; outcome chips (تم البيع, متابعة, لا يوجد اهتمام); a notes textarea; a photo strip with two upload tiles; and product interest selector.
Components: sticky bottom bar with "حفظ الزيارة" primary button and a secondary "إلغاء".
Content: Arabic labels, one sample client from a Cairo pharmacy.
States: GPS permission denied shown as a neutral callout with manual address entry, offline state banner, and saving state.
Rules: RTL, 44px touch targets, no keyboard overlap, works one-handed.
```

### 21. Create sales order

المسار: `/sales/orders/new`

```text
Design the create sales order screen for BME ERP.
Layout: page header "أمر بيع جديد" with a draft badge and a document number placeholder. Two columns: main 8 columns and summary 4 columns. Main: client selector with search and quick-add, warehouse select, order date, then an editable items table with columns الصنف, الباتش, الكمية, السعر, الخصم, الضريبة, الإجمالي, and an "إضافة صنف" row with barcode input.
Summary card on the side: المجموع الفرعي, الخصم, الضريبة, الإجمالي, and payment terms. Bottom sticky bar: حفظ كمسودة, تأكيد الأمر as primary.
Content: three sample pharma items with batch numbers and units, amounts in EGP.
States: insufficient stock warning per line, expired batch blocked with a red inline message, empty items state, and a validation summary.
Rules: RTL, numbers tabular and aligned, keyboard-first data entry.
```

### 22. Invoice print layout

المسار: `/sales/invoices/1/print`

```text
Design an A4 print layout for a BME ERP sales invoice.
Layout: A4 portrait with 20mm margins, white background, no navigation. Header: the BME logo on the start side, company legal name, tax registration number and address; on the end side the document title "فاتورة مبيعات", invoice number, date and client code.
Components: client block (name, address, tax number), items table with columns #, الصنف, الباتش, الصلاحية, الكمية, السعر, الخصم, الإجمالي; totals block aligned to the end with subtotal, discount, VAT and grand total in bold; amount in words line; footer with payment terms, bank details placeholder and a signature area.
Content: Arabic-first with an optional bilingual header, EGP currency, three sample lines.
States: single-page and multi-page with repeated table header and a "صفحة 1 من 2" footer.
Rules: black text on white, hairline rules only, printable in grayscale, no colors except the logo.
```

### 23. Targets and territories

المسار: `/sales/targets`

```text
Design the targets and territories screen for BME ERP.
Layout: page header "الأهداف والمناطق" with a month selector and a primary button "توزيع الأهداف". Two sections stacked: territories assignment and targets table.
Components: territory assignment as a two-column mapping list: areas on one side with checkboxes, reps on the other, and a summary chip "كل المناطق مغطاة" or a warning for uncovered areas. Targets table with columns المندوب, المنطقة, هدف الشهر, المحقق, النسبة as a progress bar, المتبقي, and an edit inline action.
Content: five reps, Cairo and Upper Egypt territories, values in EGP.
States: uncovered territory warning, a rep with no target yet, and a saved toast.
Rules: RTL, navy progress bars with a warning tone under 50%, tabular numbers.
```

### 24. Campaign detail

المسار: `/marketing/campaigns/1`

```text
Design a marketing campaign detail screen for BME ERP.
Layout: header with campaign name "حملة صيف 2026 - صيدليات القاهرة", status badge, date range and a primary "تسجيل نتيجة". A KPI strip: الميزانية, المصروف, عدد الـ leads, تكلفة الـ lead, ROI.
Components: tabs: نظرة عامة, القنوات, النتائج, العملاء المحتملون. Overview shows a bar chart of budget versus spend per channel, a line chart of leads per week, and a channel table with budget, spend, leads, cost per lead. Results tab lists leads with source and status.
Content: channels like سوشيال ميديا, معرض, مندوبين, إيميل, values in EGP.
States: campaign with no results yet, overspend warning callout, and loading.
Rules: RTL, two chart colors max, no photos.
```

## المالية — Finance

### 25. Chart of accounts

المسار: `/finance/accounts`

```text
Design the chart of accounts screen for BME ERP.
Layout: page header "دليل الحسابات" with buttons "حساب جديد" and "تصدير". Two panes: left 360px tree of accounts with codes and types, right the detail panel of the selected account with code, name in Arabic and English, type badge (أصول, التزامات, إيرادات, مصروفات), parent account, currency, and a toggle for "قابل للترحيل".
Components: tree rows with monospace codes, type chips, and an active/inactive dot; detail panel with a small ledger preview table of the last five entries; a search field above the tree.
Content: sample accounts like 1101 النقدية, 1201 العملاء, 2101 الموردون, 4101 إيرادات المبيعات.
States: empty search, loading, and a disabled state for parent accounts that cannot receive entries.
Rules: RTL, codes stay LTR, dense rows 40px, no colors except type chips.
```

### 26. Journal entry

المسار: `/finance/journal/new`

```text
Design the journal entry screen for BME ERP.
Layout: page header "قيد يومية" with draft badge, entry number, date and period select. Main card: lines table with columns الحساب, مركز التكلفة, البيان, مدين, دائن, and a delete row action; an "إضافة سطر" button under the table.
Components: account picker with search by code or name, amount inputs with tabular figures, a totals footer row showing مجموع المدين, مجموع الدائن, and a balance indicator: a navy check when balanced and a red "غير متوازن بفارق 250" when not. Side card with attachment upload and notes. Sticky bottom bar: حفظ كمسودة, ترحيل as primary, and عكس for posted entries.
Content: a three-line sample entry for a sales invoice.
States: unbalanced state blocks posting, posted entry is read-only with a watermark, and a confirmation dialog before posting.
Rules: RTL, numbers aligned per column, no zebra striping.
```

### 27. Trial balance and ledger

المسار: `/finance/reports/trial-balance`

```text
Design the trial balance report screen for BME ERP.
Layout: page header "ميزان المراجعة" with a period selector, branch and cost center filters, and buttons تصدير Excel and طباعة. A summary strip: إجمالي المدين, إجمالي الدائن, and a balance badge "متوازن".
Components: grouped table by account type, with expandable account rows showing opening balance, debit, credit and closing balance; subtotal rows per group in weight 600; a sticky footer with grand totals. Numbers right-aligned in tabular figures with thousand separators.
Content: five account groups with sample values in EGP.
States: period with no entries shows a neutral empty state, and a collapsible "تفاصيل الحركة" link that opens the ledger.
Rules: RTL, report look with no card shadows, print-friendly.
```

### 28. AR aging

المسار: `/finance/ar/aging`

```text
Design the accounts receivable aging report for BME ERP.
Layout: page header "أعمار الديون - العملاء" with as-of date and filters (مندوب, منطقة). Four summary tiles: إجمالي المستحق, 0-30 يوم, 31-60, أكثر من 90, each with a value and a share percentage.
Components: table with columns العميل, المندوب, الإجمالي, 0-30, 31-60, 61-90, +90, and a risk chip (منتظم / متأخر / خطر). A stacked bar per row showing the distribution across buckets in navy, accent blue, amber and red. Row click opens the client statement drawer.
Content: eight clients with realistic EGP amounts.
States: loading, empty, and a highlighted row for a client over their credit limit.
Rules: RTL, color only in the bucket bars and risk chips, export button in the header.
```

### 29. Expense request

المسار: `/finance/expenses/new`

```text
Design the expense request screen for BME ERP.
Layout: page header "طلب مصروف" with a draft badge. A single column form max 720px: category select, date, branch, cost center, amount with currency, payment method, description textarea, and an attachments dropzone with thumbnails.
Components: category chips (وقود, صيانة, سفر, مستلزمات مكتبية), an amount field with a live "أربعة آلاف وخمسمائة جنيه" in words under it, a small approval path preview showing "مدير مباشر ← مدير مالي" with avatars, and a sticky bottom bar with إرسال للموافقة and حفظ كمسودة.
Content: sample request for fuel expenses 4,500 EGP.
States: required-field errors, an amount above the threshold showing a note that a second approval will be added, submitted state with a success panel and the request number.
Rules: RTL, calm form, no colors beyond navy actions and red errors.
```

### 30. Income statement

المسار: `/finance/reports/income-statement`

```text
Design the income statement report for BME ERP.
Layout: page header "قائمة الدخل" with period selector, compare toggle (الفترة السابقة / نفس الفترة العام الماضي), and export and print actions. A KPI strip on top: الإيرادات, إجمالي المصروفات, صافي الربح, هامش الربح with deltas.
Components: a P&L table with indented line items (الإيرادات, تكلفة المبيعات, مجمل الربح, مصروفات تشغيلية with sub-lines, صافي الربح), each with current period, comparison period and variance percentage in a small chip. A horizontal bar chart of the top five expense categories on the side.
Content: realistic pharma figures in EGP.
States: periods with no data, negative variance shown in red, loading skeleton for the chart.
Rules: RTL, report typography, tabular numbers, no decorative color.
```

## الموارد البشرية — Human Resources

### 31. Employee profile

المسار: `/hr/employees/1`

```text
Design the employee profile screen for BME ERP.
Layout: header card with a 64px avatar placeholder, name "محمد عبد الرحمن", job title, department, branch, employee code and status badge. A row of quick actions: تعديل, مستندات, كشف راتب, إنهاء خدمة. Tabs: البيانات الشخصية, العقد, المستندات, الراتب, الإجازات, السجل الوظيفي.
Components: a facts grid of personal data (رقم الهوية, تاريخ الميلاد, الموبايل, البريد, العنوان), contract card with start date, type and expiry, documents list with type and expiry, salary summary with components table, and a leave balance row of chips.
Content: sample Egyptian employee data, dates in Arabic format.
States: contract expiring within 30 days shows a warning callout, and a terminated employee shows a read-only banner.
Rules: RTL, no real photos (initials avatar only), sensitive fields masked by permission with a "غير مصرح" state.
```

### 32. Attendance report

المسار: `/hr/attendance`

```text
Design the monthly attendance report for BME ERP.
Layout: page header "الحضور والانصراف" with a month selector, department filter, and buttons تصدير and تسجيل يدوي. Summary tiles: نسبة الحضور, أيام التأخير, ساعات إضافية, غياب بدون إذن.
Components: a matrix table with employees as rows and days as columns (1 to 30), each cell a small square with a status color: حاضر navy, متأخر amber, غائب red, إجازة gray, عطلة blank. Hover shows a tooltip with check-in and check-out times. A legend under the table. Sticky first column with the employee name.
Content: eight employees, one month of realistic data.
States: loading, an employee with no records, and a cell-level detail popover.
Rules: RTL, cells 28px, colors muted at 20% background with a darker dot, numbers Latin.
```

### 33. Leave request

المسار: `/hr/leaves/new`

```text
Design the leave request screen for BME ERP.
Layout: page header "طلب إجازة" with the employee name and department in a subtitle. A form card: leave type select (سنوية, مرضية, عارضة, بدون أجر), from and to dates, day count calculated automatically, a note field, and a replacement employee select.
Components: a balance panel on the side showing the current balance per leave type as horizontal bars with numbers, a warning line when the request exceeds the balance, an attachment area for medical certificates, and a sticky bottom bar with إرسال للموافقة.
Content: sample request of 3 annual leave days, balance 12 of 21.
States: exceeds-balance error, overlapping-request error, submitted success panel with the approval chain preview.
Rules: RTL, calendar picker in Arabic, 44px controls.
```

### 34. Payroll run

المسار: `/hr/payroll/runs/1`

```text
Design the payroll run screen for BME ERP.
Layout: page header "مسير رواتب يوليو 2026" with a status stepper: محسوب ← مراجعة ← معتمد ← مرحل. A summary strip: عدد الموظفين, إجمالي الأساسي, إجمالي البدلات, إجمالي الخصومات, الصافي.
Components: a table with columns الموظف, الأساسي, البدلات, الإضافي, الخصومات, التأمينات, الصافي, and an overflow menu with تعديل and كشف الراتب. Manual adjustments are marked with a small amber dot and tooltip. Sticky footer totals. Actions: إعادة الحساب, اعتماد, ترحيل إلى المالية.
Content: ten employees with realistic Egyptian payroll values.
States: rows with a manual adjustment highlighted, a locked state after posting, and a confirmation dialog explaining the journal entry that will be created.
Rules: RTL, money tabular and right-aligned, no color except status and warnings.
```

## المخازن والإنتاج — Operations

### 35. Inventory balances

المسار: `/inventory`

```text
Design the inventory balances screen for BME ERP.
Layout: page header "أرصدة المخزون" with warehouse select, category filter, a search by name or barcode, and buttons تصدير and جرد جديد. Summary tiles: عدد الأصناف, قيمة المخزون, أصناف تحت الحد الأدنى, باتشات قاربت الانتهاء.
Components: table with columns الصنف (name plus code), المخزن, الرصيد, المحجوز, المتاح, الوحدة, قيمة المخزون, الحالة badge (متوفر, تحت الحد, نافد), and a row action to open the item card. A right-side panel previews the selected item: stock by warehouse as small bars and the nearest expiry batch.
Content: pharma items with units like علبة, شريط, أمبول.
States: below-minimum rows flagged with an amber badge, zero-stock rows muted, loading and empty states.
Rules: RTL, quantities tabular, no photos of products.
```

### 36. Batch trace

المسار: `/inventory/batches/1`

```text
Design the batch trace screen for BME ERP.
Layout: header block with the batch number "B-2291", product name, production date, expiry date, status badge (مفرج, محجوز, مرفوض), and quantity produced. A horizontal timeline as the main element: استلام المواد ← الإنتاج ← فحص الجودة ← الإفراج ← التوزيع ← البيع.
Components: timeline nodes with date, user and document reference; under it two tables: حركات الباتش (in, out, warehouse, reference) and العملاء الذين استلموا من الباتش with quantities. A right panel shows quality results summary with a link to the QC report.
Content: realistic pharma batch data and three customers.
States: held batch shows a warning banner and blocks actions, and a rejected batch shows a red banner with the rejection reason.
Rules: RTL, timeline vertical on mobile and horizontal on desktop, quiet palette.
```

### 37. Expiry management

المسار: `/inventory/expiry`

```text
Design the expiry management screen for BME ERP.
Layout: page header "إدارة الصلاحية" with a horizon selector (30 / 60 / 90 / 180 يوم) and warehouse filter. Three summary tiles: قيمة المخزون القارب على الانتهاء, عدد الباتشات, أصناف بدون حركة.
Components: a table with columns الصنف, الباتش, تاريخ الانتهاء, الأيام المتبقية as a countdown chip colored by urgency, الكمية, القيمة, and actions: حجز, إتلاف, تحويل. Above the table a segmented control by urgency. A side card with recommended actions.
Content: five batches with realistic dates and EGP values.
States: expired batches shown with a red chip and a disabled sell action, and an empty horizon state.
Rules: RTL, countdown chips soft backgrounds, danger color reserved for expired.
```

### 38. Purchase order

المسار: `/purchasing/orders/1`

```text
Design the purchase order screen for BME ERP.
Layout: page header "أمر شراء PO-1042" with status badge (مسودة, معتمد, مستلم جزئيًا, مغلق) and actions: طباعة, إرسال للمورد, استلام. Header block: supplier card, order date, expected delivery, payment terms, and warehouse.
Components: items table with columns الصنف, الكمية المطلوبة, المستلمة, السعر, الضريبة, الإجمالي, and a footer with totals. A side panel showing the linked purchase request and approval history. A receipts section listing goods receipts with dates and quantities.
Content: four pharma raw materials with realistic prices.
States: partially received rows show a progress indicator, closed orders are read-only, and an overdue delivery shows an amber warning.
Rules: RTL, print-friendly layout, no decorative imagery.
```

### 39. Work order

المسار: `/manufacturing/work-orders/1`

```text
Design the work order screen for BME ERP.
Layout: page header "أمر تشغيل WO-318" with status stepper: مخطط ← صرف مواد ← تحت التشغيل ← استلام إنتاج ← مغلق. Header facts: المنتج, الكمية المخططة, خط الإنتاج, تاريخ البدء, المسؤول.
Components: three sections. Materials table with required, issued and remaining quantities plus a "صرف" action per line. Operations list with stage, planned time and actual time. Output section with produced quantity, new batch number, and a "استلام الإنتاج" primary button. A cost card showing materials cost, operation cost, waste and cost per unit.
Content: sample syrup production of 5,000 bottles.
States: insufficient stock blocks issuing with an inline message, and a completed order shows the final cost summary.
Rules: RTL, dense tables, navy only on primary actions and completed steps.
```

## الجودة والمطابقة — Quality

### 40. QC test

المسار: `/quality/tests/1`

```text
Design the QC test execution screen for BME ERP.
Layout: page header "فحص جودة - باتش B-2291" with the product name, sample date and analyst name. A results table: الباراميتر, الحد الأدنى, الحد الأقصى, النتيجة, الوحدة, الحالة, with the status auto-shown as مطابق navy or غير مطابق red.
Components: numeric inputs per parameter, an overall verdict banner at the top (مطابق / غير مطابق / يحتاج إعادة فحص), an attachments area for lab sheets, a notes field, and a bottom action bar: حفظ, اعتماد النتيجة, قرار الإفراج.
Content: parameters like الوزن, الذوبان, الأس الهيدروجيني, العبوة, with realistic limits and values.
States: out-of-limit value highlights the row and blocks release, a confirmation dialog for release, and a read-only state after release.
Rules: RTL, numbers tabular, red only for out-of-limit results, no charts needed.
```

### 41. Document control register

المسار: `/quality/document-control`

```text
Design the document control register for BME ERP.
Layout: page header "ضبط الوثائق" with a search, a type filter (إجراء, سياسة, مواصفة, نموذج) and a primary "وثيقة جديدة". Summary tiles: وثائق سارية, بانتظار الاعتماد, تحتاج مراجعة, منتهية.
Components: table with columns الكود (monospace), العنوان, النوع, الإصدار الحالي, تاريخ السريان, تاريخ المراجعة القادمة, الحالة badge, and actions. A row opens a drawer with revision history, approval chain, distribution list and an "إقرار استلام" status per employee.
Content: documents like SOP-QA-014 إجراء فحص العينات, POL-HR-003 سياسة الإجازات.
States: document due for review within 30 days shows an amber chip, an archived revision is shown struck-through in history, and a no-permission state.
Rules: RTL, codes LTR, dense readable table, print-friendly.
```

## إدارة الـ IT — IT Management

### 42. IT ticket detail

المسار: `/it/tickets/1`

```text
Design the IT ticket detail screen for BME ERP.
Layout: page header "تذكرة #IT-204" with subject, priority badge, status badge and SLA countdown chip on the far side. Two columns: main conversation and side facts.
Components: main column with a message thread (requester and agent bubbles, timestamps, attachments), a reply box with an internal-note toggle, and action buttons: تعيين لي, تغيير الحالة, إغلاق. Side column with requester card, category, asset linked, SLA policy, created and resolved times, and a satisfaction rating after closing.
Content: a sample printer problem ticket with three messages.
States: SLA breached shows a red chip, closed tickets show a read-only thread with the rating, and an internal note is visually distinct.
Rules: RTL, no photos, 14px body, calm colors.
```

## المتجر والتكاملات — Digital

### 43. Storefront product page

المسار: `/store/product/1`

```text
Design the public storefront product page for BME, a pharmaceutical company, as a clean commerce page in Arabic RTL.
Layout: header with the BME logo, search, cart icon and language toggle. Breadcrumb, then a two-column product section: image gallery on the start side with a main image and three thumbnails, and details on the end side: product name, short description, price in EGP, availability badge, pack size, and a quantity stepper with "أضف إلى السلة" primary button.
Components: a specs table under the product (الشكل الدوائي, العبوة, التخزين), a "منتجات مشابهة" row of four cards, and a trust strip with delivery and support lines.
Content: sample product "أموكسيسيلين 500 مجم - 20 كبسولة".
States: out-of-stock state with a disabled button and a notify-me option, and a loading skeleton.
Rules: same color palette as the ERP but with more whitespace, no medical claims, no fake badges.
```

### 44. Store orders admin

المسار: `/ecommerce/orders`

```text
Design the store orders admin screen inside BME ERP.
Layout: page header "طلبات المتجر" with a status filter (جديد, قيد التجهيز, تم الشحن, مكتمل, ملغي), a search by order number, and a sync status chip showing "آخر مزامنة 10:42 ص".
Components: table with columns رقم الطلب, العميل, عدد الأصناف, الإجمالي, طريقة الدفع, حالة الدفع, الحالة, وأمر البيع المرتبط, with row actions: عرض, تحويل لأمر بيع, إلغاء. A right drawer shows items, shipping address and the sync log for that order.
Content: six sample orders with Egyptian names and EGP totals.
States: an order that failed to sync shows a red chip and a retry action, and an empty state before the first order.
Rules: RTL, accent blue for synced, amber for pending, red for failed, tabular numbers.
```

## التقارير والمؤشرات — Business Intelligence

### 45. Executive KPI dashboard

المسار: `/bi/dashboard`

```text
Design the executive KPI dashboard for BME ERP.
Layout: page header "لوحة المؤشرات" with a period selector and a "تخصيص" ghost button. A row of five KPI tiles: الإيرادات, هامش الربح, متوسط قيمة الأمر, معدل التحصيل, نسبة تحقيق الهدف, each with a big number, a delta chip versus the previous period and a sparkline.
Components: a main line chart of monthly revenue versus target with two series, a bar chart of sales by region, a donut of revenue by product category, and a compact table of top five products with quantity, value and margin. Each panel has a title, a subtitle with the unit, and a small overflow menu for export.
Content: twelve months of realistic pharma data in EGP millions.
States: loading skeletons per panel, an empty state when a period has no data, and a no-permission panel.
Rules: RTL, one accent color plus a neutral comparison series, hairline gridlines, values written in text, no 3D or gradient charts.
```

---

# برومبتات Claude

برومبت واحد لكل مرحلة، بيتنسخ كأول رسالة في محادثة جديدة قبل ما تبدأ المرحلة. كل برومبت بيطلب خطة مرقمة الأول، وخطوة واحدة في المرة، وفحوصات بعد كل خطوة.

قواعد المشروع نفسها في `CLAUDE.md` في جذر الريبو، وبتتقرأ تلقائيًا في كل جلسة.

## إزاي تستخدمها

1. افتح محادثة جديدة، والصق برومبت المرحلة.
2. Claude بيرد بخطة مرقمة. راجعها، عدّل اللي مش عاجبك، وبعدين قوله «تمام، ابدأ بالخطوة ١».
3. بعد كل خطوة: lint و typecheck و test، وهو بيقولك تجرب إيه في المتصفح.
4. لو رد بكود كتير مرة واحدة، قوله «قسّمها على خطوات».
5. آخر الجلسة: ملخص قصير، وتحديث `CLAUDE.md` لو ظهرت قاعدة جديدة.

## المرحلة 0 — التأسيس (Foundation)

```text
You are my senior full-stack engineer on BME ERP, an internal ERP for a pharmaceutical company. Stack: Next.js (App Router) + TypeScript + Tailwind + shadcn/ui on the frontend, NestJS + Prisma + PostgreSQL on the backend, everything in one pnpm monorepo with Turborepo, running in Docker.

This is Phase 0, the foundation. Nothing exists yet except an empty repository. Your job in this phase is to make the project run, not to build features.

Deliver, in this order:
1. Monorepo with apps/api, apps/web, packages/ui, packages/types, shared tsconfig and eslint.
2. docker-compose.yml with postgres, redis, minio and an adminer service, plus .env.example.
3. NestJS app with env validation, helmet, CORS, global prefix api/v1, a health endpoint and Swagger on /docs.
4. Prisma connected to Postgres, a users model, the first migration and a seed with one admin user.
5. Next.js app with Tailwind, shadcn/ui, Lucide, next-intl (ar/en), RTL by default, and a /design page showing every UI component.
6. A shared api client in packages/types with typed responses and React Query.
7. ESLint, Prettier, Husky, lint-staged and a GitHub Actions workflow running lint, typecheck, test and build.
8. A README with exact setup steps and a CLAUDE.md with the project rules I will paste next.

Rules: do not build any business module yet. No any, no console.log, no secrets in the repo. Every config value comes from env.

How to work with me: first give me a numbered plan of the steps above with the files each step creates, and wait for my OK. Then do one step at a time, run the checks after each step, and tell me exactly what to verify in the browser before we move on.
```

## المرحلة 1 — النظام الأساسي (Core System)

```text
Phase 1 of BME ERP: the core system. Phase 0 is done: the monorepo runs, Docker is up, Prisma is connected, the API has health and Swagger, the web app has the design system, and CI is green.

Build in this order, one module per step:
1. Auth: login with email or mobile and password (Argon2), short access token, refresh token with rotation, /auth/me, forgot and reset password, rate limiting and a login attempts table.
2. Guards: JwtAuthGuard, PermissionsGuard and a @RequirePermissions decorator, with unit tests for the three cases.
3. Users, roles and permissions: CRUD, a permission seed covering every module we will build later (products.read, sales.create, payroll.approve...), a role permission matrix endpoint.
4. Organization: branches, departments, positions, cost centers.
5. Notifications: table, templates, a service other modules can call, in-app delivery.
6. Audit log: an interceptor that records who did what, on which entity, with before and after, skipping sensitive fields.
7. Global search and system settings with numbering series.

Frontend for each: list screen with filters and pagination, a side drawer form with React Hook Form and Zod, an empty state, a loading skeleton and an error state. Match the Stitch designs I will paste.

Rules: every endpoint is permission protected, every write is audited, no business logic in controllers, no any.

How to work with me: start with the numbered plan for Auth only, wait for my OK, then implement step by step. After each step run lint, typecheck and tests, and tell me what to test in the browser. Do not start Users until I confirm Auth works.
```

## المرحلة 2 — مساحة العمل اليومية (Workspace & Management)

```text
Phase 2 of BME ERP: the daily workspace. The core system is done: auth, users, roles, permissions, org structure, notifications, audit logs, global search and settings all work.

Build in this order:
1. Dashboard: an endpoint returning the modules the current user can access, plus summary counters, and the modules dashboard screen with cards.
2. Tasks: CRUD, status, assignee, watchers, comments, and a kanban board with drag and drop.
3. Projects: CRUD, members, milestones, and a project detail screen with a timeline.
4. Calendar: events, attendees, recurring rules, and a month and week view.
5. Reminders: a reminders table, a BullMQ scheduled job, a due endpoint, and a reminders screen for rents, contracts and renewals with a "days before" setting.
6. Approval center: workflows, steps with conditions and amount limits, requests, actions, an inbox screen and a detail drawer with the approval chain.
7. Document management: folders, upload to MinIO, versions, permissions, a library screen with a preview drawer.
8. Sales tracker: a daily view that stays empty until the sales module exists.

Rules: the approval engine must be generic, so expenses, purchase requests and leaves can plug into it later without changes. Documents are versioned, never overwritten.

How to work with me: give me the plan for the dashboard and tasks first, wait for my OK, then implement one step at a time with checks between steps. Tell me what to click after each step.
```

## المرحلة 3 — المنتجات والاستوديو الإبداعي (Products & Creative Studio)

```text
Phase 3 of BME ERP: products and the creative studio. Phases 0 to 2 are done: core system, workspace, approvals and documents.

Build in this order:
1. Products: model, CRUD, categories tree, units, barcodes, price lists, and validation for unique codes.
2. Product list screen with filters and search by barcode, plus a tabbed product form.
3. Excel import and export with a downloadable template and a row-by-row error report.
4. Product attributes: attribute definitions per category, values per product, and a dynamic specifications editor that needs no code change per category.
5. Product media: image upload with ordering and a main image, and a gallery in the UI.
6. Product documents: brochures, certificates and specs with type and access.
7. Brochures with versions, marketing materials and brand assets libraries.
8. Design requests: brief, attachments, status, a kanban studio board, deliverables, comments and final approval.

Rules: a product is the reference entity for sales, purchasing and manufacturing, so its API must stay stable. Uploads go through one storage service. Images are resized before storage.

How to work with me: plan first for products and categories, wait for my OK, then one step at a time. Show me the product form before we move to media, because that is the screen I will use most.
```

## المرحلة 4 — العملاء والـ CRM والمبيعات (Clients, CRM & Sales)

```text
Phase 4 of BME ERP: clients, CRM and sales. Products exist. Approvals, documents, notifications and audit logs are working.

Build in this order:
1. Clients: model with contacts and addresses, CRUD, duplicate detection by name, tax number and mobile, and credit limits.
2. Client list with advanced filters, and the client 360 profile with tabs for invoices, visits, opportunities, attachments and statement.
3. CRM: leads, sources, opportunities with stages, a pipeline board, activities with reminders, and lead-to-client conversion.
4. Field visits: weekly plan, visit capture with GPS check-in, photos, outcome, and a visit report.
5. Sales: orders with line items, pricing from price lists, discounts and VAT, draft to confirmed, stock reservation on confirm, invoices and returns.
6. Sales reps, territories and monthly targets, with an achievement view.
7. Sales tracker wired to real data.

Rules: confirming an order must reserve stock and generate the document number inside one transaction. Never allow a sale that exceeds available stock or the client credit limit without an explicit override permission. Money is Decimal.

How to work with me: plan first for clients only, wait for my OK. Then clients, then CRM, then sales, with a check-in between each. At the end of sales, write the e2e test client to confirmed order to invoice and show me it passing.
```

## المرحلة 5 — التسويق والحملات (Marketing & Campaigns)

```text
Phase 5 of BME ERP: marketing and campaigns. Clients, CRM and sales are done, so leads and revenue data exist.

Build in this order:
1. Campaigns: model with type, period, budget, status, and channels.
2. Campaign list and detail screens with budget and channels.
3. Campaign results: leads, orders, actual cost, and ROI per campaign.
4. Link a campaign to the lead source so every lead shows which campaign produced it.
5. Marketing segments: saved client filters (area, category, last purchase date) usable for targeting.
6. Campaign calendar and a campaign report with cost per lead and conversion.

Rules: ROI is computed from real orders only, and clearly labelled as an estimate when data is incomplete. No fake metrics anywhere in the UI.

How to work with me: plan first, wait for my OK, then step by step with checks. Keep this phase small: it is a two-week phase, so do not gold-plate it.
```

## المرحلة 6 — المالية (Finance)

```text
Phase 6 of BME ERP: finance. Sales invoices, purchase receipts and payroll will all post here, so correctness matters more than speed in this phase.

Build in this order:
1. Chart of accounts with a seeded standard pharma chart, and a tree screen.
2. Journal entries: draft with lines, a balance validation that blocks posting when debit is not equal to credit, posting, reversal, and no edits after posting.
3. Fiscal periods with open and close, blocking postings in closed periods.
4. Trial balance and ledger endpoints and screens.
5. Accounts receivable from sales invoices, aging buckets, receipts with allocation, and a client statement.
6. Accounts payable from supplier invoices, aging, and supplier statements.
7. Payments in and out with receipts, and expenses that flow through the approval center.
8. One posting service that turns any financial document into a balanced journal entry, used by sales, purchasing, payments and payroll.
9. Financial reports: income statement, balance sheet, cash flow and VAT.

Rules: never post an unbalanced entry. Every automatic entry must reference its source document. Use database transactions. Round only at presentation, never mid-calculation.

How to work with me: plan first for the chart of accounts and journal entries, wait for my OK. After journal entries work, show me a test where a sales invoice creates the correct entry, before we build the reports.
```

## المرحلة 7 — الموارد البشرية (Human Resources)

```text
Phase 7 of BME ERP: human resources. Auth, users, roles and the approval center are done, and payroll will post a journal entry in finance.

Build in this order:
1. Employees: profile, contract, documents, bank account, employment history, and a link to a user account created from the employee record.
2. Employee list and the tabbed employee profile, plus an org chart based on the direct manager field.
3. Recruitment: requisitions, open positions, candidates with stages, interviews with scheduling and feedback.
4. Attendance: shifts, check-in and check-out, late and overtime calculation, and a monthly matrix report.
5. Leaves: leave types, yearly balances, requests through the approval center, and balance deduction only after approval.
6. Payroll: salary components, employee salaries, a monthly run with automatic calculation from attendance and leaves, manual adjustments that are logged, approval, payslip PDF in Arabic, and posting to finance.
7. Performance cycles with KPIs and self then manager review, and trainings with sessions and attendance.

Rules: a payroll run is immutable after posting. Attendance corrections require a reason and are audited. Sensitive fields such as bank accounts are permission-gated and masked in the UI.

How to work with me: plan first for employees and attendance, wait for my OK. Show me the monthly attendance report before we start payroll. At the end, show me a full payroll run posting a balanced journal entry.
```

## المرحلة 8 — المخازن والمشتريات والموردين (Inventory, Purchasing & Suppliers)

```text
Phase 8 of BME ERP: inventory, purchasing and suppliers. This is the heaviest correctness phase in the system, because every later module depends on stock being right.

Build in this order:
1. Warehouses, and the stock model. Decision to respect: stock_movements is the source of truth, and stock_balances is a derived table updated inside the same transaction as every movement. Never update a balance without a movement.
2. Warehouse screen, inventory balances screen with filters, and an item card showing every movement with its source document.
3. Transfers between warehouses with statuses (draft, sent, received) and stock validation.
4. Stock counts with variance calculation and an approved adjustment that creates movements.
5. Batches: batch model, batch on receipt, batch movements, batch trace from receipt to customer.
6. Expiry: a daily job computing batches expiring in 30, 60 and 90 days with notifications, plus hold and dispose actions.
7. Suppliers with contacts, payment terms and periodic evaluation.
8. Purchase requests through the approval center, purchase orders, and goods receipts that increase stock, create the payable and post a journal entry.
9. Sales stock issue: deduct stock on order confirmation, pick the earliest expiry batch, and block expired or held batches.
10. Inventory reports: current balance, movement for a period, and slow-moving items.

Rules: every stock change is a movement with a source type, source id and user. The balance must always equal the sum of movements; write a test that proves it. Block any issue that would make a balance negative.

How to work with me: plan first for the stock model and warehouses, wait for my OK before writing any code, then one step at a time. Show me the balance equals movements test passing before we touch purchasing.
```

## المرحلة 9 — التصنيع والإنتاج (Manufacturing)

```text
Phase 9 of BME ERP: manufacturing. Inventory, batches and finance posting are working.

Build in this order:
1. Bills of materials: header with finished product, base quantity and version, material lines with quantities and waste percentages, and operation lines with work centers and times.
2. A BOM editor screen with expected material cost.
3. Production plans: weekly or monthly quantities per product, compared with stock and open orders.
4. Work orders created from a plan or directly from a BOM, with a status flow: planned, materials issued, in progress, output received, closed.
5. Material issue: deduct stock by batch, with a sufficiency check, and record the movement against the work order.
6. Output receipt: create a new batch with production and expiry dates, and add it to stock.
7. Cost calculation: materials, operations and waste, with a cost per unit, compared to the standard cost.
8. Journal entries for material issue and output receipt, linked to the work order.
9. Production reports: open orders, efficiency, waste.

Rules: a work order cannot issue more than the available stock. Output quantity cannot exceed the planned quantity by more than the allowed tolerance without a reason. Every cost number must be reproducible from the stored movements.

How to work with me: plan first for BOM and work orders, wait for my OK. Then build step by step and show me one full production cycle end to end before we do the reports.
```

## المرحلة 10 — الجودة والمطابقة (Quality & Compliance)

```text
Phase 10 of BME ERP: quality and compliance. Batches, production and document management exist.

Important: this is an internal record-keeping system. Do not write any claim in code, labels or copy that the system is certified, validated or approved by any regulator. Describe it as internal documentation and traceability only.

Build in this order:
1. QC specifications per product: parameters with minimum, maximum and unit.
2. QC tests per batch with results per parameter, an automatic pass or fail verdict, attachments and notes.
3. Batch release: a decision with user, date and reason, which changes the batch status and blocks issue and sale for held or rejected batches.
4. QMS: procedures with code and version, deviations, CAPA with owner and due date, complaints linked to product and batch, and internal audits.
5. Regulatory affairs: regulatory bodies, product registrations with numbers, dates and documents, and renewal alerts before expiry.
6. Document control: controlled documents with revisions, an approval cycle, a distribution list and acknowledgement of receipt, plus an archive of superseded versions.
7. Screens for each of the above, with a quality-oriented dense table style.

Rules: every quality decision is immutable and audited. A batch that failed QC cannot be sold or issued; enforce this in the service layer, not only in the UI.

How to work with me: plan first for QC and batch release, wait for my OK. Show me the blocked-batch test passing before we build the QMS part.
```

## المرحلة 11 — إدارة الـ IT (IT Management)

```text
Phase 11 of BME ERP: IT management. This is a small internal module, so keep it lean and do not over-engineer it.

Build in this order:
1. IT tickets: categories, priorities, statuses, SLA policies, and a ticket thread with attachments.
2. A ticket portal screen, a ticket list with SLA indicators, and a detail screen with the conversation and actions.
3. An SLA report: first response time, resolution time and breached tickets.
4. IT assets: hardware with assignment to an employee, assignment and return history.
5. Software licenses with seat counts, expiry dates and renewal alerts.
6. IT requests (access, software, hardware) that route through the approval center, and a knowledge base with articles, search and feedback.

Rules: reuse the existing notification, approval and audit services. Do not build a second approvals mechanism. Keep the SLA calculation in one service with tests.

How to work with me: plan first, wait for my OK, then step by step. This phase is short, so aim for one screen per step with checks in between.
```

## المرحلة 12 — ذكاء الأعمال والتقارير (Business Intelligence)

```text
Phase 12 of BME ERP: business intelligence. All operational modules exist, so real data is available.

Build in this order:
1. Analytics views in the database for the heavy reports: daily sales, product performance, client performance, cash flow, and employee performance. Do not compute these live with joins across the whole schema.
2. BI endpoints for sales, finance, products, HR and cash flow, all with a period filter and a comparison period.
3. Sales analytics screen with charts and a drill-down table.
4. Finance analytics, product performance and employee performance screens.
5. Cash flow report: expected versus actual.
6. KPI model with metric, target, period, owner and data source, plus a KPI setup screen.
7. KPI dashboards: executive, sales, and operations.
8. Export to Excel and PDF for every report, with the company header and the period written on it.
9. Scheduled reports: a weekly or monthly email to an owner, using the existing job queue.

Rules: every number in a report must match the detailed screen it comes from; write a test that compares them for one period. Use Recharts with one accent color and one neutral comparison series. Never render a chart without units and a period label.

How to work with me: plan first for the views and the sales analytics, wait for my OK. Show me the number-matching test before we build the rest. Keep queries under three seconds on a seeded dataset of 100 thousand rows.
```

## المرحلة 13 — المتجر الإلكتروني والتكاملات (E-commerce & Integrations)

```text
Phase 13 of BME ERP: the e-commerce storefront and the integration layer. Everything else is built, so the store reads from a stable API.

Build in this order:
1. A separate Next.js app apps/storefront in the same monorepo, sharing packages/ui and the design tokens, reading only from a limited public API.
2. Storefront pages: home, category, product with gallery and specs, search and filters, cart and checkout, customer account with order history.
3. A public API surface for the store: catalog, product detail, stock availability, order creation. Rate limited and cached.
4. Payment provider integration with a hosted payment page and a webhook handler that verifies the signature.
5. Store order to sales order conversion in the ERP, with a sync status on both sides.
6. Product and price sync from the ERP to the store, and stock sync after every movement with a short cache.
7. Store admin inside the ERP: displayed products, prices, orders, and a sync log.
8. API keys with scopes and revocation, webhooks with events, secrets and retries with backoff, and integration logs with a retry action.
9. Public API documentation and an end-to-end test: order on the store becomes a sales order and deducts stock.

Rules: the store never writes directly to the database; it goes through the API. Every external call is logged. Never trust a webhook payload without verifying its signature.

How to work with me: plan first for the storefront skeleton and catalog, wait for my OK. Then build step by step, and show me the end-to-end order test before we touch payments.
```

## المرحلة 14 — التثبيت والإطلاق (Hardening & Launch)

```text
Phase 14 of BME ERP: hardening and launch. Every module is built. Your job now is to make the system safe to use daily, not to add features.

Do this in order:
1. Performance review: find the twenty slowest queries from the logs, add the missing indexes, fix N+1 patterns, and confirm list screens stay under 300ms on a seeded dataset.
2. Backup: a nightly pg_dump to object storage, a retention policy, and a documented restore that we actually test on a clean environment.
3. Permission review: go module by module and confirm every endpoint has a permission, then produce a final role matrix I can review with the department heads.
4. Security review: security headers, rate limits, file upload validation, secrets out of the repo, and no verbose errors in production.
5. Responsive review: every main screen at 320, 390 and 1280, fixing any broken layout, table or form.
6. Seed data: real products, clients, warehouses, chart of accounts and opening balances, in a script I can rerun.
7. Documentation: a short user guide per module with screenshots and the exact steps, and a technical README with deployment steps.
8. Launch: a pilot with a small group for one week while watching logs daily, then a full launch with an internal announcement.

Rules: no new features in this phase unless something is broken. Every fix gets a test. Report anything risky instead of hiding it.

How to work with me: give me a checklist for the whole phase first and wait for my OK. Then go item by item, and after each item tell me what you changed and what I should verify.
```

---

# الجودة والاختبار

الاختبار مش شكل. الهدف إن أي تغيير بعد كده ميكسرش حاجة كانت شغالة، وإن الأرقام المالية والمخزون تفضل صح. عشان كده الاختبارات بتتركز على منطق الأعمال والمسارات الحرجة، مش على نسبة تغطية رقمية.

## الطبقات

| الطبقة             | بتغطي إيه                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------- |
| Jest (unit)        | الخدمات والحسابات والـ guards: الخصومات، الضريبة، تكلفة الأمر، رصيد الإجازات، توازن القيد     |
| Jest (integration) | كل endpoint مع قاعدة بيانات حقيقية في Docker، مش mocks: الصلاحيات، التحقق، والأثر على الجداول |
| Playwright (e2e)   | المسارات اللي لو اتكسرت الشركة تقف: دخول، أمر بيع، تحويل مخزون، فحص جودة، مسير رواتب، تقرير   |
| التغطية            | ٧٠٪ على الأقل على خدمات منطق الأعمال، مش هدف على الكود كله                                    |

## مسارات لازم يكون لها اختبار e2e

- دخول مستخدم، ومستخدم بدون صلاحية بياخد 403 على شاشة محمية.
- إنشاء عميل، ثم أمر بيع، ثم فاتورة، والتأكد إن المخزون والحساب اتغيروا.
- تحويل بين مخازن، والتأكد إن مجموع الحركات بيساوي الرصيد.
- استلام بضاعة من مورد، والتأكد إن الرصيد زاد والمستحق اتسجل.
- فحص جودة لباتش، ثم إفراج، والتأكد إن الباتش المحجوز مش بيظهر في البيع.
- قيد يومية غير متوازن مرفوض، وقيد متوازن بيترحل.
- طلب مصروف بيمشي في الموافقة لحد ما يتحول لمصروف معتمد.
- مسير رواتب بيتحسب، بيتراجع، بيترحل لقيد متوازن.
- أوردر من المتجر بينزل أمر بيع في النظام ويخصم مخزون.
- تقرير المبيعات بيعطي نفس الرقم اللي في الشاشة التفصيلية.

## قواعد كتابة الاختبار

| القاعدة          | التفصيل                                                       |
| ---------------- | ------------------------------------------------------------- |
| اسم بيوصف السلوك | «بيمنع تأكيد أمر بيع بكمية أكبر من المتاح»، مش «test 3»       |
| داتا ثابتة       | seed ثابت، ومفيش اختبار بيعتمد على ترتيب تشغيل اختبار تاني    |
| تنظيف            | كل اختبار بينضف اللي عمله، ومفيش انتظار بـ sleep              |
| الاستقرار        | الاختبار اللي بيفشل أحيانًا بيتصلح أو بيتشال                  |
| رجوع الـ bug     | أي bug اتصلح بياخد اختبار بيمنعه من الرجوع، في نفس الـ commit |

## مراجعة قبل ما المرحلة تخلص

بتتمشي عليها في آخر كل مرحلة، ومعاها قائمة «خلصت لما» بتاعة المرحلة نفسها.

1. كل الشاشات المذكورة في المرحلة موجودة وبتفتح من القائمة، ومش محتاجة كتابة رابط في المتصفح.
2. كل endpoint محمي بصلاحية، ومجرب بحساب بدون صلاحية.
3. كل عملية كتابة بتسجل في audit log، ومفيش بيانات حساسة ظاهرة فيه.
4. الحالات الفاضية والأخطاء والتحميل موجودة في كل شاشة قائمة أو فورم.
5. الشاشات متجربة على 320 و 390 و 1280، والجداول مش بتكسر على الموبايل.
6. العربي والإنجليزي شغالين، والأرقام والأكواد لسه LTR جوه النص العربي.
7. اختبارات المرحلة بتعدي، والـ CI أخضر على main.
8. مفيش خطأ في logs أثناء تجربة يدوية كاملة للمسار الأساسي.
9. مفيش أي any جديد، ولا console.log، ولا كود متعلق بالتعليق.
10. قائمة التقارير أو المؤشرات المرتبطة بالموديول بتطلع أرقام مطابقة للشاشات التفصيلية.

## الأداء والبيانات

- أي قائمة فيها أكثر من ألف صف: pagination من السيرفر، وفهارس على أعمدة الفلترة والترتيب.
- أي تقرير ثقيل: view أو materialized view، مش join لحظي على كل الجداول.
- الهدف: شاشة قائمة تفتح في أقل من ٣٠٠ مللي على ١٠٠ ألف صف، وتقرير كبير في أقل من ٣ ثواني.
- نسخة احتياطية يومية، وتجربة استعادة فعلية قبل الإطلاق، مش على الورق.
- كل migration بيتسجل، وبيتجرب على نسخة من داتا حقيقية قبل ما يتطبق على الإنتاج.

## الأمان

- الصلاحيات على مستوى الـ endpoint، والتحقق من نطاق البيانات (فرع، قسم) في الخدمة نفسها.
- rate limiting على الدخول وإعادة تعيين كلمة السر وأي endpoint عام في المتجر.
- رفع الملفات: نوع وحجم وامتداد مسموح، وتخزين خارج مجلد الكود، وفحص اسم الملف.
- الأسرار في env فقط، ومفيش أي مفتاح في الريبو، وملف .env مستثنى من git.
- رسائل الخطأ في الإنتاج عامة، والتفاصيل في الـ logs بس.
- أي webhook بيتأكد من التوقيع قبل ما يتنفذ أي أثر.

## ملاحظة على المطابقة

النظام ده سجل داخلي للشركة بيسجل ويثبت العمليات ويوفر تتبع. مفيش فيه أي ادعاء إن النظام معتمد أو موثق من أي جهة تنظيمية، ولا إن استخدامه بيحقق متطلب تنظيمي لوحده. لو الشركة محتاجة اعتماد رسمي، ده مسار منفصل تمامًا عن بناء السوفتوير.

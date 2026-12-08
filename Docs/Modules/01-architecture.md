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

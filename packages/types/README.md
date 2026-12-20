# @bme/types

أنواع مشتركة (Shared Types) بين Backend (NestJS) و Frontend (Next.js) لنظام ERP الخاص بـ BME. تحتوي الحزمة على:

- تعريفات TypeScript لكل الكيانات (Users, Roles, Permissions, Branches, Departments, Positions, Cost Centers, Audit Logs).
  -Schemas للتحقق من صحة البيانات باستخدام Zod v4.
- عميل API (ApiClient) مبني على fetch مع توثيق Bearer وتجديد المحاولة ومعالجة أخطاء 401.
- مزود React Query (QueryProvider) لاستخدام TanStack Query في واجهة المستخدم.

## التثبيت

الحزمة جزء من Monorepo وتُستدعى عبر workspace:

```json
{
  "dependencies": {
    "@bme/types": "workspace:*"
  }
}
```

## الأنواع (Types)

كل واجهة TypeScript لها schema مطابق في Zod:

| الواجهة                | الس키ما                               |
| ---------------------- | ------------------------------------- |
| `HealthCheck`          | `HealthCheckSchema`                   |
| `User`                 | `UserSchema`                          |
| `LoginRequest`         | `LoginRequestSchema`                  |
| `LoginResponse`        | `LoginResponseSchema`                 |
| `Permission`           | `PermissionSchema`                    |
| `Role`                 | `RoleSchema`                          |
| `Branch`               | `BranchSchema`                        |
| `Department`           | `DepartmentSchema`                    |
| `Position`             | `PositionSchema`                      |
| `CostCenter`           | `CostCenterSchema`                    |
| `PaginationParams`     | `PaginationParamsSchema`              |
| `PaginatedResponse<T>` | `PaginatedResponseSchema(itemSchema)` |
| `AuditLog`             | `AuditLogSchema`                      |

مثال:

```ts
import { UserSchema, type User } from '@bme/types';

const result = UserSchema.safeParse(rawUser);
if (result.success) {
  const user: User = result.data;
}
```

## عميل API (ApiClient)

```ts
import { createApiClient } from '@bme/types';

const apiClient = createApiClient({
  baseUrl: 'http://localhost:3001/api',
  getToken: () => localStorage.getItem('token'),
  onUnauthorized: () => {
    // تسجيل الخروج عند انتهاء الصلاحية
    localStorage.removeItem('token');
    window.location.href = '/login';
  },
});

// فحص 상태 السيرفر
const health = await apiClient.health();

// تسجيل الدخول
const response = await apiClient.login({
  email: 'user@example.com',
  password: 'secret123',
});
```

`ApiClient.health()` يستدعي `GET /health` ويعيد `HealthCheck`.
`ApiClient.login(body)` يتحقق من البيانات باستخدام `LoginRequestSchema` ثم يستدعي `POST /auth/login`.

## React Query (QueryProvider)

لفّ تطبيقك بمزود `QueryProvider` في التخطيط الجذري:

```tsx
import { QueryProvider } from '@bme/types';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <QueryProvider>{children}</QueryProvider>;
}
```

بعد ذلك يمكنك استخدام `useQuery` في أي مكون عادي:

```tsx
import { useQuery } from '@tanstack/react-query';
import { createApiClient } from '@bme/types';

const apiClient = createApiClient();

async function fetchHealth() {
  return apiClient.health();
}

export function HealthCard() {
  const { data, error, isLoading, refetch } = useQuery({
    queryKey: ['health'],
    queryFn: fetchHealth,
    refetchInterval: 30000,
  });

  // ...
}
```

## التشغيل محلياً

```bash
# في جذر الحزمة
bun install
bun run typecheck   # فحص الأنواع
bun run lint        # تدقيق الكود
bun test            # تشغيل الاختبارات
bun run build       # بناء الحزمة (tsc)
```

## ملاحظات

- جميع التواريخ تُخزن بـ UTC وتُعرض بتوقيت Africa/Cairo.
- المبالغ المالية تُخزن كـ `Decimal(18,4)` في قاعدة البيانات وتُرسل كسلاسل نصية (strings) في JSON، لا تُستخدم `float` أبدًا.
- لا تُستخدم `any` في TypeScript، ولا `console.log` في الكود المضاف إلى المستودع، ولا كود معطل (commented-out).

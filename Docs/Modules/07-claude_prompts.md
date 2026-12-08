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

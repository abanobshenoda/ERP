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

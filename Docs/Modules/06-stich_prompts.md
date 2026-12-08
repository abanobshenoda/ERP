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

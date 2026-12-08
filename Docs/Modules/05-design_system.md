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

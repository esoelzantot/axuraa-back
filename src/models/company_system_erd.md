# 🏢 Company Database Documentation - تحديث

هذه الوثيقة تصف الهيكل المحدَّث لقاعدة بيانات الشركة، مع إبراز المجموعات الجديدة والعلاقات المعدَّلة.

---

## 📘 جدول المحتويات المحدَّث

- [1. الخدمات (Services)](#1-الخدمات-services)
- [2. الميزات (Features)](#2-الميزات-features)
- [3. المشاريع (Projects)](#3-المشاريع-projects)
- [4. ضغط الخدمة والمشروع (Compress_SP)](#4-ضغط-الخدمة-والمشروع-compress_sp)
- [5. العملاء (Clients)](#5-العملاء-clients)
- [6. أعضاء الفريق (Team Members)](#6-أعضاء-الفريق-team-members)
- [7. الأدوار (Roles)](#7-الأدوار-roles)
- [8. التقنيات (Technologies)](#8-التقنيات-technologies)
- [9. الشهادات (Testimonials)](#9-الشهادات-testimonials)
- [10. طلبات الاتصال (Contact Requests)](#10-طلبات-الاتصال-contact-requests)
- [11. العلاقات المحدثة](#11-العلاقات-المحدثة)
- [12. الأنواع المُعدَّدة (Enums)](#12-الأنواع-المُعدَّدة-enums)

---

## 1. الخدمات (Services)

| السمة                  | النوع            | الوصف                                                               |
| :--------------------- | :--------------- | :------------------------------------------------------------------ |
| `id`                   | string (pk)      | المُعرّف الفريد للخدمة (المفتاح الأساسي).                           |
| `icon`                 | string           | أيقونة الخدمة.                                                      |
| `title`                | string           | العنوان الرئيسي للخدمة.                                             |
| `subtitle`             | string           | عنوان فرعي أو ملخص موجز.                                            |
| `description`          | string           | وصف تفصيلي للخدمة.                                                  |
| `what_we_do`           | object           | هيكل يصف ما نفعله: `{ description: string, units: array[string] }`. |
| `technologies_used`    | array[string] fk | مصفوفة بمعرّفات التقنيات المُستخدمة.                                |
| `description_features` | string           | وصف لميزات الخدمة.                                                  |
| `description_stories`  | string           | وصف لقصص النجاح المرتبطة.                                           |
| `type`                 | enum             | نوع الخدمة (`solution` أو `service`).                               |
| `is_active`            | boolean          | حالة النشاط.                                                        |
| `created_at`           | timestamp        | تاريخ الإنشاء.                                                      |
| `updated_at`           | timestamp        | تاريخ آخر تحديث.                                                    |

---

## 2. الميزات (Features)

| السمة         | النوع       | الوصف                         |
| :------------ | :---------- | :---------------------------- |
| `id`          | string (pk) | المُعرّف الفريد للميزة.       |
| `title`       | string      | عنوان الميزة.                 |
| `description` | string      | وصف تفصيلي للميزة.            |
| `icon`        | string      | أيقونة الميزة.                |
| `type`        | enum        | نوع العنصر (`feature`).       |
| `service_id`  | string fk   | يربط الميزة بالخدمة الرئيسية. |

---

## 3. المشاريع (Projects)

| السمة                | النوع            | الوصف                                                              |
| :------------------- | :--------------- | :----------------------------------------------------------------- |
| `id`                 | string (pk)      | المُعرّف الفريد للمشروع.                                           |
| `title`              | string           | اسم المشروع.                                                       |
| `main_image_url`     | string           | رابط URL للصورة الرئيسية.                                          |
| `client_id`          | string fk        | معرّف العميل المرتبط.                                              |
| `project_manager`    | string           | اسم مدير المشروع.                                                  |
| `second_image_url`   | string           | رابط URL لصورة ثانوية (اختياري).                                   |
| `overview`           | string           | نظرة عامة على المشروع.                                             |
| `key_features`       | Object           | الميزات الرئيسية: `{ description: string, units: array[string] }`. |
| `technology_stack`   | Object           | حزمة التقنيات: `{ description: string, units: array[string] }`.    |
| `case_study_results` | array[Object]    | نتائج دراسة الحالة: `[ { value: string, description: string } ]`.  |
| `team_members`       | array[string] fk | مصفوفة بمعرّفات أعضاء الفريق المشاركين.                            |
| `status`             | enum             | حالة المشروع (`planned`, `in_progress`, `completed`).              |
| `url_deployment`     | string           | رابط نشر المشروع (اختياري).                                        |
| `location`           | string           | موقع العمل/العميل.                                                 |
| `start_work`         | Date             | تاريخ بدء العمل.                                                   |
| `end_work`           | Date             | تاريخ انتهاء العمل.                                                |
| `created_at`         | timestamp        | تاريخ الإنشاء.                                                     |
| `updated_at`         | timestamp        | تاريخ آخر تحديث.                                                   |

---

## 4. ضغط الخدمة والمشروع (Compress_SP)

**الهدف:** جدول ربط متعدد لمتعدد للخدمات والمشاريع مع أولوية.

| السمة         | النوع       | الوصف                             |
| :------------ | :---------- | :-------------------------------- |
| `id`          | string (pk) | المُعرّف الفريد للعلاقة.          |
| `services_id` | string fk   | معرّف الخدمة المرتبطة.            |
| `projects_id` | string fk   | معرّف المشروع المرتبط.            |
| `priority`    | number      | أولوية الخدمة لهذا المشروع (1-3). |

---

## 5. العملاء (Clients)

| السمة           | النوع         | الوصف                                  |
| :-------------- | :------------ | :------------------------------------- |
| `id`            | string (pk)   | المُعرّف الفريد للعميل.                |
| `name`          | string        | اسم العميل.                            |
| `company_name`  | string        | اسم شركة العميل.                       |
| `email`         | string        | البريد الإلكتروني للاتصال.             |
| `phone_number`  | string        | رقم الهاتف للاتصال.                    |
| `country`       | string        | بلد الإقامة/الشركة.                    |
| `description`   | string        | ملاحظات/وصف إضافي عن العميل.           |
| `social_media`  | array[string] | روابط التواصل الاجتماعي.               |
| `image_url`     | string        | رابط URL لصورة الملف الشخصي (اختياري). |
| `project_count` | integer       | عدد المشاريع المكتملة.                 |
| `created_at`    | timestamp     | تاريخ إنشاء سجل العميل.                |
| `updated_at`    | timestamp     | تاريخ آخر تحديث للسجل.                 |

---

## 6. أعضاء الفريق (Team Members)

| السمة               | النوع            | الوصف                                |
| :------------------ | :--------------- | :----------------------------------- |
| `id`                | string (pk)      | المُعرّف الفريد لعضو الفريق.         |
| `name`              | string           | الاسم الكامل للعضو.                  |
| `email`             | string           | البريد الإلكتروني.                   |
| `phone_number`      | string           | رقم الهاتف.                          |
| `role_id`           | string fk        | معرّف الدور المرتبط.                 |
| `bio`               | string           | سيرة ذاتية قصيرة.                    |
| `image_url`         | string           | صورة الملف الشخصي.                   |
| `status`            | enum             | حالة العضو (`active` أو `inactive`). |
| `technologies_used` | array[string] fk | مصفوفة بمعرّفات التقنيات المستخدمة.  |
| `start_at`          | timestamp        | تاريخ بدء العمل.                     |
| `created_at`        | timestamp        | تاريخ إنشاء السجل.                   |
| `updated_at`        | timestamp        | تاريخ آخر تحديث للسجل.               |

---

## 7. الأدوار (Roles)

| السمة         | النوع       | الوصف                                |
| :------------ | :---------- | :----------------------------------- |
| `id`          | string (pk) | المُعرّف الفريد للدور.               |
| `title`       | string      | مسمى الدور (مثل Founder, Developer). |
| `level`       | integer     | مستوى الدور (1, 2, 3...).            |
| `description` | string      | تفاصيل مسؤوليات الدور.               |

---

## 8. التقنيات (Technologies)

| السمة         | النوع       | الوصف                                           |
| :------------ | :---------- | :---------------------------------------------- |
| `id`          | string (pk) | المُعرّف الفريد للتقنية.                        |
| `name`        | string      | اسم التقنية (مثل React, Flutter).               |
| `type`        | string      | نوع التقنية (`Frontend`, `Backend`, `AI`, إلخ). |
| `version`     | string      | الإصدار المستخدم.                               |
| `description` | string      | وصف أو ملاحظات استخدام.                         |

---

## 9. الشهادات (Testimonials)

| السمة        | النوع       | الوصف                          |
| :----------- | :---------- | :----------------------------- |
| `id`         | string (pk) | المُعرّف الفريد للشهادة.       |
| `client_id`  | string fk   | معرّف العميل الذي قدم الشهادة. |
| `project_id` | string fk   | معرّف المشروع المرتبط.         |
| `rating`     | integer     | التقييم (1-5).                 |
| `message`    | string      | رسالة الشهادة/التعليق.         |
| `created_at` | timestamp   | تاريخ تقديم الشهادة.           |

---

## 10. طلبات الاتصال (Contact Requests)

| السمة               | النوع                 | الوصف                                |
| :------------------ | :-------------------- | :----------------------------------- |
| `id`                | string (pk)           | معرّف طلب الاتصال.                   |
| `first_name`        | string                | الاسم الأول للمرسل.                  |
| `last_name`         | string                | الاسم الأخير للمرسل.                 |
| `email`             | string                | البريد الإلكتروني للمرسل.            |
| `phone_number`      | string                | رقم هاتف المرسل.                     |
| `message`           | string                | محتوى الرسالة.                       |
| `services_interest` | array of enum[string] | قائمة بالخدمات التي يهتم بها المرسل. |
| `created_at`        | timestamp             | وقت الإرسال.                         |

---

## 11. العلاقات المحدثة

| من                               | →   | إلى               | نوع العلاقة |
| :------------------------------- | :-- | :---------------- | :---------- |
| `projects.client_id`             | →   | `clients.id`      | N:1         |
| `projects.team_members`          | →   | `team_members.id` | N:M         |
| `compress_SP.projects_id`        | →   | `projects.id`     | N:1         |
| `compress_SP.services_id`        | →   | `services.id`     | N:1         |
| `services.technologies_used`     | →   | `technologies.id` | N:M         |
| `features.service_id`            | →   | `services.id`     | N:1         |
| `team_members.role_id`           | →   | `roles.id`        | N:1         |
| `team_members.technologies_used` | →   | `technologies.id` | N:M         |
| `testimonials.client_id`         | →   | `clients.id`      | N:1         |
| `testimonials.project_id`        | →   | `projects.id`     | N:1         |

---

## 12. الأنواع المُعدَّدة (Enums)

### 🔸 `services.type`

- `solution`
- `service`

### 🔸 `projects.status`

- `planned`
- `in_progress`
- `completed`

### 🔸 `team_members.status`

- `active`
- `inactive`

### 🔸 `contact_requests.services_interest`

- `ERP`
- `E-commerce`
- `Website`
- `Mobile App`
- `Cloud Migration`
- `AI Integration`

---

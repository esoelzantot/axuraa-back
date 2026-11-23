# Project API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Project API.

**ملاحظة:** بعد تطبيق نظام المصادقة، جميع عمليات الإنشاء والتعديل والحذف تتطلب JWT Token.  
عمليات القراءة (GET) متاحة بدون مصادقة.

### APIs List

| #   | Method | Endpoint                            | Description                   | Authentication  |
| --- | ------ | ----------------------------------- | ----------------------------- | --------------- |
| 1   | POST   | `/api/v1/projects`                  | إنشاء مشروع جديد              | **مطلوب (JWT)** |
| 2   | GET    | `/api/v1/projects`                  | الحصول على جميع المشاريع      | غير مطلوب       |
| 3   | GET    | `/api/v1/projects/:id`              | الحصول على مشروع محدد         | غير مطلوب       |
| 4   | PUT    | `/api/v1/projects/:id`              | تحديث مشروع                   | **مطلوب (JWT)** |
| 5   | DELETE | `/api/v1/projects/:id`              | حذف مشروع                     | **مطلوب (JWT)** |
| 6   | PATCH  | `/api/v1/projects/:id/main-image`   | تحديث الصورة الرئيسية للمشروع | **مطلوب (JWT)** |
| 7   | PATCH  | `/api/v1/projects/:id/second-image` | تحديث الصورة الثانية للمشروع  | **مطلوب (JWT)** |

---

## API Endpoints

### 1. Create Project

**URL:** `POST /api/v1/projects`  
**Description:** إنشاء مشروع جديد  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Request Body:

```json
{
  "title": {
    "en": "string (required) - عنوان المشروع بالإنجليزية",
    "ar": "string (optional) - عنوان المشروع بالعربية"
  },
  "subTitle": {
    "en": "string (optional) - العنوان الفرعي بالإنجليزية",
    "ar": "string (optional) - العنوان الفرعي بالعربية"
  },
  "project_manager": "string (required) - مدير المشروع",
  "overview": {
    "en": "string (optional) - نظرة عامة بالإنجليزية",
    "ar": "string (optional) - نظرة عامة بالعربية"
  },
  "technology_stack": [
    "string (optional) - قائمة التقنيات المستخدمة (مصفوفة من النصوص)"
  ],
  "case_study_results": [
    {
      "value": "string (required) - القيمة",
      "description": {
        "en": "string (required) - الوصف بالإنجليزية",
        "ar": "string (optional) - الوصف بالعربية"
      }
    }
  ],
  "team_members": ["string (optional) - معرفات أعضاء الفريق (ObjectId)"],
  "client_id": "string (optional) - معرف العميل (ObjectId)",
  "status": "string (optional, default: 'planned') - حالة المشروع (planned, in_progress, completed)",
  "location": "string (optional) - الموقع",
  "start_work": "string (required) - تاريخ بدء العمل (ISO Date)"
}
```

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "project": {
      "_id": "ObjectId - معرف المشروع",
      "title": {
        "en": "string - عنوان المشروع بالإنجليزية",
        "ar": "string - عنوان المشروع بالعربية"
      },
      "subTitle": {
        "en": "string - العنوان الفرعي بالإنجليزية",
        "ar": "string - العنوان الفرعي بالعربية"
      },
      "project_manager": "string - مدير المشروع",
      "overview": {
        "en": "string - نظرة عامة بالإنجليزية",
        "ar": "string - نظرة عامة بالعربية"
      },
      "technology_stack": ["string - التقنيات"],
      "case_study_results": [
        {
          "value": "string - القيمة",
          "description": {
            "en": "string - الوصف بالإنجليزية",
            "ar": "string - الوصف بالعربية"
          }
        }
      ],
      "team_members": [
        {
          "_id": "ObjectId - معرف العضو",
          "name": "string - الاسم",
          "bio": "string - نبذة"
        }
      ],
      "client_id": {
        "_id": "ObjectId",
        "name": "string",
        "image_url": "string"
      },
      "features": [
        {
          "title": { "en": "string", "ar": "string" },
          "description": { "en": "string", "ar": "string" },
          "icon": "string"
        }
      ],
      "services": [
        {
          "services_id": { "title": { "en": "string", "ar": "string" } }
        }
      ],
      "testimonials": [
        {
          "message": { "en": "string", "ar": "string" },
          "client_id": { "name": "string", "image_url": "string" }
        }
      ],
      "status": "string - الحالة",
      "location": "string - الموقع",
      "start_work": "Date - تاريخ البدء"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "title": {
    "en": "Integrated Management System",
    "ar": "نظام إدارة متكامل"
  },
  "subTitle": {
    "en": "Complete Business Solution",
    "ar": "حل شامل لإدارة الأعمال"
  },
  "project_manager": "أحمد محمد",
  "overview": {
    "en": "Comprehensive system for operations management",
    "ar": "نظام شامل لإدارة العمليات"
  },
  "technology_stack": ["React", "Node.js", "MongoDB"],
  "case_study_results": [
    {
      "value": "50%",
      "description": {
        "en": "Productivity improvement",
        "ar": "تحسين في الإنتاجية"
      }
    }
  ],
  "team_members": ["64a1b2c3d4e5f6789012345"],
  "status": "in_progress",
  "location": "القاهرة",
  "start_work": "2024-01-15T00:00:00.000Z"
}
```

**Example 2:**

```json
{
  "title": {
    "en": "E-commerce Platform",
    "ar": "منصة تجارة إلكترونية"
  },
  "subTitle": {
    "en": "Modern Shopping Experience",
    "ar": "تجربة تسوق حديثة"
  },
  "project_manager": "سارة أحمد",
  "start_work": "2024-02-01T00:00:00.000Z",
  "status": "planned"
}
```

---

### 2. Get All Projects

**URL:** `GET /api/v1/projects`  
**Description:** الحصول على جميع المشاريع

#### Response:

```json
{
  "status": "success",
  "data": {
    "projects": [
      {
        "_id": "ObjectId - معرف المشروع",
        "title": {
          "en": "string - عنوان المشروع بالإنجليزية",
          "ar": "string - عنوان المشروع بالعربية"
        },
        "subTitle": {
          "en": "string - العنوان الفرعي بالإنجليزية",
          "ar": "string - العنوان الفرعي بالعربية"
        },
        "project_manager": "string - مدير المشروع",
        "overview": {
          "en": "string - نظرة عامة بالإنجليزية",
          "ar": "string - نظرة عامة بالعربية"
        },
        "technology_stack": ["string - التقنيات"],
        "case_study_results": [
          {
            "value": "string - القيمة",
            "description": {
              "en": "string - الوصف بالإنجليزية",
              "ar": "string - الوصف بالعربية"
            }
          }
        ],
        "team_members": [
          {
            "_id": "ObjectId",
            "name": "string",
            "bio": "string"
          }
        ],
        "client_id": {
          "_id": "ObjectId",
          "name": "string",
          "image_url": "string"
        },
        "features": [
          {
            "title": { "en": "string", "ar": "string" },
            "description": { "en": "string", "ar": "string" },
            "icon": "string"
          }
        ],
        "status": "string - الحالة",
        "location": "string - الموقع",
        "start_work": "Date - تاريخ البدء"
      }
    ]
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/projects
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/projects?lang=ar"
```

---

### 3. Get Project By ID

**URL:** `GET /api/v1/projects/:id`  
**Description:** الحصول على مشروع محدد

#### Path Parameters:

```
id: string (required) - معرف المشروع (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "data": {
    "project": {
      "_id": "ObjectId - معرف المشروع",
      "title": {
        "en": "string - عنوان المشروع بالإنجليزية",
        "ar": "string - عنوان المشروع بالعربية"
      },
      "subTitle": {
        "en": "string - العنوان الفرعي بالإنجليزية",
        "ar": "string - العنوان الفرعي بالعربية"
      },
      "project_manager": "string - مدير المشروع",
      "overview": {
        "en": "string - نظرة عامة بالإنجليزية",
        "ar": "string - نظرة عامة بالعربية"
      },
      "technology_stack": ["string - التقنيات"],
      "case_study_results": [
        {
          "value": "string - القيمة",
          "description": {
            "en": "string - الوصف بالإنجليزية",
            "ar": "string - الوصف بالعربية"
          }
        }
      ],
      "team_members": [
        {
          "_id": "ObjectId",
          "name": "string",
          "bio": "string"
        }
      ],
      "client_id": {
        "_id": "ObjectId",
        "name": "string",
        "image_url": "string"
      },
      "features": [
        {
          "title": { "en": "string", "ar": "string" },
          "description": { "en": "string", "ar": "string" },
          "icon": "string"
        }
      ],
      "services": [
        {
          "services_id": { "title": { "en": "string", "ar": "string" } }
        }
      ],
      "status": "string - الحالة",
      "location": "string - الموقع",
      "start_work": "Date - تاريخ البدء"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/projects/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/projects/64a1b2c3d4e5f6789012345?lang=en"
```

---

### 4. Update Project

**URL:** `PUT /api/v1/projects/:id`  
**Description:** تحديث مشروع  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Path Parameters:

```
id: string (required) - معرف المشروع (ObjectId)
```

#### Request Body:

```json
{
  "title": "string (optional) - عنوان المشروع",
  "main_image_url": "string (optional) - رابط الصورة الرئيسية (URI)",
  "client_id": "string (optional) - معرف العميل (ObjectId)",
  "project_manager": "string (optional) - مدير المشروع",
  "second_image_url": "string (optional) - رابط الصورة الثانية (URI)",
  "overview": "string (optional) - نظرة عامة على المشروع",
  "key_features": {
    "description": "string (optional) - وصف الميزات الرئيسية",
    "units": ["string (optional) - قائمة الميزات"]
  },
  "technology_stack": {
    "description": "string (optional) - وصف التقنيات المستخدمة",
    "units": ["string (optional) - قائمة التقنيات"]
  },
  "case_study_results": [
    {
      "value": "string (required) - القيمة",
      "description": "string (optional) - الوصف"
    }
  ],
  "team_members": ["string (optional) - معرفات أعضاء الفريق (ObjectId)"],
  "status": "string (optional) - حالة المشروع (planned, in_progress, completed)",
  "url_deployment": "string (optional) - رابط النشر (URI)",
  "location": "string (optional) - الموقع",
  "start_work": "string (optional) - تاريخ بدء العمل (ISO Date)",
  "end_work": "string (optional) - تاريخ انتهاء العمل (ISO Date)"
}
```

**Validation Rules:**

- يجب أن يحتوي على حقل واحد على الأقل

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "project": {
      "_id": "ObjectId - معرف المشروع",
      "title": {
        "en": "string - عنوان المشروع بالإنجليزية",
        "ar": "string - عنوان المشروع بالعربية"
      },
      "subTitle": {
        "en": "string - العنوان الفرعي بالإنجليزية",
        "ar": "string - العنوان الفرعي بالعربية"
      },
      "project_manager": "string - مدير المشروع",
      "overview": {
        "en": "string - نظرة عامة بالإنجليزية",
        "ar": "string - نظرة عامة بالعربية"
      },
      "technology_stack": ["string - التقنيات"],
      "case_study_results": [
        {
          "value": "string - القيمة",
          "description": {
            "en": "string - الوصف بالإنجليزية",
            "ar": "string - الوصف بالعربية"
          }
        }
      ],
      "team_members": [
        {
          "_id": "ObjectId",
          "name": "string",
          "bio": "string"
        }
      ],
      "client_id": {
        "_id": "ObjectId",
        "name": "string",
        "image_url": "string"
      },
      "status": "string - الحالة",
      "location": "string - الموقع",
      "start_work": "Date - تاريخ البدء",
      "end_work": "Date - تاريخ الانتهاء"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "status": "completed",
  "end_work": "2024-06-30T00:00:00.000Z",
  "url_deployment": "https://example.com/project"
}
```

**Example 2:**

```json
{
  "title": {
    "en": "Integrated Management System - Updated",
    "ar": "نظام إدارة متكامل - محدث"
  },
  "overview": {
    "en": "Updated project overview",
    "ar": "نظرة عامة محدثة على المشروع"
  },
  "technology_stack": ["React", "Node.js", "MongoDB", "Redis"]
}
```

---

### 5. Delete Project

**URL:** `DELETE /api/v1/projects/:id`  
**Description:** حذف مشروع  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف المشروع (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح"
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X DELETE http://localhost:3000/api/v1/projects/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X DELETE "http://localhost:3000/api/v1/projects/64a1b2c3d4e5f6789012345?lang=ar"
```

---

### 6. Update Project Main Image

**URL:** `PATCH /api/v1/projects/:id/main-image`  
**Description:** تحديث الصورة الرئيسية للمشروع  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف المشروع (ObjectId)
```

#### Request Body:

`multipart/form-data`

- `image`: ملف الصورة (مطلوب) - الصورة الرئيسية المراد رفعها

**Validation Rules:**

- يجب أن يكون `id` معرف صحيح (ObjectId)
- يجب أن يكون `image` ملف صورة صالح
- الصيغ المدعومة: JPG, JPEG, WebP

#### Response:

```json
{
  "status": "success",
  "message": "Image updated successfully",
  "data": {
    "project": {
      "_id": "ObjectId - معرف المشروع",
      "main_image_url": "string - رابط الصورة الرئيسية المحدثة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X PATCH -F "image=@main-image.jpg" http://localhost:3000/api/v1/projects/64a1b2c3d4e5f6789012345/main-image
```

**Example 2:**

```bash
curl -X PATCH -F "image=@project-main.png" "http://localhost:3000/api/v1/projects/64a1b2c3d4e5f6789012345/main-image"
```

---

### 7. Update Project Second Image

**URL:** `PATCH /api/v1/projects/:id/second-image`  
**Description:** تحديث الصورة الثانية للمشروع  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف المشروع (ObjectId)
```

#### Request Body:

`multipart/form-data`

- `image`: ملف الصورة (مطلوب) - الصورة الثانية المراد رفعها

**Validation Rules:**

- يجب أن يكون `id` معرف صحيح (ObjectId)
- يجب أن يكون `image` ملف صورة صالح
- الصيغ المدعومة: JPG, JPEG, WebP

#### Response:

```json
{
  "status": "success",
  "message": "Image updated successfully",
  "data": {
    "project": {
      "_id": "ObjectId - معرف المشروع",
      "second_image_url": "string - رابط الصورة الثانية المحدثة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X PATCH -F "image=@second-image.jpg" http://localhost:3000/api/v1/projects/64a1b2c3d4e5f6789012345/second-image
```

**Example 2:**

```bash
curl -X PATCH -F "image=@project-second.png" "http://localhost:3000/api/v1/projects/64a1b2c3d4e5f6789012345/second-image"
```

---

## Validation Schema

### Create Project Schema:

```typescript
{
  title: string (required),
  project_manager: string (required),
  overview: string (optional),
  key_features: {
    description: string (optional, default: ''),
    units: array of strings (optional, default: [])
  } (optional, default: { description: '', units: [] }),
  technology_stack: {
    description: string (optional, default: ''),
    units: array of strings (optional, default: [])
  } (optional, default: { description: '', units: [] }),
  case_study_results: array of {
    value: string (required),
    description: string (optional)
  } (optional, default: []),
  team_members: array of ObjectIds (optional, default: []),
  status: string (optional, default: 'planned') - Valid values: 'planned', 'in_progress', 'completed',
  location: string (optional),
  start_work: ISO Date (required)
}
```

### Update Project Schema:

```typescript
{
  title: {
    en: string (optional),
    ar: string (optional)
  } (optional),
  subTitle: {
    en: string (optional),
    ar: string (optional)
  } (optional),
  main_image_url: URI (optional),
  client_id: ObjectId (optional),
  project_manager: string (optional),
  second_image_url: URI (optional),
  overview: {
    en: string (optional),
    ar: string (optional)
  } (optional),
  technology_stack: array of strings (optional),
  case_study_results: array of {
    value: string (required),
    description: {
      en: string (required),
      ar: string (optional)
    } (required)
  } (optional),
  team_members: array of ObjectIds (optional),
  status: string (optional) - Valid values: 'planned', 'in_progress', 'completed',
  url_deployment: URI (optional),
  location: string (optional),
  start_work: ISO Date (optional),
  end_work: ISO Date (optional)
}
Validation Rules:
- Must have at least one field
```

---

## Data Types Reference

- **title**: object (required) - عنوان المشروع
  - `en`: string (required) - العنوان بالإنجليزية
  - `ar`: string (optional) - العنوان بالعربية
- **subTitle**: object (optional) - العنوان الفرعي
  - `en`: string (optional) - العنوان الفرعي بالإنجليزية
  - `ar`: string (optional) - العنوان الفرعي بالعربية
- **project_manager**: string (required) - مدير المشروع
- **overview**: object (optional) - نظرة عامة على المشروع
  - `en`: string (optional) - النظرة العامة بالإنجليزية
  - `ar`: string (optional) - النظرة العامة بالعربية
- **technology_stack**: array of strings (optional, default: []) - قائمة التقنيات المستخدمة
- **case_study_results**: array (optional, default: []) - نتائج دراسة الحالة
  - `value`: string (required) - القيمة
  - `description`: object (required) - الوصف
    - `en`: string (required) - الوصف بالإنجليزية
    - `ar`: string (optional) - الوصف بالعربية
- **team_members**: array of ObjectIds (optional, default: []) - معرفات أعضاء الفريق
- **client_id**: ObjectId (optional, nullable) - معرف العميل
- **status**: string (optional, default: 'planned') - حالة المشروع
  - `planned`: مخطط
  - `in_progress`: قيد التنفيذ
  - `completed`: مكتمل
- **location**: string (optional) - الموقع
- **start_work**: ISO Date (required) - تاريخ بدء العمل
- **end_work**: ISO Date (optional) - تاريخ انتهاء العمل
- **main_image_url**: URI (optional) - رابط الصورة الرئيسية
- **second_image_url**: URI (optional) - رابط الصورة الثانية
- **url_deployment**: URI (optional) - رابط النشر
- **\_id**: ObjectId - معرف فريد للمشروع

---

## Error Responses

### 400 Bad Request:

```json
{
  "status": "error",
  "errors": [
    {
      "field": "string - الحقل",
      "message": "string - رسالة الخطأ"
    }
  ]
}
```

### 404 Not Found:

```json
{
  "status": "error",
  "message": "string - رسالة الخطأ"
}
```

### 500 Internal Server Error:

```json
{
  "status": "error",
  "message": "string - رسالة الخطأ"
}
```

# Service API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Service API.

**ملاحظة:** بعد تطبيق نظام المصادقة، جميع عمليات الإنشاء والتعديل والحذف تتطلب JWT Token.  
عمليات القراءة (GET) متاحة بدون مصادقة.

### APIs List

| #   | Method | Endpoint                    | Description             | Authentication  |
| --- | ------ | --------------------------- | ----------------------- | --------------- |
| 1   | POST   | `/api/v1/services`          | إنشاء خدمة جديدة        | **مطلوب (JWT)** |
| 2   | GET    | `/api/v1/services`          | الحصول على جميع الخدمات | غير مطلوب       |
| 3   | GET    | `/api/v1/services/:id`      | الحصول على خدمة محددة   | غير مطلوب       |
| 4   | PUT    | `/api/v1/services/:id`      | تحديث خدمة              | **مطلوب (JWT)** |
| 5   | DELETE | `/api/v1/services/:id`      | حذف خدمة                | **مطلوب (JWT)** |
| 6   | PATCH  | `/api/v1/services/:id/icon` | تحديث أيقونة الخدمة     | **مطلوب (JWT)** |

---

## API Endpoints

### 1. Create Service

**URL:** `POST /api/v1/services`  
**Description:** إنشاء خدمة جديدة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Request Body:

```json
{
  "icon": "string (required) - أيقونة الخدمة",
  "title": {
    "en": "string (required) - عنوان الخدمة بالإنجليزية",
    "ar": "string (optional) - عنوان الخدمة بالعربية"
  },
  "subtitle": {
    "en": "string (optional) - العنوان الفرعي بالإنجليزية",
    "ar": "string (optional) - العنوان الفرعي بالعربية"
  },
  "description": {
    "en": "string (required) - وصف الخدمة بالإنجليزية",
    "ar": "string (optional) - وصف الخدمة بالعربية"
  },
  "what_we_do": {
    "description": {
      "en": "string (required) - وصف ما نفعله بالإنجليزية",
      "ar": "string (optional) - وصف ما نفعله بالعربية"
    },
    "units": [
      {
        "en": "string (optional) - النشاط بالإنجليزية",
        "ar": "string (optional) - النشاط بالعربية"
      }
    ]
  },
  "technologies_used": [
    "string (optional) - معرفات التقنيات المستخدمة (ObjectId)"
  ],
  "description_stories": {
    "en": "string (optional) - وصف القصص بالإنجليزية",
    "ar": "string (optional) - وصف القصص بالعربية"
  },
  "type": "string (required) - نوع الخدمة (solution أو service)",
  "is_active": "boolean (optional, default: true) - حالة الخدمة (نشط/غير نشط)"
}
```

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "service": {
      "_id": "ObjectId - معرف الخدمة",
      "icon": "string - أيقونة الخدمة",
      "title": {
        "en": "string - عنوان الخدمة بالإنجليزية",
        "ar": "string - عنوان الخدمة بالعربية"
      },
      "subtitle": {
        "en": "string - العنوان الفرعي بالإنجليزية",
        "ar": "string - العنوان الفرعي بالعربية"
      },
      "description": {
        "en": "string - وصف الخدمة بالإنجليزية",
        "ar": "string - وصف الخدمة بالعربية"
      },
      "what_we_do": {
        "description": {
          "en": "string - الوصف بالإنجليزية",
          "ar": "string - الوصف بالعربية"
        },
        "units": [
          {
            "en": "string - النشاط بالإنجليزية",
            "ar": "string - النشاط بالعربية"
          }
        ]
      },
      "technologies_used": [
        {
          "_id": "ObjectId",
          "name": "string",
          "icon": "string"
        }
      ],
      "projects": [
        {
          "projects_id": { "title": { "en": "string", "ar": "string" } }
        }
      ],
      "description_features": {
        "en": "string - وصف الميزات بالإنجليزية",
        "ar": "string - وصف الميزات بالعربية"
      },
      "description_stories": {
        "en": "string - وصف القصص بالإنجليزية",
        "ar": "string - وصف القصص بالعربية"
      },
      "type": "string - نوع الخدمة",
      "is_active": "boolean - الحالة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "icon": "web-development-icon",
  "title": {
    "en": "Web Development",
    "ar": "تطوير المواقع"
  },
  "subtitle": {
    "en": "Integrated Web Solutions",
    "ar": "حلول ويب متكاملة"
  },
  "description": {
    "en": "Professional web development services",
    "ar": "نقدم خدمات تطوير المواقع الاحترافية"
  },
  "what_we_do": {
    "description": {
      "en": "What we do in web development",
      "ar": "ما نفعله في تطوير المواقع"
    },
    "units": [
      {
        "en": "UI/UX Design",
        "ar": "تصميم واجهات"
      },
      {
        "en": "Backend Development",
        "ar": "تطوير Backend"
      },
      {
        "en": "Quality Testing",
        "ar": "اختبار الجودة"
      }
    ]
  },
  "technologies_used": ["64a1b2c3d4e5f6789012345"],
  "type": "service",
  "is_active": true
}
```

**Example 2:**

```json
{
  "icon": "erp-icon",
  "title": {
    "en": "ERP Systems",
    "ar": "أنظمة ERP"
  },
  "description": {
    "en": "Integrated ERP solutions for business management",
    "ar": "حلول ERP متكاملة لإدارة الأعمال"
  },
  "what_we_do": {
    "description": {
      "en": "We develop comprehensive ERP systems",
      "ar": "نطور أنظمة ERP شاملة"
    },
    "units": [
      {
        "en": "Resource Management",
        "ar": "إدارة الموارد"
      },
      {
        "en": "Reports",
        "ar": "التقارير"
      },
      {
        "en": "Integration",
        "ar": "التكامل"
      }
    ]
  },
  "type": "solution",
  "is_active": true
}
```

---

### 2. Get All Services

**URL:** `GET /api/v1/services`  
**Description:** الحصول على جميع الخدمات

#### Response:

```json
{
  "status": "success",
  "data": {
    "services": [
      {
        "_id": "ObjectId - معرف الخدمة",
        "icon": "string - أيقونة الخدمة",
        "title": {
          "en": "string - عنوان الخدمة بالإنجليزية",
          "ar": "string - عنوان الخدمة بالعربية"
        },
        "subtitle": {
          "en": "string - العنوان الفرعي بالإنجليزية",
          "ar": "string - العنوان الفرعي بالعربية"
        },
        "description": {
          "en": "string - وصف الخدمة بالإنجليزية",
          "ar": "string - وصف الخدمة بالعربية"
        },
        "what_we_do": {
          "description": {
            "en": "string - الوصف بالإنجليزية",
            "ar": "string - الوصف بالعربية"
          },
          "units": [
            {
              "en": "string - النشاط بالإنجليزية",
              "ar": "string - النشاط بالعربية"
            }
          ]
        },
        "technologies_used": [
          {
            "_id": "ObjectId",
            "name": "string",
            "icon": "string"
          }
        ],
        "projects": [
          {
            "projects_id": { "title": { "en": "string", "ar": "string" } }
          }
        ],
        "description_features": {
          "en": "string - وصف الميزات بالإنجليزية",
          "ar": "string - وصف الميزات بالعربية"
        },
        "description_stories": {
          "en": "string - وصف القصص بالإنجليزية",
          "ar": "string - وصف القصص بالعربية"
        },
        "type": "string - نوع الخدمة",
        "is_active": "boolean - الحالة"
      }
    ]
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/services
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/services?lang=ar"
```

---

### 3. Get Service By ID

**URL:** `GET /api/v1/services/:id`  
**Description:** الحصول على خدمة محددة

#### Path Parameters:

```
id: string (required) - معرف الخدمة (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "data": {
    "service": {
      "_id": "ObjectId - معرف الخدمة",
      "icon": "string - أيقونة الخدمة",
      "title": {
        "en": "string - عنوان الخدمة بالإنجليزية",
        "ar": "string - عنوان الخدمة بالعربية"
      },
      "subtitle": {
        "en": "string - العنوان الفرعي بالإنجليزية",
        "ar": "string - العنوان الفرعي بالعربية"
      },
      "description": {
        "en": "string - وصف الخدمة بالإنجليزية",
        "ar": "string - وصف الخدمة بالعربية"
      },
      "what_we_do": {
        "description": {
          "en": "string - الوصف بالإنجليزية",
          "ar": "string - الوصف بالعربية"
        },
        "units": [
          {
            "en": "string - النشاط بالإنجليزية",
            "ar": "string - النشاط بالعربية"
          }
        ]
      },
      "technologies_used": [
        {
          "_id": "ObjectId",
          "name": "string",
          "icon": "string"
        }
      ],
      "projects": [
        {
          "projects_id": { "title": { "en": "string", "ar": "string" } }
        }
      ],
      "description_features": {
        "en": "string - وصف الميزات بالإنجليزية",
        "ar": "string - وصف الميزات بالعربية"
      },
      "description_stories": {
        "en": "string - وصف القصص بالإنجليزية",
        "ar": "string - وصف القصص بالعربية"
      },
      "type": "string - نوع الخدمة",
      "is_active": "boolean - الحالة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/services/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/services/64a1b2c3d4e5f6789012345?lang=en"
```

---

### 4. Update Service

**URL:** `PUT /api/v1/services/:id`  
**Description:** تحديث خدمة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Path Parameters:

```
id: string (required) - معرف الخدمة (ObjectId)
```

#### Request Body:

```json
{
  "icon": "string (optional) - أيقونة الخدمة",
  "title": {
    "en": "string (optional) - عنوان الخدمة بالإنجليزية",
    "ar": "string (optional) - عنوان الخدمة بالعربية"
  },
  "subtitle": {
    "en": "string (optional) - العنوان الفرعي بالإنجليزية",
    "ar": "string (optional) - العنوان الفرعي بالعربية"
  },
  "description": {
    "en": "string (optional) - وصف الخدمة بالإنجليزية",
    "ar": "string (optional) - وصف الخدمة بالعربية"
  },
  "what_we_do": {
    "description": {
      "en": "string (optional) - وصف ما نفعله بالإنجليزية",
      "ar": "string (optional) - وصف ما نفعله بالعربية"
    },
    "units": [
      {
        "en": "string (optional) - النشاط بالإنجليزية",
        "ar": "string (optional) - النشاط بالعربية"
      }
    ]
  },
  "technologies_used": [
    "string (optional) - معرفات التقنيات المستخدمة (ObjectId)"
  ],
  "description_stories": {
    "en": "string (optional) - وصف القصص بالإنجليزية",
    "ar": "string (optional) - وصف القصص بالعربية"
  },
  "type": "string (optional) - نوع الخدمة (solution أو service)",
  "is_active": "boolean (optional) - حالة الخدمة (نشط/غير نشط)"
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
    "service": {
      "_id": "ObjectId - معرف الخدمة",
      "icon": "string - أيقونة الخدمة",
      "title": {
        "en": "string - عنوان الخدمة بالإنجليزية",
        "ar": "string - عنوان الخدمة بالعربية"
      },
      "subtitle": {
        "en": "string - العنوان الفرعي بالإنجليزية",
        "ar": "string - العنوان الفرعي بالعربية"
      },
      "description": {
        "en": "string - وصف الخدمة بالإنجليزية",
        "ar": "string - وصف الخدمة بالعربية"
      },
      "what_we_do": {
        "description": {
          "en": "string - الوصف بالإنجليزية",
          "ar": "string - الوصف بالعربية"
        },
        "units": [
          {
            "en": "string - النشاط بالإنجليزية",
            "ar": "string - النشاط بالعربية"
          }
        ]
      },
      "technologies_used": ["ObjectId - التقنيات"],
      "description_features": {
        "en": "string - وصف الميزات بالإنجليزية",
        "ar": "string - وصف الميزات بالعربية"
      },
      "description_stories": {
        "en": "string - وصف القصص بالإنجليزية",
        "ar": "string - وصف القصص بالعربية"
      },
      "type": "string - نوع الخدمة",
      "is_active": "boolean - الحالة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "title": {
    "en": "Web Development - Updated",
    "ar": "تطوير المواقع - محدث"
  },
  "description": {
    "en": "Updated service description",
    "ar": "وصف محدث للخدمة"
  },
  "is_active": false
}
```

**Example 2:**

```json
{
  "what_we_do": {
    "description": {
      "en": "Updated description",
      "ar": "وصف محدث"
    },
    "units": [
      {
        "en": "New Activity",
        "ar": "نشاط جديد"
      },
      {
        "en": "Another Activity",
        "ar": "نشاط آخر"
      }
    ]
  },
  "technologies_used": ["64a1b2c3d4e5f6789012346", "64a1b2c3d4e5f6789012347"]
}
```

---

### 5. Delete Service

**URL:** `DELETE /api/v1/services/:id`  
**Description:** حذف خدمة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف الخدمة (ObjectId)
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
curl -X DELETE http://localhost:3000/api/v1/services/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X DELETE "http://localhost:3000/api/v1/services/64a1b2c3d4e5f6789012345?lang=ar"
```

---

### 6. Update Service Icon

**URL:** `PATCH /api/v1/services/:id/icon`  
**Description:** تحديث أيقونة الخدمة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف الخدمة (ObjectId)
```

#### Request Body:

`multipart/form-data`

- `image`: ملف الصورة (مطلوب) - ملف الأيقونة المراد رفعها

**Validation Rules:**

- يجب أن يكون `id` معرف صحيح (ObjectId)
- يجب أن يكون `image` ملف صورة صالح
- الصيغ المدعومة: JPG, JPEG, WebP, SVG

#### Response:

```json
{
  "status": "success",
  "message": "Icon updated successfully",
  "data": {
    "service": {
      "_id": "ObjectId - معرف الخدمة",
      "icon": "string - رابط الأيقونة المحدثة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X PATCH -F "image=@service-icon.png" http://localhost:3000/api/v1/services/64a1b2c3d4e5f6789012345/icon
```

**Example 2:**

```bash
curl -X PATCH -F "image=@icon.svg" "http://localhost:3000/api/v1/services/64a1b2c3d4e5f6789012345/icon"
```

---

## Validation Schema

### Create Service Schema:

```typescript
{
  icon: string (required),
  title: { en: string (required), ar: string (optional) },
  subtitle: { en: string (optional), ar: string (optional) },
  description: { en: string (required), ar: string (optional) },
  what_we_do: {
    description: { en: string (required), ar: string (optional) },
    units: array of { en: string (required), ar: string (optional) }
  } (required),
  technologies_used: array of ObjectIds (optional, default: []),
  description_features: { en: string (optional), ar: string (optional) },
  description_stories: { en: string (optional), ar: string (optional) },
  type: string (required) - Valid values: 'solution', 'service',
  is_active: boolean (optional, default: true)
}
```

### Update Service Schema:

```typescript
{
  icon: string (optional),
  title: {
    en: string (optional),
    ar: string (optional)
  } (optional),
  subtitle: {
    en: string (optional),
    ar: string (optional)
  } (optional),
  description: {
    en: string (optional),
    ar: string (optional)
  } (optional),
  what_we_do: {
    description: {
      en: string (required),
      ar: string (optional)
    },
    units: array of {
      en: string (required),
      ar: string (optional)
    }
  } (optional),
  technologies_used: array of ObjectIds (optional),
  description_stories: {
    en: string (optional),
    ar: string (optional)
  } (optional),
  type: string (optional) - Valid values: 'solution', 'service',
  is_active: boolean (optional)
}
Validation Rules:
- Must have at least one field
```

---

## Data Types Reference

- **icon**: string (required) - أيقونة الخدمة
- **title**: object (required) - عنوان الخدمة
  - `en`: string (required)
  - `ar`: string (optional)
- **subtitle**: object (optional) - العنوان الفرعي
  - `en`: string (optional)
  - `ar`: string (optional)
- **description**: object (required) - وصف الخدمة
  - `en`: string (required)
  - `ar`: string (optional)
- **what_we_do**: object (required) - ما نفعله
  - `description`: object (required) - الوصف
    - `en`: string (required)
    - `ar`: string (optional)
  - `units`: array of objects (optional) - قائمة الأنشطة
    - `en`: string (required)
    - `ar`: string (optional)
- **technologies_used**: array of ObjectIds (optional, default: []) - معرفات التقنيات المستخدمة
- **description_features**: object (optional) - وصف الميزات
  - `en`: string (optional)
  - `ar`: string (optional)
- **description_stories**: object (optional) - وصف القصص
  - `en`: string (optional)
  - `ar`: string (optional)
- **type**: string (required) - نوع الخدمة
  - `solution`: حل
  - `service`: خدمة
- **is_active**: boolean (optional, default: true) - حالة الخدمة (نشط/غير نشط)
- **\_id**: ObjectId - معرف فريد للخدمة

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

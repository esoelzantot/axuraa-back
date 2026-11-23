# Feature API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Feature API.

**ملاحظة:** بعد تطبيق نظام المصادقة، جميع عمليات الإنشاء والتعديل والحذف تتطلب JWT Token.  
عمليات القراءة (GET) متاحة بدون مصادقة.

### APIs List

| #   | Method | Endpoint                    | Description             | Authentication  |
| --- | ------ | --------------------------- | ----------------------- | --------------- |
| 1   | POST   | `/api/v1/features`          | إنشاء ميزة جديدة        | **مطلوب (JWT)** |
| 2   | GET    | `/api/v1/features`          | الحصول على جميع الميزات | غير مطلوب       |
| 3   | GET    | `/api/v1/features/:id`      | الحصول على ميزة محددة   | غير مطلوب       |
| 4   | PUT    | `/api/v1/features/:id`      | تحديث ميزة              | **مطلوب (JWT)** |
| 5   | DELETE | `/api/v1/features/:id`      | حذف ميزة                | **مطلوب (JWT)** |
| 6   | PATCH  | `/api/v1/features/:id/icon` | تحديث أيقونة الميزة     | **مطلوب (JWT)** |

---

## API Endpoints

### 1. Create Feature

**URL:** `POST /api/v1/features`  
**Description:** إنشاء ميزة جديدة  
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
    "en": "string (required) - عنوان الميزة بالإنجليزية",
    "ar": "string (optional) - عنوان الميزة بالعربية"
  },
  "description": {
    "en": "string (required) - وصف الميزة بالإنجليزية",
    "ar": "string (optional) - وصف الميزة بالعربية"
  },
  "icon": "string (optional) - أيقونة الميزة (URI)",
  "SP_id": "string (required) - معرف الخدمة أو المشروع (ObjectId)",
  "SP_type": "string (required) - نوع المرجع (service أو project)"
}
```

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "feature": {
      "_id": "ObjectId - معرف الميزة",
      "title": {
        "en": "string - عنوان الميزة بالإنجليزية",
        "ar": "string - عنوان الميزة بالعربية"
      },
      "description": {
        "en": "string - وصف الميزة بالإنجليزية",
        "ar": "string - وصف الميزة بالعربية"
      },
      "icon": "string - أيقونة الميزة",
      "service_id": "ObjectId - معرف الخدمة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "title": {
    "en": "Easy User Interface",
    "ar": "واجهة مستخدم سهلة"
  },
  "description": {
    "en": "Simple and easy to use interface",
    "ar": "واجهة مستخدم بسيطة وسهلة الاستخدام"
  },
  "icon": "user-interface-icon",
  "SP_id": "64a1b2c3d4e5f6789012345",
  "SP_type": "service"
}
```

**Example 2:**

```json
{
  "title": {
    "en": "Advanced Security",
    "ar": "أمان متقدم"
  },
  "description": {
    "en": "Advanced security system to protect data",
    "ar": "نظام أمان متقدم لحماية البيانات"
  },
  "SP_id": "64a1b2c3d4e5f6789012346",
  "SP_type": "project"
}
```

---

### 2. Get All Features

**URL:** `GET /api/v1/features`  
**Description:** الحصول على جميع الميزات

#### Response:

```json
{
  "status": "success",
  "data": {
    "features": [
      {
        "_id": "ObjectId - معرف الميزة",
        "title": { "en": "string", "ar": "string" },
        "description": { "en": "string", "ar": "string" },
        "icon": "string - أيقونة الميزة",
        "SP_id": "ObjectId - معرف الخدمة/المشروع",
        "SP_type": "string - نوع المرجع"
      }
    ]
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/features
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/features?lang=ar"
```

---

### 3. Get Feature By ID

**URL:** `GET /api/v1/features/:id`  
**Description:** الحصول على ميزة محددة

#### Path Parameters:

```
id: string (required) - معرف الميزة (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "data": {
    "feature": {
      "_id": "ObjectId - معرف الميزة",
      "title": {
        "en": "string - عنوان الميزة بالإنجليزية",
        "ar": "string - عنوان الميزة بالعربية"
      },
      "description": {
        "en": "string - وصف الميزة بالإنجليزية",
        "ar": "string - وصف الميزة بالعربية"
      },
      "icon": "string - أيقونة الميزة",
      "service_id": "ObjectId - معرف الخدمة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/features/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/features/64a1b2c3d4e5f6789012345?lang=en"
```

---

### 4. Update Feature

**URL:** `PUT /api/v1/features/:id`  
**Description:** تحديث ميزة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Path Parameters:

```
id: string (required) - معرف الميزة (ObjectId)
```

#### Request Body:

```json
{
  "title": {
    "en": "string (optional) - عنوان الميزة بالإنجليزية",
    "ar": "string (optional) - عنوان الميزة بالعربية"
  },
  "description": {
    "en": "string (optional) - وصف الميزة بالإنجليزية",
    "ar": "string (optional) - وصف الميزة بالعربية"
  },
  "icon": "string (optional) - أيقونة الميزة",
  "SP_id": "string (optional) - معرف الخدمة أو المشروع (ObjectId)",
  "SP_type": "string (optional) - نوع المرجع (service أو project)"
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
    "feature": {
      "_id": "ObjectId - معرف الميزة",
      "title": {
        "en": "string - عنوان الميزة بالإنجليزية",
        "ar": "string - عنوان الميزة بالعربية"
      },
      "description": {
        "en": "string - وصف الميزة بالإنجليزية",
        "ar": "string - وصف الميزة بالعربية"
      },
      "icon": "string - أيقونة الميزة",
      "service_id": "ObjectId - معرف الخدمة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "title": {
    "en": "Enhanced User Interface",
    "ar": "واجهة مستخدم محسنة"
  },
  "description": {
    "en": "Enhanced user interface with new improvements",
    "ar": "واجهة مستخدم محسنة مع تحسينات جديدة"
  }
}
```

**Example 2:**

```json
{
  "icon": "new-icon-name",
  "SP_id": "64a1b2c3d4e5f6789012347",
  "SP_type": "service"
}
```

---

### 5. Delete Feature

**URL:** `DELETE /api/v1/features/:id`  
**Description:** حذف ميزة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف الميزة (ObjectId)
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
curl -X DELETE http://localhost:3000/api/v1/features/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X DELETE "http://localhost:3000/api/v1/features/64a1b2c3d4e5f6789012345?lang=ar"
```

---

### 6. Update Feature Icon

**URL:** `PATCH /api/v1/features/:id/icon`  
**Description:** تحديث أيقونة الميزة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف الميزة (ObjectId)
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
    "feature": {
      "_id": "ObjectId - معرف الميزة",
      "icon": "string - رابط الأيقونة المحدثة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X PATCH -F "image=@icon.png" http://localhost:3000/api/v1/features/64a1b2c3d4e5f6789012345/icon
```

**Example 2:**

```bash
curl -X PATCH -F "image=@feature-icon.svg" "http://localhost:3000/api/v1/features/6939913a220d1c7735aa6e34/icon"
```

---

## Validation Schema

### Create Feature Schema:

```typescript
{
  title: { en: string (required), ar: string (optional) },
  description: { en: string (required), ar: string (optional) },
  icon: string (optional) - URI,
  SP_id: ObjectId (required) - Service or Project ID,
  SP_type: string (required) - Valid values: 'service', 'project'
}
```

### Update Feature Schema:

```typescript
{
  title: { en: string (optional), ar: string (optional) },
  description: { en: string (optional), ar: string (optional) },
  icon: string (optional),
  SP_id: ObjectId (optional) - Service or Project ID,
  SP_type: string (optional) - Valid values: 'service', 'project'
}
Validation Rules:
- Must have at least one field
```

---

## Data Types Reference

- **title**: object (required) - عنوان الميزة
  - `en`: string (required) - العنوان بالإنجليزية
  - `ar`: string (optional) - العنوان بالعربية
- **description**: object (required) - وصف الميزة
  - `en`: string (required) - الوصف بالإنجليزية
  - `ar`: string (optional) - الوصف بالعربية
- **icon**: string (optional) - أيقونة الميزة (URI)
- **SP_id**: ObjectId (required) - معرف الخدمة أو المشروع المرتبط بهذه الميزة
- **SP_type**: string (required) - نوع المرجع
  - `service`: خدمة
  - `project`: مشروع
- **\_id**: ObjectId - معرف فريد للميزة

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

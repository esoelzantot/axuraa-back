# Role API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Role API. عمليات القراءة (GET) متاحة بدون مصادقة، وعمليات الإنشاء والتحديث والحذف تتطلب JWT Token.
**Authentication:** مطلوب (JWT) لغير عمليات القراءة

### APIs List

| #   | Method | Endpoint            | Description             | Authentication |
| --- | ------ | ------------------- | ----------------------- | -------------- |
| 1   | POST   | `/api/v1/roles`     | إنشاء دور جديد          | مطلوب (JWT)    |
| 2   | GET    | `/api/v1/roles`     | الحصول على جميع الأدوار | غير مطلوب      |
| 3   | GET    | `/api/v1/roles/:id` | الحصول على دور محدد     | غير مطلوب      |
| 4   | PUT    | `/api/v1/roles/:id` | تحديث دور               | مطلوب (JWT)    |
| 5   | DELETE | `/api/v1/roles/:id` | حذف دور                 | مطلوب (JWT)    |

---

## API Endpoints

### 1. Create Role

**URL:** `POST /api/v1/roles`  
**Description:** إنشاء دور جديد

#### Request Body:

```json
{
  "title": "string (required) - عنوان الدور",
  "level": "number (required) - مستوى الدور (1: founder, 2: manager, 3: developer)",
  "description": "string (optional) - وصف الدور"
}
```

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "role": {
      "_id": "ObjectId - معرف الدور",
      "title": "string - عنوان الدور",
      "level": "number - مستوى الدور",
      "description": "string - وصف الدور"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "title": "مطور Full Stack",
  "level": 3,
  "description": "مطور متخصص في تطوير التطبيقات الكاملة"
}
```

**Example 2:**

```json
{
  "title": "مدير المشروع",
  "level": 2,
  "description": "مدير مسؤول عن إدارة المشاريع"
}
```

---

### 2. Get All Roles

**URL:** `GET /api/v1/roles`  
**Description:** الحصول على جميع الأدوار

#### Response:

```json
{
  "status": "success",
  "data": {
    "roles": [
      {
        "_id": "ObjectId - معرف الدور",
        "title": "string - عنوان الدور",
        "level": "number - مستوى الدور",
        "description": "string - وصف الدور"
      }
    ]
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/roles
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/roles?lang=ar"
```

---

### 3. Get Role By ID

**URL:** `GET /api/v1/roles/:id`  
**Description:** الحصول على دور محدد

#### Path Parameters:

```
id: string (required) - معرف الدور (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "data": {
    "role": {
      "_id": "ObjectId - معرف الدور",
      "title": "string - عنوان الدور",
      "level": "number - مستوى الدور",
      "description": "string - وصف الدور"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/roles/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/roles/64a1b2c3d4e5f6789012345?lang=en"
```

---

### 4. Update Role

**URL:** `PUT /api/v1/roles/:id`  
**Description:** تحديث دور

#### Path Parameters:

```
id: string (required) - معرف الدور (ObjectId)
```

#### Request Body:

```json
{
  "title": "string (optional) - عنوان الدور",
  "level": "number (optional) - مستوى الدور (1: founder, 2: manager, 3: developer)",
  "description": "string (optional) - وصف الدور"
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
    "role": {
      "_id": "ObjectId - معرف الدور",
      "title": "string - عنوان الدور",
      "level": "number - مستوى الدور",
      "description": "string - وصف الدور"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "title": "مطور Full Stack - محدث",
  "description": "وصف محدث للدور"
}
```

**Example 2:**

```json
{
  "level": 2,
  "description": "ترقية إلى مستوى مدير"
}
```

---

### 5. Delete Role

**URL:** `DELETE /api/v1/roles/:id`  
**Description:** حذف دور

#### Path Parameters:

```
id: string (required) - معرف الدور (ObjectId)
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
curl -X DELETE http://localhost:3000/api/v1/roles/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X DELETE "http://localhost:3000/api/v1/roles/64a1b2c3d4e5f6789012345?lang=ar"
```

---

## Validation Schema

### Create Role Schema:

```typescript
{
  title: string (required),
  level: number (required) - Valid values: 1 (founder), 2 (manager), 3 (developer),
  description: string (optional)
}
```

### Update Role Schema:

```typescript
{
  title: string (optional),
  level: number (optional) - Valid values: 1 (founder), 2 (manager), 3 (developer),
  description: string (optional)
}
Validation Rules:
- Must have at least one field
```

---

## Data Types Reference

- **title**: string (required) - عنوان الدور
- **level**: number (required) - مستوى الدور
  - `1`: founder (مؤسس)
  - `2`: manager (مدير)
  - `3`: developer (مطور)
- **description**: string (optional) - وصف الدور
- **\_id**: ObjectId - معرف فريد للدور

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

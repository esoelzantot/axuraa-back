# Technology API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Technology API.

**ملاحظة:** بعد تطبيق نظام المصادقة، جميع عمليات الإنشاء والتعديل والحذف تتطلب JWT Token.  
عمليات القراءة (GET) متاحة بدون مصادقة.

### APIs List

| #   | Method | Endpoint                   | Description              | Authentication  |
| --- | ------ | -------------------------- | ------------------------ | --------------- |
| 1   | POST   | `/api/v1/technologies`     | إنشاء تقنية جديدة        | **مطلوب (JWT)** |
| 2   | GET    | `/api/v1/technologies`     | الحصول على جميع التقنيات | غير مطلوب       |
| 3   | GET    | `/api/v1/technologies/:id` | الحصول على تقنية محددة   | غير مطلوب       |
| 4   | PUT    | `/api/v1/technologies/:id` | تحديث تقنية              | **مطلوب (JWT)** |
| 5   | DELETE | `/api/v1/technologies/:id` | حذف تقنية                | **مطلوب (JWT)** |

---

## API Endpoints

### 1. Create Technology

**URL:** `POST /api/v1/technologies`  
**Description:** إنشاء تقنية جديدة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Request Body:

```json
{
  "name": "string (required) - اسم التقنية",
  "type": "string (optional) - نوع التقنية (Frontend, Backend, Mobile, DevOps, Database, Cloud, AI)",
  "version": "string (optional) - إصدار التقنية",
  "description": "string (optional) - وصف التقنية"
}
```

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "technology": {
      "_id": "ObjectId - معرف التقنية",
      "name": "string - اسم التقنية",
      "type": "string - نوع التقنية",
      "version": "string - الإصدار",
      "description": "string - الوصف"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "name": "React",
  "type": "Frontend",
  "version": "18.2.0",
  "description": "مكتبة JavaScript لبناء واجهات المستخدم"
}
```

**Example 2:**

```json
{
  "name": "Node.js",
  "type": "Backend",
  "version": "20.0.0",
  "description": "منصة تشغيل JavaScript على الخادم"
}
```

---

### 2. Get All Technologies

**URL:** `GET /api/v1/technologies`  
**Description:** الحصول على جميع التقنيات

#### Response:

```json
{
  "status": "success",
  "data": {
    "technologies": [
      {
        "_id": "ObjectId - معرف التقنية",
        "name": "string - اسم التقنية",
        "type": "string - نوع التقنية",
        "version": "string - الإصدار",
        "description": "string - الوصف"
      }
    ]
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/technologies
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/technologies?lang=ar"
```

---

### 3. Get Technology By ID

**URL:** `GET /api/v1/technologies/:id`  
**Description:** الحصول على تقنية محددة

#### Path Parameters:

```
id: string (required) - معرف التقنية (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "data": {
    "technology": {
      "_id": "ObjectId - معرف التقنية",
      "name": "string - اسم التقنية",
      "type": "string - نوع التقنية",
      "version": "string - الإصدار",
      "description": "string - الوصف"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/technologies/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/technologies/64a1b2c3d4e5f6789012345?lang=en"
```

---

### 4. Update Technology

**URL:** `PUT /api/v1/technologies/:id`  
**Description:** تحديث تقنية  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Path Parameters:

```
id: string (required) - معرف التقنية (ObjectId)
```

#### Request Body:

```json
{
  "name": "string (optional) - اسم التقنية",
  "type": "string (optional) - نوع التقنية (Frontend, Backend, Mobile, DevOps, Database, Cloud, AI)",
  "version": "string (optional) - إصدار التقنية",
  "description": "string (optional) - وصف التقنية"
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
    "technology": {
      "_id": "ObjectId - معرف التقنية",
      "name": "string - اسم التقنية",
      "type": "string - نوع التقنية",
      "version": "string - الإصدار",
      "description": "string - الوصف"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "name": "React 19",
  "version": "19.0.0",
  "description": "وصف محدث للتقنية"
}
```

**Example 2:**

```json
{
  "type": "Frontend",
  "description": "تقنية واجهة أمامية متقدمة"
}
```

---

### 5. Delete Technology

**URL:** `DELETE /api/v1/technologies/:id`  
**Description:** حذف تقنية  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف التقنية (ObjectId)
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
curl -X DELETE http://localhost:3000/api/v1/technologies/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X DELETE "http://localhost:3000/api/v1/technologies/64a1b2c3d4e5f6789012345?lang=ar"
```

---

## Validation Schema

### Create Technology Schema:

```typescript
{
  name: string (required),
  type: string (optional) - Valid values: 'Frontend', 'Backend', 'Mobile', 'DevOps', 'Database', 'Cloud', 'AI',
  version: string (optional),
  description: string (optional)
}
```

### Update Technology Schema:

```typescript
{
  name: string (optional),
  type: string (optional) - Valid values: 'Frontend', 'Backend', 'Mobile', 'DevOps', 'Database', 'Cloud', 'AI',
  version: string (optional),
  description: string (optional)
}
Validation Rules:
- Must have at least one field
```

---

## Data Types Reference

- **name**: string (required) - اسم التقنية
- **type**: string (optional) - نوع التقنية (القيم المسموحة):
  - `Frontend`: واجهة أمامية
  - `Backend`: خلفية
  - `Mobile`: موبايل
  - `DevOps`: DevOps
  - `Database`: قاعدة بيانات
  - `Cloud`: سحابة
  - `AI`: ذكاء اصطناعي
- **version**: string (optional) - إصدار التقنية
- **description**: string (optional) - وصف التقنية
- **\_id**: ObjectId - معرف فريد للتقنية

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

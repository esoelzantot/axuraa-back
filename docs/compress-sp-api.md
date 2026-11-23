# Compress SP API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Compress SP API. عمليات القراءة (GET) متاحة بدون مصادقة، وعمليات الإنشاء والتحديث والحذف تتطلب JWT Token.
**Authentication:** مطلوب (JWT) لغير عمليات القراءة

### APIs List

| #   | Method | Endpoint                  | Description              | Authentication |
| --- | ------ | ------------------------- | ------------------------ | -------------- |
| 1   | POST   | `/api/v1/compress-sp`     | إنشاء علاقة Compress SP  | مطلوب (JWT)    |
| 2   | GET    | `/api/v1/compress-sp`     | الحصول على جميع العلاقات | غير مطلوب      |
| 3   | GET    | `/api/v1/compress-sp/:id` | الحصول على علاقة محددة   | غير مطلوب      |
| 4   | PUT    | `/api/v1/compress-sp/:id` | تحديث علاقة Compress SP  | مطلوب (JWT)    |
| 5   | DELETE | `/api/v1/compress-sp/:id` | حذف علاقة Compress SP    | مطلوب (JWT)    |

---

## API Endpoints

### 1. Create Compress SP

**URL:** `POST /api/v1/compress-sp`  
**Description:** إنشاء علاقة Compress SP جديدة

#### Request Body:

```json
{
  "services_id": "string (required) - معرف الخدمة (ObjectId)",
  "projects_id": "string (required) - معرف المشروع (ObjectId)",
  "priority": "number (optional) - الأولوية (1 أو 2 أو 3) - الافتراضي: 1"
}
```

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "compressSP": {
      "_id": "ObjectId - معرف العلاقة",
      "services_id": "ObjectId - معرف الخدمة",
      "projects_id": "ObjectId - معرف المشروع",
      "priority": "number - الأولوية"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "services_id": "64a1b2c3d4e5f6789012345",
  "projects_id": "64a1b2c3d4e5f6789012346",
  "priority": 1
}
```

**Example 2:**

```json
{
  "services_id": "64a1b2c3d4e5f6789012347",
  "projects_id": "64a1b2c3d4e5f6789012348",
  "priority": 3
}
```

---

### 2. Get All Compress SPs

**URL:** `GET /api/v1/compress-sp`  
**Description:** الحصول على جميع علاقات Compress SP

#### Response:

```json
{
  "status": "success",
  "data": {
    "compressSPs": [
      {
        "_id": "ObjectId - معرف العلاقة",
        "services_id": "ObjectId - معرف الخدمة",
        "projects_id": "ObjectId - معرف المشروع",
        "priority": "number - الأولوية"
      }
    ]
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/compress-sp
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/compress-sp?lang=ar"
```

---

### 3. Get Compress SP By ID

**URL:** `GET /api/v1/compress-sp/:id`  
**Description:** الحصول على علاقة Compress SP محددة

#### Path Parameters:

```
id: string (required) - معرف العلاقة (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "data": {
    "compressSP": {
      "_id": "ObjectId - معرف العلاقة",
      "services_id": "ObjectId - معرف الخدمة",
      "projects_id": "ObjectId - معرف المشروع",
      "priority": "number - الأولوية"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/compress-sp/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/compress-sp/64a1b2c3d4e5f6789012345?lang=en"
```

---

### 4. Update Compress SP

**URL:** `PUT /api/v1/compress-sp/:id`  
**Description:** تحديث علاقة Compress SP

#### Path Parameters:

```
id: string (required) - معرف العلاقة (ObjectId)
```

#### Request Body:

```json
{
  "services_id": "string (optional) - معرف الخدمة (ObjectId)",
  "projects_id": "string (optional) - معرف المشروع (ObjectId)",
  "priority": "number (optional) - الأولوية (1 أو 2 أو 3)"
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
    "compressSP": {
      "_id": "ObjectId - معرف العلاقة",
      "services_id": "ObjectId - معرف الخدمة",
      "projects_id": "ObjectId - معرف المشروع",
      "priority": "number - الأولوية"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "priority": 2
}
```

**Example 2:**

```json
{
  "services_id": "64a1b2c3d4e5f6789012349",
  "projects_id": "64a1b2c3d4e5f6789012350",
  "priority": 1
}
```

---

### 5. Delete Compress SP

**URL:** `DELETE /api/v1/compress-sp/:id`  
**Description:** حذف علاقة Compress SP

#### Path Parameters:

```
id: string (required) - معرف العلاقة (ObjectId)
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
curl -X DELETE http://localhost:3000/api/v1/compress-sp/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X DELETE "http://localhost:3000/api/v1/compress-sp/64a1b2c3d4e5f6789012345?lang=ar"
```

---

## Validation Schema

### Create Compress SP Schema:

```typescript
{
  services_id: ObjectId (required) - Service ID,
  projects_id: ObjectId (required) - Project ID,
  priority: number (optional, default: 1) - Valid values: 1, 2, 3
}
```

### Update Compress SP Schema:

```typescript
{
  services_id: ObjectId (optional) - Service ID,
  projects_id: ObjectId (optional) - Project ID,
  priority: number (optional) - Valid values: 1, 2, 3
}
Validation Rules:
- Must have at least one field
```

---

## Data Types Reference

- **services_id**: ObjectId (required) - معرف الخدمة
- **projects_id**: ObjectId (required) - معرف المشروع
- **priority**: number (optional, default: 1) - الأولوية (القيم المسموحة: 1, 2, 3)
  - `1`: أولوية منخفضة
  - `2`: أولوية متوسطة
  - `3`: أولوية عالية
- **\_id**: ObjectId - معرف فريد للعلاقة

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

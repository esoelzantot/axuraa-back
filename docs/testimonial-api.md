# Testimonial API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Testimonial API.

**ملاحظة:** بعد تطبيق نظام المصادقة، جميع عمليات الإنشاء والتعديل والحذف تتطلب JWT Token.  
عمليات القراءة (GET) متاحة بدون مصادقة.

### APIs List

| #   | Method | Endpoint                   | Description              | Authentication  |
| --- | ------ | -------------------------- | ------------------------ | --------------- |
| 1   | POST   | `/api/v1/testimonials`     | إنشاء شهادة جديدة        | **مطلوب (JWT)** |
| 2   | GET    | `/api/v1/testimonials`     | الحصول على جميع الشهادات | غير مطلوب       |
| 3   | GET    | `/api/v1/testimonials/:id` | الحصول على شهادة محددة   | غير مطلوب       |
| 4   | PUT    | `/api/v1/testimonials/:id` | تحديث شهادة              | **مطلوب (JWT)** |
| 5   | DELETE | `/api/v1/testimonials/:id` | حذف شهادة                | **مطلوب (JWT)** |

---

## API Endpoints

### 1. Create Testimonial

**URL:** `POST /api/v1/testimonials`  
**Description:** إنشاء شهادة جديدة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Request Body:

```json
{
  "client_id": "string (optional) - معرف العميل (ObjectId)",
  "project_id": "string (optional) - معرف المشروع (ObjectId)",
  "rating": "number (optional, default: 8) - التقييم (من 1 إلى10)",
  "message": {
    "en": "string (optional) - نص الشهادة بالإنجليزية",
    "ar": "string (optional) - نص الشهادة بالعربية"
  }
}
```

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "testimonial": {
      "_id": "ObjectId - معرف الشهادة",
      "client_id": "ObjectId - معرف العميل",
      "project_id": "ObjectId - معرف المشروع",
      "rating": "number - التقييم",
      "message": {
        "en": "string - نص الشهادة بالإنجليزية",
        "ar": "string - نص الشهادة بالعربية"
      }
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "client_id": "64a1b2c3d4e5f6789012345",
  "project_id": "64a1b2c3d4e5f6789012346",
  "rating": 5,
  "message": {
    "en": "Excellent service and professional team. Highly recommended.",
    "ar": "خدمة ممتازة وفريق محترف. أنصح بالتعامل معهم."
  }
}
```

**Example 2:**

```json
{
  "rating": 4,
  "message": {
    "en": "Great experience with the company. Project completed on time and with high quality.",
    "ar": "تجربة رائعة مع الشركة. تم إنجاز المشروع في الوقت المحدد وبجودة عالية."
  }
}
```

---

### 2. Get All Testimonials

**URL:** `GET /api/v1/testimonials`  
**Description:** الحصول على جميع الشهادات

#### Response:

```json
{
  "status": "success",
  "data": {
    "testimonials": [
      {
        "_id": "ObjectId - معرف الشهادة",
        "client_id": "ObjectId - معرف العميل",
        "project_id": "ObjectId - معرف المشروع",
        "rating": "number - التقييم",
        "message": {
          "en": "string - نص الشهادة بالإنجليزية",
          "ar": "string - نص الشهادة بالعربية"
        }
      }
    ]
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/testimonials
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/testimonials?lang=ar"
```

---

### 3. Get Testimonial By ID

**URL:** `GET /api/v1/testimonials/:id`  
**Description:** الحصول على شهادة محددة

#### Path Parameters:

```
id: string (required) - معرف الشهادة (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "data": {
    "testimonial": {
      "_id": "ObjectId - معرف الشهادة",
      "client_id": "ObjectId - معرف العميل",
      "project_id": "ObjectId - معرف المشروع",
      "rating": "number - التقييم",
      "message": {
        "en": "string - نص الشهادة بالإنجليزية",
        "ar": "string - نص الشهادة بالعربية"
      }
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/testimonials/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/testimonials/64a1b2c3d4e5f6789012345?lang=en"
```

---

### 4. Update Testimonial

**URL:** `PUT /api/v1/testimonials/:id`  
**Description:** تحديث شهادة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Path Parameters:

```
id: string (required) - معرف الشهادة (ObjectId)
```

#### Request Body:

```json
{
  "client_id": "string (optional) - معرف العميل (ObjectId)",
  "project_id": "string (optional) - معرف المشروع (ObjectId)",
  "rating": "number (optional) - التقييم (من 1 إلى 5)",
  "message": {
    "en": "string (optional) - نص الشهادة بالإنجليزية",
    "ar": "string (optional) - نص الشهادة بالعربية"
  }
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
    "testimonial": {
      "_id": "ObjectId - معرف الشهادة",
      "client_id": "ObjectId - معرف العميل",
      "project_id": "ObjectId - معرف المشروع",
      "rating": "number - التقييم",
      "message": {
        "en": "string - نص الشهادة بالإنجليزية",
        "ar": "string - نص الشهادة بالعربية"
      }
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "rating": 5,
  "message": {
    "en": "Updated testimonial text",
    "ar": "نص محدث للشهادة"
  }
}
```

**Example 2:**

```json
{
  "client_id": "64a1b2c3d4e5f6789012347",
  "project_id": "64a1b2c3d4e5f6789012348"
}
```

---

### 5. Delete Testimonial

**URL:** `DELETE /api/v1/testimonials/:id`  
**Description:** حذف شهادة  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف الشهادة (ObjectId)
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
curl -X DELETE http://localhost:3000/api/v1/testimonials/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X DELETE "http://localhost:3000/api/v1/testimonials/64a1b2c3d4e5f6789012345?lang=ar"
```

---

## Validation Schema

### Create Testimonial Schema:

```typescript
{
  client_id: ObjectId (optional) - Client ID,
  project_id: ObjectId (optional) - Project ID,
  rating: number (optional, default: 5) - Integer between 1 and 5,
  message: { en: string (required), ar: string (optional) }
}
```

### Update Testimonial Schema:

```typescript
{
  client_id: ObjectId (optional) - Client ID,
  project_id: ObjectId (optional) - Project ID,
  rating: number (optional) - Integer between 1 and 5,
  message: { en: string (optional), ar: string (optional) }
}
Validation Rules:
- Must have at least one field
```

---

## Data Types Reference

- **client_id**: ObjectId (optional, nullable) - معرف العميل المرتبط بالشهادة
- **project_id**: ObjectId (optional, nullable) - معرف المشروع المرتبط بالشهادة
- **rating**: number (optional, default: 5) - التقييم (من 1 إلى 5)
  - `1`: تقييم منخفض
  - `2`: تقييم أقل من المتوسط
  - `3`: تقييم متوسط
  - `4`: تقييم جيد
  - `5`: تقييم ممتاز
- **message**: object (optional) - نص الشهادة
  - `en`: string (optional) - النص بالإنجليزية
  - `ar`: string (optional) - النص بالعربية
- **\_id**: ObjectId - معرف فريد للشهادة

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

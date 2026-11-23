# Client API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Client API.

**ملاحظة:** بعد تطبيق نظام المصادقة، جميع عمليات الإنشاء والتعديل والحذف تتطلب JWT Token.  
عمليات القراءة (GET) متاحة بدون مصادقة.

### APIs List

| #   | Method | Endpoint                    | Description             | Authentication  |
| --- | ------ | --------------------------- | ----------------------- | --------------- |
| 1   | POST   | `/api/v1/clients`           | إنشاء عميل جديد         | **مطلوب (JWT)** |
| 2   | GET    | `/api/v1/clients`           | الحصول على جميع العملاء | غير مطلوب       |
| 3   | GET    | `/api/v1/clients/:id`       | الحصول على عميل محدد    | غير مطلوب       |
| 4   | PUT    | `/api/v1/clients/:id`       | تحديث بيانات عميل       | **مطلوب (JWT)** |
| 5   | DELETE | `/api/v1/clients/:id`       | حذف عميل                | **مطلوب (JWT)** |
| 6   | PATCH  | `/api/v1/clients/:id/image` | تحديث صورة العميل       | **مطلوب (JWT)** |

---

## API Endpoints

### 1. Create Client

**URL:** `POST /api/v1/clients`  
**Description:** إنشاء عميل جديد  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Request Body:

```json
{
  "name": "string (optional) - اسم العميل",
  "company_name": "string (optional) - اسم الشركة",
  "email": "string (optional) - البريد الإلكتروني (صيغة صحيحة)",
  "social_media": "array (optional) - روابط وسائل التواصل الاجتماعي (مصفوفة من URIs)",
  "phone_number": "string (optional) - رقم الهاتف (صيغة دولية)",
  "country": "string (optional) - الدولة",
  "description": "string (optional) - الوصف",
  "image_url": "string (optional) - رابط الصورة (URI)",
  "project_count": "number (optional) - عدد المشاريع (الافتراضي: 0)"
}
```

**Validation Rules:**

- يجب أن يحتوي على `name` أو `company_name` (أحدهما على الأقل)
- يجب أن يحتوي على `email` أو `phone_number` أو `social_media` (واحد على الأقل)

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "client": {
      "_id": "ObjectId - معرف العميل",
      "name": "string - اسم العميل",
      "company_name": "string - اسم الشركة",
      "email": "string - البريد الإلكتروني",
      "social_media": ["string - روابط وسائل التواصل"],
      "phone_number": "string - رقم الهاتف",
      "country": "string - الدولة",
      "description": "string - الوصف",
      "image_url": "string - رابط الصورة",
      "project_count": "number - عدد المشاريع"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "name": "أحمد محمد",
  "email": "ahmed@example.com",
  "phone_number": "+201234567890",
  "country": "مصر",
  "description": "عميل مميز",
  "project_count": 5
}
```

**Example 2:**

```json
{
  "company_name": "شركة التقنية المتقدمة",
  "email": "info@techcompany.com",
  "social_media": [
    "https://facebook.com/techcompany",
    "https://linkedin.com/company/techcompany"
  ],
  "country": "السعودية",
  "description": "شركة رائدة في مجال التكنولوجيا",
  "image_url": "https://example.com/logo.png",
  "project_count": 10
}
```

---

### 2. Get All Clients

**URL:** `GET /api/v1/clients`  
**Description:** الحصول على جميع العملاء

#### Response:

```json
{
  "status": "success",
  "data": {
    "clients": [
      {
        "_id": "ObjectId - معرف العميل",
        "name": "string - اسم العميل",
        "company_name": "string - اسم الشركة",
        "email": "string - البريد الإلكتروني",
        "social_media": ["string - روابط وسائل التواصل"],
        "phone_number": "string - رقم الهاتف",
        "country": "string - الدولة",
        "description": "string - الوصف",
        "image_url": "string - رابط الصورة",
        "project_count": "number - عدد المشاريع"
      }
    ]
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/clients
```

---

### 3. Get Client By ID

**URL:** `GET /api/v1/clients/:id`  
**Description:** الحصول على عميل محدد

#### Path Parameters:

```
id: string (required) - معرف العميل (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "data": {
    "client": {
      "_id": "ObjectId - معرف العميل",
      "name": "string - اسم العميل",
      "company_name": "string - اسم الشركة",
      "email": "string - البريد الإلكتروني",
      "social_media": ["string - روابط وسائل التواصل"],
      "phone_number": "string - رقم الهاتف",
      "country": "string - الدولة",
      "description": "string - الوصف",
      "image_url": "string - رابط الصورة",
      "project_count": "number - عدد المشاريع"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/clients/{id}
```

---

### 4. Update Client

**URL:** `PUT /api/v1/clients/:id`  
**Description:** تحديث بيانات عميل  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Path Parameters:

```
id: string (required) - معرف العميل (ObjectId)
```

#### Request Body:

```json
{
  "name": "string (optional) - اسم العميل",
  "company_name": "string (optional) - اسم الشركة",
  "email": "string (optional) - البريد الإلكتروني (صيغة صحيحة)",
  "social_media": "array (optional) - روابط وسائل التواصل الاجتماعي (مصفوفة من URIs)",
  "phone_number": "string (optional) - رقم الهاتف (صيغة دولية)",
  "country": "string (optional) - الدولة",
  "description": "string (optional) - الوصف",
  "image_url": "string (optional) - رابط الصورة (URI)",
  "project_count": "number (optional) - عدد المشاريع (يجب أن يكون >= 0)"
}
```

**Validation Rules:**

- يجب أن يحتوي على حقل واحد على الأقل
- إذا تم إرسال `name` أو `company_name`، يجب أن يكون أحدهما موجوداً
- إذا تم إرسال `email` أو `phone_number` أو `social_media`، يجب أن يكون واحد على الأقل موجوداً

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "client": {
      "_id": "ObjectId - معرف العميل",
      "name": "string - اسم العميل",
      "company_name": "string - اسم الشركة",
      "email": "string - البريد الإلكتروني",
      "social_media": ["string - روابط وسائل التواصل"],
      "phone_number": "string - رقم الهاتف",
      "country": "string - الدولة",
      "description": "string - الوصف",
      "image_url": "string - رابط الصورة",
      "project_count": "number - عدد المشاريع"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "name": "أحمد محمد علي",
  "phone_number": "+201234567890",
  "project_count": 8
}
```

**Example 2:**

```json
{
  "company_name": "شركة التقنية المتقدمة المحدودة",
  "email": "newemail@techcompany.com",
  "description": "وصف محدث للشركة",
  "image_url": "https://example.com/new-logo.png"
}
```

---

### 5. Delete Client

**URL:** `DELETE /api/v1/clients/:id`  
**Description:** حذف عميل  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف العميل (ObjectId)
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
curl -X DELETE http://localhost:3000/api/v1/clients/{id}
```

---

### 6. Update Client Image

**URL:** `PATCH /api/v1/clients/:id/image`  
**Description:** تحديث صورة العميل  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف العميل (ObjectId)
```

#### Request Body:

`multipart/form-data`

- `image`: ملف الصورة (مطلوب) - ملف الصورة المراد رفعها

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
    "client": {
      "_id": "ObjectId - معرف العميل",
      "image_url": "string - رابط الصورة المحدثة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X PATCH -F "image=@client-image.jpg" http://localhost:3000/api/v1/clients/64a1b2c3d4e5f6789012345/image
```

**Example 2:**

```bash
curl -X PATCH -F "image=@logo.png" "http://localhost:3000/api/v1/clients/64a1b2c3d4e5f6789012345/image"
```

---

## Validation Schema

### Create Client Schema:

```typescript
{
  name: string (optional),
  company_name: string (optional),
  email: string (optional) - Email format,
  social_media: array of URIs (optional),
  phone_number: string (optional) - International phone format,
  country: string (optional),
  description: string (optional),
  image_url: string (optional) - URI format,
  project_count: number (optional, default: 0, min: 0)
}
Validation Rules:
- Must have either 'name' OR 'company_name'
- Must have either 'email' OR 'phone_number' OR 'social_media'
```

### Update Client Schema:

```typescript
{
  name: string (optional),
  company_name: string (optional),
  email: string (optional) - Email format,
  social_media: array of URIs (optional),
  phone_number: string (optional) - International phone format,
  country: string (optional),
  description: string (optional),
  image_url: string (optional) - URI format,
  project_count: number (optional, min: 0)
}
Validation Rules:
- Must have at least one field
- If 'name' or 'company_name' is provided, at least one must be present
- If 'email' or 'phone_number' or 'social_media' is provided, at least one must be present
```

---

## Data Types Reference

- **name**: string (optional) - اسم العميل
- **company_name**: string (optional) - اسم الشركة
- **email**: string (optional) - البريد الإلكتروني بصيغة صحيحة
- **social_media**: array of URIs (optional) - روابط وسائل التواصل الاجتماعي
- **phone_number**: string (optional) - رقم الهاتف بصيغة دولية (مثل: +201234567890)
- **country**: string (optional) - الدولة
- **description**: string (optional) - الوصف
- **image_url**: string (optional) - رابط الصورة بصيغة URI
- **project_count**: number (optional, default: 0) - عدد المشاريع (يجب أن يكون >= 0)
- **\_id**: ObjectId - معرف فريد للعميل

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

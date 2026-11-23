# Contact Request API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Contact Request API.

**ملاحظة:** بعد تطبيق نظام المصادقة، عمليات التحديث والحذف تتطلب JWT Token.  
إنشاء طلب اتصال (POST) متاح بدون مصادقة، وعمليات القراءة (GET) تتطلب JWT Token.

### APIs List

| #   | Method | Endpoint                       | Description                   | Authentication  |
| --- | ------ | ------------------------------ | ----------------------------- | --------------- |
| 1   | POST   | `/api/v1/contact-requests`     | إنشاء طلب اتصال جديد          | غير مطلوب       |
| 2   | GET    | `/api/v1/contact-requests`     | الحصول على جميع طلبات الاتصال | **مطلوب (JWT)** |
| 3   | GET    | `/api/v1/contact-requests/:id` | الحصول على طلب اتصال محدد     | **مطلوب (JWT)** |
| 4   | PUT    | `/api/v1/contact-requests/:id` | تحديث طلب اتصال               | **مطلوب (JWT)** |
| 5   | DELETE | `/api/v1/contact-requests/:id` | حذف طلب اتصال                 | **مطلوب (JWT)** |

---

## API Endpoints

### 1. Create Contact Request

**URL:** `POST /api/v1/contact-requests`  
**Description:** إنشاء طلب اتصال جديد

#### Request Body:

```json
{
  "full_name": "string (required) - الاسم الكامل",
  "email": "string (optional) - البريد الإلكتروني (صيغة صحيحة)",
  "phone_number": "string (optional) - رقم الهاتف (صيغة دولية)",
  "message": "string (optional) - الرسالة",
  "services_interest": "array (required) - الخدمات المهتم بها (يجب أن يحتوي على عنصر واحد على الأقل)"
}
```

**Validation Rules:**

- `full_name` و `message` مطلوبان
- يجب أن يحتوي على `email` أو `phone_number` (واحد على الأقل)
- `services_interest` مطلوب ويجب أن يحتوي على عنصر واحد على الأقل
- القيم المسموحة لـ `services_interest`: `ERP`, `E-commerce`, `Website`, `Mobile App`, `Cloud Migration`, `AI Integration`

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "contactRequest": {
      "_id": "ObjectId - معرف طلب الاتصال",
      "first_name": "string - الاسم الأول",
      "last_name": "string - الاسم الأخير",
      "email": "string - البريد الإلكتروني",
      "phone_number": "string - رقم الهاتف",
      "message": "string - الرسالة",
      "services_interest": ["string - الخدمات المهتم بها"]
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "full_name": "أحمد محمد",
  "email": "ahmed@example.com",
  "message": "أريد الاستفسار عن خدمات تطوير المواقع",
  "services_interest": ["Website", "E-commerce"]
}
```

**Example 2:**

```json
{
  "full_name": "سارة أحمد",
  "phone_number": "+201234567890",
  "message": "أحتاج إلى معلومات عن حلول ERP",
  "services_interest": ["ERP", "Cloud Migration"]
}
```

---

### 2. Get All Contact Requests

**URL:** `GET /api/v1/contact-requests`  
**Description:** الحصول على جميع طلبات الاتصال

#### Response:

```json
{
  "status": "success",
  "data": {
    "contactRequests": [
      {
        "_id": "ObjectId - معرف طلب الاتصال",
        "full_name": "string - الاسم الكامل",
        "email": "string - البريد الإلكتروني",
        "phone_number": "string - رقم الهاتف",
        "message": "string - الرسالة",
        "services_interest": ["string - الخدمات المهتم بها"]
      }
    ]
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/contact-requests
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/contact-requests?lang=ar"
```

---

### 3. Get Contact Request By ID

**URL:** `GET /api/v1/contact-requests/:id`  
**Description:** الحصول على طلب اتصال محدد

#### Path Parameters:

```
id: string (required) - معرف طلب الاتصال (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "data": {
    "contactRequest": {
      "_id": "ObjectId - معرف طلب الاتصال",
      "first_name": "string - الاسم الأول",
      "last_name": "string - الاسم الأخير",
      "email": "string - البريد الإلكتروني",
      "phone_number": "string - رقم الهاتف",
      "message": "string - الرسالة",
      "services_interest": ["string - الخدمات المهتم بها"]
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/contact-requests/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/contact-requests/64a1b2c3d4e5f6789012345?lang=en"
```

---

### 4. Update Contact Request

**URL:** `PUT /api/v1/contact-requests/:id`  
**Description:** تحديث طلب اتصال  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Path Parameters:

```
id: string (required) - معرف طلب الاتصال (ObjectId)
```

#### Request Body:

```json
{
  "full_name": "string (optional) - الاسم الكامل",
  "email": "string (optional) - البريد الإلكتروني (صيغة صحيحة)",
  "phone_number": "string (optional) - رقم الهاتف (صيغة دولية)",
  "message": "string (optional) - الرسالة",
  "services_interest": "array (optional) - الخدمات المهتم بها"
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
    "contactRequest": {
      "_id": "ObjectId - معرف طلب الاتصال",
      "first_name": "string - الاسم الأول",
      "last_name": "string - الاسم الأخير",
      "email": "string - البريد الإلكتروني",
      "phone_number": "string - رقم الهاتف",
      "message": "string - الرسالة",
      "services_interest": ["string - الخدمات المهتم بها"]
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "full_name": "محمد أحمد",
  "message": "رسالة محدثة",
  "services_interest": ["AI Integration"]
}
```

**Example 2:**

```json
{
  "full_name": "أحمد علي محمد",
  "email": "newemail@example.com",
  "phone_number": "+201234567890"
}
```

---

### 5. Delete Contact Request

**URL:** `DELETE /api/v1/contact-requests/:id`  
**Description:** حذف طلب اتصال  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف طلب الاتصال (ObjectId)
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
curl -X DELETE http://localhost:3000/api/v1/contact-requests/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X DELETE "http://localhost:3000/api/v1/contact-requests/64a1b2c3d4e5f6789012345?lang=ar"
```

---

## Validation Schema

### Create Contact Request Schema:

```typescript
{
  full_name: string (optional),
  email: string (optional) - Email format,
  phone_number: string (optional) - International phone format,
  message: string (required),
  services_interest: array (required, min: 1) - Valid values:
    'ERP', 'E-commerce', 'Website', 'Mobile App', 'Cloud Migration', 'AI Integration'
}
Validation Rules:
- Must have either 'email' OR 'phone_number'
```

### Update Contact Request Schema:

```typescript
{
  full_name: string (optional),
  email: string (optional) - Email format,
  phone_number: string (optional) - International phone format,
  message: string (optional),
  services_interest: array (optional) - Valid values:
    'ERP', 'E-commerce', 'Website', 'Mobile App', 'Cloud Migration', 'AI Integration'
}
Validation Rules:
- Must have either 'email' OR 'phone_number'
- Must have at least one field
```

---

## Data Types Reference

- **full_name**: string (optional) - الاسم الكامل
- **email**: string (optional) - البريد الإلكتروني بصيغة صحيحة
- **phone_number**: string (optional) - رقم الهاتف بصيغة دولية (مثل: +201234567890)
- **message**: string (required) - الرسالة
- **services_interest**: array (required) - الخدمات المهتم بها (القيم المسموحة):
  - `ERP`
  - `E-commerce`
  - `Website`
  - `Mobile App`
  - `Cloud Migration`
  - `AI Integration`
- **\_id**: ObjectId - معرف فريد لطلب الاتصال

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

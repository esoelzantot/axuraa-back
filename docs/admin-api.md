# Admin API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Admin Authentication & Authorization API. بعض الـ endpoints تتطلب المصادقة والبعض الآخر يتطلب صلاحيات محددة.

**Base URL:** `/api/v1/admins`

### APIs List

| #   | Method | Endpoint                 | Description                       | Authentication | Authorization   |
| --- | ------ | ------------------------ | --------------------------------- | -------------- | --------------- |
| 1   | POST   | `/api/v1/admins/login`   | تسجيل دخول الأدمن والحصول على JWT | غير مطلوب      | غير مطلوب       |
| 2   | POST   | `/api/v1/admins`         | إنشاء أدمن جديد                   | مطلوب (JWT)    | SUPER_ADMIN فقط |
| 3   | GET    | `/api/v1/admins/profile` | الحصول على معلومات الأدمن الحالي  | مطلوب (JWT)    | أي أدمن         |
| 4   | GET    | `/api/v1/admins`         | الحصول على جميع الأدمنز           | مطلوب (JWT)    | SUPER_ADMIN فقط |
| 5   | PUT    | `/api/v1/admins/:id`     | تحديث معلومات أدمن                | مطلوب (JWT)    | SUPER_ADMIN فقط |
| 6   | DELETE | `/api/v1/admins/:id`     | حذف أدمن                          | مطلوب (JWT)    | SUPER_ADMIN فقط |

---

## Admin Roles

النظام يدعم ثلاثة أدوار للأدمنز:

- **SUPER_ADMIN**: صلاحيات كاملة - يمكنه إدارة جميع الأدمنز وجميع العمليات
- **ADMIN**: صلاحيات متوسطة - يمكنه إدارة المحتوى لكن لا يمكنه إدارة الأدمنز
- **EDITOR**: صلاحيات محدودة - يمكنه التعديل على المحتوى فقط

---

## API Endpoints

### 1. Admin Login

**URL:** `POST /api/v1/admins/login`  
**Description:** تسجيل دخول الأدمن والحصول على JWT Token  
**Authentication:** غير مطلوب

#### Request Body:

```json
{
  "email": "string (required) - البريد الإلكتروني للأدمن",
  "password": "string (required) - كلمة المرور"
}
```

**Validation Rules:**

- `email` مطلوب وبصيغة بريد إلكتروني صحيحة
- `password` مطلوب

#### Response:

**Success (200):**

```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "token": "string - JWT Token صالح لمدة محددة",
    "admin": {
      "id": "ObjectId - معرف الأدمن",
      "name": "string - اسم الأدمن",
      "email": "string - البريد الإلكتروني",
      "role": "string - الدور (SUPER_ADMIN, ADMIN, EDITOR)"
    }
  }
}
```

**Error (400):**

```json
{
  "status": "error",
  "message": "Invalid credentials",
  "statusCode": 400
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X POST http://localhost:3000/api/v1/admins/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@axuraa.com",
    "password": "SecurePassword123!"
  }'
```

**Example 2:**

```json
{
  "email": "superadmin@example.com",
  "password": "MySecurePass2024!"
}
```

---

### 2. Create Admin

**URL:** `POST /api/v1/admins`  
**Description:** إنشاء أدمن جديد (SUPER_ADMIN فقط)  
**Authentication:** مطلوب (JWT Token)  
**Authorization:** SUPER_ADMIN فقط

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Request Body:

```json
{
  "name": "string (required) - اسم الأدمن",
  "email": "string (required) - البريد الإلكتروني (يجب أن يكون فريد)",
  "password": "string (required) - كلمة المرور (8 أحرف على الأقل)",
  "role": "string (required) - الدور (SUPER_ADMIN, ADMIN, EDITOR)"
}
```

**Validation Rules:**

- `name` مطلوب
- `email` مطلوب وبصيغة صحيحة ويجب أن يكون فريد
- `password` مطلوب وبحد أدنى 8 أحرف
- `role` مطلوب ويجب أن يكون أحد القيم: `SUPER_ADMIN`, `ADMIN`, `EDITOR`

#### Response:

**Success (201):**

```json
{
  "status": "success",
  "message": "Admin created successfully",
  "data": {
    "id": "ObjectId - معرف الأدمن الجديد",
    "name": "string - اسم الأدمن",
    "email": "string - البريد الإلكتروني",
    "role": "string - الدور"
  }
}
```

**Note:** كلمة المرور لن تظهر في الـ response لأسباب أمنية

#### Test Examples:

**Example 1 - Create ADMIN:**

```bash
curl -X POST http://localhost:3000/api/v1/admins \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_SUPER_ADMIN_TOKEN" \
  -d '{
    "name": "Ahmed Mohamed",
    "email": "ahmed@axuraa.com",
    "password": "SecurePass2024!",
    "role": "ADMIN"
  }'
```

**Example 2 - Create EDITOR:**

```json
{
  "name": "Sara Ali",
  "email": "sara@axuraa.com",
  "password": "EditorPass123!",
  "role": "EDITOR"
}
```

---

### 3. Get Admin Profile

**URL:** `GET /api/v1/admins/profile`  
**Description:** الحصول على معلومات الأدمن الحالي (المسجل دخوله)  
**Authentication:** مطلوب (JWT Token)  
**Authorization:** أي أدمن مسجل دخوله

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Response:

**Success (200):**

```json
{
  "status": "success",
  "message": "Admin profile retrieved successfully",
  "data": {
    "id": "ObjectId - معرف الأدمن",
    "name": "string - اسم الأدمن",
    "email": "string - البريد الإلكتروني",
    "role": "string - الدور",
    "createdAt": "Date - تاريخ الإنشاء",
    "updatedAt": "Date - تاريخ آخر تحديث"
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/admins/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

### 4. Get All Admins

**URL:** `GET /api/v1/admins`  
**Description:** الحصول على قائمة بجميع الأدمنز  
**Authentication:** مطلوب (JWT Token)  
**Authorization:** SUPER_ADMIN فقط

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Response:

**Success (200):**

```json
{
  "status": "success",
  "message": "Admins retrieved successfully",
  "data": [
    {
      "id": "ObjectId - معرف الأدمن",
      "name": "string - اسم الأدمن",
      "email": "string - البريد الإلكتروني",
      "role": "string - الدور",
      "createdAt": "Date - تاريخ الإنشاء",
      "updatedAt": "Date - تاريخ آخر تحديث"
    }
  ]
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/admins \
  -H "Authorization: Bearer YOUR_SUPER_ADMIN_TOKEN"
```

---

### 5. Update Admin

**URL:** `PUT /api/v1/admins/:id`  
**Description:** تحديث معلومات أدمن  
**Authentication:** مطلوب (JWT Token)  
**Authorization:** SUPER_ADMIN فقط

#### Path Parameters:

```
id: string (required) - معرف الأدمن (ObjectId)
```

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Request Body:

```json
{
  "name": "string (optional) - اسم الأدمن",
  "email": "string (optional) - البريد الإلكتروني",
  "password": "string (optional) - كلمة المرور الجديدة (8 أحرف على الأقل)",
  "role": "string (optional) - الدور (SUPER_ADMIN, ADMIN, EDITOR)"
}
```

**Validation Rules:**

- جميع الحقول اختيارية
- `password` إذا تم إرساله يجب أن يكون 8 أحرف على الأقل
- `role` يجب أن يكون أحد القيم: `SUPER_ADMIN`, `ADMIN`, `EDITOR`

#### Response:

**Success (200):**

```json
{
  "status": "success",
  "message": "Admin updated successfully",
  "data": {
    "id": "ObjectId - معرف الأدمن",
    "name": "string - اسم الأدمن المحدث",
    "email": "string - البريد الإلكتروني المحدث",
    "role": "string - الدور المحدث"
  }
}
```

#### Test Examples:

**Example 1 - Update Name:**

```bash
curl -X PUT http://localhost:3000/api/v1/admins/64a1b2c3d4e5f6789012345 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_SUPER_ADMIN_TOKEN" \
  -d '{
    "name": "Ahmed Ali Mohamed"
  }'
```

**Example 2 - Update Role:**

```json
{
  "role": "SUPER_ADMIN"
}
```

**Example 3 - Update Password:**

```json
{
  "password": "NewSecurePassword2024!"
}
```

---

### 6. Delete Admin

**URL:** `DELETE /api/v1/admins/:id`  
**Description:** حذف أدمن  
**Authentication:** مطلوب (JWT Token)  
**Authorization:** SUPER_ADMIN فقط

#### Path Parameters:

```
id: string (required) - معرف الأدمن (ObjectId)
```

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Response:

**Success (200):**

```json
{
  "status": "success",
  "message": "Admin deleted successfully",
  "data": {
    "id": "ObjectId - معرف الأدمن المحذوف",
    "email": "string - البريد الإلكتروني للأدمن المحذوف"
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X DELETE http://localhost:3000/api/v1/admins/64a1b2c3d4e5f6789012345 \
  -H "Authorization: Bearer YOUR_SUPER_ADMIN_TOKEN"
```

---

## Protected Routes

بعد تطبيق نظام المصادقة، جميع عمليات الإنشاء والتعديل والحذف على الـ APIs التالية أصبحت تتطلب مصادقة:

### المحمية بالكامل (Create, Update, Delete):

- **Projects API**: `POST`, `PUT`, `DELETE`, `PATCH` على `/api/v1/projects`
- **Services API**: `POST`, `PUT`, `DELETE`, `PATCH` على `/api/v1/services`
- **Clients API**: `POST`, `PUT`, `DELETE`, `PATCH` على `/api/v1/clients`
- **Features API**: `POST`, `PUT`, `DELETE`, `PATCH` على `/api/v1/features`
- **Testimonials API**: `POST`, `PUT`, `DELETE` على `/api/v1/testimonials`
- **Team Members API**: `POST`, `PUT`, `DELETE`, `PATCH` على `/api/v1/team-members`
- **Technologies API**: `POST`, `PUT`, `DELETE` على `/api/v1/technologies`

### المحمية جزئياً:

- **Contact Requests API**: `PUT`, `DELETE` على `/api/v1/contact-requests`
  - `POST` تبقى عامة (لإرسال طلبات الاتصال من الموقع)
  - `GET` تبقى عامة

### العامة بالكامل:

جميع عمليات `GET` على جميع الـ APIs تبقى عامة ومتاحة بدون مصادقة

---

## Authentication Flow

### 1. الحصول على Token:

```bash
POST /api/v1/admins/login
{
  "email": "admin@axuraa.com",
  "password": "SecurePassword123!"
}
```

**Response:**

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 2. استخدام Token في الطلبات:

```bash
GET /api/v1/admins/profile
Headers:
  Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 3. Token Expiration:

- الـ Token صالح لمدة محددة (يتم ضبطها من `JWT_EXPIRES_IN` في `.env`)
- القيمة الافتراضية: 7 أيام
- بعد انتهاء صلاحية الـ Token، يجب تسجيل الدخول مرة أخرى

---

## Security Features

### Password Security:

- كلمات المرور محفوظة بـ bcrypt hashing (10 rounds)
- كلمات المرور لا تظهر أبداً في الـ responses
- يتم استبعاد كلمة المرور من الـ queries افتراضياً (`select: false`)

### JWT Security:

- الـ Tokens موقعة بـ `JWT_SECRET` من الـ environment variables
- وقت انتهاء الصلاحية قابل للتعديل
- يتم التحقق من الـ Token في كل طلب محمي
- الـ Tokens غير الصالحة أو المنتهية تُرجع خطأ 403

### Role-Based Access Control:

- ثلاث أدوار: SUPER_ADMIN, ADMIN, EDITOR
- SUPER_ADMIN يمكنه إدارة جميع الأدمنز
- Middleware للتحقق من الأدوار لكل endpoint

---

## Validation Schemas

### Login Schema:

```typescript
{
  email: string (required) - Email format
  password: string (required)
}
```

### Create Admin Schema:

```typescript
{
  name: string (required)
  email: string (required) - Email format, unique
  password: string (required) - Minimum 8 characters
  role: string (required) - Valid values: 'SUPER_ADMIN', 'ADMIN', 'EDITOR'
}
```

### Update Admin Schema:

```typescript
{
  name?: string (optional)
  email?: string (optional) - Email format
  password?: string (optional) - Minimum 8 characters
  role?: string (optional) - Valid values: 'SUPER_ADMIN', 'ADMIN', 'EDITOR'
}
```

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

**أمثلة:**

- بيانات تسجيل الدخول غير صحيحة
- بيانات غير صالحة (validation error)
- بريد إلكتروني مكرر

### 401 Unauthorized:

```json
{
  "statusCode": 401,
  "message": "Access denied. No token provided."
}
```

**السبب:** لا يوجد Token في الـ header

### 403 Forbidden:

```json
{
  "statusCode": 403,
  "message": "Invalid token" // or "Token expired" or "Access denied. Insufficient permissions."
}
```

**الأسباب:**

- Token غير صالح
- Token منتهي الصلاحية
- الدور غير كافي للوصول لهذا الـ endpoint

### 404 Not Found:

```json
{
  "statusCode": 404,
  "message": "Admin not found"
}
```

### 500 Internal Server Error:

```json
{
  "status": "error",
  "message": "string - رسالة الخطأ"
}
```

---

# Team Member API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Team Member API.

**ملاحظة:** بعد تطبيق نظام المصادقة، جميع عمليات الإنشاء والتعديل والحذف تتطلب JWT Token.  
عمليات القراءة (GET) متاحة بدون مصادقة.

### APIs List

| #   | Method | Endpoint                         | Description                  | Authentication  |
| --- | ------ | -------------------------------- | ---------------------------- | --------------- |
| 1   | POST   | `/api/v1/team-members`           | إنشاء عضو فريق جديد          | **مطلوب (JWT)** |
| 2   | GET    | `/api/v1/team-members`           | الحصول على جميع أعضاء الفريق | غير مطلوب       |
| 3   | GET    | `/api/v1/team-members/:id`       | الحصول على عضو فريق محدد     | غير مطلوب       |
| 4   | PUT    | `/api/v1/team-members/:id`       | تحديث عضو فريق               | **مطلوب (JWT)** |
| 5   | DELETE | `/api/v1/team-members/:id`       | حذف عضو فريق                 | **مطلوب (JWT)** |
| 6   | PATCH  | `/api/v1/team-members/:id/image` | تحديث صورة عضو الفريق        | **مطلوب (JWT)** |

---

## API Endpoints

### 1. Create Team Member

**URL:** `POST /api/v1/team-members`  
**Description:** إنشاء عضو فريق جديد  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Request Body:

```json
{
  "name": "string (required) - اسم عضو الفريق",
  "email": "string (optional) - البريد الإلكتروني (صيغة صحيحة)",
  "phone_number": "string (optional) - رقم الهاتف (صيغة دولية)",
  "role_id": "string (required) - معرف الدور (ObjectId)",
  "bio": "string (optional) - السيرة الذاتية",
  "image_url": "string (optional) - رابط الصورة (URI)",
  "status": "string (optional, default: 'active') - الحالة (active أو inactive)",
  "technologies_used": [
    "string (optional, default: []) - معرفات التقنيات المستخدمة (ObjectId)"
  ],
  "start_at": "string (optional) - تاريخ البدء (ISO Date)"
}
```

**Validation Rules:**

- يجب أن يحتوي على `email` أو `phone_number` (واحد على الأقل)

#### Response:

```json
{
  "status": "success",
  "message": "string - رسالة النجاح",
  "data": {
    "teamMember": {
      "_id": "ObjectId - معرف عضو الفريق",
      "name": "string - الاسم",
      "email": "string - البريد الإلكتروني",
      "phone_number": "string - رقم الهاتف",
      "role_id": "ObjectId - معرف الدور",
      "bio": "string - السيرة الذاتية",
      "image_url": "string - رابط الصورة",
      "status": "string - الحالة",
      "technologies_used": ["ObjectId - التقنيات"],
      "start_at": "Date - تاريخ البدء"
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
  "role_id": "64a1b2c3d4e5f6789012345",
  "bio": "مطور Full Stack بخبرة 5 سنوات",
  "image_url": "https://example.com/ahmed.jpg",
  "status": "active",
  "technologies_used": ["64a1b2c3d4e5f6789012346"],
  "start_at": "2024-01-15T00:00:00.000Z"
}
```

**Example 2:**

```json
{
  "name": "سارة أحمد",
  "phone_number": "+201234567890",
  "role_id": "64a1b2c3d4e5f6789012347",
  "status": "active"
}
```

---

### 2. Get All Team Members

**URL:** `GET /api/v1/team-members`  
**Description:** الحصول على جميع أعضاء الفريق

#### Response:

```json
{
  "status": "success",
  "data": {
    "teamMembers": [
      {
        "_id": "ObjectId - معرف عضو الفريق",
        "name": "string - الاسم",
        "email": "string - البريد الإلكتروني",
        "phone_number": "string - رقم الهاتف",
        "role_id": "ObjectId - معرف الدور",
        "bio": "string - السيرة الذاتية",
        "image_url": "string - رابط الصورة",
        "status": "string - الحالة",
        "technologies_used": ["ObjectId - التقنيات"],
        "start_at": "Date - تاريخ البدء"
      }
    ]
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/team-members
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/team-members?lang=ar"
```

---

### 3. Get Team Member By ID

**URL:** `GET /api/v1/team-members/:id`  
**Description:** الحصول على عضو فريق محدد

#### Path Parameters:

```
id: string (required) - معرف عضو الفريق (ObjectId)
```

#### Response:

```json
{
  "status": "success",
  "data": {
    "teamMember": {
      "_id": "ObjectId - معرف عضو الفريق",
      "name": "string - الاسم",
      "email": "string - البريد الإلكتروني",
      "phone_number": "string - رقم الهاتف",
      "role_id": "ObjectId - معرف الدور",
      "bio": "string - السيرة الذاتية",
      "image_url": "string - رابط الصورة",
      "status": "string - الحالة",
      "technologies_used": ["ObjectId - التقنيات"],
      "start_at": "Date - تاريخ البدء"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X GET http://localhost:3000/api/v1/team-members/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X GET "http://localhost:3000/api/v1/team-members/64a1b2c3d4e5f6789012345?lang=en"
```

---

### 4. Update Team Member

**URL:** `PUT /api/v1/team-members/:id`  
**Description:** تحديث عضو فريق  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

#### Path Parameters:

```
id: string (required) - معرف عضو الفريق (ObjectId)
```

#### Request Body:

```json
{
  "name": "string (optional) - اسم عضو الفريق",
  "email": "string (optional) - البريد الإلكتروني (صيغة صحيحة)",
  "phone_number": "string (optional) - رقم الهاتف (صيغة دولية)",
  "role_id": "string (optional) - معرف الدور (ObjectId)",
  "bio": "string (optional) - السيرة الذاتية",
  "image_url": "string (optional) - رابط الصورة (URI)",
  "status": "string (optional) - الحالة (active أو inactive)",
  "technologies_used": [
    "string (optional) - معرفات التقنيات المستخدمة (ObjectId)"
  ],
  "start_at": "string (optional) - تاريخ البدء (ISO Date)"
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
    "teamMember": {
      "_id": "ObjectId - معرف عضو الفريق",
      "name": "string - الاسم",
      "email": "string - البريد الإلكتروني",
      "phone_number": "string - رقم الهاتف",
      "role_id": "ObjectId - معرف الدور",
      "bio": "string - السيرة الذاتية",
      "image_url": "string - رابط الصورة",
      "status": "string - الحالة",
      "technologies_used": ["ObjectId - التقنيات"],
      "start_at": "Date - تاريخ البدء"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```json
{
  "name": "أحمد محمد علي",
  "bio": "سيرة ذاتية محدثة",
  "status": "inactive"
}
```

**Example 2:**

```json
{
  "role_id": "64a1b2c3d4e5f6789012348",
  "technologies_used": ["64a1b2c3d4e5f6789012349", "64a1b2c3d4e5f6789012350"],
  "image_url": "https://example.com/new-image.jpg"
}
```

---

### 5. Delete Team Member

**URL:** `DELETE /api/v1/team-members/:id`  
**Description:** حذف عضو فريق  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف عضو الفريق (ObjectId)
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
curl -X DELETE http://localhost:3000/api/v1/team-members/64a1b2c3d4e5f6789012345
```

**Example 2:**

```bash
curl -X DELETE "http://localhost:3000/api/v1/team-members/64a1b2c3d4e5f6789012345?lang=ar"
```

---

### 6. Update Team Member Image

**URL:** `PATCH /api/v1/team-members/:id/image`  
**Description:** تحديث صورة عضو الفريق  
**Authentication:** مطلوب (JWT Token)

#### Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

#### Path Parameters:

```
id: string (required) - معرف عضو الفريق (ObjectId)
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
    "teamMember": {
      "_id": "ObjectId - معرف عضو الفريق",
      "image_url": "string - رابط الصورة المحدثة"
    }
  }
}
```

#### Test Examples:

**Example 1:**

```bash
curl -X PATCH -F "image=@member-photo.jpg" http://localhost:3000/api/v1/team-members/64a1b2c3d4e5f6789012345/image
```

**Example 2:**

```bash
curl -X PATCH -F "image=@profile.png" "http://localhost:3000/api/v1/team-members/64a1b2c3d4e5f6789012345/image"
```

---

## Validation Schema

### Create Team Member Schema:

```typescript
{
  name: string (required),
  email: string (optional) - Email format,
  phone_number: string (optional) - International phone format,
  role_id: ObjectId (required) - Role ID,
  bio: string (optional),
  image_url: URI (optional),
  status: string (optional, default: 'active') - Valid values: 'active', 'inactive',
  technologies_used: array of ObjectIds (optional, default: []),
  start_at: ISO Date (optional)
}
Validation Rules:
- Must have either 'email' OR 'phone_number'
```

### Update Team Member Schema:

```typescript
{
  name: string (optional),
  email: string (optional) - Email format,
  phone_number: string (optional) - International phone format,
  role_id: ObjectId (optional) - Role ID,
  bio: string (optional),
  image_url: URI (optional),
  status: string (optional) - Valid values: 'active', 'inactive',
  technologies_used: array of ObjectIds (optional),
  start_at: ISO Date (optional)
}
Validation Rules:
- Must have at least one field
```

---

## Data Types Reference

- **name**: string (required) - اسم عضو الفريق
- **email**: string (optional) - البريد الإلكتروني بصيغة صحيحة
- **phone_number**: string (optional) - رقم الهاتف بصيغة دولية (مثل: +201234567890)
- **role_id**: ObjectId (required) - معرف الدور المرتبط بعضو الفريق
- **bio**: string (optional) - السيرة الذاتية
- **image_url**: string (optional) - رابط الصورة بصيغة URI
- **status**: string (optional, default: 'active') - الحالة
  - `active`: نشط
  - `inactive`: غير نشط
- **technologies_used**: array of ObjectIds (optional, default: []) - معرفات التقنيات المستخدمة
- **start_at**: ISO Date (optional) - تاريخ البدء
- **\_id**: ObjectId - معرف فريد لعضو الفريق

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

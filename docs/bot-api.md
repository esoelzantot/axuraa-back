# Chatbot API Documentation

## Overview

هذا الملف يحتوي على توثيق شامل لـ Chatbot API. جميع الـ endpoints متاحة بدون الحاجة للمصادقة.
**Authentication:** غير مطلوب

### APIs List

| #   | Method | Endpoint      | Description                                              | Authentication |
| --- | ------ | ------------- | -------------------------------------------------------- | -------------- |
| 1   | POST   | `/api/v1/bot` | إرسال سؤال للشات بوت والحصول على إجابة بناءً على معلومات الشركة وبيانات الموقع | غير مطلوب      |

---

## API Endpoints

### 1. Chatbot Question

**URL:** `POST /api/v1/bot`  
**Description:** إرسال سؤال للشات بوت والحصول على إجابة بناءً على معلومات الشركة وبيانات الموقع

#### Request Body:

```json
{
  "question": "string (required, max 1000) - السؤال المراد طرحه على الشات بوت",
  "history": [
    { "role": "user | assistant", "text": "string - رسائل سابقة (اختياري، 20 كحد أقصى)" }
  ]
}
```

#### Query Parameters (Optional):

```
lang: string (optional) - اللغة (ar أو en) - الافتراضي: en
```

#### Response:

```json
{
  "status": "success",
  "answer": "string - إجابة الشات بوت على السؤال (نص عادي)",
  "suggestions": ["string - أسئلة متابعة مقترحة (3 كحد أقصى)"],
  "link": "contact | solutions | portfolio | about | null - صفحة مقترحة",
  "lang": "string - اللغة المستخدمة (ar أو en)"
}
```

#### Test Examples:

**Example 1:**

```json
{
  "question": "ما هي الخدمات التي تقدمها الشركة؟"
}
```

**Example 2:**

```json
{
  "question": "What technologies do you use?"
}
```

---

## Validation Schema

### Create Bot Schema:

```typescript
{
  question: string(required)
}
```

---

## Data Types Reference

- **question**: string (required) - نص السؤال
- **answer**: string - الإجابة النصية من الشات بوت
- **lang**: string (ar أو en) - اللغة المستخدمة

---

## Error Responses

### 400 Bad Request:

```json
{
  "status": "error",
  "message": "string - رسالة الخطأ"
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

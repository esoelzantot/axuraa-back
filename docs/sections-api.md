# Sections API Documentation

## Overview

This file contains comprehensive documentation for the Sections API (Static Content). All endpoints are available without authentication.
**Authentication:** Not required

### APIs List

| #   | Method | Endpoint                         | Description             | Authentication |
| --- | ------ | -------------------------------- | ----------------------- | -------------- |
| 1   | GET    | `/api/v1/site/home/partners`     | Get Home Partners       | Not required   |
| 2   | GET    | `/api/v1/site/contact`           | Get Contact Information | Not required   |
| 3   | GET    | `/api/v1/site/home/track-record` | Get Home Track Record   | Not required   |
| 4   | GET    | `/api/v1/site/about/history`     | Get About History       | Not required   |

---

## API Endpoints

### 1. Get Home Partners

**URL:** `GET /api/v1/site/home/partners`
**Description:** Retrieve the list of partners displayed on the home page.

#### Response:

```json
{
  "title": "Our Partners",
  "partners": [
    {
      "id": "number - Partner ID",
      "name": "string - Partner Name",
      "logo": "string - Logo URL or path",
      "website": "string - Website URL"
    }
  ]
}
```

#### Test Example:

```bash
curl -X GET http://localhost:3000/api/v1/site/home/partners
```

---

### 2. Get Contact Information

**URL:** `GET /api/v1/site/contact`
**Description:** Retrieve contact page information including contact boxes and social links.

#### Response:

```json
{
  "title": "Contact Us",
  "emails": [
    {
      "name": "string - Name (e.g. info, support)",
      "email": "string - Email Address",
      "description": "string - Description",
      "icon": "string - Icon Name"
    }
  ],
  "phone": "string - Phone Number",
  "socialLinks": [
    {
      "name": "string - Platform Name",
      "url": "string - URL"
    }
  ]
}
```

#### Test Example:

```bash
curl -X GET http://localhost:3000/api/v1/site/contact
```

---

### 3. Get Home Track Record

**URL:** `GET /api/v1/site/home/track-record`
**Description:** Retrieve the Proven Track Record data displayed on the home page.

#### Response:

```json
{
  "title": "Proven Track Record",
  "records": [
    {
      "id": "number - ID",
      "label": "string - Label",
      "value": "number - Value",
      "icon": "string - Icon name"
    }
  ]
}
```

#### Test Example:

```bash
curl -X GET http://localhost:3000/api/v1/site/home/track-record
```

---

### 4. Get About History

**URL:** `GET /api/v1/site/about/history`
**Description:** Retrieve the company's timeline history.

#### Response:

```json
{
  "title": "Our Journey",
  "timeline": [
    {
      "year": "string - Year",
      "title": "string - Title",
      "description": "string - Description"
    }
  ]
}
```

#### Test Example:

```bash
curl -X GET http://localhost:3000/api/v1/site/about/history
```

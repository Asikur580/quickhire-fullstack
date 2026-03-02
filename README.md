# QuickHire — Full-Stack Job Board

A complete job board application built with **Next.js 14** (frontend) and **Laravel 10** (backend REST API), using **MySQL** for persistence.

---

## 📁 Project Structure

```
quickhire/
├── quickhire-frontend/     # Next.js 14 app (App Router + TypeScript)
└── quickhire-backend/      # Laravel 10 REST API
```

---

## 🚀 Setup & Installation

### Prerequisites

- **Node.js** 18+
- **PHP** 8.1+
- **Composer** 2+
- **MySQL** 8.0+

### 1. Backend (Laravel)

```bash
cd quickhire-backend

# Install PHP dependencies
composer install

# Copy environment file and configure
cp .env.example .env

# Generate app key
php artisan key:generate

# Edit .env — set your database credentials:
# DB_DATABASE=quickhire
# DB_USERNAME=root
# DB_PASSWORD=

# Run migrations and seeders
php artisan migrate --seed

# Start the server (default: http://localhost:8000)
php artisan serve
```

### 2. Frontend (Next.js)

```bash
cd quickhire-frontend

# Install dependencies
npm install

# Setup environment variables
cp .env.local.example .env.local

# Start dev server (default: http://localhost:3000)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ✨ Key Features

### 🏢 Job Seekers

- **Dynamic Job Feed**: Search jobs with live debounced search and category/type filters.
- **Rich Job Details**: Detailed view with responsibilities, requirements, and related jobs.
- **Easy Application**: Submit applications with resume links and cover notes.

### 🛠️ Admin Dashboard

- **Analytics Overview**: Monitor job counts, featured jobs, and applicant stats.
- **Job Management**: Create, update, toggle visibility, or delete job listings.
- **Applicant Tracking**: View all submitted applications in a centralized list.

### 🔌 Technical Highlights

- **RESTful API**: Clean code architecture using Laravel FormRequests for validation.
- **Stateful Auth**: Secure communication using Laravel Sanctum and CORS.
- **Responsive UI**: Premium design built with Tailwind CSS and Lucide icons.
- **Testing**: Includes a basic PHPUnit testing suite for backend stability.

---

## 🔌 API Endpoints Summary

| Method | Endpoint                  | Description                   |
| ------ | ------------------------- | ----------------------------- |
| GET    | `/api/jobs`               | List jobs with filters        |
| POST   | `/api/applications`       | Public application submission |
| GET    | `/api/admin/jobs`         | Admin job management          |
| GET    | `/api/admin/applications` | Review all applications       |

For full payload details, refer to the source code or the [Walkthrough](file:///C:/Users/Asikur/.gemini/antigravity/brain/25e77ec7-6b7c-4945-bbc3-1fcfcc7b9e28/walkthrough.md).

---

## 🔌 API Endpoints

All endpoints are prefixed with `/api`.

### Public Endpoints

| Method | Endpoint               | Description                                                                |
| ------ | ---------------------- | -------------------------------------------------------------------------- |
| GET    | `/api/jobs`            | List jobs (supports search, category, location, type filters + pagination) |
| GET    | `/api/jobs/featured`   | Get featured jobs (for home page)                                          |
| GET    | `/api/jobs/categories` | Get job count per category                                                 |
| GET    | `/api/jobs/{id}`       | Get single job detail + related jobs                                       |
| POST   | `/api/applications`    | Submit a job application                                                   |

#### Query Parameters for `GET /api/jobs`

| Param      | Type   | Description                              |
| ---------- | ------ | ---------------------------------------- |
| `search`   | string | Search by title, company, or description |
| `category` | string | Filter by category                       |
| `location` | string | Filter by location                       |
| `type`     | string | Filter by job type                       |
| `page`     | int    | Page number (default: 1)                 |
| `per_page` | int    | Results per page (default: 20, max: 100) |

#### `POST /api/applications` Payload

```json
{
  "job_id": 1,
  "name": "Jane Doe",
  "email": "jane@example.com",
  "resume_link": "https://drive.google.com/...",
  "cover_note": "I'm excited to apply because..."
}
```

### Admin Endpoints

> ⚠️ In production, protect these with authentication middleware.

| Method | Endpoint                       | Description                     |
| ------ | ------------------------------ | ------------------------------- |
| GET    | `/api/admin/jobs`              | List all jobs (inc. inactive)   |
| POST   | `/api/admin/jobs`              | Create a new job listing        |
| PUT    | `/api/admin/jobs/{id}`         | Update a job listing            |
| DELETE | `/api/admin/jobs/{id}`         | Delete a job + its applications |
| PATCH  | `/api/admin/jobs/{id}/toggle`  | Toggle job active/inactive      |
| GET    | `/api/admin/applications`      | List all applications           |
| GET    | `/api/admin/applications/{id}` | View single application         |
| DELETE | `/api/admin/applications/{id}` | Delete an application           |

#### `POST /api/admin/jobs` Payload

```json
{
  "title": "Senior React Developer",
  "company": "Stripe",
  "company_color": "#6772E5",
  "location": "San Francisco, US",
  "category": "Engineering",
  "type": "Full Time",
  "salary": "$120k - $160k",
  "description": "Join our team...",
  "responsibilities": ["Build features", "Review code"],
  "requirements": ["5+ years React", "TypeScript"],
  "nice_to_have": ["GraphQL experience"],
  "is_featured": false
}
```

---

## 🗄️ Database Schema

### `job_listings`

| Column             | Type         | Notes                                   |
| ------------------ | ------------ | --------------------------------------- |
| `id`               | bigint PK    |                                         |
| `title`            | varchar(255) | Required                                |
| `company`          | varchar(255) | Required                                |
| `company_color`    | varchar(20)  | Hex color, default `#4F46E5`            |
| `location`         | varchar(255) | Required                                |
| `category`         | varchar(255) | Required, enum validated                |
| `type`             | varchar(255) | Full Time / Part Time / Contract / etc. |
| `salary`           | varchar(100) | Optional                                |
| `description`      | text         | Required, min 50 chars                  |
| `responsibilities` | json         | Array of strings                        |
| `requirements`     | json         | Array of strings                        |
| `nice_to_have`     | json         | Optional array                          |
| `is_featured`      | boolean      | Default false                           |
| `is_active`        | boolean      | Default true                            |
| `created_at`       | timestamp    |                                         |
| `updated_at`       | timestamp    |                                         |

### `applications`

| Column        | Type          | Notes                                        |
| ------------- | ------------- | -------------------------------------------- |
| `id`          | bigint PK     |                                              |
| `job_id`      | bigint FK     | References `job_listings.id`, cascade delete |
| `name`        | varchar(255)  | Required                                     |
| `email`       | varchar(255)  | Required, valid email                        |
| `resume_link` | varchar(2048) | Required, valid URL                          |
| `cover_note`  | text          | Required, min 50 chars                       |
| `created_at`  | timestamp     |                                              |
| `updated_at`  | timestamp     |                                              |

**Unique constraint:** `(job_id, email)` — one application per job per email.

---

## 📦 Frontend Structure

```
quickhire-frontend/
├── app/
│   ├── page.tsx              # Home / Job Listings
│   ├── jobs/[id]/page.tsx    # Job Detail + Apply Form
│   ├── admin/page.tsx        # Admin Dashboard
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── not-found.tsx         # 404 page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx         # Sticky responsive navbar
│   │   └── Footer.tsx         # Footer with newsletter
│   ├── jobs/
│   │   ├── JobCard.tsx        # Grid + list variants
│   │   ├── SearchFilterBar.tsx
│   │   ├── CategoryFilter.tsx
│   │   └── ApplyForm.tsx      # Apply Now form w/ API validation
│   └── ui/
│       └── index.tsx          # Spinner, Skeleton, Toast, Modal, EmptyState
│
├── hooks/
│   └── useJobs.ts             # Data-fetching hooks (useJobs, useJob, useAdminJobs...)
│
├── lib/
│   ├── api.ts                 # API client (all fetch calls)
│   └── utils.ts               # cn, formatDate, color helpers, constants
│
└── types/
    └── index.ts               # TypeScript interfaces
```

---

## 🛠️ Tech Stack

| Layer    | Technology                           |
| -------- | ------------------------------------ |
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling  | Tailwind CSS 3                       |
| Icons    | Lucide React                         |
| Backend  | Laravel 10 (PHP 8.1+)                |
| Database | MySQL 8                              |
| HTTP     | Fetch API (no extra deps)            |

---

## 🔧 Environment Variables

### Backend (`.env`)

```env
APP_NAME=QuickHire
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=quickhire
DB_USERNAME=root
DB_PASSWORD=
FRONTEND_URL=http://localhost:3000
```

### Frontend (`.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

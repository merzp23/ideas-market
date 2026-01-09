# 💡 Ideas Market

> **Transform Ideas into Reality** - A comprehensive innovation management platform for organizations to propose, refine, evaluate, and manage ideas through a structured workflow: **IDEA → POC → PILOT → PRODUCTION**.

[![Laravel](https://img.shields.io/badge/Laravel-11.x-FF2D20?style=flat&logo=laravel)](https://laravel.com)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat&logo=react)](https://reactjs.org)
[![Inertia.js](https://img.shields.io/badge/Inertia.js-2.x-9553E9?style=flat)](https://inertiajs.com)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat&logo=docker)](https://www.docker.com)

---

## � Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Ports & Services](#-ports--services)
- [Installation](#-installation)
- [Usage](#-usage)
- [Development](#-development)
- [Database](#-database)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**Ideas Market** is an enterprise innovation workflow management platform that helps organizations:

- **Accelerate Innovation**: Reduce time from idea to decision by 50%
- **Improve Quality**: Structured sharpening process for idea refinement
- **Increase Transparency**: Role-based visibility for all stakeholders
- **Optimize Resources**: Prioritize high-impact ideas through expert evaluation

### Key Stakeholders

- **👤 Proposer** - Submit and track ideas
- **🔍 Sharpener** - Refine and improve ideas
- **⚖️ Judge** - Evaluate ideas against criteria
- **🎯 Orchestrator** - Assign judges and committees
- **🎯 Steering Committee** - Make GO/KILL/HOLD decisions
- **💻 IT/Outsource Team** - Claim and implement approved ideas
- **👨‍💼 Admin** - System management and configuration

---

## ✨ Features

### 🚀 Core Features

- **Idea Submission** - Rich form-based submission with auto-save and file attachments
- **Sharpening Workspace** - Collaborative environment to refine ideas
- **Multi-Criteria Evaluation** - Framework for scoring across strategic, feasibility, and growth metrics
- **Decision Making** - Steering committee approval workflow (GO/KILL/HOLD)
- **Marketplace** - Public board for approved ideas that teams can claim
- **Progress Tracking** - Timeline and status tracking throughout the workflow

### 🔐 Role-Based Access Control

Fine-grained permissions with capabilities:
- `can_propose` - Submit new ideas
- `can_sharpen` - Review and refine ideas
- `can_judge` - Evaluate ideas
- `can_orchestrate` - Assign roles and manage workflow
- `can_committee` - Make final decisions
- `is_admin` - System administration

---

## 🛠️ Tech Stack

### Backend
- **Framework**: Laravel 11
- **Language**: PHP 8.2
- **Database**: MySQL 8.0
- **Authentication**: Laravel Sanctum
- **API Bridge**: Inertia.js

### Frontend
- **Library**: React 18
- **Routing**: Inertia.js (SPA without REST API)
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **UI Components**: Headless UI 2.0

### Infrastructure
- **Containerization**: Docker Compose
- **Web Server**: Nginx (Alpine)
- **Process Manager**: PHP-FPM 8.2
- **Dev Server**: Vite HMR (Hot Module Replacement)

---

## 📁 Project Structure

```
ideas-market/
├── app/                        # Laravel application core
│   ├── Http/
│   │   ├── Controllers/        # Business logic controllers
│   │   │   ├── IdeaController.php
│   │   │   ├── SharpeningController.php
│   │   │   ├── OrchestratorController.php
│   │   │   ├── EvaluationController.php
│   │   │   ├── CommitteeController.php
│   │   │   ├── MarketplaceController.php
│   │   │   └── Admin/
│   │   ├── Middleware/         # Request middleware
│   │   └── Requests/           # Form request validation
│   └── Models/                 # Eloquent ORM models
│       ├── User.php
│       ├── Idea.php
│       ├── Comment.php
│       ├── Evaluation.php
│       ├── JudgeAssignment.php
│       ├── CommitteeAssignment.php
│       ├── Attachment.php
│       └── ActivityLog.php
│
├── database/                   # Database files
│   ├── migrations/             # Schema migrations
│   └── seeders/                # Data seeders
│
├── resources/                  # Frontend resources
│   ├── js/
│   │   ├── Pages/              # Inertia.js React pages
│   │   │   ├── Ideas/          # Idea management
│   │   │   ├── Sharpening/     # Idea refinement
│   │   │   ├── Orchestrator/   # Assignment management
│   │   │   ├── Evaluation/     # Scoring interface
│   │   │   ├── Committee/      # Decision making
│   │   │   ├── Marketplace/    # Approved ideas
│   │   │   ├── Admin/          # User management
│   │   │   ├── Auth/           # Authentication
│   │   │   ├── Dashboard.jsx
│   │   │   └── Welcome.jsx
│   │   ├── Layouts/            # Page layouts
│   │   │   ├── MainLayout.jsx
│   │   │   ├── AuthenticatedLayout.jsx
│   │   │   └── GuestLayout.jsx
│   │   ├── Components/         # Reusable components
│   │   └── app.jsx             # React entry point
│   ├── css/                    # Stylesheets
│   └── views/                  # Blade templates
│
├── routes/                     # Application routes
│   ├── web.php                 # Web routes
│   └── auth.php                # Auth routes
│
├── docker/                     # Docker configuration
│   ├── nginx/                  # Nginx config files
│   │   └── default.conf
│   └── php/                    # PHP container config
│       ├── Dockerfile
│       └── local.ini
│
├── public/                     # Public web root
│   ├── build/                  # Compiled assets (gitignored)
│   └── storage/                # Public storage symlink
│
├── storage/                    # Application storage
│   ├── app/                    # File uploads
│   ├── framework/              # Framework files
│   └── logs/                   # Application logs
│
├── .env.example                # Environment template
├── docker-compose.yml          # Docker services config
├── vite.config.js              # Vite build config
├── tailwind.config.js          # Tailwind CSS config
└── package.json                # NPM dependencies
```

---

## 🌐 Ports & Services

Docker Compose manages 4 services:

| Service | Technology | Port(s) | Purpose |
|---------|-----------|---------|---------|
| **nginx** | Nginx Alpine | `8000:80` | Reverse proxy and static file serving |
| **app** | PHP 8.2-FPM | `9000` (internal) | Laravel application |
| **db** | MySQL 8.0 | `3306:3306` | Database server |
| **node** | Node 20 Alpine | `5173:5173` | Vite dev server for HMR |

### Access Points

- **Application**: http://localhost:8000
- **Vite Dev Server**: http://localhost:5173
- **MySQL Database**: `localhost:3306`
  - Database: `ideas_market`
  - Username: `laravel`
  - Password: `password`

---

## 🚀 Installation

### Prerequisites

- **Docker** (20.10+)
- **Docker Compose** (2.0+)
- **Git** (optional, for cloning)

### Step-by-Step Setup

#### 1. Clone the Repository (or navigate to project)

```bash
git clone <repository-url>
cd ideas-market
```

#### 2. Create Environment File

```bash
cp .env.example .env
```

**Important**: Review and update `.env` values as needed, especially:
- `APP_NAME`
- `APP_URL` (default: `http://localhost:8000`)
- Database credentials (default values work with Docker)

#### 3. Build and Start Docker Containers

```bash
docker compose up -d --build
```

This will:
- Build PHP container with necessary extensions
- Start Nginx, MySQL, and Node services
- Create network and volumes

#### 4. Install PHP Dependencies

```bash
docker compose exec app composer install
```

#### 5. Generate Application Key

```bash
docker compose exec app php artisan key:generate
```

#### 6. Run Database Migrations

```bash
docker compose exec app php artisan migrate
```

Optional: Seed the database with sample data
```bash
docker compose exec app php artisan db:seed
```

#### 7. Create Storage Symlink

```bash
docker compose exec app php artisan storage:link
```

#### 8. Build Frontend Assets

```bash
# Development build
docker compose run --rm node npm install
docker compose run --rm node npm run build

# OR start dev server with HMR (recommended for development)
docker compose up node
```

#### 9. Access the Application

Open your browser and navigate to:
- **http://localhost:8000** - Main application
- **http://localhost:8000/login** - Login page

---

## 💻 Usage

### Default Login

After seeding, you can log in with:
- **Email**: `admin@example.com`
- **Password**: `password`

*(Check your seeders for actual credentials)*

### Basic Workflow

1. **Submit Idea** → Navigate to `/ideas/create`
2. **Sharpening** → Assigned sharpener refines at `/sharpening/inbox`
3. **Evaluation** → Orchestrator assigns judges at `/orchestrator`
4. **Decision** → Committee reviews at `/committee`
5. **Marketplace** → Approved ideas appear at `/marketplace`

---

## 🔧 Development

### Common Commands

```bash
# View all container logs
docker compose logs -f

# View specific service logs
docker compose logs -f app
docker compose logs -f nginx

# Restart a service
docker compose restart app
docker compose restart nginx

# Stop all services
docker compose down

# Stop and remove volumes (⚠️ deletes database)
docker compose down -v

# Execute Artisan commands
docker compose exec app php artisan <command>

# Examples:
docker compose exec app php artisan migrate:fresh --seed
docker compose exec app php artisan route:list
docker compose exec app php artisan tinker
```

### Frontend Development

```bash
# Install dependencies
docker compose run --rm node npm install

# Development build (watch mode)
docker compose up node

# Production build
docker compose run --rm node npm run build
```

### Database Access

```bash
# Via Docker
docker compose exec db mysql -u laravel -p ideas_market
# Password: password

# Via MySQL client on host
mysql -h 127.0.0.1 -P 3306 -u laravel -p ideas_market
```

### Code Quality

```bash
# Run PHP linter
docker compose exec app ./vendor/bin/pint

# Run tests
docker compose exec app php artisan test
```

---

## 🗄️ Database

### Schema Overview

```mermaid
erDiagram
    users ||--o{ ideas : "proposes"
    users ||--o{ comments : "writes"
    users ||--o{ evaluations : "submits"
    ideas ||--o{ comments : "has"
    ideas ||--o{ evaluations : "receives"
    ideas ||--o{ attachments : "has"
```

### Key Tables

- **users** - User accounts and permissions
- **ideas** - Core idea records with status tracking
- **comments** - Discussion and feedback
- **evaluations** - Judge scores and comments
- **attachments** - File uploads
- **judge_assignments** - Judge-to-idea mappings
- **committee_assignments** - Committee-to-idea mappings
- **activity_logs** - Audit trail

### Idea Status Flow

```
draft → submitted → sharpening → ready_for_evaluation → 
evaluating → committee_review → approved/rejected/on_hold → 
marketplace → claimed → poc_in_progress → completed
```

---

## 🐛 Troubleshooting

### Common Issues

#### Port Already in Use

```bash
# Check what's using port 8000
sudo lsof -i :8000

# Change port in docker-compose.yml
# nginx → ports: "8080:80"
```

#### Permission Errors

```bash
# Fix storage permissions
docker compose exec app chmod -R 775 storage bootstrap/cache
docker compose exec app chown -R www-data:www-data storage bootstrap/cache
```

#### Vite Not Hot Reloading

1. Ensure `node` service is running: `docker compose up node`
2. Check `vite.config.js` HMR settings
3. Verify browser can access `http://localhost:5173`

#### Database Connection Failed

```bash
# Check if database container is running
docker compose ps

# Restart database
docker compose restart db

# Verify .env has correct DB_HOST=db (not localhost)
```

#### Assets Not Loading

```bash
# Rebuild assets
docker compose run --rm node npm run build

# Clear Laravel cache
docker compose exec app php artisan cache:clear
docker compose exec app php artisan config:clear
docker compose exec app php artisan view:clear
```

### Clean Restart

```bash
# Nuclear option: complete rebuild
docker compose down -v
docker compose up -d --build
docker compose exec app composer install
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate:fresh --seed
docker compose exec app php artisan storage:link
docker compose run --rm node npm install
docker compose run --rm node npm run build
```

---

## � Environment Variables

Key variables in `.env`:

```bash
# Application
APP_NAME="Ideas Market"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

# Database (use these defaults for Docker)
DB_CONNECTION=mysql
DB_HOST=db                    # Docker service name
DB_PORT=3306
DB_DATABASE=ideas_market
DB_USERNAME=laravel
DB_PASSWORD=password

# Session
SESSION_DRIVER=file
SESSION_LIFETIME=120

# Queue (for background jobs)
QUEUE_CONNECTION=database

# Mail (configure for production)
MAIL_MAILER=log
MAIL_FROM_ADDRESS="hello@example.com"
MAIL_FROM_NAME="${APP_NAME}"
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## � License

This project is licensed under the **MIT License**.

---

## 📞 Support

For detailed technical documentation, see [tailieu.md](./tailieu.md) (Vietnamese).

---

**Built with ❤️ using Laravel, React, and Inertia.js**

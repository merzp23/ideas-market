# Tài Liệu Kỹ Thuật - Ideas Market

---

## 1. Giới thiệu & Mục tiêu

### Business Goals

**Ideas Market** là nền tảng quản lý quy trình đổi mới (innovation workflow) giúp tổ chức đề xuất, mài giũa, đánh giá và quản lý ý tưởng theo quy trình có cấu trúc: **IDEA → POC → PILOT → PRODUCTION** (phạm vi hiện tại: IDEA → POC).

**Mục tiêu kinh doanh:**
- Tăng tốc độ đổi mới: Giảm 50% thời gian từ ý tưởng đến quyết định
- Nâng cao chất lượng ý tưởng: Qua quy trình sharpening có cấu trúc
- Tăng tính minh bạch: Mọi stakeholder đều thấy thông tin phù hợp với vai trò
- Tối ưu hóa tài nguyên: Ưu tiên các ý tưởng có tác động cao

### Tính năng chính

1. **Đề xuất ý tưởng** - Form-based submission với auto-save và file attachments
2. **Sharpening** - Không gian cộng tác để tinh chỉnh ý tưởng
3. **Đánh giá** - Framework chấm điểm đa tiêu chí bởi nhiều judges
4. **Quyết định** - Steering Committee quyết định GO/KILL/HOLD
5. **Marketplace** - Bảng công khai cho ý tưởng được phê duyệt, IT/Outsource team có thể claim
6. **Theo dõi tiến độ** - Timeline và status tracking xuyên suốt quy trình

### Quality Goals

| Quality Goal | Mô tả | Chỉ số đo lường |
|-------------|-------|----------------|
| **Usability** | Submit và track ý tưởng trong < 5 clicks | User satisfaction score > 8/10 |
| **Visibility** | Status và progress rõ ràng cho tất cả stakeholders | 100% ideas có status hiện tại |
| **Efficiency** | Giảm thời gian idea-to-decision | Giảm 50% so với quy trình thủ công |
| **Collaboration** | Tăng chất lượng ý tưởng qua sharpening | 80% ideas được improve sau sharpening |
| **Transparency** | Stakeholders thấy thông tin phù hợp với role | Role-based access 100% |

### Stakeholders

```mermaid
graph TB
    subgraph System["Ideas Market System"]
        Core[Ideas Market Platform]
    end
    
    Proposer[👤 Proposer<br/>Đề xuất ý tưởng mới]
    Sharpener[🔍 Sharpener<br/>Mài giũa và cải thiện ý tưởng]
    Orchestrator[🎯 Orchestrator<br/>Phân công judges và committee]
    Judge[⚖️ Judge<br/>Đánh giá ý tưởng theo tiêu chí]
    Committee[🎯 Steering Committee<br/>Ra quyết định GO/KILL/HOLD]
    ITTeam[💻 IT/Outsource Team<br/>Nhận ý tưởng từ marketplace]
    Admin[👨‍💼 Admin<br/>Quản trị hệ thống]
    
    Proposer -->|Submit ideas| Core
    Core -->|Notify| Sharpener
    Sharpener -->|Mark ready| Core
    Core -->|Request assignment| Orchestrator
    Orchestrator -->|Assign| Judge
    Judge -->|Submit scores| Core
    Core -->|Send for decision| Committee
    Committee -->|Decide| Core
    Core -->|Publish to market| ITTeam
    Admin -->|Manage| Core
    
    style Core fill:#1168bd,color:#fff
    style Proposer fill:#4caf50,color:#fff
    style Sharpener fill:#ff9800,color:#fff
    style Orchestrator fill:#9c27b0,color:#fff
    style Judge fill:#2196f3,color:#fff
    style Committee fill:#f44336,color:#fff
    style ITTeam fill:#00bcd4,color:#fff
    style Admin fill:#607d8b,color:#fff
```

#### Chi tiết các vai trò:

1. **Proposer** - Người đề xuất ý tưởng
   - Submit ý tưởng mới
   - Chỉnh sửa draft
   - Theo dõi progress của ý tưởng

2. **Sharpener** - Người mài giũa ý tưởng
   - Review ý tưởng được assign
   - Góp ý cải thiện
   - Đánh dấu "ready for evaluation"

3. **Judge** - Giám khảo đánh giá
   - Chấm điểm theo 3 tiêu chí chính
   - Viết comments cho từng tiêu chí
   - Submit evaluation

4. **Orchestrator** - Người điều phối
   - Assign judges cho ideas
   - Assign committee members
   - Quản lý workflow transitions

5. **Steering Committee** - Ban điều hành
   - Xem xét kết quả đánh giá
   - Ra quyết định GO/KILL/HOLD
   - Viết rationale cho quyết định

6. **IT/Outsource Team** - Đội triển khai
   - Xem ý tưởng trên marketplace
   - Claim ý tưởng để triển khai POC
   - Update tiến độ POC

7. **Admin** - Quản trị viên
   - Quản lý users
   - View tất cả ideas (kể cả KILL/HOLD)
   - System configuration

### System Context

```mermaid
graph TB
    subgraph External["External Users"]
        P[Proposer]
        S[Sharpener]
        O[Orchestrator]
        J[Judge]
        C[Committee]
        IT[IT Team]
        A[Admin]
    end
    
    subgraph System["Ideas Market System"]
        App[Ideas Market<br/>Web Application]
    end
    
    subgraph Infrastructure["Infrastructure"]
        DB[(MySQL 8.0<br/>Database)]
        Storage[File Storage<br/>Attachments]
        Email[Email Service<br/>SMTP]
    end
    
    P -->|Submit, Track| App
    S -->|Review, Comment| App
    O -->|Assign roles| App
    J -->|Evaluate| App
    C -->|Decide| App
    IT -->|Claim ideas| App
    A -->|Administrate| App
    
    App -->|Store data| DB
    App -->|Save files| Storage
    App -->|Send notifications| Email
    
    style App fill:#1168bd,color:#fff
    style DB fill:#2e7d32,color:#fff
    style Storage fill:#f57c00,color:#fff
    style Email fill:#999,color:#fff
```

### Feature Overview

```mermaid
mindmap
  root((Ideas Market))
    Idea Management
      Submit Idea
      Edit Draft
      Attach Files
      Track Status
    Sharpening
      Assign Sharpener
      Add Comments
      Collaboration
      Mark Ready
    Evaluation
      Assign Judges
      Score Criteria
        Strategic & Business
        Feasibility & Risk
        Growth & Continuity
      Aggregate Scores
    Decision Making
      Committee Review
      GO Decision
      KILL Decision
      HOLD Decision
    Marketplace
      Browse Ideas
      Filter & Search
      Claim Idea
      Start POC
    Administration
      User Management
      Role Assignment
      System Config
      Analytics
```

---

## 2. Chiến lược Giải pháp (Solution Strategy)

### Tổng quan kiến trúc

Hệ thống sử dụng **Monolithic Architecture** với Laravel backend và React SPA frontend được kết nối qua Inertia.js.

```mermaid
graph LR
    subgraph Client["Client Layer"]
        Browser[Web Browser<br/>React 18 + Inertia.js]
    end
    
    subgraph Server["Server Layer"]
        Nginx[Nginx<br/>Reverse Proxy]
        Laravel[Laravel 11<br/>PHP 8.2]
    end
    
    subgraph Data["Data Layer"]
        MySQL[(MySQL 8.0)]
        Files[File Storage]
    end
    
    Browser <-->|HTTPS| Nginx
    Nginx <-->|PHP-FPM| Laravel
    Laravel <-->|SQL| MySQL
    Laravel <-->|Read/Write| Files
    
    style Browser fill:#61dafb,color:#000
    style Nginx fill:#009639,color:#fff
    style Laravel fill:#ff2d20,color:#fff
    style MySQL fill:#4479a1,color:#fff
    style Files fill:#ffa500,color:#000
```

### Technology Stack

```mermaid
graph TB
    subgraph Frontend["Frontend Layer"]
        React[React 18<br/>Component-based UI]
        Inertia[Inertia.js<br/>SPA Bridge]
        Vite[Vite<br/>Build Tool + HMR]
        TW[Tailwind CSS<br/>Styling]
    end
    
    subgraph Backend["Backend Layer"]
        Laravel[Laravel 11<br/>Framework]
        PHP[PHP 8.2<br/>Runtime]
        Composer[Composer<br/>Dependencies]
    end
    
    subgraph Database["Database Layer"]
        MySQL[MySQL 8.0<br/>Relational DB]
        Migrations[Eloquent Migrations<br/>Schema Management]
    end
    
    subgraph Infrastructure["Infrastructure Layer"]
        Docker[Docker Compose<br/>Containerization]
        NginxInfra[Nginx<br/>Web Server]
    end
    
    React --> Inertia
    Inertia --> Laravel
    Laravel --> PHP
    Laravel --> MySQL
    MySQL --> Migrations
    Docker --> NginxInfra
    Docker --> PHP
    Docker --> MySQL
    
    style React fill:#61dafb,color:#000
    style Laravel fill:#ff2d20,color:#fff
    style MySQL fill:#4479a1,color:#fff
    style Docker fill:#2496ed,color:#fff
```

### Request Flow

```mermaid
sequenceDiagram
    participant Browser
    participant Nginx
    participant PHP-FPM
    participant Laravel
    participant MySQL
    
    Browser->>Nginx: HTTP Request<br/>(e.g., GET /ideas)
    Nginx->>PHP-FPM: Forward via FastCGI
    PHP-FPM->>Laravel: Execute PHP code
    Laravel->>Laravel: Route matching
    Laravel->>Laravel: Middleware (auth, etc.)
    Laravel->>Laravel: Controller logic
    Laravel->>MySQL: Query data
    MySQL-->>Laravel: Result set
    Laravel->>Laravel: Prepare Inertia response
    Laravel-->>PHP-FPM: Inertia JSON/HTML
    PHP-FPM-->>Nginx: Response
    Nginx-->>Browser: HTTP Response
    Browser->>Browser: React renders page
```

### Quyết định kiến trúc chính

#### 1. Monolith vs Microservices

**Chọn: Monolithic Architecture**

| Tiêu chí | Monolith | Microservices |
|----------|----------|---------------|
| Complexity | ✅ Thấp - dễ phát triển | ❌ Cao - nhiều services |
| Development Speed | ✅ Nhanh - single codebase | ❌ Chậm hơn - coordination |
| Deployment | ✅ Đơn giản - single deploy | ❌ Phức tạp - multiple deploys |
| Scalability | ⚠️ Vertical scaling | ✅ Horizontal scaling |
| Team Size | ✅ Phù hợp với small team | ❌ Cần nhiều teams |

**Rationale**: Với quy mô hiện tại (< 1000 users, internal tool), monolith đủ đáp ứng và giảm complexity.

#### 2. Inertia.js vs REST API + SPA

**Chọn: Inertia.js**

**Ưu điểm:**
- Không cần viết REST API endpoints
- Server-side routing, client-side rendering
- Shared state management đơn giản
-減少 boilerplate code

**Trade-offs:**
- ❌ Không phù hợp cho mobile apps (cần REST API riêng)
- ❌ Khó share API với external systems
- ✅ Tốc độ phát triển nhanh hơn 30-40%

#### 3. MySQL vs PostgreSQL

**Chọn: MySQL 8.0**

**Rationale:**
- Phổ biến, dễ setup và maintain
- Laravel ecosystem support tốt
- Đủ features cho use case hiện tại
- Team đã quen thuộc

#### 4. Docker Compose vs Direct Installation

**Chọn: Docker Compose**

**Ưu điểm:**
- Environment consistency (dev = prod)
- Onboarding nhanh (< 5 phút)
- Isolate dependencies
- Dễ cleanup và rebuild

---

## 3. Kiến trúc Tĩnh (Building Blocks / Modules)

### C4 Model - Level 1: System Context

Đã trình bày ở Section 1.

### C4 Model - Level 2: Container Diagram

```mermaid
graph TB
    User[User] -->|HTTPS| Browser[Web Browser<br/>React 18 + Inertia.js]
    
    Browser -->|HTTP/HTTPS| Nginx[Nginx Reverse Proxy<br/>Port 8000]
    Nginx -->|PHP-FPM| App[Laravel Application<br/>Laravel 11 + PHP 8.2]
    
    App -->|TCP| DB[(MySQL 8<br/>Port 3306)]
    App -->|File I/O| Storage[File Storage<br/>storage/app/public]
    App -->|SMTP| Email[Email Service]
    
    style Browser fill:#438dd5,color:#fff
    style Nginx fill:#666,color:#fff
    style App fill:#438dd5,color:#fff
    style DB fill:#2e7d32,color:#fff
    style Storage fill:#f57c00,color:#fff
    style Email fill:#999,color:#fff
```

**Container Responsibilities:**

| Container | Technology | Port | Trách nhiệm |
|-----------|-----------|------|------------|
| **Web UI** | React 18 + Inertia.js + Vite | 5173 (dev) | Giao diện người dùng, forms, visualization |
| **Reverse Proxy** | Nginx Alpine | 8000 | Serve static assets, proxy PHP-FPM |
| **Web App** | Laravel 11 (PHP 8.2) | 9000 (PHP-FPM) | Business logic, validation, auth, Inertia responses |
| **Database** | MySQL 8.0 | 3306 | Persistent storage cho ideas, users, evaluations |
| **File Storage** | Laravel Storage | - | Lưu attachments và uploads |
| **Email** | SMTP | 587/465 | Verification emails, notifications |

### C4 Model - Level 3: Component Diagram

#### Frontend Components

```mermaid
graph TB
    subgraph "React + Inertia SPA"
        Entry[app.jsx<br/>Entry Point]
        
        subgraph Pages
            IdeasPages[Ideas/<br/>Index, Create, Edit, Show]
            SharpeningPages[Sharpening/<br/>Inbox, Show]
            OrchestratorPages[Orchestrator/<br/>Index, AssignEvaluators,<br/>AssignCommittee]
            EvaluationPages[Evaluation/<br/>Index, Create]
            CommitteePages[Committee/<br/>Index, Show]
            MarketplacePages[Marketplace/<br/>Index, Show]
            AdminPages[Admin/<br/>Users/Index, Create, Edit]
            AuthPages[Auth/<br/>Login, Register, etc.]
            ProfilePages[Profile/<br/>Edit]
            DashboardPage[Dashboard,<br/>Home, Welcome]
        end
        
        subgraph Layouts
            MainLayout[MainLayout]
            AuthenticatedLayout[AuthenticatedLayout]
            GuestLayout[GuestLayout]
        end
        
        subgraph Components
            FilePreview[FilePreviewModal]
            Modal[Modal, ConfirmationModal]
            Forms[TextInput, SelectInput,<br/>FileUpload, etc.]
            Nav[NavLink, Dropdown,<br/>ResponsiveNavLink]
        end
    end
    
    Entry --> Pages
    Pages --> Layouts
    Pages --> Components
    
    style Entry fill:#61dafb,color:#000
    style Pages fill:#4fc3f7,color:#000
    style Layouts fill:#29b6f6,color:#fff
    style Components fill:#039be5,color:#fff
```

#### Backend Components

```mermaid
graph TB
    subgraph "Laravel Application"
        Routes[Routes<br/>web.php, auth.php]
        
        subgraph Controllers
            IdeaCtrl[IdeaController<br/>CRUD + attachments]
            SharpenCtrl[SharpeningController<br/>Comments + ready state]
            OrchCtrl[OrchestratorController<br/>Assign judges/committee]
            EvalCtrl[EvaluationController<br/>Scores submission]
            CommCtrl[CommitteeController<br/>Approve/Reject decisions]
            MarketCtrl[MarketplaceController<br/>List/Claim ideas]
            AdminCtrl[Admin\\UserController<br/>User management]
            DashCtrl[DashboardController,<br/>HomeController]
            ProfileCtrl[ProfileController]
            AuthCtrl[Auth\\*<br/>Login, Register, etc.]
        end
        
        subgraph Models
            Idea[Idea]
            User[User]
            Comment[Comment]
            Evaluation[Evaluation]
            JudgeAssign[JudgeAssignment]
            CommAssign[CommitteeAssignment]
            Attachment[Attachment]
            ActivityLog[ActivityLog]
        end
        
        subgraph Middleware
            AuthMW[Authenticate]
            VerifyMW[VerifyCSRFToken]
            InertiaM[HandleInertiaRequests]
        end
    end
    
    Routes --> Middleware
    Middleware --> Controllers
    Controllers --> Models
    Models -->|Eloquent ORM| DB[(MySQL)]
    
    style Routes fill:#ff2d20,color:#fff
    style Controllers fill:#f05340,color:#fff
    style Models fill:#de4531,color:#fff
    style Middleware fill:#c93125,color:#fff
```

### Database Schema (ERD)

```mermaid
erDiagram
    users ||--o{ ideas : "proposes"
    users ||--o{ comments : "writes"
    users ||--o{ evaluations : "submits"
    users ||--o{ judge_assignments : "assigned as judge"
    users ||--o{ committee_assignments : "assigned to committee"
    users ||--o{ activity_logs : "performs"
    
    ideas ||--o{ comments : "has"
    ideas ||--o{ evaluations : "receives"
    ideas ||--o{ attachments : "has"
    ideas ||--o{ judge_assignments : "assigned to"
    ideas ||--o{ committee_assignments : "reviewed by"
    ideas ||--o{ activity_logs : "tracked in"
    
    users {
        bigint id PK
        string name
        string email UK
        string password
        boolean can_propose
        boolean can_sharpen
        boolean can_judge
        boolean can_orchestrate
        boolean can_committee
        boolean is_admin
        timestamp email_verified_at
    }
    
    ideas {
        bigint id PK
        bigint user_id FK
        string title
        text why
        text what
        text who
        text how
        text where
        text when
        enum status
        timestamp submitted_at
        timestamp approved_at
        bigint approved_by FK
        text decision_rationale
    }
    
    comments {
        bigint id PK
        bigint idea_id FK
        bigint user_id FK
        text content
        enum type
        timestamp created_at
    }
    
    evaluations {
        bigint id PK
        bigint idea_id FK
        bigint user_id FK
        integer strategic_score
        text strategic_comment
        integer feasibility_score
        text feasibility_comment
        integer growth_score
        text growth_comment
        timestamp submitted_at
    }
    
    attachments {
        bigint id PK
        bigint idea_id FK
        string filename
        string path
        string mime_type
        bigint size
    }
    
    judge_assignments {
        bigint id PK
        bigint idea_id FK
        bigint user_id FK
        bigint assigned_by FK
        timestamp assigned_at
    }
    
    committee_assignments {
        bigint id PK
        bigint idea_id FK
        bigint user_id FK
        bigint assigned_by FK
        timestamp assigned_at
    }
    
    activity_logs {
        bigint id PK
        bigint idea_id FK
        bigint user_id FK
        string action
        text details
        timestamp created_at
    }
```

### Module Dependencies

```mermaid
graph LR
    subgraph Frontend
        Pages[Pages] --> Layouts
        Pages --> Components[Shared Components]
        Layouts --> Components
    end
    
    subgraph Backend
        Routes --> Middleware
        Middleware --> Controllers
        Controllers --> Models
        Controllers --> Requests[Form Requests]
        Models --> Database[(Database)]
    end
    
    Frontend -->|Inertia Requests| Routes
    
    style Frontend fill:#61dafb,color:#000
    style Backend fill:#ff2d20,color:#fff
```

### Directory Structure

```
ideas-market/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── IdeaController.php
│   │   │   ├── SharpeningController.php
│   │   │   ├── OrchestratorController.php
│   │   │   ├── EvaluationController.php
│   │   │   ├── CommitteeController.php
│   │   │   ├── MarketplaceController.php
│   │   │   ├── DashboardController.php
│   │   │   ├── HomeController.php
│   │   │   ├── ProfileController.php
│   │   │   ├── Admin/
│   │   │   │   └── UserController.php
│   │   │   └── Auth/
│   │   ├── Middleware/
│   │   └── Requests/
│   └── Models/
│       ├── User.php
│       ├── Idea.php
│       ├── Comment.php
│       ├── Evaluation.php
│       ├── JudgeAssignment.php
│       ├── CommitteeAssignment.php
│       ├── Attachment.php
│       └── ActivityLog.php
├── database/
│   ├── migrations/
│   └── seeders/
├── resources/
│   ├── js/
│   │   ├── Pages/
│   │   │   ├── Ideas/
│   │   │   ├── Sharpening/
│   │   │   ├── Orchestrator/
│   │   │   ├── Evaluation/
│   │   │   ├── Committee/
│   │   │   ├── Marketplace/
│   │   │   ├── Admin/
│   │   │   ├── Auth/
│   │   │   ├── Profile/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Home.jsx
│   │   │   └── Welcome.jsx
│   │   ├── Layouts/
│   │   ├── Components/
│   │   └── app.jsx
│   └── views/
├── routes/
│   ├── web.php
│   └── auth.php
├── docker/
│   ├── nginx/
│   └── php/
├── public/
├── storage/
└── docker-compose.yml
```

---

## 4. Luồng Chạy (Runtime View / Các Kịch Bản Quan Trọng)

### 4.1. Authentication Flow

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant Laravel
    participant Session
    participant DB

    User->>Browser: Truy cập /login
    Browser->>Laravel: GET /login
    Laravel-->>Browser: Login page (Inertia)
    Browser-->>User: Hiển thị form
    
    User->>Browser: Nhập email + password
    Browser->>Laravel: POST /login
    Laravel->>DB: Kiểm tra credentials
    DB-->>Laravel: User record
    Laravel->>Laravel: Hash password check
    Laravel->>Session: Tạo session
    Session-->>Laravel: Session ID
    Laravel-->>Browser: Redirect /dashboard
    Browser->>Laravel: GET /dashboard
    Laravel->>Session: Verify session
    Laravel-->>Browser: Dashboard page
    Browser-->>User: Hiển thị dashboard
```

### 4.2. Idea Submission Workflow

```mermaid
sequenceDiagram
    actor Proposer
    participant Browser
    participant IdeaController
    participant IdeaModel
    participant DB
    participant Sharpener

    Proposer->>Browser: Click "Submit Idea"
    Browser->>IdeaController: GET /ideas/create
    IdeaController-->>Browser: Create form
    
    Proposer->>Browser: Điền form (auto-save)
    Browser->>IdeaController: POST /ideas (draft)
    IdeaController->>IdeaModel: create(status: 'draft')
    IdeaModel->>DB: INSERT
    DB-->>IdeaModel: idea.id
    IdeaModel-->>IdeaController: Idea object
    IdeaController-->>Browser: Redirect /ideas/{id}/edit
    
    Proposer->>Browser: Upload files
    Browser->>IdeaController: POST /ideas/{id}/attachments
    IdeaController->>DB: INSERT attachments
    
    Proposer->>Browser: Click "Submit for Sharpening"
    Browser->>IdeaController: PATCH /ideas/{id}/submit
    IdeaController->>IdeaModel: update(status: 'submitted')
    IdeaModel->>DB: UPDATE
    IdeaController->>IdeaController: Notify sharpener
    IdeaController-->>Sharpener: Email notification
    IdeaController-->>Browser: Redirect /ideas/{id}
    Browser-->>Proposer: Success message
```

### 4.3. Sharpening Process

```mermaid
sequenceDiagram
    actor Sharpener
    participant Browser
    participant SharpeningController
    participant Comment
    participant Idea
    participant DB
    participant Orchestrator

    Sharpener->>Browser: Truy cập /sharpening/inbox
    Browser->>SharpeningController: GET /sharpening/inbox
    SharpeningController->>DB: Query ideas (status: submitted)
    DB-->>SharpeningController: List of ideas
    SharpeningController-->>Browser: Inbox page
    
    Sharpener->>Browser: Click idea
    Browser->>SharpeningController: GET /sharpening/{ideaId}
    SharpeningController->>DB: Find idea with comments
    DB-->>SharpeningController: Idea + comments
    SharpeningController-->>Browser: Sharpening page
    
    loop Review & Comment
        Sharpener->>Browser: Add comment
        Browser->>SharpeningController: POST /sharpening/{ideaId}/comments
        SharpeningController->>Comment: create()
        Comment->>DB: INSERT
        DB-->>Comment: comment.id
        Comment-->>SharpeningController: Comment object
    end
    
    Sharpener->>Browser: Click "Mark as Ready"
    Browser->>SharpeningController: POST /sharpening/{ideaId}/ready
    SharpeningController->>Idea: update(status: 'ready_for_evaluation')
    Idea->>DB: UPDATE
    SharpeningController->>SharpeningController: Notify orchestrator
    SharpeningController-->>Orchestrator: Email notification
    SharpeningController-->>Browser: Success redirect
```

### 4.4. Evaluation Workflow (Multi-Judge)

```mermaid
sequenceDiagram
    actor Orchestrator
    actor Judge1
    actor Judge2
    participant Browser
    participant OrchestratorCtrl
    participant EvaluationCtrl
    participant DB
    participant Committee

    Orchestrator->>Browser: Truy cập /orchestrator
    Browser->>OrchestratorCtrl: GET /orchestrator
    OrchestratorCtrl->>DB: Query ideas (ready_for_evaluation)
    DB-->>OrchestratorCtrl: Ideas list
    
    Orchestrator->>Browser: Select idea, assign judges
    Browser->>OrchestratorCtrl: POST /orchestrator/assign-evaluators
    OrchestratorCtrl->>DB: INSERT judge_assignments
    OrchestratorCtrl-->>Judge1: Email notification
    OrchestratorCtrl-->>Judge2: Email notification
    
    par Judge 1 evaluates
        Judge1->>Browser: GET /evaluation/{ideaId}
        Browser->>EvaluationCtrl: GET request
        EvaluationCtrl->>DB: Find idea
        EvaluationCtrl-->>Browser: Evaluation form
        Judge1->>Browser: Score + comments
        Browser->>EvaluationCtrl: POST /evaluation
        EvaluationCtrl->>DB: INSERT evaluation (judge1)
    and Judge 2 evaluates
        Judge2->>Browser: GET /evaluation/{ideaId}
        Browser->>EvaluationCtrl: GET request
        EvaluationCtrl-->>Browser: Evaluation form
        Judge2->>Browser: Score + comments
        Browser->>EvaluationCtrl: POST /evaluation
        EvaluationCtrl->>DB: INSERT evaluation (judge2)
    end
    
    EvaluationCtrl->>EvaluationCtrl: Check all judges completed
    EvaluationCtrl->>DB: UPDATE idea (status: 'evaluated')
    EvaluationCtrl->>DB: Calculate aggregate scores
    EvaluationCtrl-->>Committee: Email notification (ready for decision)
```

### 4.5. Committee Decision Flow

```mermaid
sequenceDiagram
    actor Committee
    participant Browser
    participant CommitteeCtrl
    participant Idea
    participant DB
    participant Marketplace

    Committee->>Browser: Truy cập /committee
    Browser->>CommitteeCtrl: GET /committee
    CommitteeCtrl->>DB: Query ideas (status: evaluated)<br/>+ assigned to this user
    DB-->>CommitteeCtrl: Ideas with scores
    CommitteeCtrl-->>Browser: Committee dashboard
    
    Committee->>Browser: Click idea
    Browser->>CommitteeCtrl: GET /committee/{ideaId}
    CommitteeCtrl->>DB: Find idea + evaluations
    DB-->>CommitteeCtrl: Idea + aggregate scores
    CommitteeCtrl-->>Browser: Decision page
    
    Committee->>Browser: Review scores + rationale
    Committee->>Browser: Make decision (GO)
    Browser->>CommitteeCtrl: POST /committee/{ideaId}/decide
    Note over CommitteeCtrl: Request payload:<br/>{decision: 'approved',<br/>rationale: '...'}
    
    CommitteeCtrl->>Idea: update(status: 'approved',<br/>approved_by: user_id,<br/>decision_rationale: '...')
    Idea->>DB: UPDATE
    DB-->>Idea: Success
    
    CommitteeCtrl->>CommitteeCtrl: Publish to marketplace
    CommitteeCtrl-->>Marketplace: Make idea visible
    CommitteeCtrl-->>Browser: Redirect + success message
    Browser-->>Committee: "Idea approved and published"
```

### 4.6. Marketplace Claim Flow

```mermaid
sequenceDiagram
    actor ITTeam
    participant Browser
    participant MarketplaceCtrl
    participant Idea
    participant DB

    ITTeam->>Browser: Truy cập /marketplace
    Browser->>MarketplaceCtrl: GET /marketplace
    MarketplaceCtrl->>DB: Query ideas (status: approved)
    DB-->>MarketplaceCtrl: Approved ideas
    MarketplaceCtrl-->>Browser: Marketplace grid
    
    ITTeam->>Browser: Filter & search
    ITTeam->>Browser: Click idea
    Browser->>MarketplaceCtrl: GET /marketplace/{ideaId}
    MarketplaceCtrl->>DB: Find idea details
    DB-->>MarketplaceCtrl: Idea + evaluations
    MarketplaceCtrl-->>Browser: Idea details page
    
    ITTeam->>Browser: Click "Claim Idea"
    Browser->>MarketplaceCtrl: POST /marketplace/{ideaId}/claim
    MarketplaceCtrl->>Idea: update(status: 'in_progress',<br/>claimed_by: user_id,<br/>claimed_at: now())
    Idea->>DB: UPDATE
    DB-->>Idea: Success
    MarketplaceCtrl-->>Browser: Redirect /ideas/{id}
    Browser-->>ITTeam: "Idea claimed - POC started"
```

### 4.7. Idea Status State Machine

```mermaid
stateDiagram-v2
    [*] --> draft: Proposer creates idea
    
    draft --> submitted: Proposer submits
    draft --> [*]: Proposer deletes
    
    submitted --> in_sharpening: Auto-transition
    
    in_sharpening --> ready_for_evaluation: Sharpener marks ready
    in_sharpening --> submitted: Sharpener requests changes
    
    ready_for_evaluation --> in_evaluation: Orchestrator assigns judges
    
    in_evaluation --> evaluated: All judges complete
    
    evaluated --> pending_decision: Auto-transition
    
    pending_decision --> approved: Committee decides GO
    pending_decision --> rejected: Committee decides KILL
    pending_decision --> on_hold: Committee decides HOLD
    
    approved --> in_progress: IT Team claims
    approved --> approved: Waiting to be claimed
    
    in_progress --> completed: POC finished
    
    on_hold --> pending_decision: Committee re-reviews
    on_hold --> rejected: Committee cancels
    
    rejected --> [*]: Archived
    completed --> [*]: Success
    
    note right of approved
        Published to Marketplace
    end note
    
    note right of rejected
        Only visible to
        Admin & Proposer
    end note
```

### 4.8. End-to-End BPMN Process

```mermaid
graph TB
    Start([Proposer starts]) --> CreateIdea[Tạo ý tưởng]
    CreateIdea --> SaveDraft[Lưu draft]
    SaveDraft --> Complete{Hoàn thiện?}
    Complete -->|Chưa| CreateIdea
    Complete -->|Rồi| Submit[Submit for sharpening]
    
    Submit --> NotifySharpener[System: Notify sharpener]
    NotifySharpener --> Review[Sharpener: Review & comment]
    Review --> ReadyQ{Sẵn sàng<br/>đánh giá?}
    ReadyQ -->|Chưa| Review
    ReadyQ -->|Rồi| MarkReady[Mark as ready]
    
    MarkReady --> AssignJudges[Orchestrator:<br/>Assign judges]
    AssignJudges --> Evaluate[Judges: Evaluate idea]
    Evaluate --> AllComplete{Tất cả judges<br/>hoàn thành?}
    AllComplete -->|Chưa| Evaluate
    AllComplete -->|Rồi| Aggregate[System: Aggregate scores]
    
    Aggregate --> CommitteeReview[Committee: Review]
    CommitteeReview --> Decision{Quyết định}
    Decision -->|GO| Approve[Approve & publish]
    Decision -->|KILL| Reject[Reject]
    Decision -->|HOLD| Hold[Hold]
    
    Approve --> Market[Đăng lên Marketplace]
    Market --> Claim{IT Team<br/>claim?}
    Claim -->|Chưa| Market
    Claim -->|Rồi| POC[Bắt đầu POC]
    
    Reject --> Archive1[Lưu trữ]
    Hold --> Archive2[Tạm hoãn]
    
    POC --> EndSuccess([Hoàn thành])
    Archive1 --> EndKill([Kết thúc - KILL])
    Archive2 --> EndHold([Tạm hoãn])
    
    style Start fill:#4caf50,color:#fff
    style Submit fill:#ff9800,color:#fff
    style Approve fill:#2196f3,color:#fff
    style Reject fill:#f44336,color:#fff
    style Market fill:#00bcd4,color:#fff
    style EndSuccess fill:#4caf50,color:#fff
```

---

## 5. Triển khai & Môi trường (Deployment View)

### 5.1. Development Environment (Docker Compose)

```mermaid
graph TB
    subgraph "Docker Host"
        subgraph "ideas-market-network (Bridge)"
            Node[Node Container<br/>node:20-alpine<br/>Port 5173]
            Nginx[Nginx Container<br/>nginx:alpine<br/>Port 8000]
            App[App Container<br/>PHP 8.2-FPM<br/>Internal: 9000]
            DB[MySQL Container<br/>mysql:8.0<br/>Port 3306]
        end
        
        Volumes[(Docker Volumes<br/>dbdata)]
        HostFiles[Host Files<br/>/home/../ideas-market]
    end
    
    Developer[Developer]
    
    Developer -->|http://localhost:8000| Nginx
    Developer -->|http://localhost:5173| Node
    Developer -->|mysql://localhost:3306| DB
    
    Nginx -->|PHP-FPM| App
    Node -.->|HMR WebSocket| Developer
    
    DB --> Volumes
    App -.->|Mount| HostFiles
    Nginx -.->|Mount| HostFiles
    Node -.->|Mount| HostFiles
    
    style Developer fill:#4caf50,color:#fff
    style Nginx fill:#009639,color:#fff
    style App fill:#777bb4,color:#fff
    style DB fill:#4479a1,color:#fff
    style Node fill:#68a063,color:#fff
```

**Container Configuration:**

| Container | Image | Port Mapping | Volume Mounts | Restart Policy |
|-----------|-------|--------------|---------------|----------------|
| **nginx** | nginx:alpine | 8000:80 | ./:/var/www<br/>./docker/nginx:/etc/nginx/conf.d | no |
| **app** | Custom (PHP 8.2-FPM) | - | ./:/var/www<br/>./docker/php/local.ini | no |
| **db** | mysql:8.0 | 3306:3306 | dbdata:/var/lib/mysql | no |
| **node** | node:20-alpine | 5173:5173 | ./:/var/www | no |

### 5.2. Network Communication

```mermaid
graph LR
    subgraph External
        Browser[Web Browser]
    end
    
    subgraph Docker["Docker Network: ideas-market-network"]
        Nginx[nginx:8000]
        Node[node:5173]
        App[app:9000]
        DB[db:3306]
    end
    
    Browser -->|:8000/HTTP| Nginx
    Browser -.->|:5173/WebSocket| Node
    
    Nginx -->|FastCGI :9000| App
    App -->|MySQL :3306| DB
    Node -.->|File Watch| App
    
    style Browser fill:#61dafb,color:#000
    style Nginx fill:#009639,color:#fff
    style App fill:#777bb4,color:#fff
    style DB fill:#4479a1,color:#fff
    style Node fill:#68a063,color:#fff
```

### 5.3. Production Deployment Recommendation

```mermaid
graph TB
    Internet((Internet))
    
    subgraph "Production Environment"
        LB[Load Balancer<br/>Nginx/HAProxy]
        
        subgraph "Application Tier"
            App1[App Server 1<br/>Laravel + PHP-FPM]
            App2[App Server 2<br/>Laravel + PHP-FPM]
            App3[App Server 3<br/>Laravel + PHP-FPM]
        end
        
        subgraph "Data Tier"
            DBMaster[(MySQL Master)]
            DBSlave[(MySQL Replica)]
        end
        
        subgraph "Storage Tier"
            S3[Cloud Storage<br/>S3/MinIO]
        end
        
        Cache[(Redis Cache)]
    end
    
    Internet --> LB
    LB --> App1
    LB --> App2
    LB --> App3
    
    App1 --> DBMaster
    App2 --> DBMaster
    App3 --> DBMaster
    
    DBMaster -.->|Replication| DBSlave
    
    App1 --> Cache
    App2 --> Cache
    App3 --> Cache
    
    App1 --> S3
    App2 --> S3
    App3 --> S3
    
    style LB fill:#009639,color:#fff
    style App1 fill:#ff2d20,color:#fff
    style App2 fill:#ff2d20,color:#fff
    style App3 fill:#ff2d20,color:#fff
    style DBMaster fill:#4479a1,color:#fff
    style DBSlave fill:#6495ed,color:#fff
    style S3 fill:#ff9900,color:#000
    style Cache fill:#dc382d,color:#fff
```

**Production Recommendations:**

1. **Horizontal Scaling**: 3+ app servers behind load balancer
2. **Database**: MySQL master-replica setup cho read scaling
3. **Caching**: Redis cho session, query cache
4. **File Storage**: Migrate từ local storage sang S3/cloud storage
5. **CDN**: Serve static assets qua CloudFlare/CloudFront
6. **Monitoring**: Prometheus + Grafana hoặc New Relic
7. **Logging**: Centralized logging với ELK stack
8. **Backup**: Automated daily DB backups

### 5.4. CI/CD Pipeline (Suggestion)

```mermaid
graph LR
    Dev[Developer] -->|git push| GitHub[GitHub Repository]
    GitHub -->|Webhook| CI{CI/CD<br/>GitHub Actions}
    
    CI -->|1. Run Tests| Tests[PHPUnit + Jest]
    Tests -->|Pass| Build[2. Build Assets<br/>npm run build]
    Build --> Docker[3. Build Docker Image]
    Docker --> Registry[4. Push to Registry]
    
    Registry -->|5. Deploy| Staging[Staging Environment]
    Staging -->|Manual Approval| Prod[Production Environment]
    
    Tests -.->|Fail| Dev
    
    style Dev fill:#4caf50,color:#fff
    style GitHub fill:#181717,color:#fff
    style CI fill:#2088ff,color:#fff
    style Staging fill:#ff9800,color:#fff
    style Prod fill:#f44336,color:#fff
```

### 5.5. Environment Variables

**Development (.env):**
```bash
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=db           # Docker service name
DB_PORT=3306
DB_DATABASE=ideas_market
DB_USERNAME=laravel
DB_PASSWORD=password

VITE_DEV_SERVER_URL=http://localhost:5173
```

**Production (.env.production):**
```bash
APP_ENV=production
APP_DEBUG=false
APP_URL=https://ideas-market.company.com

DB_CONNECTION=mysql
DB_HOST=db.internal.company.com
DB_PORT=3306
DB_DATABASE=ideas_market_prod
DB_USERNAME=app_user
DB_PASSWORD=<strong-password>

FILESYSTEM_DISK=s3
AWS_BUCKET=ideas-market-files
AWS_REGION=ap-southeast-1

REDIS_HOST=redis.internal.company.com
REDIS_PORT=6379

MAIL_MAILER=smtp
MAIL_HOST=smtp.company.com
```

---

## 6. Rủi ro & Technical Debt

### 6.1. Risk Matrix

```mermaid
quadrantChart
    title Risk Assessment Matrix
    x-axis Low Impact --> High Impact
    y-axis Low Likelihood --> High Likelihood
    quadrant-1 Critical (Mitigate Now)
    quadrant-2 High (Plan Mitigation)
    quadrant-3 Monitor
    quadrant-4 Watch
    
    Performance Issues: [0.75, 0.65]
    No Real-time Updates: [0.50, 0.55]
    File Storage Scalability: [0.80, 0.70]
    Security Vulnerabilities: [0.65, 0.40]
    Database Scalability: [0.70, 0.45]
    No Automated Tests: [0.55, 0.85]
    Validation Inconsistency: [0.45, 0.60]
```

### 6.2. Chi tiết Rủi ro

| Rủi ro | Impact | Likelihood | Mô tả | Mitigation |
|--------|--------|------------|-------|------------|
| **Performance Issues** | Cao | Cao | Queries chậm khi ideas > 10,000 | Add database indexes; implement pagination; query optimization |
| **Scalability Limits** | Cao | Trung bình | Monolith khó scale horizontal | Chuẩn bị cho microservices migration; implement caching layer |
| **File Storage** | Cao | Cao | Local storage không phù hợp production | Migrate sang S3/cloud storage ngay |
| **No Real-time Updates** | Trung bình | Trung bình | Users phải refresh để thấy updates | Implement WebSockets (Laravel Echo + Pusher) hoặc polling |
| **Security** | Cao | Thấp | Chưa có rate limiting, 2FA | Add rate limiting; implement 2FA cho admin; security audit |
| **No Automated Tests** | Cao | Cao | Rủi ro regression khi refactor | Viết tests cho critical paths (prioritize) |

### 6.3. Technical Debt

```mermaid
quadrantChart
    title Technical Debt Prioritization
    x-axis Low Effort --> High Effort
    y-axis Low Value --> High Value
    quadrant-1 Do Last
    quadrant-2 Big Bets
    quadrant-3 Fill-ins
    quadrant-4 Quick Wins
    
    Add Unit Tests: [0.65, 0.85]
    Refactor Controllers: [0.70, 0.50]
    Add Validation Layer: [0.40, 0.75]
    Implement Logging: [0.30, 0.60]
    Add API Documentation: [0.50, 0.45]
    Code Style Consistency: [0.25, 0.35]
    Error Handling: [0.45, 0.70]
    Frontend Type Safety: [0.75, 0.55]
```

### 6.4. Technical Debt Items

| Debt | Priority | Effort | Impact | Mitigation Strategy |
|------|----------|--------|--------|---------------------|
| **Thiếu automated tests** | 🔴 Cao | Cao | Cao | Bắt đầu với critical paths: authentication, idea submission, evaluation. Target: 60% coverage trong 2 tháng |
| **Validation không đồng bộ** | 🟡 Trung bình | Thấp | Cao | Tạo shared validation rules, dùng Laravel Form Requests ở backend, validate trước khi submit ở frontend |
| **Error handling không consistent** | 🟡 Trung bình | Thấp | Trung bình | Implement global error handler, standardize error responses, add user-friendly error messages |
| **Thiếu logging** | �� Trung bình | Thấp | Trung bình | Add structured logging (Monolog), log critical actions, implement log rotation |
| **Code không có type hints** | �� Thấp | Cao | Thấp | Gradually add PHP type hints, consider TypeScript cho frontend |
| **Refactor fat controllers** | 🟡 Trung bình | Cao | Trung bình | Extract service classes, implement repository pattern |

### 6.5. Mitigation Roadmap

```mermaid
timeline
    title Technical Debt Mitigation Roadmap
    section Q1 2026
        Add Database Indexes : Performance optimization
        Implement File Upload to S3 : Scalability
        Add Validation Layer : Code quality
    section Q2 2026
        Write Unit Tests (60% coverage) : Quality assurance
        Implement Error Handling : User experience
        Add Logging \u0026 Monitoring : Observability
    section Q3 2026
        Implement Caching (Redis) : Performance
        Add Real-time Updates : User experience
        Security Audit \u0026 Fixes : Security
    section Q4 2026
        Refactor to Service Layer : Architecture
        Microservices Preparation : Scalability
        Automated E2E Tests : Quality
```

---

## 7. Hướng dẫn Setup Chạy Local

### 7.1. Prerequisites

Đảm bảo đã cài đặt:
- **Docker** (version 20.10+)
- **Docker Compose** (version 2.0+)
- **Git**

Kiểm tra versions:
```bash
docker --version
docker compose version
git --version
```

### 7.2. Setup Flowchart

```mermaid
flowchart TD
    Start([Bắt đầu]) --> CheckDocker{Docker<br/>installed?}
    CheckDocker -->|No| InstallDocker[Cài đặt Docker]
    InstallDocker --> CheckDocker
    CheckDocker -->|Yes| Clone[Clone repository]
    
    Clone --> CopyEnv[Copy .env.example → .env]
    CopyEnv --> EditEnv{Cần sửa<br/>.env?}
    EditEnv -->|Yes| EditEnvFile[Chỉnh sửa cấu hình]
    EditEnv -->|No| BuildContainers
    EditEnvFile --> BuildContainers[docker compose up -d --build]
    
    BuildContainers --> CheckBuild{Build<br/>success?}
    CheckBuild -->|No| TroubleshootBuild[Xem logs:<br/>docker compose logs]
    TroubleshootBuild --> BuildContainers
    CheckBuild -->|Yes| ComposerInstall[docker compose exec app<br/>composer install]
    
    ComposerInstall --> GenerateKey[docker compose exec app<br/>php artisan key:generate]
    GenerateKey --> RunMigrations[docker compose exec app<br/>php artisan migrate]
    
    RunMigrations --> SeedData{Cần<br/>seed data?}
    SeedData -->|Yes| RunSeeder[docker compose exec app<br/>php artisan db:seed]
    SeedData -->|No| AccessApp
    RunSeeder --> AccessApp[Truy cập http://localhost:8000]
    
    AccessApp --> CheckApp{App hiển thị<br/>đúng?}
    CheckApp -->|No| Troubleshoot[Troubleshooting]
    CheckApp -->|Yes| Done([Hoàn thành setup])
    
    Troubleshoot --> T1{Lỗi gì?}
    T1 -->|Connection refused| CheckContainers[docker compose ps]
    T1 -->|500 Error| CheckLogs[docker compose logs app]
    T1 -->|Assets không load| CheckVite[docker compose logs node]
    
    CheckContainers --> Done
    CheckLogs --> Done
    CheckVite --> Done
    
    style Start fill:#4caf50,color:#fff
    style Done fill:#2196f3,color:#fff
    style Troubleshoot fill:#ff9800,color:#fff
```

### 7.3. Chi tiết các bước

#### Bước 1: Clone Repository

```bash
git clone https://github.com/your-org/ideas-market.git
cd ideas-market
```

#### Bước 2: Copy Environment File

```bash
cp .env.example .env
```

**Kiểm tra/chỉnh sửa .env** (nếu cần):
```bash
nano .env
```

Đảm bảo các giá trị sau đúng:
```env
DB_HOST=db                # Docker service name
DB_DATABASE=ideas_market
DB_USERNAME=laravel
DB_PASSWORD=password      # Có thể đổi nếu muốn
```

#### Bước 3: Build và Start Containers

```bash
docker compose up -d --build
```

**Chờ quá trình build hoàn tất** (2-5 phút lần đầu).

#### Bước 4: Install PHP Dependencies

```bash
docker compose exec app composer install
```

#### Bước 5: Generate Application Key

```bash
docker compose exec app php artisan key:generate
```

#### Bước 6: Run Database Migrations

```bash
docker compose exec app php artisan migrate
```

Nếu hỏi `Do you really wish to run this command? (yes/no)`, gõ `yes`.

#### Bước 7: (Optional) Seed Database

```bash
docker compose exec app php artisan db:seed
```

#### Bước 8: Access Application

Mở browser và truy cập:
- **Main app**: http://localhost:8000
- **Vite dev server**: http://localhost:5173 (tự động hot reload)

### 7.4. Development Workflow

```mermaid
flowchart LR
    subgraph Development
        Code[Sửa code] --> HMR{Frontend<br/>or Backend?}
        HMR -->|Frontend| Auto[Vite auto reload]
        HMR -->|Backend| Manual[Refresh browser]
        Auto --> Test
        Manual --> Test
        Test[Test changes] --> Commit[Git commit]
    end
    
    Commit --> Push[Git push]
    
    style Code fill:#4caf50,color:#fff
    style Test fill:#2196f3,color:#fff
    style Commit fill:#ff9800,color:#fff
```

**Workflow thông thường:**

1. **Sửa code**:
   - Frontend (`.jsx`, `.css`): Vite tự động reload
   - Backend (`.php`): Cần refresh browser

2. **Xem logs**:
   ```bash
   # All containers
   docker compose logs -f
   
   # Specific container
   docker compose logs -f app
   docker compose logs -f nginx
   docker compose logs -f node
   ```

3. **Chạy Artisan commands**:
   ```bash
   docker compose exec app php artisan <command>
   
   # Examples:
   docker compose exec app php artisan tinker
   docker compose exec app php artisan make:controller SomeController
   docker compose exec app php artisan migrate:fresh --seed
   ```

4. **Access MySQL**:
   ```bash
   docker compose exec db mysql -u laravel -p ideas_market
   # Password: password
   ```

5. **NPM commands** (nếu cần):
   ```bash
   docker compose exec node npm install <package>
   docker compose exec node npm run build
   ```

### 7.5. Troubleshooting

```mermaid
flowchart TD
    Issue[Gặp lỗi] --> Type{Loại lỗi?}
    
    Type -->|Port conflict| PortError[Error: port 8000 in use]
    PortError --> StopOther[Dừng service khác<br/>hoặc đổi port trong<br/>docker-compose.yml]
    
    Type -->|Container won't start| ContainerError[Container exit immediately]
    ContainerError --> CheckLogs1[docker compose logs \u003cservice\u003e]
    CheckLogs1 --> FixConfig[Sửa lỗi config]
    
    Type -->|DB connection| DBError[SQLSTATE connection refused]
    DBError --> CheckDB[docker compose ps db]
    CheckDB --> DBRunning{DB đang chạy?}
    DBRunning -->|No| RestartDB[docker compose up -d db]
    DBRunning -->|Yes| CheckEnv[Kiểm tra DB_HOST=db trong .env]
    
    Type -->|500 Error| FiveHundred[Laravel 500 error]
    FiveHundred --> CheckKey{APP_KEY<br/>generated?}
    CheckKey -->|No| GenKey[php artisan key:generate]
    CheckKey -->|Yes| CheckPerms[Kiểm tra permissions:<br/>chmod -R 777 storage bootstrap/cache]
    
    Type -->|Assets not loading| AssetError[JS/CSS không load]
    AssetError --> CheckNode[docker compose logs node]
    CheckNode --> ViteRunning{Vite đang chạy?}
    ViteRunning -->|No| RestartNode[docker compose restart node]
    ViteRunning -->|Yes| CheckPublic[Check VITE_DEV_SERVER_URL]
    
    style Issue fill:#f44336,color:#fff
    style StopOther fill:#4caf50,color:#fff
    style FixConfig fill:#4caf50,color:#fff
    style RestartDB fill:#4caf50,color:#fff
    style GenKey fill:#4caf50,color:#fff
    style RestartNode fill:#4caf50,color:#fff
```

#### Common Issues:

**1. Port 8000 đã được sử dụng**
```bash
# Tìm process đang dùng port 8000
sudo lsof -i :8000

# Hoặc đổi port trong docker-compose.yml
ports:
  - "8080:80"  # thay vì 8000:80
```

**2. Permission denied khi mount volumes**
```bash
# Fix permissions
sudo chown -R $USER:$USER storage bootstrap/cache
chmod -R 775 storage bootstrap/cache
```

**3. Container keeps restarting**
```bash
# Check logs
docker compose logs app

# Restart individual container
docker compose restart app
```

**4. Database không khởi động**
```bash
# Remove volume và rebuild
docker compose down -v
docker compose up -d db
```

### 7.6. Useful Commands Reference

| Task | Command |
|------|---------|
| **Start all containers** | `docker compose up -d` |
| **Stop all containers** | `docker compose down` |
| **View logs** | `docker compose logs -f [service]` |
| **Restart service** | `docker compose restart [service]` |
| **Execute command in container** | `docker compose exec [service] [command]` |
| **List running containers** | `docker compose ps` |
| **Remove volumes** | `docker compose down -v` |
| **Rebuild containers** | `docker compose up -d --build` |
| **Access app container shell** | `docker compose exec app bash` |
| **Access database** | `docker compose exec db mysql -u laravel -p` |
| **Run migrations** | `docker compose exec app php artisan migrate` |
| **Clear cache** | `docker compose exec app php artisan cache:clear` |
| **Generate key** | `docker compose exec app php artisan key:generate` |

### 7.7. Next Steps

Sau khi setup thành công:

1. ✅ **Tạo tài khoản admin đầu tiên** thông qua `/register`
2. ✅ **Cấu hình email** (nếu cần test email notifications)
3. ✅ **Kiểm tra các permission flags** trong database cho users
4. ✅ **Đọc** [`app_overview.md`](file:///home/merzp/Documents/Lab/ideas-market/app_overview.md) để hiểu workflow
5. ✅ **Test** các chức năng chính: Submit idea → Sharpening → Evaluation → Decision

---

## Kết luận

Tài liệu này cung cấp cái nhìn toàn diện về hệ thống **Ideas Market** từ business objectives đến technical implementation và deployment. Hệ thống được thiết kế với mục tiêu **tăng tốc quy trình đổi mới, nâng cao chất lượng ý tưởng, và tối ưu hóa tài nguyên**.

### Key Takeaways:

- **Architecture**: Monolithic Laravel + React SPA (Inertia.js) phù hợp với quy mô hiện tại
- **Stakeholders**: 7 vai trò với responsibilities rõ ràng
- **Workflow**: Quy trình có cấu trúc từ IDEA → POC với 5 stages chính
- **Deployment**: Docker Compose cho development, recommendations cho production scaling
- **Risks**: Đã identify và có mitigation plan cho performance, scalability, testing

### Tài liệu tham khảo khác:

- [app_overview.md](file:///home/merzp/Documents/Lab/ideas-market/app_overview.md) - Feature details và UI components
- [structure.md](file:///home/merzp/Documents/Lab/ideas-market/structure.md) - C4 architecture diagrams
- [README.md](file:///home/merzp/Documents/Lab/ideas-market/README.md) - Quick start guide
- [bpmn.md](file:///home/merzp/Documents/Lab/ideas-market/bpmn.md) - BPMN process modeling guide


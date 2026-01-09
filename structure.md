# Ideas Market - C4 Architecture

C4 model documentation for the Ideas Market innovation workflow platform.

---

## Level 1: System Context

Shows how the Ideas Market system fits into the organization and who interacts with it.

```mermaid
graph TB
    subgraph "Ideas Market"
        System[Ideas Market\nInnovation workflow system]
    end

    Proposer[Proposer\nSubmits ideas]
    Sharpener[Sharpener\nRefines ideas]
    Judge[Judge\nEvaluates ideas]
    Committee[Steering Committee\nGo/Kill/Hold decisions]
    ITTeam[IT/Outsource Team\nClaims approved ideas]
    Admin[Admin\nManages users and configuration]

    Proposer -->|Submit ideas| System
    Sharpener -->|Comment and refine| System
    Judge -->|Score ideas| System
    Committee -->|Approve/Reject/Hold| System
    ITTeam -->|Claim approved ideas| System
    Admin -->|Administer| System

    System -->|Stores data| DB[(MySQL Database)]
    System -->|Stores attachments| Storage[File Storage]
    System -->|Sends verification emails| Email[SMTP Email Service]

    style System fill:#1168bd,color:#ffffff
    style DB fill:#2e7d32,color:#ffffff
    style Storage fill:#f57c00,color:#ffffff
    style Email fill:#999999,color:#ffffff
```

---

## Level 2: Container Diagram

Shows the high-level containers, technology choices, and communication paths.

```mermaid
graph TB
    User[User] -->|HTTPS| Browser[Web Browser\nReact + Inertia]

    Browser -->|HTTP(S)| Nginx[Nginx Reverse Proxy]
    Nginx -->|PHP-FPM| App[Laravel Application\nLaravel 11 + PHP 8.2]

    App -->|Read/Write| DB[(MySQL 8)]
    App -->|Read/Write| Storage[File Storage\nLaravel Storage]
    App -->|SMTP| Email[Email Service]

    style Browser fill:#438dd5,color:#ffffff
    style Nginx fill:#666666,color:#ffffff
    style App fill:#438dd5,color:#ffffff
    style DB fill:#2e7d32,color:#ffffff
    style Storage fill:#f57c00,color:#ffffff
    style Email fill:#999999,color:#ffffff
```

### Container Responsibilities

| Container | Technology | Responsibility | Key Locations |
| --- | --- | --- | --- |
| Web UI | React 18 + Inertia.js | User-facing pages, forms, and workflows | `resources/js` |
| Reverse Proxy | Nginx | Serve static assets and proxy to PHP-FPM | `docker/nginx` |
| Web App | Laravel 11 (PHP 8.2) | Business logic, validation, Inertia responses, auth | `app`, `routes` |
| Database | MySQL 8 | Persist ideas, evaluations, users, assignments | `database`, `docker-compose.yml` |
| File Storage | Laravel Storage | Attachments and uploads | `storage/app/public` |
| Email | SMTP | Verification and password flows | `config/mail.php` |

---

## Level 3: Component Diagrams

### Frontend (React + Inertia)

```mermaid
graph TB
    subgraph "React + Inertia SPA"
        Pages[Pages\nIdeas, Sharpening, Orchestrator,\nEvaluation, Committee, Marketplace,\nAdmin, Auth, Profile, Dashboard]
        Layouts[Layouts\nMainLayout, AuthenticatedLayout, GuestLayout]
        Shared[Shared Components\nFilePreviewModal, Modal,\nInputs, Buttons, Dropdowns]
        Entry[Entry Point\napp.jsx]

        Entry --> Pages
        Pages --> Layouts
        Pages --> Shared
    end

    Pages -->|Inertia requests| Backend[Laravel Controllers]
```

### Backend (Laravel Application)

```mermaid
graph TB
    subgraph "Laravel Application"
        Auth[Auth Controllers\nLogin, Register, Password, Verification]
        Profile[ProfileController\nEdit/Update/Delete]
        Dashboard[DashboardController\nHomeController]
        IdeaCtrl[IdeaController\nCRUD + attachments]
        SharpenCtrl[SharpeningController\nComments + ready state]
        OrchCtrl[OrchestratorController\nAssign judges/committee]
        EvalCtrl[EvaluationController\nScores and submissions]
        CommCtrl[CommitteeController\nApprove/Reject]
        MarketCtrl[MarketplaceController\nList/Claim ideas]
        AdminCtrl[Admin\\UserController\nUser management]

        Models[Domain Models\nIdea, Comment, Evaluation, Attachment,\nActivityLog, JudgeAssignment,\nCommitteeAssignment, User]
    end

    Auth --> Models
    Profile --> Models
    Dashboard --> Models
    IdeaCtrl --> Models
    SharpenCtrl --> Models
    OrchCtrl --> Models
    EvalCtrl --> Models
    CommCtrl --> Models
    MarketCtrl --> Models
    AdminCtrl --> Models

    Models --> DB[(MySQL)]
    Models --> Storage[File Storage]
```

---

## Component Inventory (Key Files)

### Frontend Pages
- `resources/js/Pages/Ideas/Index.jsx` - List and filter ideas
- `resources/js/Pages/Ideas/Create.jsx` - Submit a new idea
- `resources/js/Pages/Ideas/Show.jsx` - Idea details, attachments, activity
- `resources/js/Pages/Ideas/Edit.jsx` - Edit draft/submitted ideas
- `resources/js/Pages/Sharpening/Inbox.jsx` - Sharpening inbox
- `resources/js/Pages/Sharpening/Show.jsx` - Comment and refine ideas
- `resources/js/Pages/Orchestrator/Index.jsx` - Assignment dashboard
- `resources/js/Pages/Orchestrator/AssignEvaluators.jsx` - Assign judges
- `resources/js/Pages/Orchestrator/AssignCommittee.jsx` - Assign committee
- `resources/js/Pages/Evaluation/Index.jsx` - Assigned evaluations list
- `resources/js/Pages/Evaluation/Create.jsx` - Score an idea
- `resources/js/Pages/Committee/Index.jsx` - Committee queue
- `resources/js/Pages/Committee/Show.jsx` - Approve/Reject decisions
- `resources/js/Pages/Marketplace/Index.jsx` - Approved ideas marketplace
- `resources/js/Pages/Marketplace/Show.jsx` - Claim an idea
- `resources/js/Pages/Admin` - User administration views
- `resources/js/Pages/Dashboard.jsx` - Dashboard view
- `resources/js/Pages/Home.jsx` - Landing for authenticated users
- `resources/js/Pages/Welcome.jsx` - Public landing page
- `resources/js/Pages/Profile/Edit.jsx` - Profile management
- `resources/js/Pages/Auth` - Authentication pages

### Frontend Layouts and Shared Components
- `resources/js/Layouts/MainLayout.jsx` - Main authenticated layout
- `resources/js/Layouts/AuthenticatedLayout.jsx` - Authenticated wrapper
- `resources/js/Layouts/GuestLayout.jsx` - Guest/auth layout
- `resources/js/Components/FilePreviewModal.jsx` - Attachment preview
- `resources/js/Components/ConfirmationModal.jsx` - Confirmation dialog
- `resources/js/Components/Modal.jsx` - Base modal
- `resources/js/Components` - Buttons, inputs, dropdowns, nav links

### Backend Controllers
- `app/Http/Controllers/IdeaController.php` - Idea CRUD and attachments
- `app/Http/Controllers/SharpeningController.php` - Comments and ready state
- `app/Http/Controllers/OrchestratorController.php` - Assignments
- `app/Http/Controllers/EvaluationController.php` - Scoring workflow
- `app/Http/Controllers/CommitteeController.php` - Decisions
- `app/Http/Controllers/MarketplaceController.php` - Marketplace/claim
- `app/Http/Controllers/Admin/UserController.php` - User management
- `app/Http/Controllers/DashboardController.php` - Dashboard
- `app/Http/Controllers/HomeController.php` - Home landing
- `app/Http/Controllers/ProfileController.php` - Profile management
- `app/Http/Controllers/Auth` - Auth flows (Laravel Breeze)

### Domain Models
- `app/Models/Idea.php` - Core idea entity and workflow status
- `app/Models/Comment.php` - Sharpening discussion
- `app/Models/Evaluation.php` - Judge scores
- `app/Models/JudgeAssignment.php` - Judge to idea mapping
- `app/Models/CommitteeAssignment.php` - Committee to idea mapping
- `app/Models/Attachment.php` - File metadata
- `app/Models/ActivityLog.php` - Audit/activity log
- `app/Models/User.php` - Users and role flags

### Routes
- `routes/web.php` - Core app routes
- `routes/auth.php` - Auth routes (Laravel Breeze)

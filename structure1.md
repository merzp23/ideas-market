# Ideas Market Platform - C4 Architecture

C4 model documentation for the Ideas Market innovation management platform.

---

## Level 1: System Context

Shows how the Ideas Market system fits into the world, and who uses it.

```mermaid
graph TB
    subgraph "Ideas Market Platform"
        System[Ideas Market<br/>Innovation Management System]
    end
    
    Proposer[Proposer<br/>Submits ideas]
    Sharpener[Sharpener<br/>Refines ideas]
    Orchestrator[Orchestrator<br/>Assigns evaluators]
    Judge[Judge<br/>Evaluates ideas]
    Committee[Committee<br/>Makes GO/NO-GO decisions]
    ITTeam[IT Team<br/>Implements ideas]
    Admin[Admin<br/>Manages users & system]
    
    Proposer -->|Submits ideas| System
    Sharpener -->|Refines & comments| System
    Orchestrator -->|Assigns judges & committee| System
    Judge -->|Evaluates ideas| System
    Committee -->|Approves/Rejects| System
    ITTeam -->|Claims & implements| System
    Admin -->|Manages| System
    
    System -->|Email notifications| EmailService[Email Service]
    System -->|Stores files| FileStorage[File Storage]
    System -->|Stores data| Database[(MySQL Database)]
    
    style System fill:#1168bd,color:#ffffff
    style EmailService fill:#999999,color:#ffffff
    style FileStorage fill:#999999,color:#ffffff
    style Database fill:#999999,color:#ffffff
```

### Key Users

| User Type | Count | Primary Actions |
|-----------|-------|-----------------|
| **Proposers** | All employees | Submit ideas, view status, respond to feedback |
| **Sharpeners** | 10-20 people | Review drafts, provide feedback, refine ideas |
| **Orchestrators** | 2-5 people | Assign judges and committee members |
| **Judges** | 20-30 people | Evaluate ideas on 7 criteria |
| **Committee** | 5-10 people | Final GO/NO-GO decisions |
| **IT Team** | 5-10 people | Implement approved ideas |
| **Admins** | 2-3 people | User management, system configuration |

---

## Level 2: Container Diagram

Shows the high-level technology choices and how containers communicate.

```mermaid
graph TB
    subgraph Browser["Web Browser"]
        SPA[Single Page Application<br/>React + Inertia.js]
    end
    
    subgraph "Laravel Application Server"
        WebApp[Web Application<br/>Laravel 11 + PHP 8.2]
        Auth[Authentication<br/>Laravel Breeze]
    end
    
    subgraph Storage
        DB[(MySQL Database<br/>Users, Ideas, Evaluations)]
        Files[File Storage<br/>Attachments<br/>PDF, Images, CSV, XLSX]
    end
    
    User[User] -->|HTTPS| SPA
    SPA -->|API calls<br/>JSON| WebApp
    WebApp -->|Reads/Writes| DB
    WebApp -->|Stores/Retrieves| Files
    WebApp -->|Authenticates| Auth
    
    style SPA fill:#438dd5,color:#ffffff
    style WebApp fill:#438dd5,color:#ffffff
    style Auth fill:#438dd5,color:#ffffff
    style DB fill:#2e7d32,color:#ffffff
    style Files fill:#f57c00,color:#ffffff
```

### Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18 + Inertia.js | SPA framework, server-driven SPA |
| **Backend** | Laravel 11 (PHP 8.2) | Web framework, business logic |
| **Database** | MySQL 8.0 | Relational data storage |
| **Authentication** | Laravel Breeze | User authentication |
| **File Storage** | Laravel Storage (local/S3) | File uploads |
| **Styling** | Tailwind CSS | UI styling |


---

## Level 3: Component Diagram

Shows how containers are made up of components.

### Web Application Components

```mermaid
graph TB
    subgraph "Frontend (React SPA)"
        Pages[Pages<br/>Ideas, Sharpening, Orchestrator,<br/>Evaluation, Committee, Admin]
        Components[Components<br/>FilePreviewModal, Forms,<br/>Badges, Buttons]
        Layouts[Layouts<br/>MainLayout, AuthLayout]
    end
    
    subgraph "Backend Controllers"
        IdeaCtrl[IdeaController<br/>CRUD operations]
        SharpenCtrl[SharpeningController<br/>Refine ideas]
        OrchCtrl[OrchestratorController<br/>Assign judges/committee]
        EvalCtrl[EvaluationController<br/>Score ideas]
        CommCtrl[CommitteeController<br/>Approve/Reject]
        AdminCtrl[AdminController<br/>User management]
    end
    
    subgraph "Models (Domain)"
        User[User<br/>Authentication<br/>Permissions]
        Idea[Idea<br/>Core entity]
        Comment[Comment<br/>Discussions]
        Evaluation[Evaluation<br/>7 criteria scores]
        JudgeAssign[JudgeAssignment<br/>Judge-Idea mapping]
        CommAssign[CommitteeAssignment<br/>Committee-Idea mapping]
        Attachment[Attachment<br/>File metadata]
        ActivityLog[ActivityLog<br/>Audit trail]
    end
    
    subgraph "Database"
        Tables[(MySQL Tables)]
    end
    
    Pages -->|Uses| Components
    Pages -->|Wraps in| Layouts
    Pages -->|Calls| IdeaCtrl
    Pages -->|Calls| SharpenCtrl
    Pages -->|Calls| OrchCtrl
    Pages -->|Calls| EvalCtrl
    Pages -->|Calls| CommCtrl
    Pages -->|Calls| AdminCtrl
    
    IdeaCtrl -->|Uses| Idea
    IdeaCtrl -->|Uses| Attachment
    IdeaCtrl -->|Uses| ActivityLog
    
    SharpenCtrl -->|Uses| Idea
    SharpenCtrl -->|Uses| Comment
    
    OrchCtrl -->|Uses| JudgeAssign
    OrchCtrl -->|Uses| CommAssign
    
    EvalCtrl -->|Uses| Evaluation
    CommCtrl -->|Uses| Idea
    AdminCtrl -->|Uses| User
    
    User -->|Persists to| Tables
    Idea -->|Persists to| Tables
    Comment -->|Persists to| Tables
    Evaluation -->|Persists to| Tables
    JudgeAssign -->|Persists to| Tables
    CommAssign -->|Persists to| Tables
    Attachment -->|Persists to| Tables
    ActivityLog -->|Persists to| Tables
```

---

## Component Details

### Frontend Components

#### Pages
- **Ideas/Index.jsx** - List all ideas
- **Ideas/Create.jsx** - Submit new idea with file upload
- **Ideas/Show.jsx** - View idea details, attachments, evaluations
- **Sharpening/Show.jsx** - Refine idea with comments
- **Orchestrator/Index.jsx** - Dashboard with two tabs
- **Orchestrator/AssignEvaluators.jsx** - Assign judges
- **Orchestrator/AssignCommittee.jsx** - Assign committee
- **Evaluation/Index.jsx** - List assigned ideas
- **Evaluation/Create.jsx** - Evaluate idea (7 criteria)
- **Committee/Index.jsx** - List ideas for decision
- **Committee/Show.jsx** - Make GO/NO-GO decision
- **Admin/Users/** - User management (CRUD)

#### Shared Components
- **FilePreviewModal** - Preview images/PDFs inline
- **MainLayout** - App navigation and structure
- **StatusBadge** - Idea status display
- **ProgressBar** - Workflow progress indicator

---

### Backend Controllers

| Controller | Responsibility | Key Methods |
|------------|---------------|-------------|
| **IdeaController** | Idea CRUD | [index](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/EvaluationController.php#12-33), [create](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/EvaluationController.php#32-50), [store](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/Admin/UserController.php#37-62), [show](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/Admin/UserController.php#64-73), [update](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/Admin/UserController.php#83-112), [destroy](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/Admin/UserController.php#113-123) |
| **SharpeningController** | Idea refinement | [show](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/Admin/UserController.php#64-73), [markReady](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/SharpeningController.php#88-109), [storeComment](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/SharpeningController.php#62-87) |
| **OrchestratorController** | Assignment management | [index](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/EvaluationController.php#12-33), [assignEvaluators](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/OrchestratorController.php#48-83), [assignCommittee](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/OrchestratorController.php#102-139) |
| **EvaluationController** | Idea evaluation | [index](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/EvaluationController.php#12-33), [create](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/EvaluationController.php#32-50), [store](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/Admin/UserController.php#37-62) |
| **CommitteeController** | Final decisions | [index](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/EvaluationController.php#12-33), [show](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/Admin/UserController.php#64-73), [approve](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/CommitteeController.php#44-65), [reject](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/CommitteeController.php#66-87) |
| **Admin/UserController** | User management | [index](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/EvaluationController.php#12-33), [create](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/EvaluationController.php#32-50), [store](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/Admin/UserController.php#37-62), [edit](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/IdeaController.php#101-111), [update](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/Admin/UserController.php#83-112), [destroy](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Controllers/Admin/UserController.php#113-123) |

---

### Domain Models

#### Core Entities

**User**
```php
- id, name, email, password
- department
- is_admin, can_propose, can_sharpen, can_judge, can_decide, can_orchestrate, is_it_team
- Relationships: ideas, comments, evaluations, activityLogs
```

**Idea**
```php
- id, proposer_id, status
- problem_opportunity, proposed_solution, ai_benefits, beneficiaries
- deployment_scope, implementation_timeline
- committee_decision, committee_notes, claimed_by, poc_status
- Relationships: proposer, comments, attachments, evaluations, judgeAssignments, committeeAssignments
```

**Evaluation**
```php
- id, idea_id, user_id
- score_market_need, score_expected_benefits, score_strategic_fit
- score_technical_feasibility, score_resource_sponsor, score_risk_assessment, score_scalability
- comment_* (for each criterion)
- total_score (average)
- Relationships: idea, user
```

**JudgeAssignment**
```php
- id, idea_id, judge_id, assigned_by
- Relationships: idea, judge, assignedBy
```

**CommitteeAssignment**
```php
- id, idea_id, committee_member_id, assigned_by
- Relationships: idea, committeeMember, assignedBy
```

**Attachment**
```php
- id, idea_id, file_path, original_name, mime_type, size
- Relationships: idea
```

**Comment**
```php
- id, idea_id, user_id, content, type
- Relationships: idea, user
```

**ActivityLog**
```php
- id, user_id, idea_id, action, description
- Relationships: user, idea
```

---

## Database Schema

### Key Tables

```mermaid
erDiagram
    users ||--o{ ideas : "proposes"
    users ||--o{ comments : "writes"
    users ||--o{ evaluations : "creates"
    users ||--o{ judge_assignments : "assigns"
    users ||--o{ committee_assignments : "assigns"
    
    ideas ||--o{ comments : "has"
    ideas ||--o{ attachments : "has"
    ideas ||--o{ evaluations : "has"
    ideas ||--o{ judge_assignments : "assigned to"
    ideas ||--o{ committee_assignments : "assigned to"
    ideas ||--o{ activity_logs : "tracks"
    
    users {
        int id PK
        string name
        string email UK
        boolean is_admin
        boolean can_propose
        boolean can_sharpen
        boolean can_judge
        boolean can_decide
        boolean can_orchestrate
        boolean is_it_team
    }
    
    ideas {
        int id PK
        int proposer_id FK
        string status
        text problem_opportunity
        text proposed_solution
        text ai_benefits
        text beneficiaries
    }
    
    evaluations {
        int id PK
        int idea_id FK
        int user_id FK
        int score_market_need
        int score_expected_benefits
        float total_score
    }
    
    attachments {
        int id PK
        int idea_id FK
        string file_path
        string original_name
        int size
    }
```

---

## Workflow State Machine

### Idea Status Transitions

```mermaid
stateDiagram-v2
    [*] --> draft: Create
    draft --> submitted: Submit
    draft --> draft: Save
    
    submitted --> in_sharpening: Sharpener opens
    in_sharpening --> ready_for_orchestration: Mark ready
    
    ready_for_orchestration --> evaluators_assigned: Orchestrator assigns judges
    
    evaluators_assigned --> ready_for_committee_assignment: All judges complete
    
    ready_for_committee_assignment --> committee_assigned: Orchestrator assigns committee
    
    committee_assigned --> approved: Committee approves
    committee_assigned --> rejected: Committee rejects
    
    approved --> in_implementation: IT claims
    in_implementation --> completed: IT completes
    
    approved --> [*]
    rejected --> [*]
    completed --> [*]
```

### Status Definitions

| Status | Description | Next Status | Actors |
|--------|-------------|-------------|--------|
| `draft` | Not yet submitted | `submitted` | Proposer |
| `submitted` | Waiting for sharpener | `in_sharpening` | Sharpener |
| `in_sharpening` | Being refined | `ready_for_orchestration` | Proposer, Sharpener |
| `ready_for_orchestration` | Ready for judge assignment | `evaluators_assigned` | Orchestrator |
| `evaluators_assigned` | Judges evaluating | `ready_for_committee_assignment` | Judges |
| `ready_for_committee_assignment` | Ready for committee assignment | `committee_assigned` | Orchestrator |
| `committee_assigned` | Committee deciding | `approved` or `rejected` | Committee |
| `approved` | Approved for implementation | `in_implementation` | IT Team |
| `rejected` | Not approved | - | - |
| `in_implementation` | Being implemented | `completed` | IT Team |
| `completed` | Implemented | - | - |

---

## Deployment View

### Docker Containers

```mermaid
graph TB
    subgraph "Docker Compose"
        App[app<br/>PHP 8.2-FPM<br/>Laravel Application]
        Web[nginx<br/>Web Server<br/>Port 8000]
        DB[mysql<br/>MySQL 8.0<br/>Port 3306]
        Node[node<br/>Vite Dev Server<br/>Port 5173]
    end
    
    User -->|HTTP:8000| Web
    Web -->|PHP-FPM| App
    App -->|PDO| DB
    User -->|WebSocket:5173| Node
    Node -->|HMR| App
    
    style App fill:#438dd5,color:#ffffff
    style Web fill:#009639,color:#ffffff
    style DB fill:#2e7d32,color:#ffffff
    style Node fill:#68a063,color:#ffffff
```

### File Structure

```
ideas-market/
├── app/
│   ├── Http/
│   │   ├── Controllers/       # Business logic
│   │   │   ├── IdeaController.php
│   │   │   ├── SharpeningController.php
│   │   │   ├── OrchestratorController.php
│   │   │   ├── EvaluationController.php
│   │   │   ├── CommitteeController.php
│   │   │   └── Admin/
│   │   │       └── UserController.php
│   │   ├── Middleware/        # Request filters
│   │   └── Requests/          # Validation
│   │       └── IdeaRequest.php
│   └── Models/                # Domain models
│       ├── User.php
│       ├── Idea.php
│       ├── Evaluation.php
│       ├── Comment.php
│       ├── Attachment.php
│       ├── JudgeAssignment.php
│       ├── CommitteeAssignment.php
│       └── ActivityLog.php
├── database/
│   ├── migrations/            # Schema definitions
│   └── seeders/               # Test data
├── resources/
│   └── js/
│       ├── Pages/             # Route pages
│       │   ├── Ideas/
│       │   ├── Sharpening/
│       │   ├── Orchestrator/
│       │   ├── Evaluation/
│       │   ├── Committee/
│       │   └── Admin/
│       ├── Components/        # Reusable UI
│       │   └── FilePreviewModal.jsx
│       └── Layouts/           # Page layouts
│           └── MainLayout.jsx
├── routes/
│   └── web.php               # Route definitions
└── storage/
    └── app/
        └── public/
            └── attachments/  # Uploaded files
```

---

## Security Model

### Permission Matrix

| Action | Admin | Proposer | Sharpener | Orchestrator | Judge | Committee | IT Team |
|--------|-------|----------|-----------|--------------|-------|-----------|---------|
| Submit Idea | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Refine Idea | ✅ | - | ✅ | - | - | - | - |
| Assign Judges | ✅ | - | - | ✅ | - | - | - |
| Evaluate Idea | ✅ | - | - | - | ✅ | - | - |
| Assign Committee | ✅ | - | - | ✅ | - | - | - |
| Approve/Reject | ✅ | - | - | - | - | ✅ | - |
| Claim for Implementation | ✅ | - | - | - | - | - | ✅ |
| Manage Users | ✅ | - | - | - | - | - | - |

### Authentication & Authorization

- **Authentication:** Laravel Breeze (session-based)
- **Authorization:** Permission columns on `users` table
- **Middleware:** Route protection via [auth](file:///home/merzp/Documents/Lab/ideas-market/app/Http/Requests/IdeaRequest.php#9-16) middleware
- **CSRF Protection:** Laravel CSRF tokens on all state-changing requests

---

## Integration Points

### External Services (Future)

| Service | Purpose | Status |
|---------|---------|--------|
| Email (SMTP) | Notifications to assigned users | 🔄 Planned (TODO comments) |
| File Storage (S3) | Scalable file storage | 🔄 Optional (currently local) |
| AD/LDAP | Enterprise authentication | 🔄 Future |

---

## Performance Considerations

### Current Optimizations
- Eager loading relationships to avoid N+1 queries
- File size limits (10MB) to manage storage
- Image thumbnails for faster preview loading

### Future Optimizations
- Caching layer (Redis) for frequently accessed data
- CDN for static assets
- Database indexing on foreign keys and status columns
- Queue system for email notifications

---

## Summary

The Ideas Market platform is a **monolithic Laravel application** with a **React SPA frontend** that manages the complete lifecycle of innovation ideas from submission to implementation. 

**Key Architectural Decisions:**
1. **Server-Driven SPA:** Inertia.js provides SPA experience with server-side routing
2. **Permission-Based Access:** Simple column-based permissions (no complex RBAC)
3. **Explicit Workflow:** State machine with clear status transitions
4. **File Preview:** No external dependencies, browser-native viewers
5. **Docker Deployment:** Containerized for consistency across environments

**Scalability Path:**
- Current: Single server, suitable for 500-1000 users
- Growth: Add Redis cache, queue workers, load balancer
- Enterprise: Microservices for evaluation/committee modules

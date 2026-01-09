# Ideas Market - Application Overview

## 🎯 Purpose

**Ideas Market** is a platform that helps organizations propose, sharpen, evaluate, and manage ideas through a structured innovation process. The platform follows a real-world company process: **IDEA → POC → PILOT → PRODUCTION**, with the current scope focusing on **IDEA to POC**.

---

## 👥 User Roles

1. **Proposer** - Submits new ideas
2. **Sharpener** - Reviews and helps refine submitted ideas
3. **Judge** - Evaluates ideas based on multiple criteria
4. **Steering Committee** - Makes final GO/KILL/HOLD decisions
5. **IT/Outsource Team** - Picks up approved ideas from the market
6. **Admin** - Manages the platform and has visibility into all ideas

---

## 🚀 Core Features

### 1. Idea Submission
- Form-based idea submission with structured fields
- Auto-save draft functionality
- File/document attachments support

### 2. Idea Sharpening
- Collaboration space for refining ideas
- Comment and suggestion system
- Version history tracking

### 3. Evaluation System
- Multi-criteria scoring framework
- Multiple judge assignment
- Aggregated scoring dashboard

### 4. Decision Gateway
- Steering Committee review interface
- GO/KILL/HOLD decision workflow
- Decision rationale documentation

### 5. Ideas Marketplace
- Public board for approved (GO) ideas
- IT/Outsource team claim system
- Idea tracking and status updates

### 6. Progress Tracking
- Visual progress bar (IDEA → POC → PILOT → PRODUCTION)
- Timeline and milestone tracking
- Status history log

---

## 📝 Idea Submission Fields

| Field | Description | Required |
|-------|-------------|----------|
| **Điểm nghẽn - Vấn đề - Cơ hội (Why)** | Bottleneck, problem, or opportunity | ✅ |
| **Lợi ích thu được khi ứng dụng AI (What)** | Benefits of applying AI | ✅ |
| **Đối tượng thụ hưởng (Who)** | Beneficiaries | ✅ |
| **Giải pháp đề xuất (How)** | Proposed solution | ✅ |
| **Phạm vi triển khai (Where)** | Deployment scope | ✅ |
| **Thời gian triển khai (When)** | Implementation timeline | ✅ |
| **Người đề xuất (Proposer)** | Person proposing the idea | ✅ (auto-filled) |

---

## 📊 Evaluation Criteria

Ideas are evaluated across three main dimensions:

### 1. Strategic & Business Justification
- Alignment with company strategy
- Business impact potential
- ROI estimation
- Market opportunity

### 2. Feasibility & Risk
- Technical feasibility
- Resource requirements
- Implementation complexity
- Risk assessment

### 3. Growth & Continuity
- Scalability potential
- Long-term sustainability
- Innovation factor
- Competitive advantage

**Scoring**: Each criterion is scored by multiple judges on a 1-5 scale, with aggregated results presented to the Steering Committee.

---

## 🔄 Workflow & Process Flow

```mermaid
graph TB
    subgraph Người_đề_xuất["👤 Người đề xuất (Proposer)"]
        Start((Bắt đầu)) --> A[Nộp ý tưởng mới]
        A --> B[Ý tưởng lưu dạng Bản nháp]
        B --> C{Hoàn thiện<br/>thông tin?}
        C -->|Chưa| B
        C -->|Rồi| D[Gửi đi Sharpening]
    end
    
    subgraph Sharpener["🔍 Người Sharpening"]
        D --> E[Nhận ý tưởng]
        E --> F[Phân tích và góp ý cải thiện]
        F --> G[Trao đổi với người đề xuất]
        G --> H{Ý tưởng<br/>đã hoàn thiện?}
        H -->|Chưa| F
        H -->|Rồi| I[Đánh dấu sẵn sàng đánh giá]
    end
    
    subgraph Judges["⚖️ Giám khảo (Judges)"]
        I --> J[Phân công giám khảo]
        J --> K[Đánh giá theo tiêu chí]
        K --> L[Chấm điểm:<br/>- Chiến lược & Kinh doanh<br/>- Khả thi & Rủi ro<br/>- Tăng trưởng & Liên tục]
        L --> M{Tất cả giám khảo<br/>hoàn thành?}
        M -->|Chưa| K
        M -->|Rồi| N[Tổng hợp điểm]
    end
    
    subgraph SteeringCommittee["🎯 Ban Điều hành (Steering Committee)"]
        N --> O[Xem xét kết quả đánh giá]
        O --> P{Quyết định}
        P -->|GO| Q[Phê duyệt chuyển POC]
        P -->|KILL| R[Từ chối ý tưởng]
        P -->|HOLD| S[Tạm hoãn xem xét]
    end
    
    subgraph Market["🏪 Ideas Market"]
        Q --> T[Đăng ý tưởng lên Market]
        T --> U{Team IT/Outsource<br/>nhận việc?}
        U -->|Chưa| T
        U -->|Rồi| V[Bắt đầu triển khai POC]
    end
    
    subgraph Archive["📁 Lưu trữ"]
        R --> W[Lưu trữ - Chỉ Admin/Owner xem]
        S --> X[Lưu tạm - Chỉ Admin/Owner xem]
    end
    
    V --> End((Kết thúc<br/>giai đoạn IDEA))
```

---

## 🎨 UI Components & Pages

### 1. Dashboard (Home)
**Purpose**: Overview of all ideas and their statuses

**Components**:
- Progress statistics (total ideas, in progress, approved, etc.)
- Recent activity feed
- Quick action buttons (Submit Idea, View Market)
- Personal ideas summary

**Layout**: 
- Top: Statistics cards
- Middle: Activity timeline
- Right sidebar: Quick actions

---

### 2. Submit Idea Page
**Purpose**: Form for submitting new ideas

**Components**:
- Multi-section form with 7 required fields
- Rich text editor for detailed descriptions
- File upload area
- Auto-save indicator
- Submit/Save as Draft buttons

**Layout**:
- Full-width form
- Progress indicator showing completion
- Sticky action bar at bottom

---

### 3. Idea Details Page
**Purpose**: View and manage individual ideas

**Components**:
- Idea header (title, status, proposer, date)
- All submitted fields displayed
- Progress bar showing stage
- Action buttons (context-based on role and status)
- Comments/discussion section
- Activity timeline

**Layout**:
- Left: Main content area
- Right: Status card, actions, attachments

**Variants by Stage**:
- **Draft**: Edit, Submit for Sharpening
- **Sharpening**: Add comments, Mark as Ready
- **Evaluation**: View scores (for judges: add scores)
- **Committee Review**: View evaluation summary
- **Approved/Killed/Hold**: View only (unless admin)

---

### 4. Sharpening Interface
**Purpose**: Collaborate on refining ideas

**Components**:
- Original idea display (read-only)
- Inline commenting system
- Suggested improvements section
- Sharpen history/versions
- Mark as "Ready for Evaluation" button

**Layout**:
- Split view: Original vs Suggestions
- Comment threads on specific sections

---

### 5. Evaluation Page (Judges)
**Purpose**: Score ideas based on criteria

**Components**:
- Idea summary
- Evaluation criteria breakdown
- Score input fields (1-5 scale)
- Comments per criterion
- Overall recommendation
- Submit evaluation button

**Layout**:
- Sticky idea summary at top
- Criteria cards in grid layout
- Score sliders with comment boxes

---

### 6. Steering Committee Dashboard
**Purpose**: Review evaluated ideas and make decisions

**Components**:
- List of ideas pending decision
- Aggregated scores visualization (radar chart)
- Individual judge scores table
- Decision buttons (GO/KILL/HOLD)
- Rationale text area
- Historical decisions log

**Layout**:
- Top: Idea summary with scores
- Middle: Detailed evaluation breakdown
- Bottom: Decision panel

---

### 7. Ideas Marketplace
**Purpose**: Display approved ideas for IT/Outsource teams

**Components**:
- Card-based grid of GO ideas
- Filter by category, timeline, scope
- Search functionality
- "Claim Idea" action button
- Sorting options (newest, highest score, etc.)

**Layout**:
- Header: Filters and search
- Body: Grid of idea cards
- Each card shows: Title, summary, status, scores, proposer

**Access**: 
- Public to all users
- Only shows GO ideas
- KILL/HOLD ideas hidden from this view

---

### 8. My Ideas Page
**Purpose**: Proposer's personal idea management

**Components**:
- Table/list of submitted ideas
- Status badges
- Quick actions per idea
- Filter by status
- Progress indicators

**Layout**:
- Filterable table with sortable columns
- Status color coding

---

### 9. Admin Panel
**Purpose**: Platform management and oversight

**Components**:
- All ideas view (including KILL/HOLD)
- User management
- Assign sharpeners/judges
- Analytics dashboard
- System settings

**Layout**:
- Left: Navigation menu
- Main: Content area based on selected section

---

## 🎨 Design System

### Progress Bar Design
Visual representation of idea journey through stages:

```
[Filled] IDEA → [Filled] POC → [Empty] PILOT → [Empty] PRODUCTION
```

**States**:
- Current stage: Highlighted with color + icon
- Completed stages: Filled with success color
- Future stages: Outlined/greyed out
- Transitions: Animated when status changes

### Color Coding
- **Draft/In Progress**: Blue
- **Sharpening**: Orange
- **Evaluation**: Purple
- **GO**: Green
- **HOLD**: Yellow
- **KILL**: Red
- **Completed**: Dark Green

### Status Badges
- Rounded pills with icon + text
- Color-coded by status
- Hover shows more details

---

## 🔐 Visibility & Permissions

| Idea Status | Proposer | Sharpener | Judge | Committee | IT Team | Admin |
|-------------|----------|-----------|-------|-----------|---------|-------|
| Draft | ✅ Edit | ❌ | ❌ | ❌ | ❌ | ✅ View |
| Sharpening | ✅ View | ✅ Edit | ❌ | ❌ | ❌ | ✅ View |
| Evaluation | ✅ View | ✅ View | ✅ Score | ❌ | ❌ | ✅ View |
| Committee Review | ✅ View | ✅ View | ✅ View | ✅ Decide | ❌ | ✅ View |
| GO (Market) | ✅ View | ✅ View | ✅ View | ✅ View | ✅ Claim | ✅ View |
| KILL | ✅ View | ❌ | ❌ | ✅ View | ❌ | ✅ View |
| HOLD | ✅ View | ❌ | ❌ | ✅ View | ❌ | ✅ View |

---

## 📱 Responsive Design

### Desktop (Primary)
- Full multi-column layouts
- Side-by-side comparisons
- Rich data visualizations

---

## 🔔 Notifications & Alerts

### Email Notifications
- Idea submitted successfully
- Assigned as sharpener/judge
- Evaluation complete (to proposer)
- Decision made (GO/KILL/HOLD)
- Idea claimed by IT team

### In-App Notifications
- Real-time updates on idea status
- Comments/feedback received
- Approaching deadlines
- New ideas in marketplace

---

## 📈 Analytics & Reporting

### Metrics to Track
- Total ideas submitted (by time period)
- Conversion rate (IDEA → POC)
- Average time per stage
- Top proposers
- Success rate by category
- Judge scoring patterns

### Dashboard Charts
- Ideas by status (pie chart)
- Ideas submitted over time (line chart)
- Average scores by criteria (radar chart)
- Stage duration histogram

---

## 🔄 Future Considerations (Out of Current Scope)

- POC → PILOT workflow
- PILOT → PRODUCTION workflow
- Integration with project management tools
- AI-powered idea suggestions
- Public voting/crowdsourcing
- Gamification (badges, points)
- Mobile app (native iOS/Android)

---

## 🗄️ Data Model Overview

### Core Entities

**Idea**
- ID, Title, Description
- All 7 submission fields
- Status, Stage, CreatedBy, CreatedAt
- AssignedSharpener, AssignedJudges
- DecisionMaker, DecisionDate, DecisionRationale

**User**
- ID, Name, Email, Role
- Department, CanPropose, CanSharpen, CanJudge, CanDecide, IsAdmin

**Evaluation**
- ID, IdeaID, JudgeID
- StrategicScore, FeasibilityScore, GrowthScore
- Comments, SubmittedAt

**Comment**
- ID, IdeaID, UserID, Content, CreatedAt
- Type (General, Sharpening, Evaluation)

**ActivityLog**
- ID, IdeaID, UserID, Action, Timestamp
- OldStatus, NewStatus, Details

---

## 🎯 Success Criteria

1. **Usability**: Users can submit and track ideas in < 5 clicks
2. **Visibility**: Clear status and progress for all stakeholders
3. **Efficiency**: Reduce idea-to-decision time by 50%
4. **Collaboration**: Increase idea quality through sharpening process
5. **Transparency**: All stakeholders see relevant information for their role

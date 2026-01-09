# BPMN - Ideas Market Platform

Tài liệu này mô tả quy trình nghiệp vụ (Business Process) của hệ thống Ideas Market Platform sử dụng ký hiệu BPMN (Business Process Model and Notation).

## Tổng quan Quy trình

Hệ thống Ideas Market quản lý vòng đời của các ý tưởng từ khi đề xuất đến khi triển khai, với 6 vai trò chính:

| Vai trò | Trách nhiệm |
|---------|-------------|
| **Proposer** | Đề xuất ý tưởng mới |
| **Sharpener** | Mài giũa và hoàn thiện ý tưởng |
| **Orchestrator** | Phân công người đánh giá và hội đồng |
| **Judge** | Đánh giá ý tưởng theo các tiêu chí |
| **Committee** | Quyết định cuối cùng GO/NO-GO |
| **IT Team** | Triển khai ý tưởng được duyệt |

---

## Quy trình Chính (Main Process)

```mermaid
graph TB
    Start([Bắt đầu]) --> Submit[Người dùng đề xuất ý tưởng]
    Submit --> Draft{Trạng thái?}
    Draft -->|Lưu nháp| DraftState[(Draft)]
    Draft -->|Gửi| Submitted[(Submitted)]
    
    Submitted --> Sharpening[Sharpener mài giũa ý tưởng]
    Sharpening --> InSharpening[(In Sharpening)]
    InSharpening --> Discussion[Trao đổi qua bình luận]
    Discussion --> Ready{Sẵn sàng?}
    Ready -->|Chưa| Discussion
    Ready -->|Có| ReadyOrch[(Ready for Orchestration)]
    
    ReadyOrch --> OrcAssignEval[Orchestrator phân công Judges]
    OrcAssignEval --> EvalAssigned[(Evaluators Assigned)]
    
    EvalAssigned --> ParallelEval[/Judges đánh giá song song/]
    ParallelEval --> Judge1[Judge 1 đánh giá]
    ParallelEval --> Judge2[Judge 2 đánh giá]
    ParallelEval --> JudgeN[Judge N đánh giá]
    
    Judge1 --> CheckComplete{Tất cả<br/>đã đánh giá?}
    Judge2 --> CheckComplete
    JudgeN --> CheckComplete
    
    CheckComplete -->|Chưa| EvalAssigned
    CheckComplete -->|Rồi| ReadyComm[(Ready for Committee Assignment)]
    
    ReadyComm --> OrcAssignComm[Orchestrator phân công<br/>2 Committee Members]
    OrcAssignComm --> CommAssigned[(Committee Assigned)]
    
    CommAssigned --> CommReview[Committee xem xét<br/>các đánh giá]
    CommReview --> Decision{Quyết định}
    Decision -->|Approve| Approved[(Approved)]
    Decision -->|Reject| Rejected[(Rejected)]
    
    Approved --> Marketplace[(Marketplace)]
    Marketplace --> ITClaim[IT Team nhận triển khai]
    ITClaim --> Implementation[(In Implementation)]
    Implementation --> End([Kết thúc])
    
    Rejected --> End

    style Start fill:#90EE90
    style End fill:#FFB6C1
    style Approved fill:#00FF00
    style Rejected fill:#FF6B6B
    style ReadyOrch fill:#FFD700
    style ReadyComm fill:#FFD700
```

---

## Quy trình Chi tiết theo Swimlane

### 1. Idea Submission & Sharpening Process

```mermaid
graph TB
    subgraph "Proposer Lane"
        P1[Tạo ý tưởng mới]
        P2[Điền thông tin:<br/>- Problem/Opportunity<br/>- Proposed Solution<br/>- Expected Benefits<br/>- Beneficiaries<br/>- Scope]
        P3{Submit hoặc<br/>Save Draft?}
        P4[Lưu nháp]
        P5[Gửi ý tưởng]
        P6[Tham gia thảo luận]
    end
    
    subgraph "Sharpener Lane"
        S1[Nhận ý tưởng mới]
        S2[Đọc và phân tích]
        S3[Thêm bình luận góp ý]
        S4[Trao đổi với Proposer]
        S5{Ý tưởng<br/>hoàn chỉnh?}
        S6[Mark as Ready]
    end
    
    P1 --> P2
    P2 --> P3
    P3 -->|Draft| P4
    P3 -->|Submit| P5
    P5 --> S1
    S1 --> S2
    S2 --> S3
    S3 --> S4
    S4 --> P6
    P6 --> S4
    S4 --> S5
    S5 -->|No| S3
    S5 -->|Yes| S6
    S6 --> Ready([Ready for<br/>Orchestration])
    
    style Ready fill:#FFD700
```

### 2. Orchestrator Assignment Process

```mermaid
graph TB
    subgraph "Orchestrator - Evaluator Assignment"
        O1[Xem danh sách ý tưởng<br/>Ready for Orchestration]
        O2[Chọn ý tưởng]
        O3[Xem thông tin ý tưởng]
        O4[Chọn Judges<br/>từ danh sách available]
        O5{Số lượng<br/>Judges >= 1?}
        O6[Assign Evaluators]
    end
    
    subgraph "System"
        SYS1[Tạo Judge Assignments]
        SYS2[Cập nhật status:<br/>evaluators_assigned]
        SYS3[Gửi thông báo<br/>cho Judges]
    end
    
    O1 --> O2
    O2 --> O3
    O3 --> O4
    O4 --> O5
    O5 -->|No| O4
    O5 -->|Yes| O6
    O6 --> SYS1
    SYS1 --> SYS2
    SYS2 --> SYS3
    SYS3 --> EvalPhase([Evaluation Phase])
    
    style EvalPhase fill:#87CEEB
```

### 3. Evaluation Process (Parallel)

```mermaid
graph TB
    subgraph "Judge 1"
        J1_1[Nhận thông báo]
        J1_2[Xem ý tưởng]
        J1_3[Đánh giá 7 tiêu chí:<br/>1. Market Need<br/>2. Expected Benefits<br/>3. Strategic Fit<br/>4. Technical Feasibility<br/>5. Resource/Sponsor<br/>6. Risk Assessment<br/>7. Scalability]
        J1_4[Nhập điểm và nhận xét]
        J1_5[Submit Evaluation]
    end
    
    subgraph "Judge 2"
        J2_1[Nhận thông báo]
        J2_2[Xem ý tưởng]
        J2_3[Đánh giá 7 tiêu chí]
        J2_4[Nhập điểm và nhận xét]
        J2_5[Submit Evaluation]
    end
    
    subgraph "Judge N"
        JN_1[Nhận thông báo]
        JN_2[Xem ý tưởng]
        JN_3[Đánh giá 7 tiêu chí]
        JN_4[Nhập điểm và nhận xét]
        JN_5[Submit Evaluation]
    end
    
    subgraph "System Auto-Check"
        SYS_C1{Tất cả Judges<br/>đã đánh giá?}
        SYS_C2[Cập nhật status:<br/>ready_for_committee_assignment]
    end
    
    Start([Evaluators Assigned]) --> J1_1
    Start --> J2_1
    Start --> JN_1
    
    J1_1 --> J1_2 --> J1_3 --> J1_4 --> J1_5
    J2_1 --> J2_2 --> J2_3 --> J2_4 --> J2_5
    JN_1 --> JN_2 --> JN_3 --> JN_4 --> JN_5
    
    J1_5 --> SYS_C1
    J2_5 --> SYS_C1
    JN_5 --> SYS_C1
    
    SYS_C1 -->|No| Wait[Chờ judges khác]
    SYS_C1 -->|Yes| SYS_C2
    SYS_C2 --> CommAssign([Ready for<br/>Committee Assignment])
    
    style CommAssign fill:#FFD700
```

### 4. Committee Assignment & Decision

```mermaid
graph TB
    subgraph "Orchestrator - Committee Assignment"
        OC1[Xem danh sách ý tưởng<br/>Ready for Committee]
        OC2[Chọn ý tưởng]
        OC3[Xem điểm trung bình<br/>và các đánh giá]
        OC4[Chọn ĐÚNG 2<br/>Committee Members]
        OC5{Số lượng<br/>= 2?}
        OC6[Assign Committee]
    end
    
    subgraph "System"
        SYS_CA1[Tạo Committee Assignments]
        SYS_CA2[Cập nhật status:<br/>committee_assigned]
        SYS_CA3[Gửi thông báo<br/>cho Committee]
    end
    
    subgraph "Committee Member 1"
        CM1_1[Nhận thông báo]
        CM1_2[Xem ý tưởng và evaluations]
        CM1_3[Thảo luận với CM2]
        CM1_4{Đồng ý?}
    end
    
    subgraph "Committee Member 2"
        CM2_1[Nhận thông báo]
        CM2_2[Xem ý tưởng và evaluations]
        CM2_3[Thảo luận với CM1]
        CM2_4{Đồng ý?}
    end
    
    OC1 --> OC2
    OC2 --> OC3
    OC3 --> OC4
    OC4 --> OC5
    OC5 -->|No| OC4
    OC5 -->|Yes| OC6
    OC6 --> SYS_CA1
    SYS_CA1 --> SYS_CA2
    SYS_CA2 --> SYS_CA3
    
    SYS_CA3 --> CM1_1
    SYS_CA3 --> CM2_1
    
    CM1_1 --> CM1_2
    CM2_1 --> CM2_2
    
    CM1_2 --> CM1_3
    CM2_2 --> CM2_3
    
    CM1_3 --> CM1_4
    CM2_3 --> CM2_4
    
    CM1_4 -->|Approve| Approved
    CM1_4 -->|Reject| Rejected
    CM2_4 -->|Approve| Approved
    CM2_4 -->|Reject| Rejected
    
    Approved([Approved -<br/>Marketplace])
    Rejected([Rejected -<br/>End])
    
    style Approved fill:#00FF00
    style Rejected fill:#FF6B6B
```

---

## Trạng thái (Status) của Ý tưởng

| Status | Mô tả | Người có quyền truy cập |
|--------|-------|-------------------------|
| `draft` | Bản nháp, chưa gửi | Proposer |
| `submitted` | Đã gửi, chờ sharpener | Proposer, Sharpener |
| `in_sharpening` | Đang được mài giũa | Proposer, Sharpener |
| `ready_for_orchestration` | Sẵn sàng, chờ phân công judges | Orchestrator |
| `evaluators_assigned` | Đã phân công judges, đang chờ đánh giá | Assigned Judges |
| `ready_for_committee_assignment` | Đã đánh giá xong, chờ phân công hội đồng | Orchestrator |
| `committee_assigned` | Đã phân công hội đồng, chờ quyết định | Assigned Committee |
| `approved` | Được phê duyệt | IT Team (Marketplace) |
| `rejected` | Bị từ chối | - |

---

## Các Điểm Decision (Decision Points)

### 1. Sharpening Complete?
- **Người quyết định**: Sharpener
- **Điều kiện**: Ý tưởng đã đủ thông tin và rõ ràng
- **Hành động**: Mark as Ready → chuyển sang Orchestration

### 2. All Judges Evaluated?
- **Người quyết định**: System (tự động)
- **Điều kiện**: Số lượng evaluations = Số lượng assigned judges
- **Hành động**: Tự động chuyển sang ready_for_committee_assignment

### 3. Committee Decision
- **Người quyết định**: 2 Committee Members
- **Điều kiện**: Consensus hoặc majority vote
- **Hành động**: 
  - Approve → Marketplace
  - Reject → End

---

## Các Gateway & Logic

### Parallel Gateway (Evaluation)
- **Type**: AND Gateway (Parallel Split)
- **Mô tả**: Nhiều judges đánh giá cùng lúc, độc lập
- **Join**: Đợi tất cả judges hoàn thành

### Exclusive Gateway (Decision)
- **Type**: XOR Gateway
- **Mô tả**: Committee chọn 1 trong 2: Approve hoặc Reject
- **Rule**: Quyết định cuối cùng, không thể rollback

---

## Notification Flow

```mermaid
graph LR
    E1[Sharpener marks ready] -->|Notify| O1[Orchestrator]
    O1 -->|Assign| J1[Judge 1]
    O1 -->|Assign| J2[Judge 2]
    O1 -->|Assign| JN[Judge N]
    
    J1 -->|Complete| SYS[System]
    J2 -->|Complete| SYS
    JN -->|Complete| SYS
    
    SYS -->|All complete| O2[Orchestrator]
    O2 -->|Assign| C1[Committee 1]
    O2 -->|Assign| C2[Committee 2]
    
    C1 -->|Decide| P[Proposer]
    C2 -->|Decide| P
```

---

## Activity Diagram (Quy trình hoàn chỉnh)

```mermaid
stateDiagram-v2
    [*] --> Draft: Create Idea
    Draft --> Submitted: Submit
    Draft --> Draft: Save
    
    Submitted --> InSharpening: Sharpener opens
    InSharpening --> InSharpening: Discussion
    InSharpening --> ReadyForOrchestration: Mark Ready
    
    ReadyForOrchestration --> EvaluatorsAssigned: Orchestrator assigns Judges
    
    EvaluatorsAssigned --> EvaluatorsAssigned: Judges evaluating
    EvaluatorsAssigned --> ReadyForCommitteeAssignment: All evaluations complete
    
    ReadyForCommitteeAssignment --> CommitteeAssigned: Orchestrator assigns Committee
    
    CommitteeAssigned --> Approved: Committee approves
    CommitteeAssigned --> Rejected: Committee rejects
    
    Approved --> [*]: IT implements
    Rejected --> [*]: End
```

---

## Timing & SLA (Service Level Agreement)

| Giai đoạn | SLA đề xuất | Người chịu trách nhiệm |
|-----------|-------------|------------------------|
| Sharpening | 3-5 ngày làm việc | Sharpener |
| Orchestrator Assignment (Judges) | 1 ngày làm việc | Orchestrator |
| Evaluation | 5-7 ngày làm việc | Judges |
| Orchestrator Assignment (Committee) | 1 ngày làm việc | Orchestrator |
| Committee Decision | 2-3 ngày làm việc | Committee |

---

## Lưu ý về BPMN

### Ký hiệu cơ bản:
- **Hình oval**: Start/End Event
- **Hình chữ nhật**: Activity/Task
- **Hình th菱形**: Gateway (Decision Point)
- **Hình chữ nhật bo góc**: Sub-process
- **Mũi tên**: Sequence Flow

### Best Practices:
1. Mỗi process nên có 1 start và 1+ end events
2. Sử dụng swimlanes để phân tách vai trò
3. Đặt tên activities bằng động từ (Verb + Noun)
4. Gateway phải có ít nhất 2 paths đi ra
5. Tránh crossing lines (lines không nên cắt nhau)

---

## Tool đề xuất để vẽ BPMN

1. **Camunda Modeler** (miễn phí, open-source)
2. **draw.io / diagrams.net** (web-based, miễn phí)
3. **Lucidchart** (trả phí, có trial)
4. **Bizagi Modeler** (miễn phí)
5. **Visual Paradigm** (trả phí)

---

## Export & Integration

Các file BPMN thường được export dưới định dạng:
- `.bpmn` (XML format) - có thể import vào các công cụ khác
- `.svg` / `.png` - để embed vào tài liệu
- `.pdf` - để in hoặc chia sẻ

Bạn có thể sử dụng các diagram Mermaid trong file này và render chúng bằng:
- GitHub/GitLab (hỗ trợ native Mermaid)
- VS Code với extension Mermaid
- Mermaid Live Editor: https://mermaid.live/

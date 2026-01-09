# Quy trình Kiểm thử Hệ thống - Ideas Market

## 📋 Tổng quan

Tài liệu này mô tả quy trình kiểm thử toàn diện cho hệ thống Ideas Market trước khi public/deploy ra môi trường production. Mục tiêu là đảm bảo chất lượng, độ tin cậy, và trải nghiệm người dùng tốt nhất.

### Mục tiêu Kiểm thử

- ✅ **Functional Correctness**: Tất cả tính năng hoạt động đúng theo yêu cầu
- ✅ **Data Integrity**: Dữ liệu được lưu trữ và xử lý chính xác
- ✅ **Security**: Không có lỗ hổng bảo mật nghiêm trọng
- ✅ **Performance**: Response time < 2s cho 95% requests
- ✅ **Usability**: Người dùng có thể hoàn thành tasks dễ dàng
- ✅ **Reliability**: Hệ thống ổn định với uptime > 99%

### Test Pyramid Strategy

```mermaid
graph TB
    subgraph "Test Pyramid"
        E2E[E2E Tests<br/>10%<br/>Browser automation]
        Integration[Integration Tests<br/>30%<br/>API + DB]
        Unit[Unit Tests<br/>60%<br/>PHP + JS]
    end
    
    Unit --> Integration
    Integration --> E2E
    
    style E2E fill:#f44336,color:#fff
    style Integration fill:#ff9800,color:#fff
    style Unit fill:#4caf50,color:#fff
```

---

## 1. Unit Testing

### 1.1. Backend Unit Tests (PHPUnit)

#### Setup

```bash
# Install PHPUnit
docker compose exec app composer require --dev phpunit/phpunit

# Create phpunit.xml
docker compose exec app php artisan test
```

#### Test Coverage Targets

| Component | Coverage Target | Priority |
|-----------|----------------|----------|
| Models (Eloquent) | 80% | 🔴 High |
| Controllers | 70% | 🟡 Medium |
| Services/Helpers | 90% | 🔴 High |
| Form Requests | 60% | 🟢 Low |

#### Critical Test Cases

**Models:**

```php
// tests/Unit/IdeaModelTest.php
✅ Test idea creation với tất cả required fields
✅ Test idea relationships (user, comments, evaluations)
✅ Test idea status transitions (draft → submitted → evaluated → approved)
✅ Test idea scopes (byStatus, forUser, etc.)
✅ Test idea attributes (computed properties, accessors)
```

**Controllers:**

```php
// tests/Unit/IdeaControllerTest.php
✅ Test authorization (only owner can edit draft)
✅ Test validation rules
✅ Test business logic (status updates, notifications)
✅ Test error handling
```

#### Commands to Run

```bash
# Run all unit tests
docker compose exec app php artisan test --testsuite=Unit

# Run với coverage
docker compose exec app php artisan test --coverage --min=70

# Run specific test
docker compose exec app php artisan test --filter=IdeaModelTest
```

### 1.2. Frontend Unit Tests (Jest/Vitest)

#### Setup

```bash
# Install Vitest
docker compose exec node npm install -D vitest @testing-library/react @testing-library/jest-dom
```

#### Test Coverage Targets

| Component Type | Coverage Target | Priority |
|----------------|----------------|----------|
| Utility Functions | 90% | 🔴 High |
| React Components | 60% | 🟡 Medium |
| Hooks | 70% | 🟡 Medium |

#### Critical Test Cases

```javascript
// resources/js/__tests__/components/FilePreviewModal.test.jsx
✅ Test modal open/close
✅ Test image preview
✅ Test PDF preview
✅ Test download functionality
✅ Test error handling (file not found)

// resources/js/__tests__/utils/validation.test.js
✅ Test email validation
✅ Test form field validation
✅ Test file size/type validation
```

---

## 2. Integration Testing

### 2.1. API Integration Tests

#### Test Cases by Workflow

**Idea Submission Workflow:**

```php
// tests/Feature/IdeaSubmissionTest.php

✅ Test complete idea submission flow:
   1. User creates draft idea
   2. Uploads attachments
   3. Submits for sharpening
   4. Verify email notification sent
   5. Verify status changed to 'submitted'
   6. Verify activity log created

✅ Test validation errors:
   - Missing required fields
   - Invalid file types
   - File size exceeds limit

✅ Test authorization:
   - Unauthenticated user cannot create idea
   - User can only edit own ideas
```

**Sharpening Workflow:**

```php
// tests/Feature/SharpeningWorkflowTest.php

✅ Test sharpener receives ideas
✅ Test adding comments
✅ Test marking idea as ready
✅ Test notification to orchestrator
✅ Test status transition validation
```

**Evaluation Workflow:**

```php
// tests/Feature/EvaluationWorkflowTest.php

✅ Test orchestrator assigns judges
✅ Test judge submits evaluation
✅ Test score validation (1-5 range)
✅ Test aggregate score calculation
✅ Test all-judges-completed check
✅ Test notification to committee
```

**Committee Decision Workflow:**

```php
// tests/Feature/CommitteeDecisionTest.php

✅ Test committee views pending ideas
✅ Test GO decision → status 'approved' + publish to marketplace
✅ Test KILL decision → status 'rejected' + hide from public
✅ Test HOLD decision → status 'on_hold'
✅ Test decision rationale recording
```

**Marketplace Workflow:**

```php
// tests/Feature/MarketplaceTest.php

✅ Test approved ideas visible in marketplace
✅ Test filtering and search
✅ Test IT team claims idea
✅ Test claimed idea status change
✅ Test only approved ideas shown
```

### 2.2. Database Integration Tests

```php
// tests/Feature/DatabaseIntegrationTest.php

✅ Test foreign key constraints
✅ Test cascade deletes
✅ Test unique constraints
✅ Test indexes performance
✅ Test transactions rollback
✅ Test concurrent updates (optimistic locking)
```

### 2.3. File Storage Tests

```php
// tests/Feature/FileStorageTest.php

✅ Test file upload
✅ Test file download
✅ Test file deletion
✅ Test storage symlink exists
✅ Test file permissions
✅ Test supported file types (pdf, jpg, png, docx)
```

---

## 3. End-to-End (E2E) Testing

### 3.1. Setup Browser Testing

**Option 1: Laravel Dusk**

```bash
docker compose exec app composer require --dev laravel/dusk
docker compose exec app php artisan dusk:install
```

**Option 2: Playwright (Recommended)**

```bash
docker compose exec node npm install -D @playwright/test
docker compose exec node npx playwright install
```

### 3.2. Critical User Journeys

#### Journey 1: Complete Idea Lifecycle

```javascript
// tests/e2e/idea-lifecycle.spec.js

test('Complete idea lifecycle from submission to claim', async ({ page }) => {
  // 1. Proposer creates and submits idea
  await page.goto('/login');
  await loginAs(page, 'proposer@test.com');
  await page.click('text=Submit Idea');
  await fillIdeaForm(page, testIdea);
  await uploadFile(page, 'test.pdf');
  await page.click('text=Submit for Sharpening');
  await expect(page.locator('.success-message')).toBeVisible();
  
  // 2. Sharpener reviews and marks ready
  await loginAs(page, 'sharpener@test.com');
  await page.goto('/sharpening/inbox');
  await page.click(`text=${testIdea.title}`);
  await page.fill('#comment', 'Great idea!');
  await page.click('text=Add Comment');
  await page.click('text=Mark as Ready');
  
  // 3. Orchestrator assigns judges
  await loginAs(page, 'orchestrator@test.com');
  await page.goto('/orchestrator');
  await assignJudges(page, testIdea.id, ['judge1@test.com', 'judge2@test.com']);
  
  // 4. Judges evaluate
  for (const judge of ['judge1@test.com', 'judge2@test.com']) {
    await loginAs(page, judge);
    await page.goto(`/evaluation/${testIdea.id}`);
    await submitEvaluation(page, { strategic: 4, feasibility: 5, growth: 4 });
  }
  
  // 5. Committee approves
  await loginAs(page, 'committee@test.com');
  await page.goto('/committee');
  await page.click(`text=${testIdea.title}`);
  await page.click('text=GO');
  await page.fill('#rationale', 'Strong business case');
  await page.click('text=Submit Decision');
  
  // 6. IT Team claims
  await loginAs(page, 'itteam@test.com');
  await page.goto('/marketplace');
  await expect(page.locator(`text=${testIdea.title}`)).toBeVisible();
  await page.click(`text=${testIdea.title}`);
  await page.click('text=Claim Idea');
  await expect(page.locator('text=POC started')).toBeVisible();
});
```

#### Journey 2: Authentication & Authorization

```javascript
// tests/e2e/auth.spec.js

✅ Test user registration
✅ Test email verification
✅ Test login với valid credentials
✅ Test login với invalid credentials
✅ Test password reset flow
✅ Test logout
✅ Test unauthorized access redirects to login
✅ Test role-based access (judge cannot access committee pages)
```

#### Journey 3: File Handling

```javascript
// tests/e2e/file-handling.spec.js

✅ Test upload single file
✅ Test upload multiple files
✅ Test file preview (image, PDF)
✅ Test file download
✅ Test file deletion
✅ Test invalid file type rejection
✅ Test file size limit enforcement
```

### 3.3. Cross-browser Testing

```javascript
// playwright.config.js
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
]
```

---

## 4. Manual Testing Checklist

### 4.1. Functional Testing

#### Authentication Module

- [ ] Đăng ký tài khoản mới
  - [ ] Với email hợp lệ
  - [ ] Với email duplicate (expect error)
  - [ ] Với password yếu (expect error)
- [ ] Xác thực email
  - [ ] Click link trong email verification
  - [ ] Verify email_verified_at được set
- [ ] Đăng nhập
  - [ ] Với credentials đúng
  - [ ] Với credentials sai
  - [ ] Remember me checkbox
- [ ] Quên mật khẩu
  - [ ] Request password reset
  - [ ] Nhận email reset link
  - [ ] Reset password thành công
- [ ] Đăng xuất

#### Idea Management Module

- [ ] **Proposer: Create Idea**
  - [ ] Tạo draft idea
  - [ ] Auto-save hoạt động
  - [ ] Validate required fields
  - [ ] Upload attachments (PDF, images)
  - [ ] Submit for sharpening
  - [ ] Verify email notification gửi đến sharpener

- [ ] **Proposer: Edit Idea**
  - [ ] Chỉnh sửa draft idea
  - [ ] Không thể edit idea đã submitted (sau khi submit)
  - [ ] Delete attachment
  - [ ] Add new attachment

- [ ] **Proposer: View Own Ideas**
  - [ ] View list of own ideas
  - [ ] Filter by status
  - [ ] View idea details
  - [ ] View activity log

#### Sharpening Module

- [ ] **Sharpener: Inbox**
  - [ ] View assigned ideas
  - [ ] Filter by status
  - [ ] Click vào idea để review

- [ ] **Sharpener: Review Idea**
  - [ ] Xem đầy đủ idea details
  - [ ] Add comment
  - [ ] Edit own comment
  - [ ] Delete own comment
  - [ ] Mark as ready for evaluation
  - [ ] Verify notification gửi đến orchestrator

#### Orchestrator Module

- [ ] **Assign Judges**
  - [ ] View ideas ready for evaluation
  - [ ] Select multiple judges
  - [ ] Assign judges to idea
  - [ ] Verify judges receive email notifications

- [ ] **Assign Committee Members**
  - [ ] View evaluated ideas
  - [ ] Select committee members
  - [ ] Assign to idea
  - [ ] Verify committee receives notifications

#### Evaluation Module

- [ ] **Judge: Evaluate Idea**
  - [ ] View assigned evaluations
  - [ ] Open evaluation form
  - [ ] Score 3 criteria (1-5 scale)
  - [ ] Add comments for each criterion
  - [ ] Submit evaluation
  - [ ] Verify cannot edit after submission

- [ ] **Judge: View Completed Evaluations**
  - [ ] View own submitted evaluations
  - [ ] View evaluation history

#### Committee Module

- [ ] **Committee: Review Evaluations**
  - [ ] View assigned ideas với aggregate scores
  - [ ] View individual judge scores
  - [ ] View judge comments

- [ ] **Committee: Make Decision**
  - [ ] Select GO decision
    - [ ] Verify idea status → 'approved'
    - [ ] Verify idea published to marketplace
  - [ ] Select KILL decision
    - [ ] Verify idea status → 'rejected'
    - [ ] Verify idea hidden from marketplace
  - [ ] Select HOLD decision
    - [ ] Verify idea status → 'on_hold'
  - [ ] Add decision rationale

#### Marketplace Module

- [ ] **Browse Marketplace**
  - [ ] View all approved ideas
  - [ ] Filter by category/date
  - [ ] Search by keyword
  - [ ] Sort by score/date

- [ ] **IT Team: Claim Idea**
  - [ ] Click idea details
  - [ ] View full evaluation results
  - [ ] Click "Claim Idea"
  - [ ] Verify idea status → 'in_progress'
  - [ ] Verify claimed_by và claimed_at

#### Admin Module

- [ ] **User Management**
  - [ ] View all users
  - [ ] Create new user
  - [ ] Edit user
    - [ ] Toggle role permissions (can_propose, can_sharpen, etc.)
    - [ ] Set is_admin
  - [ ] Delete user
  - [ ] Search users

- [ ] **View All Ideas**
  - [ ] View ideas với all statuses (including KILL/HOLD)
  - [ ] Filter by status
  - [ ] View idea details

### 4.2. UI/UX Testing

- [ ] **Navigation**
  - [ ] All navigation links work
  - [ ] Active page highlighted in nav
  - [ ] Breadcrumbs accurate
  - [ ] Back button behavior correct

- [ ] **Forms**
  - [ ] All form fields render correctly
  - [ ] Validation errors display inline
  - [ ] Success messages display after submit
  - [ ] Form autofocus on first field
  - [ ] Tab order logical

- [ ] **Responsiveness**
  - [ ] Desktop (1920x1080) ✅
  - [ ] Laptop (1366x768) ✅
  - [ ] Tablet (768x1024) ⚠️ (optional)
  - [ ] Mobile (375x667) ⚠️ (optional)

- [ ] **Loading States**
  - [ ] Spinners show during async operations
  - [ ] Skeleton screens for data loading
  - [ ] Disable buttons during submission

- [ ] **Error Handling**
  - [ ] 404 page displays for invalid routes
  - [ ] 500 error page for server errors
  - [ ] Network error messages
  - [ ] Validation error messages clear

### 4.3. Data Validation Testing

#### Input Validation

- [ ] **Idea Form**
  - [ ] Required fields validation
  - [ ] Max length validation (title, descriptions)
  - [ ] XSS prevention (script tags stripped)
  - [ ] SQL injection prevention

- [ ] **File Upload**
  - [ ] File type validation (only PDF, images, docs)
  - [ ] File size limit (max 10MB)
  - [ ] Virus scan (if implemented)
  - [ ] Multiple files handling

- [ ] **Evaluation Scores**
  - [ ] Score range 1-5
  - [ ] Required comments for low scores
  - [ ] Cannot submit incomplete evaluation

#### Business Logic Validation

- [ ] **Status Transitions**
  - [ ] Cannot go from 'approved' back to 'draft'
  - [ ] Cannot skip stages (e.g., draft → evaluated)
  - [ ] Proper state machine enforcement

- [ ] **Permissions**
  - [ ] Users can only edit own ideas (when draft)
  - [ ] Judges can only evaluate assigned ideas
  - [ ] Committee can only decide on evaluated ideas
  - [ ] Admin can view all, edit as needed

---

## 5. Performance Testing

### 5.1. Load Testing

**Tool: Apache Bench hoặc K6**

```bash
# Install k6
docker run --rm -i grafana/k6 run - < load-test.js
```

#### Load Test Scenarios

**Scenario 1: List Ideas (Read-heavy)**

```javascript
// load-tests/list-ideas.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 50 },  // Ramp up to 50 users
    { duration: '3m', target: 50 },  // Stay at 50 users
    { duration: '1m', target: 100 }, // Ramp to 100 users
    { duration: '3m', target: 100 }, // Stay at 100
    { duration: '1m', target: 0 },   // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'], // 95% requests < 2s
    http_req_failed: ['rate<0.05'],    // Error rate < 5%
  },
};

export default function () {
  const res = http.get('http://localhost:8000/ideas');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 2s': (r) => r.timings.duration < 2000,
  });
  sleep(1);
}
```

**Scenario 2: Submit Idea (Write-heavy)**

```javascript
✅ Test 20 concurrent idea submissions
✅ Verify database handles concurrent writes
✅ Check for race conditions
✅ Monitor response times
```

**Scenario 3: File Upload**

```javascript
✅ Test concurrent file uploads (10 users)
✅ Monitor disk I/O
✅ Check memory usage
✅ Verify no file corruption
```

### 5.2. Performance Benchmarks

| Endpoint | Target (p95) | Acceptable (p95) | Current |
|----------|--------------|------------------|---------|
| `/ideas` (list) | < 500ms | < 1000ms | ⏱️ TBD |
| `/ideas/{id}` (show) | < 300ms | < 800ms | ⏱️ TBD |
| `/ideas` (create) | < 1000ms | < 2000ms | ⏱️ TBD |
| `/evaluation` (submit) | < 800ms | < 1500ms | ⏱️ TBD |
| File upload (5MB) | < 3s | < 5s | ⏱️ TBD |

### 5.3. Database Performance

```sql
-- Check slow queries
SHOW FULL PROCESSLIST;

-- Analyze query performance
EXPLAIN SELECT * FROM ideas WHERE status = 'approved';

-- Check missing indexes
SELECT * FROM ideas WHERE user_id = 1; -- Should use index on user_id
```

**Optimization Checklist:**

- [ ] Add index on `ideas.status`
- [ ] Add index on `ideas.user_id`
- [ ] Add composite index on `judge_assignments(idea_id, user_id)`
- [ ] Add index on `evaluations.idea_id`
- [ ] Implement query caching for marketplace
- [ ] Eager load relationships to avoid N+1 queries

---

## 6. Security Testing

### 6.1. OWASP Top 10 Checklist

#### A01: Broken Access Control

- [ ] **Vertical Privilege Escalation**
  - [ ] Regular user cannot access `/admin/*` routes
  - [ ] Judge cannot access committee pages
  - [ ] User cannot edit others' ideas

- [ ] **Horizontal Privilege Escalation**
  - [ ] User A cannot view/edit User B's drafts
  - [ ] Test IDOR: `/ideas/1` vs `/ideas/2` (different owners)

- [ ] **Direct Object Reference**
  - [ ] Test `/ideas/{id}/edit` with unauthorized ID
  - [ ] Test `/evaluation/{id}` for non-assigned judge

#### A02: Cryptographic Failures

- [ ] Passwords hashed (bcrypt/argon2) ✅
- [ ] HTTPS enforced in production
- [ ] Sensitive data encrypted at rest (if applicable)
- [ ] No passwords in logs or error messages

#### A03: Injection

- [ ] **SQL Injection**
  - [ ] Test search field: `' OR '1'='1`
  - [ ] Test filter params: `?status=approved'; DROP TABLE ideas;--`
  - [ ] Verify Eloquent ORM prevents SQL injection ✅

- [ ] **XSS (Cross-Site Scripting)**
  - [ ] Test idea description: `<script>alert('XSS')</script>`
  - [ ] Test comment field: `<img src=x onerror=alert('XSS')>`
  - [ ] Verify React escapes output by default ✅

- [ ] **Command Injection**
  - [ ] Test file upload filename: `test.pdf; rm -rf /`
  - [ ] Verify server validates filenames

#### A04: Insecure Design

- [ ] **Rate Limiting**
  - [ ] Test login brute force (expect rate limit after 5 attempts)
  - [ ] Test API abuse (expect throttling)

- [ ] **CSRF Protection**
  - [ ] Verify CSRF token required for POST/PUT/DELETE
  - [ ] Test submitting form without CSRF token

#### A05: Security Misconfiguration

- [ ] `APP_DEBUG=false` in production
- [ ] Error messages don't expose stack traces
- [ ] Directory listing disabled
- [ ] Default credentials changed
- [ ] Unnecessary services disabled

#### A06: Vulnerable Components

- [ ] Run `composer audit` for PHP dependencies
- [ ] Run `npm audit` for Node dependencies
- [ ] Update all packages to latest stable versions
- [ ] Monitor CVE databases for Laravel/React vulnerabilities

#### A07: Identification and Authentication Failures

- [ ] Strong password policy (min 8 chars, complexity)
- [ ] Account lockout after failed attempts
- [ ] Session timeout (30 minutes idle)
- [ ] Secure password reset flow
- [ ] No password in URLs or logs

#### A08: Software and Data Integrity Failures

- [ ] Verify file upload integrity (hash check)
- [ ] Validate file types server-side (not just extension)
- [ ] Check file magic bytes, not just extension

#### A09: Security Logging Failures

- [ ] Log authentication attempts (success/failure)
- [ ] Log authorization failures
- [ ] Log critical actions (idea approval, user deletion)
- [ ] Protect logs from unauthorized access
- [ ] Implement log rotation

#### A10: Server-Side Request Forgery (SSRF)

- [ ] Validate any user-provided URLs
- [ ] Whitelist allowed domains
- [ ] Disable URL fetching if not needed

### 6.2. Security Testing Tools

```bash
# PHP security scanner
docker compose exec app composer require --dev enlightn/security-checker
docker compose exec app php artisan security-check

# OWASP ZAP (external tool)
# Run ZAP against http://localhost:8000

# Nikto web scanner
nikto -h http://localhost:8000
```

---

## 7. User Acceptance Testing (UAT)

### 7.1. UAT Planning

**Participants:**
- 2-3 Proposers (actual end users)
- 1-2 Sharpeners
- 1-2 Judges
- 1 Committee member
- 1 IT Team member
- 1 Admin

**Duration:** 2 weeks

**Environment:** Staging (cloned from production config)

### 7.2. UAT Test Scenarios

#### Scenario 1: Proposer Journey

**Objective:** Submit an idea and track it through the system

**Steps:**
1. Đăng nhập vào hệ thống
2. Tạo ý tưởng mới
3. Upload file đính kèm
4. Lưu draft và quay lại sau
5. Hoàn thiện và submit
6. Theo dõi progress qua dashboard
7. Xem comments từ sharpener
8. Xem kết quả đánh giá

**Success Criteria:**
- Hoàn thành tất cả steps trong < 15 phút
- Không gặp lỗi blocking
- UI/UX trực quan và dễ hiểu

#### Scenario 2: Complete Workflow

**Objective:** Một ý tưởng đi từ đầu đến cuối quy trình

**Participants:** All roles

**Success Criteria:**
- Idea đi qua tất cả stages
- Mỗi stakeholder nhận notification đúng lúc
- Status updates chính xác
- Marketplace hiển thị idea sau khi approved

### 7.3. UAT Feedback Collection

**Feedback Form:**

```markdown
## UAT Feedback Form

**Tester:** _____________________
**Role:** _____________________
**Date:** _____________________

### Usability (1-5)
- Dễ sử dụng: [ 1 ] [ 2 ] [ 3 ] [ 4 ] [ 5 ]
- Giao diện trực quan: [ 1 ] [ 2 ] [ 3 ] [ 4 ] [ 5 ]
- Navigation rõ ràng: [ 1 ] [ 2 ] [ 3 ] [ 4 ] [ 5 ]

### Functionality (1-5)
- Tính năng hoạt động đúng: [ 1 ] [ 2 ] [ 3 ] [ 4 ] [ 5 ]
- Performance tốt: [ 1 ] [ 2 ] [ 3 ] [ 4 ] [ 5 ]

### Bugs Found
1. _____________________
2. _____________________

### Suggestions
_____________________
_____________________

### Overall Satisfaction (1-10): _____
```

---

## 8. Bug Tracking & Resolution

### 8.1. Bug Severity Levels

```mermaid
graph LR
    Critical[🔴 Critical<br/>Blocks release] --> P0[Priority 0<br/>Fix immediately]
    High[🟠 High<br/>Major feature broken] --> P1[Priority 1<br/>Fix before release]
    Medium[🟡 Medium<br/>Minor issue] --> P2[Priority 2<br/>Fix in next sprint]
    Low[🟢 Low<br/>Cosmetic] --> P3[Priority 3<br/>Backlog]
    
    style Critical fill:#f44336,color:#fff
    style High fill:#ff9800,color:#fff
    style Medium fill:#ffc107,color:#000
    style Low fill:#4caf50,color:#fff
```

### 8.2. Bug Report Template

```markdown
## Bug Report #XXX

**Title:** Brief description

**Severity:** [ Critical | High | Medium | Low ]

**Environment:**
- OS: Windows 10 / macOS / Linux
- Browser: Chrome 120 / Firefox 121 / Safari 17
- App Version: v1.0.0-beta

**Steps to Reproduce:**
1. Go to /ideas/create
2. Fill in all fields
3. Click Submit
4. ...

**Expected Behavior:**
Idea should be submitted successfully

**Actual Behavior:**
500 error displayed

**Screenshots:**
[Attach screenshot]

**Error Logs:**
```
[2026-01-08 10:30:00] local.ERROR: ...
```

**Assigned To:** _____

**Status:** [ Open | In Progress | Fixed | Closed ]
```

### 8.3. Bug Resolution Workflow

```mermaid
graph LR
    Report[Bug Reported] --> Triage{Severity?}
    Triage -->|Critical| FixNow[Fix Immediately]
    Triage -->|High| Sprint[Add to Sprint]
    Triage -->|Medium/Low| Backlog[Add to Backlog]
    
    FixNow --> Test[Test Fix]
    Sprint --> Test
    
    Test --> Verify{Pass?}
    Verify -->|Yes| Close[Close Bug]
    Verify -->|No| FixNow
    
    style Report fill:#ffc107,color:#000
    style FixNow fill:#f44336,color:#fff
    style Close fill:#4caf50,color:#fff
```

---

## 9. Pre-Release Checklist

### 9.1. Code Quality

- [ ] All linting errors resolved
- [ ] Code review completed
- [ ] No debug code (console.log, dd(), etc.)
- [ ] No commented-out code
- [ ] No hardcoded credentials
- [ ] Environment variables properly configured

### 9.2. Testing

- [ ] Unit tests pass (>70% coverage)
- [ ] Integration tests pass
- [ ] E2E tests pass
- [ ] Manual testing completed
- [ ] UAT completed with approval
- [ ] Performance benchmarks met
- [ ] Security audit passed

### 9.3. Documentation

- [ ] README.md updated
- [ ] API documentation (if applicable)
- [ ] User guide/manual
- [ ] Deployment guide
- [ ] Environment setup guide

### 9.4. Infrastructure

- [ ] Production database backup
- [ ] SSL certificate valid
- [ ] Domain configured
- [ ] Email service configured
- [ ] Monitoring setup (uptime, errors)
- [ ] Logging configured

### 9.5. Data

- [ ] Database migrations tested
- [ ] Seed data for demo/testing
- [ ] Data backup strategy
- [ ] Data retention policy

### 9.6. Launch

- [ ] Staging environment tested
- [ ] Rollback plan prepared
- [ ] Support team briefed
- [ ] Communication plan (announcement email, etc.)
- [ ] Post-launch monitoring plan

---

## 10. Continuous Testing Strategy

### 10.1. CI/CD Integration

```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup PHP
        uses: shivammathur/setup-php@v2
        with:
          php-version: '8.2'
      
      - name: Install Dependencies
        run: composer install
      
      - name: Run Unit Tests
        run: php artisan test --testsuite=Unit
      
      - name: Run Feature Tests
        run: php artisan test --testsuite=Feature
      
      - name: Upload Coverage
        run: php artisan test --coverage-clover coverage.xml
```

### 10.2. Monitoring & Alerting

**Metrics to Monitor:**

- Response time (p50, p95, p99)
- Error rate
- Database query time
- Memory usage
- Disk usage
- Active users
- Failed jobs

**Alerting Thresholds:**

- Error rate > 5%: Warning
- Error rate > 10%: Critical
- Response time p95 > 3s: Warning
- Disk usage > 80%: Warning

---

## Kết luận

Quy trình kiểm thử này đảm bảo Ideas Market được test toàn diện trước khi release. Mục tiêu là **zero critical bugs** và **user satisfaction > 8/10** trong UAT.

### Next Steps:

1. ✅ Implement unit tests (target: 70% coverage)
2. ✅ Setup E2E testing framework (Playwright)
3. ✅ Conduct manual testing theo checklist
4. ✅ Run performance load tests
5. ✅ Security audit với OWASP checklist
6. ✅ Organize UAT session (2 weeks)
7. ✅ Fix all Critical/High bugs
8. ✅ Complete pre-release checklist
9. ✅ Deploy to production

**Estimated Timeline:** 4-6 weeks from testing start to production release.

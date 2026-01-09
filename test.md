# Hướng dẫn Test Web Trước Khi Public - Dành cho Dev

## 🎯 Mục tiêu

Checklist đơn giản để test Ideas Market trước khi public. **Mục tiêu: test xong trong 2-3 giờ**.

---

## ⚙️ Chuẩn bị

### 1. Đảm bảo hệ thống đang chạy

```bash
docker compose ps
# Tất cả containers phải UP
```

### 2. Tạo dữ liệu test

```bash
# Reset database và seed data test
docker compose exec app php artisan migrate:fresh --seed
```

### 3. Tạo tài khoản test cho từng role

Đăng ký 7 tài khoản với các email sau (hoặc tạo qua `/admin/users`):

- `proposer@test.com` - Người đề xuất
- `sharpener@test.com` - Người mài giũa
- `orchestrator@test.com` - Người điều phối
- `judge1@test.com` - Giám khảo 1
- `judge2@test.com` - Giám khảo 2
- `committee@test.com` - Ban điều hành
- `itteam@test.com` - IT Team

**Sau khi tạo:** Vào database hoặc admin panel để set permissions cho từng user:

```sql
-- Example: Set permissions for sharpener
UPDATE users SET can_sharpen = 1 WHERE email = 'sharpener@test.com';

-- Set permissions for orchestrator
UPDATE users SET can_orchestrate = 1 WHERE email = 'orchestrator@test.com';

-- Set permissions for judges
UPDATE users SET can_judge = 1 WHERE email LIKE 'judge%@test.com';

-- Set permissions for committee
UPDATE users SET can_committee = 1 WHERE email = 'committee@test.com';

-- Set admin
UPDATE users SET is_admin = 1 WHERE email = 'proposer@test.com';
```

---

## ✅ Test Workflow Chính (End-to-End)

### Scenario: Một ý tưởng đi từ đầu đến cuối

#### Bước 1: Proposer - Tạo và Submit Ý tưởng

**Login:** `proposer@test.com`

1. [ ] Click "Submit Idea" hoặc vào `/ideas/create`
2. [ ] Điền đầy đủ form:
   - **Why**: "Tăng hiệu suất làm việc của team sales"
   - **What**: "Áp dụng AI chatbot để tự động trả lời khách hàng"
   - **Who**: "Team Sales, Team Support"
   - **How**: "Sử dụng GPT-4 API và train trên data của công ty"
   - **Where**: "Toàn bộ công ty, bắt đầu từ HCM office"
   - **When**: "Q1 2026 - Pilot, Q2 2026 - Rollout"
3. [ ] Click "Save as Draft" → Verify redirect về `/ideas/{id}/edit`
4. [ ] Upload 1-2 file đính kèm (PDF hoặc ảnh)
5. [ ] Click "Submit for Sharpening"
6. [ ] **Verify:**
   - Idea status = "submitted"
   - Có success message
   - Redirect về `/ideas/{id}`

#### Bước 2: Sharpener - Review và Mark Ready

**Login:** `sharpener@test.com`

1. [ ] Vào `/sharpening/inbox`
2. [ ] **Verify:** Thấy idea vừa submit
3. [ ] Click vào idea
4. [ ] Add comment: "Ý tưởng tốt, cần làm rõ thêm về cost"
5. [ ] Click "Add Comment" → Verify comment hiển thị
6. [ ] Click "Mark as Ready for Evaluation"
7. [ ] **Verify:**
   - Idea status = "ready_for_evaluation"
   - Success message

#### Bước 3: Orchestrator - Assign Judges

**Login:** `orchestrator@test.com`

1. [ ] Vào `/orchestrator`
2. [ ] **Verify:** Thấy idea trong danh sách "Ready for Evaluation"
3. [ ] Click "Assign Evaluators"
4. [ ] Chọn 2 judges: `judge1@test.com` và `judge2@test.com`
5. [ ] Click "Assign"
6. [ ] **Verify:**
   - Success message
   - Idea disappear from "Ready" list (hoặc status change)

#### Bước 4: Judges - Đánh giá

**Login:** `judge1@test.com`

1. [ ] Vào `/evaluation`
2. [ ] **Verify:** Thấy idea được assign
3. [ ] Click vào idea
4. [ ] Điền scores:
   - Strategic & Business: 5
   - Feasibility & Risk: 4
   - Growth & Continuity: 5
5. [ ] Điền comments cho từng tiêu chí
6. [ ] Click "Submit Evaluation"
7. [ ] **Verify:** Success message

**Lặp lại với:** `judge2@test.com` (scores khác: 4, 4, 3)

#### Bước 5: Orchestrator - Assign Committee

**Login:** `orchestrator@test.com`

1. [ ] Vào `/orchestrator`
2. [ ] Tab "Assign Committee" (hoặc tương tự)
3. [ ] **Verify:** Idea đã được evaluate xong (status = "evaluated")
4. [ ] Assign committee member: `committee@test.com`
5. [ ] **Verify:** Success message

#### Bước 6: Committee - Make Decision (GO)

**Login:** `committee@test.com`

1. [ ] Vào `/committee`
2. [ ] **Verify:** Thấy idea với aggregate scores
3. [ ] Click vào idea
4. [ ] Review scores từ judges
5. [ ] Chọn decision: **GO**
6. [ ] Điền rationale: "Strong business case and high feasibility"
7. [ ] Click "Submit Decision"
8. [ ] **Verify:**
   - Idea status = "approved"
   - Success message

#### Bước 7: IT Team - Claim từ Marketplace

**Login:** `itteam@test.com`

1. [ ] Vào `/marketplace`
2. [ ] **Verify:** Thấy idea vừa approved
3. [ ] Click vào idea
4. [ ] Click "Claim Idea"
5. [ ] **Verify:**
   - Idea status = "in_progress" (hoặc tương tự)
   - Success message
   - "Claimed by" hiển thị tên user

---

## 🧪 Test Các Tính Năng Khác

### Test Authentication

- [ ] Đăng ký tài khoản mới → Success
- [ ] Login với credentials đúng → Success
- [ ] Login với password sai → Error message
- [ ] Logout → Redirect về login page
- [ ] Access `/ideas/create` khi chưa login → Redirect về login

### Test Permissions

- [ ] Regular user KHÔNG thấy `/admin` menu
- [ ] Non-judge user KHÔNG thấy `/evaluation` page
- [ ] User KHÔNG thể edit idea của người khác
- [ ] User chỉ thấy ideas phù hợp với role

### Test File Upload

- [ ] Upload PDF (< 10MB) → Success
- [ ] Upload ảnh JPG/PNG → Success
- [ ] Upload file quá lớn (> 10MB) → Error message
- [ ] Upload file type không hợp lệ (.exe, .sh) → Error message
- [ ] Preview PDF → Hiển thị correctly
- [ ] Preview image → Hiển thị correctly
- [ ] Download file → File download về máy

### Test Validation

**Idea Form:**
- [ ] Submit form thiếu required fields → Validation errors
- [ ] Submit với all fields valid → Success

**Evaluation Form:**
- [ ] Submit với score ngoài range 1-5 → Error
- [ ] Submit thiếu comment → Error (nếu required)

### Test UI/UX

- [ ] Navigation menu hoạt động
- [ ] Active page highlighted trong menu
- [ ] Back button browser hoạt động bình thường
- [ ] Loading spinner hiển thị khi submit form
- [ ] Success/error messages rõ ràng
- [ ] Responsive trên mobile (optional - mở dev tools, toggle device toolbar)

---

## 🐛 Test Edge Cases (Nâng cao)

### Test Concurrent Access

1. [ ] Mở 2 browsers/incognito windows
2. [ ] Login vào cùng 1 idea ở 2 windows với 2 users khác nhau
3. [ ] User 1 submit evaluation, User 2 cũng submit
4. [ ] **Verify:** Không có data loss, cả 2 evaluations đều saved

### Test Data Integrity

- [ ] Verify idea status transitions đúng (draft → submitted → evaluated → approved)
- [ ] Verify aggregate scores = average của judge scores
- [ ] Verify activity logs được tạo cho mỗi action

### Test Browser Compatibility (Nếu có thời gian)

- [ ] Chrome: Mọi thứ hoạt động ✅
- [ ] Firefox: Check basic workflows
- [ ] Safari: Check basic workflows (nếu có Mac)

---

## 🚨 Critical Bugs Cần Fix Trước Khi Public

Nếu gặp những issues sau, **PHẢI FIX** trước khi public:

### Severity: CRITICAL (Phải fix)

- [ ] ❌ Không login được
- [ ] ❌ Không submit idea được
- [ ] ❌ Database error khi thao tác
- [ ] ❌ File upload fail hoàn toàn
- [ ] ❌ 500 error trên production environment
- [ ] ❌ Data loss (idea mất sau khi submit)
- [ ] ❌ Permissions bypass (user bình thường access được admin panel)

### Severity: HIGH (Nên fix)

- [ ] ⚠️ Email notifications không gửi
- [ ] ⚠️ Aggregate scores sai
- [ ] ⚠️ File preview không hoạt động
- [ ] ⚠️ Status transitions sai
- [ ] ⚠️ Validation logic sai

### Severity: MEDIUM (Có thể fix sau)

- [ ] 🟡 UI không đẹp/responsive
- [ ] 🟡 Loading states thiếu
- [ ] 🟡 Error messages không rõ ràng
- [ ] 🟡 Một số edge cases chưa handle

### Severity: LOW (Có thể ignore)

- [ ] 🟢 Typo trong text
- [ ] 🟢 Icon thiếu
- [ ] 🟢 Colors không consistent
- [ ] 🟢 Minor UI glitches

---

## 📋 Pre-Launch Checklist

### Code & Config

- [ ] `.env` file đã set `APP_ENV=production` và `APP_DEBUG=false`
- [ ] Xóa tất cả `dd()`, `dump()`, `console.log()` trong code
- [ ] Database có backup
- [ ] SSL certificate đã setup (HTTPS)

### Data

- [ ] Xóa test data trong database
- [ ] Seed initial data nếu cần (ví dụ: admin user)

### Testing

- [ ] Run qua toàn bộ workflow chính 1 lần nữa
- [ ] Không có critical bugs
- [ ] Performance acceptable (pages load < 3s)

### Documentation

- [ ] README.md có hướng dẫn cơ bản
- [ ] User guide (nếu có)

---

## ⏱️ Timeline Estimate

- **Full workflow test**: 30-45 phút
- **Các tính năng khác**: 30-45 phút
- **Edge cases**: 30 phút
- **Fix bugs**: 1-2 giờ (tùy bugs)

**Tổng**: ~2-4 giờ

---

## 📝 Bug Tracking (Đơn giản)

Tạo file `BUGS.md` hoặc dùng GitHub Issues:

```markdown
## Bug #1: [Mô tả ngắn]

**Severity:** Critical / High / Medium / Low

**Steps to reproduce:**
1. Go to X
2. Do Y
3. See error

**Expected:** Should show Z
**Actual:** Shows error message

**Screenshot:** [nếu có]

**Fixed?** [ ] Yes [ ] No
```

---

## ✅ Khi Nào Sẵn Sàng Public?

- ✅ Tất cả critical bugs đã fix
- ✅ Workflow chính hoạt động end-to-end
- ✅ Permissions/security working correctly
- ✅ No data loss
- ✅ Production environment tested (staging)

**Nếu đáp ứng được 5 điều trên → SẴN SÀNG PUBLIC! 🚀**

---

## 🆘 Troubleshooting Nhanh

### Issue: Form submit không hoạt động

```bash
# Check logs
docker compose logs -f app

# Check console errors (Chrome DevTools)
# F12 → Console tab
```

### Issue: File upload fail

```bash
# Check storage permissions
docker compose exec app chmod -R 775 storage
docker compose exec app php artisan storage:link
```

### Issue: Database error

```bash
# Check database running
docker compose ps db

# Check migrations
docker compose exec app php artisan migrate:status
```

### Issue: 500 Error

```bash
# Check Laravel logs
docker compose exec app tail -f storage/logs/laravel.log

# Set debug mode temporarily
# .env → APP_DEBUG=true
```

---

## 🎉 Sau Khi Public

1. **Monitor errors:**
   ```bash
   tail -f storage/logs/laravel.log
   ```

2. **Check server resources:**
   ```bash
   docker stats
   ```

3. **Backup database ngay:**
   ```bash
   docker compose exec db mysqldump -u root -p ideas_market > backup_$(date +%Y%m%d).sql
   ```

4. **Thông báo cho users:** Email/announcement về hệ thống mới

---

**Good luck! 🚀**

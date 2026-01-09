# Huong dan ve BPMN cho Ideas Market

Tai lieu nay huong dan cach ve BPMN cho quy trinh chinh cua he thong Ideas Market (tu de xuat y tuong den duoc duyet va dua len marketplace).

---

## 1) Pham vi

Nen bieu dien quy trinh chinh: **Idea -> Sharpening -> Evaluation -> Committee Decision -> Marketplace/POC**.

Neu can, ve them 2 luong phu:
- Quan tri nguoi dung (Admin)
- Dang nhap/quen mat khau (Auth)

---

## 2) Doi tuong (Pool/Lane)

De nghi 1 Pool ten **Ideas Market** va cac Lane sau:
- **Proposer**: tao y tuong, chinh sua, submit
- **Sharpener**: nhan y tuong, phan tich, comment, danh dau san sang
- **Judge**: cham diem
- **Steering Committee**: ra quyet dinh GO/KILL/HOLD
- **IT/Outsource Team**: claim y tuong duoc duyet va bat dau POC
- **System (App)**: luu data, cap nhat trang thai, gui thong bao, aggregate diem

Ghi chu: System lane la de dat cac service tasks (auto) va message events.

---

## 3) Ky hieu BPMN can dung

- **Start Event**: bat dau quy trinh (Proposer)
- **User Task**: thao tac nguoi dung (tao y tuong, comment, danh gia, ra quyet dinh)
- **Service Task**: xu ly tu dong (luu database, cap nhat status, tong hop diem)
- **Gateway (Exclusive)**: re nhanh co/khong (da hoan thien? GO/KILL/HOLD?)
- **Intermediate Message Event**: gui/nhan thong bao giua lane
- **End Event**: ket thuc giai doan (POC bat dau hoac y tuong bi luu tru)
- **Data Object**: Idea, Attachment, Evaluation

---

## 4) Mapping trang thai voi he thong

Cac status trong backend (tham khao `app/Models/Idea.php`):
- `draft` -> y tuong nhap
- `submitted` -> da gui
- `in_sharpening` -> dang mài giũa
- `ready_for_evaluation` -> san sang danh gia
- `evaluated` -> da danh gia xong
- `approved` / `rejected` -> ket qua hoi dong

Su dung nhung status nay de dat gateway va end event.

---

## 5) Luong chinh (IDEA -> POC)

### 5.1) Mo ta dang buoc

1) **Proposer** bat dau -> Tao y tuong (User Task) -> Luu nhap (Service Task).
2) **Gateway**: Da hoan thien thong tin?
   - No -> quay lai tao y tuong
   - Yes -> Submit y tuong (User Task)
3) **System**: Luu y tuong, set status `submitted`, gui thong bao Sharpening.
4) **Sharpener**: Xem y tuong (User Task) -> Comment/Refine (User Task)
5) **Gateway**: Y tuong da san sang danh gia?
   - No -> quay lai refine
   - Yes -> Danh dau san sang (User Task)
6) **System**: set status `ready_for_evaluation`, phan cong Judges.
7) **Judge**: Cham diem (Multi-instance User Task) -> Gui diem
8) **Gateway** (System): Tat ca Judges hoan thanh?
   - No -> cho tiep
   - Yes -> Tong hop diem, set status `evaluated`, gui thong bao Committee
9) **Committee**: Xem tong hop, ra quyet dinh (User Task)
10) **Gateway**: GO / KILL / HOLD
    - GO -> **System** set `approved`, dua len marketplace
    - KILL -> **System** set `rejected`, luu tru
    - HOLD -> dat trang thai tam hoan (neu co) hoac luu tru
11) **IT/Outsource**: Claim y tuong (User Task) -> Bat dau POC (End Event)

### 5.2) Goi y cac Data Object

- Idea (kem attachment) tai cac buoc tao/submit
- Evaluation phat sinh tai buoc cham diem
- Decision record tai buoc Committee

---

## 6) Phac thao BPMN (text sketch)

Su dung phac thao nay de ve tren tool (Camunda Modeler, bpmn.io, etc.).

Pool: Ideas Market
- Lane Proposer:
  - Start Event -> User Task: Tao y tuong (draft)
  - Gateway: Da hoan thien?
    - No -> User Task: Cap nhat y tuong
    - Yes -> User Task: Submit y tuong -> Message to System

- Lane System:
  - Service Task: Luu idea, set `submitted`
  - Message to Sharpener

- Lane Sharpener:
  - User Task: Review/Comment
  - Gateway: San sang danh gia?
    - No -> loop Review/Comment
    - Yes -> User Task: Mark ready -> Message to System

- Lane System:
  - Service Task: set `ready_for_evaluation`
  - Service Task: Assign Judges
  - Message to Judges

- Lane Judge:
  - Multi-instance User Task: Evaluate idea
  - Message to System

- Lane System:
  - Gateway: Tat ca Judges hoan thanh?
    - No -> wait
    - Yes -> Service Task: Aggregate score, set `evaluated`
  - Message to Committee

- Lane Committee:
  - User Task: Review + Decision
  - Gateway: GO/KILL/HOLD
    - GO -> Message to System
    - KILL -> Message to System
    - HOLD -> Message to System

- Lane System:
  - Service Task (GO): set `approved`, publish to marketplace
  - Service Task (KILL/HOLD): set `rejected` or `hold`

- Lane IT/Outsource:
  - User Task: Claim idea
  - End Event: POC started

---

## 7) Lien ket voi cac man hinh/route (tham khao)

- Idea: `resources/js/Pages/Ideas/*` + `app/Http/Controllers/IdeaController.php`
- Sharpening: `resources/js/Pages/Sharpening/*` + `app/Http/Controllers/SharpeningController.php`
- Orchestrator/Assign: `resources/js/Pages/Orchestrator/*` + `app/Http/Controllers/OrchestratorController.php`
- Evaluation: `resources/js/Pages/Evaluation/*` + `app/Http/Controllers/EvaluationController.php`
- Committee: `resources/js/Pages/Committee/*` + `app/Http/Controllers/CommitteeController.php`
- Marketplace: `resources/js/Pages/Marketplace/*` + `app/Http/Controllers/MarketplaceController.php`

Su dung cac man hinh nay de gan task chinh xac khi ve BPMN.

---

## 8) Checklist truoc khi xuat BPMN

- Da co Start Event va End Event ro rang?
- Moi Gateway co du 2+ nhanh va co ten?
- Task System (service task) va task nguoi dung da tach ro?
- Message flow giua cac lane duoc dung dung?
- Status trong BPMN phu hop voi status trong app?

---

## 9) Goi y cach ve (thuc te)

1) Tao Pool va cac Lane.
2) Dat Start Event tai lane Proposer.
3) Ve flow ngang (left-to-right).
4) Them message flow moi khi chuyen giao giua role.
5) Danh dau Multi-instance cho buoc cham diem.
6) Ket thuc o End Event "POC started" va nhanh "Archived".

Neu ban muon, toi co the tao BPMN file (BPMN 2.0 XML) tu dong dua theo flow tren.

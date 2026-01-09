<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Idea;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin User
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@ideasmarket.com',
            'password' => bcrypt('password'),
            'department' => 'Technology',
            'is_admin' => true,
            'can_propose' => true,
            'can_sharpen' => true,
            'can_judge' => true,
            'can_decide' => true,
            'can_orchestrate' => true,
            'is_it_team' => true,
        ]);

        // Proposer User
        User::create([
            'name' => 'John Proposer',
            'email' => 'proposer@ideasmarket.com',
            'password' => bcrypt('password'),
            'department' => 'Sales',
            'can_propose' => true,
        ]);

        // Sharpener User
        User::create([
            'name' => 'Sarah Sharpener',
            'email' => 'sharpener@ideasmarket.com',
            'password' => bcrypt('password'),
            'department' => 'Product',
            'can_sharpen' => true,
            'can_propose' => true,
        ]);

        // Orchestrator User
        User::create([
            'name' => 'Oscar Orchestrator',
            'email' => 'orchestrator@ideasmarket.com',
            'password' => bcrypt('password'),
            'department' => 'PMO',
            'can_orchestrate' => true,
            'can_propose' => true,
        ]);

        // Judge/Evaluator Users
        User::create([
            'name' => 'Eva Evaluator',
            'email' => 'evaluator@ideasmarket.com',
            'password' => bcrypt('password'),
            'department' => 'Technology',
            'can_judge' => true,
            'can_propose' => true,
        ]);

        User::create([
            'name' => 'James Judge',
            'email' => 'judge@ideasmarket.com',
            'password' => bcrypt('password'),
            'department' => 'Business',
            'can_judge' => true,
            'can_propose' => true,
        ]);

        // Committee Members
        User::create([
            'name' => 'Charlie Committee',
            'email' => 'committee1@ideasmarket.com',
            'password' => bcrypt('password'),
            'department' => 'Executive',
            'can_decide' => true,
            'can_propose' => true,
        ]);

        User::create([
            'name' => 'Diana Decision',
            'email' => 'committee2@ideasmarket.com',
            'password' => bcrypt('password'),
            'department' => 'Executive',
            'can_decide' => true,
            'can_propose' => true,
        ]);

        // ============================================
        // SAMPLE IDEAS - Demonstrating All Workflow Stages
        // ============================================

        // Idea 1: Draft - Not submitted yet
        Idea::create([
            'proposer_id' => 2, // John Proposer
            'problem_opportunity' => 'Quy trình đăng ký nghỉ phép hiện tại phải thông qua nhiều cấp phê duyệt, mất nhiều thời gian và dễ bị delay.',
            'proposed_solution' => 'Xây dựng ứng dụng mobile cho phép nhân viên đăng ký nghỉ phép trực tiếp, manager có thể phê duyệt ngay trên điện thoại. Tích hợp với hệ thống HR hiện tại.',
            'ai_benefits' => '- Giảm 70% thời gian xử lý đơn nghỉ phép\n- Tăng tính minh bạch trong quản lý\n- Tiết kiệm giấy tờ và chi phí in ấn',
            'beneficiaries' => 'Toàn bộ nhân viên (>500 người) và bộ phận HR',
            'deployment_scope' => 'Áp dụng cho toàn công ty',
            'implementation_timeline' => 'Phát triển trong 3 tháng, pilot 1 tháng',
            'status' => 'draft',
        ]);

        // Idea 2: Submitted - Waiting for sharpener
        Idea::create([
            'proposer_id' => 2,
            'problem_opportunity' => 'Khách hàng phàn nàn về thời gian chờ đợi khi liên hệ bộ phận chăm sóc khách hàng, đặc biệt vào giờ cao điểm.',
            'proposed_solution' => 'Triển khai chatbot AI hỗ trợ 24/7 để trả lời các câu hỏi thường gặp, hướng dẫn cơ bản. Chatbot kết nối với con người khi cần thiết.',
            'ai_benefits' => '- Giảm 40% khối lượng công việc cho nhân viên CSKH\n- Phản hồi khách hàng nhanh hơn 10 lần\n- Tiết kiệm chi phí vận hành',
            'beneficiaries' => 'Khách hàng và bộ phận CSKH (20 nhân viên)',
            'deployment_scope' => 'Pilot 1000 khách hàng đầu tiên, sau đó mở rộng toàn bộ',
            'implementation_timeline' => 'Pilot 2 tháng, triển khai rộng 6 tháng',
            'status' => 'submitted',
        ]);

        // Idea 3: In Sharpening - Being refined
        Idea::create([
            'proposer_id' => 2,
            'problem_opportunity' => 'Dữ liệu khách hàng đang phân tán ở nhiều hệ thống khác nhau (CRM, ERP, Excel), gây khó khăn trong việc phân tích và ra quyết định.',
            'proposed_solution' => 'Xây dựng Data Warehouse tập trung, tích hợp dữ liệu từ tất cả các nguồn. Cung cấp dashboard trực quan cho các cấp quản lý.',
            'ai_benefits' => '- Tăng 50% tốc độ ra quyết định chiến lược\n- Giảm 80% thời gian lập báo cáo\n- Phát hiện insights mới về hành vi khách hàng',
            'beneficiaries' => 'Lãnh đạo cấp cao, phòng Marketing, Sales',
            'deployment_scope' => 'Tích hợp 5 hệ thống chính: CRM, ERP, Website, Mobile App, Excel',
            'implementation_timeline' => 'Phân tích 1 tháng, phát triển 4 tháng, UAT 1 tháng',
            'status' => 'in_sharpening',
        ]);

        // Idea 4: Ready for Orchestration - Completed sharpening
        Idea::create([
            'proposer_id' => 2,
            'problem_opportunity' => 'Nhân viên mới thường mất 2-3 tháng để làm quen với quy trình và công cụ làm việc, ảnh hưởng đến năng suất ban đầu.',
            'proposed_solution' => 'Xây dựng nền tảng onboarding tương tác với video hướng dẫn, quiz kiểm tra kiến thức, và gamification để tăng engagement.',
            'ai_benefits' => '- Rút ngắn thời gian onboarding xuống 2 tuần\n- Tăng 60% retention rate của nhân viên mới\n- Giảm khối lượng công việc cho các mentor',
            'beneficiaries' => 'Nhân viên mới (100+ người/năm) và HR',
            'deployment_scope' => 'Áp dụng cho tất cả phòng ban khi có nhân viên mới',
            'implementation_timeline' => 'Thiết kế 1 tháng, phát triển 2 tháng, content creation 1 tháng',
            'status' => 'ready_for_orchestration',
        ]);

        // Idea 5: Evaluators Assigned - Waiting for evaluations
        Idea::create([
            'proposer_id' => 2,
            'problem_opportunity' => 'Meeting rooms thường bị book trùng lặp hoặc không sử dụng hết, gây lãng phí không gian làm việc.',
            'proposed_solution' => 'Hệ thống đặt phòng họp thông minh với IoT sensors, tự động hủy booking nếu không có người sử dụng sau 15 phút.',
            'ai_benefits' => '- Tăng 40% hiệu quả sử dụng phòng họp\n- Giảm 30% số lượng meeting bị conflict\n- Tiết kiệm không gian văn phòng',
            'beneficiaries' => 'Toàn bộ nhân viên văn phòng (300+ người)',
            'deployment_scope' => 'Triển khai tại 2 tòa nhà chính, tổng 30 phòng họp',
            'implementation_timeline' => 'Cài đặt IoT 1 tháng, phát triển phần mềm 2 tháng',
            'status' => 'evaluators_assigned',
        ]);

        // Idea 6: Ready for Committee Assignment - All evaluations done
        Idea::create([
            'proposer_id' => 2,
            'problem_opportunity' => 'Nhân viên remote gặp khó khăn trong việc cộng tác và theo dõi tiến độ dự án với đội ngũ tại văn phòng.',
            'proposed_solution' => 'Triển khai nền tảng collaboration toàn diện (tích hợp chat, video call, project management, file sharing) để hỗ trợ làm việc hybrid.',
            'ai_benefits' => '- Tăng 45% năng suất làm việc remote\n- Giảm 60% số cuộc họp không cần thiết\n- Tăng satisfaction của nhân viên remote',
            'beneficiaries' => 'Nhân viên remote (150 người) và toàn bộ công ty',
            'deployment_scope' => 'Roll out toàn công ty (500+ users)',
            'implementation_timeline' => 'Setup và cấu hình 1 tháng, training 2 tháng',
            'status' => 'ready_for_committee_assignment',
        ]);

        // Idea 7: Committee Assigned - Waiting for decision
        Idea::create([
            'proposer_id' => 2,
            'problem_opportunity' => 'Quy trình training nội bộ chưa có hệ thống, mỗi phòng ban tự tổ chức riêng, dẫn đến chất lượng không đồng đều.',
            'proposed_solution' => 'Xây dựng Learning Management System (LMS) tập trung với khóa học online, tracking tiến độ, và certificate management.',
            'ai_benefits' => '- Chuẩn hóa chất lượng training 100%\n- Giảm 50% chi phí training\n- Tăng khả năng scale training programs',
            'beneficiaries' => 'Toàn bộ nhân viên và bộ phận L&D',
            'deployment_scope' => 'Toàn công ty, 500+ users, 20+ khóa học',
            'implementation_timeline' => 'Phát triển platform 4 tháng, tạo content 2 tháng',
            'status' => 'committee_assigned',
        ]);

        // Idea 8: Approved - In marketplace
        Idea::create([
            'proposer_id' => 2,
            'problem_opportunity' => 'Hệ thống báo cáo hiện tại yêu cầu export nhiều file Excel, tổng hợp thủ công, rất tốn thời gian và dễ sai sót.',
            'proposed_solution' => 'Xây dựng Business Intelligence Dashboard tự động kết nối database, cập nhật real-time, và hỗ trợ drill-down analysis.',
            'ai_benefits' => '- Giảm 90% thời gian lập báo cáo\n- Loại bỏ 100% lỗi do nhập liệu thủ công\n- Cung cấp insights real-time cho quản lý',
            'beneficiaries' => 'Tất cả managers và leadership team (50+ người)',
            'deployment_scope' => 'Toàn công ty, kết nối 10+ data sources',
            'implementation_timeline' => 'Phát triển 3 tháng, UAT 1 tháng, rollout 1 tháng',
            'status' => 'approved',
        ]);
    }
}

import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import RichTextEditor from '@/Components/RichTextEditor';
import SmartGuidance from '@/Components/SmartGuidance';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        problem_opportunity: '',
        ai_benefits: '',
        beneficiaries: '',
        proposed_solution: '',
        deployment_scope: '',
        implementation_timeline: '',
        attachments: [],
        status: 'submitted',
    });

    const [selectedFiles, setSelectedFiles] = useState([]);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files || []);
        addFiles(files);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        addFiles(files);
    };

    const addFiles = (files) => {
        const validFiles = files.filter(file => {
            const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/svg+xml', 'text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
            const maxSize = 10 * 1024 * 1024; // 10MB
            return validTypes.includes(file.type) && file.size <= maxSize;
        });

        setSelectedFiles(prev => [...prev, ...validFiles]);
        setData('attachments', [...selectedFiles, ...validFiles]);
    };

    const removeFile = (index) => {
        const newFiles = selectedFiles.filter((_, i) => i !== index);
        setSelectedFiles(newFiles);
        setData('attachments', newFiles);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('ideas.store'), {
            forceFormData: true,
        });
    };

    const saveDraft = () => {
        setData('status', 'draft');
        post(route('ideas.store'), {
            forceFormData: true,
        });
    };

    return (
        <MainLayout>
            <Head title="Gửi ý tưởng mới" />

            <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 md:p-8 border-b border-slate-100 bg-white">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-800 mb-1">Chi tiết ý tưởng</h3>
                                    <p className="text-slate-500 text-sm">Điền thông tin dưới đây để gửi ý tưởng đổi mới của bạn để xem xét.</p>
                                </div>
                                <div className="hidden sm:block">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                                        Gửi mới
                                    </span>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={submit} className="p-6 md:p-8 space-y-8">
                            <div className="space-y-6">
                                {/* Field 1: Why - Problem/Opportunity */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="problem_opportunity">
                                        1. Điểm nghẽn - Vấn đề - Cơ hội (Why) <span className="text-red-500">*</span>
                                    </label>
                                    <RichTextEditor
                                        id="problem_opportunity"
                                        value={data.problem_opportunity}
                                        onChange={(value) => setData('problem_opportunity', value)}
                                        placeholder="Mô tả rõ ràng vấn đề hiện tại hoặc cơ hội cải tiến..."
                                        minHeight={150}
                                        error={errors.problem_opportunity}
                                        showCharCount={true}
                                    />
                                    <SmartGuidance
                                        title="Hướng dẫn: Xác định vấn đề cần giải quyết"
                                        variant="blue"
                                        examples={[
                                            'Quy trình phê duyệt đơn nghỉ phép hiện tại mất trung bình 5 ngày làm việc, gây delay cho kế hoạch nhân sự và ảnh hưởng đến tinh thần nhân viên.',
                                            'Khách hàng phải chờ đợi 2-3 giờ để được hỗ trợ qua hotline vào giờ cao điểm (9-11h sáng), dẫn đến 30% khách hàng bỏ cuộc và gọi lại sau.',
                                            'Dữ liệu bán hàng đang phân tán ở 5 hệ thống khác nhau (CRM, ERP, Excel, Email, WhatsApp), khiến việc tổng hợp báo cáo tháng mất 3 ngày làm việc.'
                                        ]}
                                        tips={[
                                            { label: 'Mô tả hiện trạng', description: 'Quy trình/công việc hiện tại đang diễn ra như thế nào?' },
                                            { label: 'Xác định vấn đề', description: 'Điểm nghẽn, khó khăn, lãng phí cụ thể là gì?' },
                                            { label: 'Định lượng tác động', description: 'Sử dụng số liệu (thời gian, chi phí, số lượng) để thể hiện mức độ nghiêm trọng' },
                                            { label: 'Phạm vi ảnh hưởng', description: 'Vấn đề này ảnh hưởng đến ai? Bao nhiêu người/phòng ban?' },
                                            { label: 'Tần suất xảy ra', description: 'Vấn đề xảy ra hàng ngày, hàng tuần hay hàng tháng?' }
                                        ]}
                                    />
                                </div>

                                {/* Field 3: Who - Beneficiaries */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="beneficiaries">
                                        2. Đối tượng thụ hưởng (Who) <span className="text-red-500">*</span>
                                    </label>
                                    <RichTextEditor
                                        id="beneficiaries"
                                        value={data.beneficiaries}
                                        onChange={(value) => setData('beneficiaries', value)}
                                        placeholder="Ai sẽ được hưởng lợi từ giải pháp này?"
                                        minHeight={120}
                                        error={errors.beneficiaries}
                                        showCharCount={true}
                                    />
                                    <SmartGuidance
                                        title="Hướng dẫn: Xác định người thụ hưởng"
                                        variant="green"
                                        examples={[
                                            'Trực tiếp: Toàn bộ nhân viên văn phòng (500+ người). Gián tiếp: Bộ phận HR (10 người) giảm khối lượng công việc xử lý đơn.',
                                            'Nội bộ: Đội ngũ CSKH (20 nhân viên) giảm áp lực công việc. Bên ngoài: Khách hàng (10,000+ người) nhận được hỗ trợ nhanh hơn 24/7.',
                                            'Cấp quản lý: Ban lãnh đạo và trưởng phòng (50 người) có dữ liệu real-time để ra quyết định. Nhân viên kinh doanh: 200 người tiết kiệm thời gian lập báo cáo.'
                                        ]}
                                        tips={[
                                            { label: 'Người thụ hưởng trực tiếp', description: 'Ai sẽ sử dụng giải pháp hàng ngày?' },
                                            { label: 'Người thụ hưởng gián tiếp', description: 'Ai sẽ được lợi từ kết quả của giải pháp?' },
                                            { label: 'Quy mô', description: 'Số lượng người được hưởng lợi (ước tính cụ thể)' },
                                            { label: 'Phân loại', description: 'Nội bộ (nhân viên, phòng ban) hay bên ngoài (khách hàng, đối tác)' },
                                            { label: 'Mức độ ưu tiên', description: 'Đối tượng nào được ưu tiên cao nhất?' }
                                        ]}
                                    />
                                </div>
                            </div>

                            <hr className="border-slate-100" />

                            <div className="space-y-6">
                                {/* Field 4: How - Proposed Solution */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="proposed_solution">
                                        3. Giải pháp đề xuất (How) <span className="text-red-500">*</span>
                                    </label>
                                    <RichTextEditor
                                        id="proposed_solution"
                                        value={data.proposed_solution}
                                        onChange={(value) => setData('proposed_solution', value)}
                                        placeholder="Mô tả chi tiết cách thức triển khai giải pháp..."
                                        minHeight={200}
                                        error={errors.proposed_solution}
                                        showCharCount={true}
                                    />
                                    <SmartGuidance
                                        title="Hướng dẫn: Mô tả giải pháp cụ thể"
                                        variant="purple"
                                        examples={[
                                            'Xây dựng ứng dụng mobile (iOS + Android) cho phép nhân viên đăng ký nghỉ phép trực tiếp. Manager nhận thông báo push và phê duyệt ngay trên app. Tích hợp API với hệ thống HR hiện tại (Oracle HCM) để đồng bộ dữ liệu tự động.',
                                            'Triển khai chatbot AI sử dụng GPT-4 được training với 1000+ câu hỏi thường gặp về sản phẩm/dịch vụ. Chatbot tích hợp vào website, app mobile và Zalo OA. Khi không trả lời được, tự động chuyển cho nhân viên CSKH kèm context cuộc hội thoại.',
                                            'Xây dựng Data Warehouse trên AWS Redshift, tích hợp dữ liệu từ 5 nguồn (CRM Salesforce, ERP SAP, Website Google Analytics, Mobile App Firebase, Email Marketing). Phát triển Power BI dashboard với 20+ báo cáo tự động, cập nhật mỗi giờ.'
                                        ]}
                                        tips={[
                                            { label: 'Công nghệ/Công cụ', description: 'Sử dụng công nghệ gì? (AI, automation, software, hardware)' },
                                            { label: 'Quy trình thực hiện', description: 'Các bước triển khai từ đầu đến cuối' },
                                            { label: 'Tích hợp hệ thống', description: 'Kết nối với hệ thống hiện có như thế nào?' },
                                            { label: 'Tính khả thi', description: 'Đã có công nghệ/giải pháp tương tự chưa? Tham khảo từ đâu?' },
                                            { label: 'Nguồn lực cần thiết', description: 'Cần đội ngũ gì? (dev, designer, PM, data scientist)' },
                                            { label: 'Rủi ro và cách giảm thiểu', description: 'Những thách thức có thể gặp phải và cách xử lý' }
                                        ]}
                                    />
                                </div>

                                {/* Field 2: What - AI Benefits */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="ai_benefits">
                                        4. Lợi ích thu được khi ứng dụng AI (What) <span className="text-red-500">*</span>
                                    </label>
                                    <RichTextEditor
                                        id="ai_benefits"
                                        value={data.ai_benefits}
                                        onChange={(value) => setData('ai_benefits', value)}
                                        placeholder="Liệt kê lợi ích cụ thể với số liệu định lượng..."
                                        minHeight={150}
                                        error={errors.ai_benefits}
                                        showCharCount={true}
                                    />
                                    <SmartGuidance
                                        title="Hướng dẫn: Định lượng lợi ích mang lại"
                                        variant="amber"
                                        examples={[
                                            '1. Tiết kiệm thời gian: Giảm từ 5 ngày xuống 2 giờ (giảm 95%)\n2. Tiết kiệm chi phí: 100 triệu/năm (giảm chi phí giấy tờ và nhân công xử lý)\n3. Tăng năng suất: Nhân viên HR tiết kiệm 20 giờ/tháng để tập trung công việc chiến lược\n4. Cải thiện trải nghiệm: Employee satisfaction tăng 40% (theo khảo sát nội bộ)',
                                            '1. Giảm tải cho nhân viên: CSKH xử lý ít hơn 60% cuộc gọi đơn giản\n2. Tăng tốc độ phản hồi: Từ 2-3 giờ xuống còn 30 giây (tăng 360 lần)\n3. Mở rộng phục vụ: Hỗ trợ 24/7 thay vì chỉ 8 giờ/ngày\n4. Tiết kiệm chi phí: 500 triệu/năm (tương đương 5 nhân viên CSKH)\n5. Tăng customer satisfaction: CSAT tăng từ 3.2 lên 4.5/5 sao',
                                            '1. Ra quyết định nhanh hơn: Từ 3 ngày xuống 30 phút (giảm 99%)\n2. Giảm sai sót: Loại bỏ 100% lỗi nhập liệu thủ công\n3. Phát hiện insights mới: Nhận diện 15 xu hướng khách hàng chưa biết\n4. Tăng doanh thu: Dự kiến tăng 20% từ việc ra quyết định kịp thời\n5. Tiết kiệm nhân lực: 3 nhân viên data analyst tiết kiệm 80% thời gian lập báo cáo'
                                        ]}
                                        tips={[
                                            { label: 'Tiết kiệm thời gian', description: 'Giảm bao nhiêu % thời gian? Từ X giờ/ngày xuống Y giờ/ngày?' },
                                            { label: 'Tiết kiệm chi phí', description: 'Ước tính số tiền tiết kiệm được/năm (VNĐ hoặc USD)' },
                                            { label: 'Tăng năng suất', description: 'Tăng output bao nhiêu %? Xử lý được nhiều hơn bao nhiêu công việc?' },
                                            { label: 'Cải thiện chất lượng', description: 'Giảm tỷ lệ lỗi, tăng độ chính xác, tăng satisfaction' },
                                            { label: 'Tạo giá trị mới', description: 'Mở ra cơ hội kinh doanh mới, sản phẩm/dịch vụ mới' },
                                            { label: 'Lợi ích dài hạn', description: 'Scalability, competitive advantage, brand value' }
                                        ]}
                                    />
                                </div>

                                {/* Field 5: Where - Deployment Scope */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="deployment_scope">
                                        5. Phạm vi triển khai (Where) <span className="text-red-500">*</span>
                                    </label>
                                    <RichTextEditor
                                        id="deployment_scope"
                                        value={data.deployment_scope}
                                        onChange={(value) => setData('deployment_scope', value)}
                                        placeholder="Mô tả phạm vi và quy mô triển khai..."
                                        minHeight={120}
                                        error={errors.deployment_scope}
                                        showCharCount={true}
                                    />
                                    <SmartGuidance
                                        title="Hướng dẫn: Xác định phạm vi triển khai"
                                        variant="blue"
                                        examples={[
                                            'Giai đoạn 1 (Pilot): Văn phòng Hà Nội (200 nhân viên) - 2 tháng\nGiai đoạn 2: Mở rộng ra HCM và Đà Nẵng (300 nhân viên) - 1 tháng\nGiai đoạn 3: Toàn quốc tất cả 10 chi nhánh (500+ nhân viên)',
                                            'Pilot: Website chính và Zalo OA (xử lý 1000 khách hàng/tháng) - 3 tháng\nScale: Thêm Mobile App iOS/Android và Facebook Messenger - 2 tháng\nFull deployment: Tất cả kênh digital (10,000+ khách hàng/tháng)',
                                            'Phase 1: Tích hợp 3 nguồn dữ liệu chính (CRM, ERP, Website) cho bộ phận Sales (50 users)\nPhase 2: Thêm 2 nguồn (Mobile App, Email) và mở rộng cho Marketing (30 users)\nPhase 3: Toàn bộ 5 nguồn dữ liệu cho tất cả managers và C-level (100+ users)'
                                        ]}
                                        tips={[
                                            { label: 'Địa điểm', description: 'Văn phòng nào? Chi nhánh nào? Toàn quốc hay quốc tế?' },
                                            { label: 'Phòng ban', description: 'Áp dụng cho phòng ban nào trước? Sau đó mở rộng ra đâu?' },
                                            { label: 'Số lượng users', description: 'Bao nhiêu người sẽ sử dụng trong mỗi giai đoạn?' },
                                            { label: 'Chiến lược triển khai', description: 'Pilot nhỏ rồi scale, hay big bang toàn bộ?' },
                                            { label: 'Điều kiện tiên quyết', description: 'Cần infrastructure gì? (internet, thiết bị, training)' }
                                        ]}
                                    />
                                </div>

                                {/* Field 6: When - Implementation Timeline */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="implementation_timeline">
                                        6. Thời gian triển khai (When) <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="implementation_timeline"
                                        value={data.implementation_timeline}
                                        onChange={(e) => setData('implementation_timeline', e.target.value)}
                                        className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2.5 px-4 text-slate-800 placeholder:text-slate-400"
                                        placeholder="Ví dụ: Phát triển 3 tháng, UAT 1 tháng, Go-live Q2/2026"
                                    />
                                    {errors.implementation_timeline && <p className="text-sm text-red-600 mt-2">{errors.implementation_timeline}</p>}
                                    <SmartGuidance
                                        title="Hướng dẫn: Lập timeline chi tiết"
                                        variant="green"
                                        examples={[
                                            'Tháng 1-2: Phân tích yêu cầu và thiết kế (2 tháng)\nTháng 3-5: Phát triển ứng dụng (3 tháng)\nTháng 6: UAT và sửa lỗi (1 tháng)\nTháng 7: Pilot tại HN (1 tháng)\nTháng 8-9: Rollout toàn quốc (2 tháng)\nGo-live: 01/10/2026',
                                            'Q1/2026: Setup infrastructure và training model AI (3 tháng)\nQ2/2026: Phát triển chatbot và tích hợp (3 tháng)\nTháng 7/2026: Pilot với 1000 khách hàng (1 tháng)\nTháng 8/2026: Điều chỉnh dựa trên feedback (1 tháng)\nTháng 9/2026: Full deployment\nTarget go-live: 01/09/2026',
                                            'Phase 1 (3 tháng): Setup Data Warehouse và ETL pipeline\nPhase 2 (2 tháng): Phát triển dashboard và báo cáo\nPhase 3 (1 tháng): UAT với 20 users\nPhase 4 (1 tháng): Training và rollout cho 100 users\nGo-live dự kiến: Q3/2026'
                                        ]}
                                        tips={[
                                            { label: 'Phân chia giai đoạn', description: 'Chia thành các milestone rõ ràng (phân tích, thiết kế, phát triển, testing, deployment)' },
                                            { label: 'Thời gian từng giai đoạn', description: 'Mỗi giai đoạn mất bao lâu? (tuần/tháng/quý)' },
                                            { label: 'Dependencies', description: 'Giai đoạn nào phụ thuộc vào giai đoạn nào?' },
                                            { label: 'Ngày go-live mục tiêu', description: 'Dự kiến chính thức đưa vào sử dụng khi nào?' },
                                            { label: 'Buffer time', description: 'Dự phòng thời gian cho rủi ro (thường 20-30%)' },
                                            { label: 'Milestones quan trọng', description: 'Các mốc quan trọng cần đạt được (MVP, pilot, full launch)' }
                                        ]}
                                    />
                                </div>
                            </div>

                            <hr className="border-slate-100" />

                            {/* File Upload Section */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">
                                    Tệp đính kèm (Tùy chọn)
                                </label>
                                <div
                                    className={`border-2 border-dashed rounded-lg p-8 transition-all ${isDragging
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-slate-300 hover:bg-slate-50 hover:border-blue-400'
                                        } group cursor-pointer text-center`}
                                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                    onDragLeave={() => setIsDragging(false)}
                                    onDrop={handleDrop}
                                    onClick={() => document.getElementById('file-upload').click()}
                                >
                                    <input
                                        id="file-upload"
                                        type="file"
                                        multiple
                                        accept=".pdf,.png,.jpg,.jpeg,.svg,.csv,.xlsx"
                                        onChange={handleFileSelect}
                                        className="hidden"
                                    />
                                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-600 mb-3 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined">cloud_upload</span>
                                    </div>
                                    <h4 className="text-sm font-semibold text-slate-900">Nhấp để tải lên hoặc kéo thả tệp</h4>
                                    <p className="text-xs text-slate-500 mt-1">PDF, PNG, JPG, SVG, CSV, XLSX (tối đa 10MB mỗi file)</p>
                                </div>

                                {/* File Preview List */}
                                {selectedFiles.length > 0 && (
                                    <div className="mt-4 space-y-2">
                                        <p className="text-sm font-semibold text-slate-700">Đã chọn {selectedFiles.length} tệp:</p>
                                        {selectedFiles.map((file, index) => (
                                            <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                                    <span className="material-symbols-outlined text-slate-400">description</span>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-slate-900 truncate">{file.name}</p>
                                                        <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(2)} KB</p>
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                                                    className="ml-2 p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                                                >
                                                    <span className="material-symbols-outlined text-[20px]">close</span>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <SmartGuidance
                                    title="Hướng dẫn: Đính kèm tài liệu hỗ trợ"
                                    variant="purple"
                                    tips={[
                                        { label: 'Tài liệu nên đính kèm', description: 'Báo cáo phân tích, mockup/wireframe, bảng tính chi phí, case study tham khảo, ảnh chụp quy trình hiện tại' },
                                        { label: 'Định dạng được hỗ trợ', description: 'PDF (tài liệu), PNG/JPG/SVG (hình ảnh), CSV/XLSX (dữ liệu)' },
                                        { label: 'Giới hạn', description: 'Mỗi file tối đa 10MB, không giới hạn số lượng file' },
                                        { label: 'Lưu ý bảo mật', description: 'Không đính kèm thông tin nhạy cảm, mật khẩu, hoặc dữ liệu khách hàng cá nhân' }
                                    ]}
                                />
                            </div>

                            {/* Submit Buttons */}
                            <div className="px-6 md:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 -mx-6 md:-mx-8 -mb-6 md:-mb-8 rounded-b-xl">
                                <Link href={route('dashboard')} className="text-slate-600 hover:text-slate-900 text-sm font-semibold px-2 py-1 transition-colors">
                                    Hủy
                                </Link>
                                <div className="flex items-center gap-3 w-full sm:w-auto">
                                    <button
                                        type="button"
                                        onClick={saveDraft}
                                        disabled={processing}
                                        className="flex-1 sm:flex-none px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm disabled:opacity-50"
                                    >
                                        Lưu nháp
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 hover:shadow-md hover:shadow-blue-200 transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
                                    >
                                        <span>{processing ? 'Đang gửi...' : 'Gửi ý tưởng'}</span>
                                        <span className="material-symbols-outlined text-[18px]">send</span>
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Info Cards */}
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg bg-blue-50 border border-blue-100 flex items-start gap-3">
                            <span className="material-symbols-outlined text-blue-600 mt-0.5">info</span>
                            <div>
                                <h4 className="text-sm font-bold text-blue-900">Mẹo gửi ý tưởng</h4>
                                <p className="text-xs text-blue-700 mt-1 leading-relaxed">Xác định rõ vấn đề trước khi đề xuất giải pháp. Sử dụng dữ liệu và số liệu cụ thể để hỗ trợ tác động dự kiến của bạn. Tham khảo các giải pháp tương tự đã triển khai thành công.</p>
                            </div>
                        </div>
                        <div className="p-4 rounded-lg bg-amber-50 border border-amber-100 flex items-start gap-3">
                            <span className="material-symbols-outlined text-amber-600 mt-0.5">visibility</span>
                            <div>
                                <h4 className="text-sm font-bold text-amber-900">Quy trình xem xét</h4>
                                <p className="text-xs text-amber-800 mt-1 leading-relaxed">Ý tưởng của bạn sẽ được đội ngũ Sharpener mài giũa, sau đó Orchestrator phân công đánh giá, và cuối cùng Hội đồng phê duyệt quyết định. Toàn bộ quy trình mất khoảng 2-3 tuần.</p>
                            </div>
                        </div>
                    </div>

                    <div className="h-8"></div>
                </div>
            </div>
        </MainLayout>
    );
}

import MainLayout from '@/Layouts/MainLayout';
import IdeaDisplay from '@/Components/IdeaDisplay';
import { Head, Link, useForm } from '@inertiajs/react';

// Moved outside to prevent re-creation on render
const CriteriaField = ({ label, name, commentName, description, data, setData, errors }) => (
    <div className="mb-6 border-b border-slate-100 pb-6 last:border-0 last:pb-0">
        <h4 className="font-bold text-slate-800 text-sm mb-1">{label}</h4>
        <p className="text-xs text-slate-500 italic mb-3">{description}</p>
        <div className="flex gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((val) => (
                <label key={val} className={`
                    flex-1 flex flex-col items-center justify-center p-2 rounded-lg border text-sm cursor-pointer transition-all
                    ${data[name] === val
                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50'
                    }
                `}>
                    <input
                        type="radio"
                        name={name}
                        value={val}
                        checked={data[name] === val}
                        onChange={() => setData(name, val)}
                        className="hidden"
                    />
                    <span className="font-bold text-lg">{val}</span>
                </label>
            ))}
        </div>
        {errors[name] && <p className="text-red-500 text-xs mt-1 mb-2">{errors[name]}</p>}

        <textarea
            value={data[commentName]}
            onChange={(e) => setData(commentName, e.target.value)}
            placeholder="Thêm nhận xét cho tiêu chí này (tùy chọn)..."
            rows="2"
            className="w-full text-xs rounded-md border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none bg-slate-50"
        />
    </div>
);

export default function Create({ auth, idea }) {
    const { data, setData, post, processing, errors } = useForm({
        score_market_need: '',
        comment_market_need: '',
        score_expected_benefits: '',
        comment_expected_benefits: '',
        score_strategic_fit: '',
        comment_strategic_fit: '',
        score_technical_feasibility: '',
        comment_technical_feasibility: '',
        score_resource_sponsor: '',
        comment_resource_sponsor: '',
        score_risk_assessment: '',
        comment_risk_assessment: '',
        score_scalability: '',
        comment_scalability: '',
        comment: '',
    });

    const submitEvaluation = (e) => {
        e.preventDefault();
        post(route('evaluation.store', idea.id));
    };

    return (
        <MainLayout>
            <Head title={`Đánh giá - Ý tưởng #${idea.id}`} />

            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-[1600px] mx-auto">
                    {/* Header */}
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Link
                                href={route('evaluation.index')}
                                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
                            >
                                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900">Đánh giá ý tưởng #{idea.id}</h1>
                                <p className="text-sm text-slate-600">Xem xét các tiêu chí và gửi phiếu điểm của bạn</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                        {/* Left Panel: Idea Details */}
                        <div className="space-y-6">
                            <IdeaDisplay
                                idea={idea}
                                showTimeline={true}
                                showAttachments={true}
                            />
                        </div>

                        {/* Right Panel: Scorecard */}
                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden sticky top-8 h-fit">
                            <div className="bg-slate-50 border-b border-slate-200 px-6 py-4">
                                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-blue-600">assignment_turned_in</span>
                                    Phiếu điểm đánh giá
                                </h2>
                            </div>

                            <form onSubmit={submitEvaluation} className="p-6">
                                {/* Group 1: Strategic & Business (50%) */}
                                <div className="mb-8">
                                    <h3 className="text-md font-bold text-blue-800 bg-blue-50 px-3 py-1.5 rounded-md mb-4 flex justify-between items-center">
                                        <span>1. Chiến lược & Kinh doanh</span>
                                        <span className="text-xs bg-white text-blue-600 px-2 py-0.5 rounded border border-blue-200">Trọng số: 50%</span>
                                    </h3>

                                    <CriteriaField
                                        label="Nhu cầu Thị trường / Người dùng"
                                        name="score_market_need"
                                        commentName="comment_market_need"
                                        description="Mức độ khẩn cấp của vấn đề? (1: Không cần thiết, 3: Đã có giải pháp tạm thời, 5: Quan trọng/Cần ngay)"
                                        data={data} setData={setData} errors={errors}
                                    />
                                    <CriteriaField
                                        label="Lợi ích mong đợi (ROI)"
                                        name="score_expected_benefits"
                                        commentName="comment_expected_benefits"
                                        description="ROI là gì? (1: Âm/Không rõ ràng, 3: Định tính, 5: ROI cao < 6 tháng)"
                                        data={data} setData={setData} errors={errors}
                                    />
                                    <CriteriaField
                                        label="Phù hợp Chiến lược"
                                        name="score_strategic_fit"
                                        commentName="comment_strategic_fit"
                                        description="Có phù hợp với mục tiêu công ty? (1: Lệch hướng, 3: Hỗ trợ vận hành, 5: Ưu tiên chiến lược)"
                                        data={data} setData={setData} errors={errors}
                                    />
                                </div>

                                {/* Group 2: Feasibility & Risk (40%) */}
                                <div className="mb-8">
                                    <h3 className="text-md font-bold text-purple-800 bg-purple-50 px-3 py-1.5 rounded-md mb-4 flex justify-between items-center">
                                        <span>2. Khả thi & Rủi ro</span>
                                        <span className="text-xs bg-white text-purple-600 px-2 py-0.5 rounded border border-purple-200">Trọng số: 40%</span>
                                    </h3>

                                    <CriteriaField
                                        label="Khả thi Kỹ thuật"
                                        name="score_technical_feasibility"
                                        commentName="comment_technical_feasibility"
                                        description="Sẵn sàng về Dữ liệu/Công nghệ? (1: Không thể, 3: Dữ liệu chưa chuẩn/Phải code riêng, 5: Sẵn sàng 100%/SaaS)"
                                        data={data} setData={setData} errors={errors}
                                    />
                                    <CriteriaField
                                        label="Nguồn lực & Nhà tài trợ"
                                        name="score_resource_sponsor"
                                        commentName="comment_resource_sponsor"
                                        description="Ai chịu trách nhiệm? (1: Không có, 3: IT có nhưng Biz không, 5: Đội nhóm đã có ngân sách)"
                                        data={data} setData={setData} errors={errors}
                                    />
                                    <CriteriaField
                                        label="Đánh giá Rủi ro"
                                        name="score_risk_assessment"
                                        commentName="comment_risk_assessment"
                                        description="Hậu quả nếu thất bại? (1: Rủi ro cao, 3: Trung bình, 5: Tuyệt đối an toàn/Sandbox)"
                                        data={data} setData={setData} errors={errors}
                                    />
                                </div>

                                {/* Group 3: Growth & Continuity (10%) */}
                                <div className="mb-8">
                                    <h3 className="text-md font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-md mb-4 flex justify-between items-center">
                                        <span>3. Tăng trưởng & Liên tục</span>
                                        <span className="text-xs bg-white text-emerald-600 px-2 py-0.5 rounded border border-emerald-200">Trọng số: 10%</span>
                                    </h3>

                                    <CriteriaField
                                        label="Tiềm năng Mở rộng"
                                        name="score_scalability"
                                        commentName="comment_scalability"
                                        description="Có thể mở rộng không? (1: Không thể, 3: Chi phí mở rộng cao, 5: Tăng trưởng nhanh/Dễ sao chép)"
                                        data={data} setData={setData} errors={errors}
                                    />
                                </div>

                                <div className="mb-6">
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Nhận xét bổ sung</label>
                                    <textarea
                                        value={data.comment}
                                        onChange={e => setData('comment', e.target.value)}
                                        className="w-full rounded-lg border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                        rows="3"
                                        placeholder="Phản hồi tùy chọn..."
                                    ></textarea>
                                </div>

                                <div className="flex justify-end pt-4 border-t border-slate-200">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-sm transition-all flex items-center gap-2"
                                    >
                                        {processing ? (
                                            <>
                                                <span className="material-symbols-outlined animate-spin">progress_activity</span>
                                                Đang gửi...
                                            </>
                                        ) : (
                                            <>
                                                <span className="material-symbols-outlined">gavel</span>
                                                Gửi đánh giá
                                            </>
                                        )}
                                    </button>
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

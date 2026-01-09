import MainLayout from '@/Layouts/MainLayout';
import ConfirmationModal from '@/Components/ConfirmationModal';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Show({ auth, idea }) {
    const { data, setData, post, processing } = useForm({
        notes: '',
    });

    const [confirmation, setConfirmation] = useState({
        show: false,
        title: '',
        content: '',
        confirmText: 'Confirm',
        confirmButtonClass: '',
        action: null
    });

    const closeConfirmation = () => setConfirmation(prev => ({ ...prev, show: false }));

    const handleApprove = () => {
        setConfirmation({
            show: true,
            title: 'Xác nhận Phê duyệt',
            content: 'Bạn có chắc chắn muốn PHÊ DUYỆT ý tưởng này không? Nó sẽ chuyển sang giai đoạn tiếp theo.',
            confirmText: 'Phê duyệt',
            confirmButtonClass: 'bg-green-600 hover:bg-green-700',
            action: () => post(route('committee.approve', idea.id), { onFinish: closeConfirmation })
        });
    };

    const handleReject = () => {
        setConfirmation({
            show: true,
            title: 'Xác nhận Từ chối',
            content: 'Bạn có chắc chắn muốn TỪ CHỐI ý tưởng này không? Quyết định này là cuối cùng.',
            confirmText: 'Từ chối',
            confirmButtonClass: 'bg-red-600 hover:bg-red-700',
            action: () => post(route('committee.reject', idea.id), { onFinish: closeConfirmation })
        });
    };

    const ScorecardReadonly = ({ evaluation }) => (
        <div className="bg-white rounded-lg border border-slate-200 p-4 mb-4 shadow-sm">
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-xs font-bold">
                        {evaluation.user?.name?.charAt(0)}
                    </div>
                    <span className="font-semibold text-sm text-slate-700">{evaluation.user?.name}</span>
                </div>
                <span className="font-bold text-blue-600 text-sm">Điểm: {parseFloat(evaluation.total_score).toFixed(1)}</span>
            </div>

            <div className="space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                        <span className="text-slate-500">Nhu cầu thị trường</span>
                        <span className="font-medium">{evaluation.score_market_need}/5</span>
                    </div>
                    {evaluation.comment_market_need && <p className="col-span-2 text-xs text-slate-500 italic bg-slate-50 p-1 rounded">"{evaluation.comment_market_need}"</p>}

                    <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                        <span className="text-slate-500">ROI (Lợi nhuận)</span>
                        <span className="font-medium">{evaluation.score_expected_benefits}/5</span>
                    </div>
                    {evaluation.comment_expected_benefits && <p className="col-span-2 text-xs text-slate-500 italic bg-slate-50 p-1 rounded">"{evaluation.comment_expected_benefits}"</p>}

                    <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                        <span className="text-slate-500">Phù hợp chiến lược</span>
                        <span className="font-medium">{evaluation.score_strategic_fit}/5</span>
                    </div>
                    {evaluation.comment_strategic_fit && <p className="col-span-2 text-xs text-slate-500 italic bg-slate-50 p-1 rounded">"{evaluation.comment_strategic_fit}"</p>}

                    <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                        <span className="text-slate-500">Khả thi</span>
                        <span className="font-medium">{evaluation.score_technical_feasibility}/5</span>
                    </div>
                    {evaluation.comment_technical_feasibility && <p className="col-span-2 text-xs text-slate-500 italic bg-slate-50 p-1 rounded">"{evaluation.comment_technical_feasibility}"</p>}

                    <div className="flex justify-between border-b border-dashed border-slate-100 pb-1">
                        <span className="text-slate-500">Khả năng mở rộng</span>
                        <span className="font-medium">{evaluation.score_scalability}/5</span>
                    </div>
                    {evaluation.comment_scalability && <p className="col-span-2 text-xs text-slate-500 italic bg-slate-50 p-1 rounded">"{evaluation.comment_scalability}"</p>}
                </div>

                {evaluation.comment && (
                    <div className="mt-2 pt-2 border-t border-slate-100">
                        <span className="block text-xs font-bold text-slate-500 mb-1">Nhận xét chung:</span>
                        <p className="text-slate-700 italic">"{evaluation.comment}"</p>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <MainLayout>
            <Head title={`Quyết định Hội đồng - Ý tưởng #${idea.id}`} />

            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-[1600px] mx-auto">
                    {/* Header */}
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Link
                                href={route('committee.index')}
                                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
                            >
                                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900">Giai đoạn Quyết định - Ý tưởng #${idea.id}</h1>
                                <p className="text-sm text-slate-600">Xem xét các đánh giá và đưa ra quyết định TIẾP TỤC/DỪNG LẠI</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                        {/* Left Panel: Idea Details */}
                        <div className="space-y-6">
                            {/* Core Concept */}
                            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                                <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Ý tưởng cốt lõi</h2>
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-bold text-slate-700 text-sm">Mô tả vấn đề</h3>
                                        <p className="text-slate-600 mt-1">{idea.problem_opportunity}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-700 text-sm">Giải pháp đề xuất</h3>
                                        <p className="text-slate-600 mt-1">{idea.proposed_solution}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Impact & Feasibility */}
                            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                                <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Tác động & Khả thi</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <h3 className="font-bold text-slate-700 text-sm">Đối tượng thụ hưởng</h3>
                                        <p className="text-slate-600 mt-1">{idea.beneficiaries}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-700 text-sm">Lợi ích mong đợi</h3>
                                        <p className="text-slate-600 mt-1">{idea.ai_benefits}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-700 text-sm">Phạm vi triển khai</h3>
                                        <p className="text-slate-600 mt-1">{idea.deployment_scope}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-700 text-sm">Thời gian triển khai</h3>
                                        <p className="text-slate-600 mt-1">{idea.implementation_timeline}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Panel: Evaluations & Decision */}
                        <div className="space-y-6">
                            {/* Evaluation Report */}
                            <div>
                                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-blue-600">assessment</span>
                                    Báo cáo Đánh giá
                                </h2>
                                {idea.evaluations && idea.evaluations.length > 0 ? (
                                    idea.evaluations.map(evaluation => (
                                        <ScorecardReadonly key={evaluation.id} evaluation={evaluation} />
                                    ))
                                ) : (
                                    <div className="bg-yellow-50 text-yellow-800 p-4 rounded-lg border border-yellow-200">
                                        Không tìm thấy đánh giá nào. Ý tưởng này không nên ở đây?
                                    </div>
                                )}
                            </div>

                            {/* Decision Control */}
                            <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden sticky top-8">
                                <div className="bg-slate-50 border-b border-slate-200 px-6 py-4">
                                    <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-purple-600">gavel</span>
                                        Quyết định Hội đồng
                                    </h2>
                                </div>

                                <div className="p-6">
                                    <div className="mb-4">
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Ghi chú Quyết định / Lý do</label>
                                        <textarea
                                            value={data.notes}
                                            onChange={e => setData('notes', e.target.value)}
                                            className="w-full rounded-lg border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                            rows="3"
                                            placeholder="Cung cấp lý do phê duyệt hoặc từ chối..."
                                        ></textarea>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <button
                                            onClick={handleReject}
                                            disabled={processing}
                                            className="w-full py-3 px-4 bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
                                        >
                                            <span className="material-symbols-outlined">close</span>
                                            Từ chối
                                        </button>
                                        <button
                                            onClick={handleApprove}
                                            disabled={processing}
                                            className="w-full py-3 px-4 bg-green-600 text-white hover:bg-green-700 font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
                                        >
                                            <span className="material-symbols-outlined">check</span>
                                            Phê duyệt
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <ConfirmationModal
                show={confirmation.show}
                onClose={closeConfirmation}
                title={confirmation.title}
                content={confirmation.content}
                onConfirm={confirmation.action}
                confirmText={confirmation.confirmText}
                confirmButtonClass={confirmation.confirmButtonClass}
                processing={processing}
            />
        </MainLayout>
    );
}

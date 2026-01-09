import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import FilePreviewModal from '@/Components/FilePreviewModal';
import SafeHTML from '@/Components/SafeHTML';
import WorkflowProgress from '@/Components/WorkflowProgress';

export default function Show({ auth, idea, activities, progress, contributors }) {
    const { data, setData, post, processing, reset } = useForm({
        content: '',
    });

    const [previewFile, setPreviewFile] = useState(null);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);

    const visibleComments = idea.comments?.filter(c => c.type !== 'log') || [];

    const openPreview = (attachment) => {
        setPreviewFile(attachment);
        setIsPreviewOpen(true);
    };

    const closePreview = () => {
        setIsPreviewOpen(false);
        setPreviewFile(null);
    };

    const submitComment = (e) => {
        e.preventDefault();
        post(route('sharpening.comments.store', idea.id), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => reset('content'),
        });
    };

    return (
        <MainLayout>
            <Head title={`Ý tưởng #${idea.id}`} />

            <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column (Details) */}
                    <div className="lg:col-span-2 flex flex-col gap-6">

                        {/* Hero Section */}
                        <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 rounded-2xl p-8 border border-blue-100 shadow-md">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-start gap-4 flex-1">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-200">
                                        <span className="material-symbols-outlined text-white text-3xl font-bold">lightbulb</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h1 className="text-3xl font-black text-slate-900 bg-clip-text">
                                                Ý tưởng #{idea.id}
                                            </h1>
                                            <span className={`
                                                px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                                                ${idea.status === 'approved' ? 'bg-green-100 text-green-700 border border-green-200' :
                                                    idea.status === 'rejected' ? 'bg-red-100 text-red-700 border border-red-200' :
                                                        idea.status === 'in_sharpening' ? 'bg-purple-100 text-purple-700 border border-purple-200' :
                                                            idea.status === 'submitted' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                                                                'bg-slate-100 text-slate-700 border border-slate-200'}
                                            `}>
                                                {idea.status_label}
                                            </span>
                                        </div>
                                        <p className="text-slate-600 leading-relaxed mb-4">
                                            {idea.problem_opportunity?.replace(/<[^>]*>/g, '').substring(0, 200)}{idea.problem_opportunity?.length > 200 ? '...' : ''}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-4 text-sm">
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <span className="material-symbols-outlined text-[18px]">person</span>
                                                <span className="font-semibold">{idea.proposer?.name}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                                                <span>{new Date(idea.created_at).toLocaleDateString('vi-VN')}</span>
                                            </div>
                                            {idea.attachments && idea.attachments.length > 0 && (
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <span className="material-symbols-outlined text-[18px]">attach_file</span>
                                                    <span>{idea.attachments.length} tệp đính kèm</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Workflow Progress */}
                        <WorkflowProgress progress={progress} />

                        {/* Idea Content */}
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
                            <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-red-50 to-orange-50">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
                                        <span className="material-symbols-outlined text-white text-xl">error</span>
                                    </div>
                                    <h4 className="text-lg font-black text-slate-800 uppercase tracking-wide">Vấn đề / Cơ hội (Why)</h4>
                                </div>
                                <SafeHTML
                                    content={idea.problem_opportunity}
                                    className="text-slate-800 leading-loose text-base"
                                />
                            </div>
                            <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-purple-50 to-pink-50">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                                        <span className="material-symbols-outlined text-white text-xl">engineering</span>
                                    </div>
                                    <h4 className="text-lg font-black text-slate-800 uppercase tracking-wide">Giải pháp đề xuất (How)</h4>
                                </div>
                                <SafeHTML
                                    content={idea.proposed_solution}
                                    className="text-slate-800 leading-loose text-base"
                                />
                            </div>
                            <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-green-50 to-emerald-50">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
                                        <span className="material-symbols-outlined text-white text-xl">star</span>
                                    </div>
                                    <h4 className="text-lg font-black text-slate-800 uppercase tracking-wide">Lợi ích (What)</h4>
                                </div>
                                <SafeHTML
                                    content={idea.ai_benefits}
                                    className="text-slate-800 leading-loose text-base"
                                />
                            </div>

                            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gradient-to-br from-slate-50 to-blue-50">
                                <div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="material-symbols-outlined text-blue-600">group</span>
                                        <h4 className="text-sm font-black text-slate-700 uppercase tracking-wider">Đối tượng thụ hưởng (Who)</h4>
                                    </div>
                                    <SafeHTML
                                        content={idea.beneficiaries}
                                        className="text-sm text-slate-700 bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
                                        fallback="Chưa xác định"
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="material-symbols-outlined text-purple-600">location_on</span>
                                        <h4 className="text-sm font-black text-slate-700 uppercase tracking-wider">Phạm vi (Where)</h4>
                                    </div>
                                    <SafeHTML
                                        content={idea.deployment_scope}
                                        className="text-sm text-slate-700 bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
                                        fallback="Chưa xác định"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Attachments Section */}
                        {idea.attachments && idea.attachments.length > 0 && (
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                                    <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
                                        <span className="material-symbols-outlined text-slate-600">attach_file</span>
                                        Tệp đính kèm ({idea.attachments.length})
                                    </h3>
                                </div>
                                <div className="p-4 grid grid-cols-1 gap-3">
                                    {idea.attachments.map((attachment) => {
                                        const isImage = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml'].includes(attachment.mime_type);
                                        const isPDF = attachment.mime_type === 'application/pdf';
                                        const isCSV = attachment.mime_type === 'text/csv';
                                        const isExcel = attachment.mime_type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || attachment.mime_type === 'application/vnd.ms-excel';

                                        const fileIcon = isImage ? 'image' : isPDF ? 'picture_as_pdf' : (isCSV || isExcel) ? 'table_chart' : 'description';
                                        const fileUrl = `/storage/${attachment.file_path}`;
                                        const canPreview = isImage || isPDF;

                                        return (
                                            <div
                                                key={attachment.id}
                                                className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg"
                                            >
                                                {isImage ? (
                                                    <div className="w-16 h-16 rounded border border-slate-200 overflow-hidden shrink-0 cursor-pointer" onClick={() => openPreview(attachment)}>
                                                        <img src={fileUrl} alt={attachment.original_name} className="w-full h-full object-cover hover:scale-110 transition-transform" />
                                                    </div>
                                                ) : (
                                                    <div className="w-12 h-12 rounded bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                                                        <span className="material-symbols-outlined">{fileIcon}</span>
                                                    </div>
                                                )}
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-semibold text-slate-900 truncate">
                                                        {attachment.original_name}
                                                    </p>
                                                    <p className="text-xs text-slate-500 mt-0.5">
                                                        {(attachment.size / 102.4).toFixed(2)} KB
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    {canPreview && (
                                                        <button
                                                            onClick={() => openPreview(attachment)}
                                                            className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-sm transition-colors flex items-center gap-1"
                                                        >
                                                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                                                            Preview
                                                        </button>
                                                    )}
                                                    <a
                                                        href={fileUrl}
                                                        download
                                                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors flex items-center gap-1"
                                                    >
                                                        <span className="material-symbols-outlined text-[18px]">download</span>
                                                    </a>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Evaluation Report - Only show if evaluations exist */}
                        {idea.evaluations && idea.evaluations.length > 0 && (
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="p-4 border-b border-slate-100 bg-blue-50/50">
                                    <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
                                        <span className="material-symbols-outlined text-blue-600">assessment</span>
                                        Báo cáo Đánh giá
                                    </h3>
                                </div>
                                <div className="p-6 flex flex-col gap-6">
                                    {idea.evaluations.map((evaluation, idx) => (
                                        <div key={evaluation.id} className="flex flex-col gap-4 pb-6 border-b border-slate-100 last:border-b-0 last:pb-0">
                                            {/* Evaluator Header */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 font-bold text-sm">
                                                        {evaluation.user?.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-800">{evaluation.user?.name}</p>
                                                        <p className="text-xs text-slate-500">Người đánh giá</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-2xl font-black text-blue-600">{parseFloat(evaluation.total_score).toFixed(1)}</p>
                                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tổng điểm</p>
                                                </div>
                                            </div>

                                            {/* Criteria Scores Grid */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {/* Market Need */}
                                                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-xs font-bold text-slate-600">Nhu cầu thị trường</span>
                                                        <span className="text-sm font-black text-blue-600">{evaluation.score_market_need}/10</span>
                                                    </div>
                                                    {evaluation.comment_market_need && (
                                                        <p className="text-xs text-slate-500 italic">{evaluation.comment_market_need}</p>
                                                    )}
                                                </div>

                                                {/* Expected Benefits */}
                                                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-xs font-bold text-slate-600">Lợi ích mong đợi</span>
                                                        <span className="text-sm font-black text-blue-600">{evaluation.score_expected_benefits}/10</span>
                                                    </div>
                                                    {evaluation.comment_expected_benefits && (
                                                        <p className="text-xs text-slate-500 italic">{evaluation.comment_expected_benefits}</p>
                                                    )}
                                                </div>

                                                {/* Strategic Fit */}
                                                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-xs font-bold text-slate-600">Phù hợp chiến lược</span>
                                                        <span className="text-sm font-black text-blue-600">{evaluation.score_strategic_fit}/10</span>
                                                    </div>
                                                    {evaluation.comment_strategic_fit && (
                                                        <p className="text-xs text-slate-500 italic">{evaluation.comment_strategic_fit}</p>
                                                    )}
                                                </div>

                                                {/* Technical Feasibility */}
                                                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-xs font-bold text-slate-600">Khả thi kỹ thuật</span>
                                                        <span className="text-sm font-black text-blue-600">{evaluation.score_technical_feasibility}/10</span>
                                                    </div>
                                                    {evaluation.comment_technical_feasibility && (
                                                        <p className="text-xs text-slate-500 italic">{evaluation.comment_technical_feasibility}</p>
                                                    )}
                                                </div>

                                                {/* Resource/Sponsor */}
                                                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-xs font-bold text-slate-600">Nguồn lực/Nhà tài trợ</span>
                                                        <span className="text-sm font-black text-blue-600">{evaluation.score_resource_sponsor}/10</span>
                                                    </div>
                                                    {evaluation.comment_resource_sponsor && (
                                                        <p className="text-xs text-slate-500 italic">{evaluation.comment_resource_sponsor}</p>
                                                    )}
                                                </div>

                                                {/* Risk Assessment */}
                                                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-xs font-bold text-slate-600">Đánh giá rủi ro</span>
                                                        <span className="text-sm font-black text-blue-600">{evaluation.score_risk_assessment}/10</span>
                                                    </div>
                                                    {evaluation.comment_risk_assessment && (
                                                        <p className="text-xs text-slate-500 italic">{evaluation.comment_risk_assessment}</p>
                                                    )}
                                                </div>

                                                {/* Scalability */}
                                                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-xs font-bold text-slate-600">Khả năng mở rộng</span>
                                                        <span className="text-sm font-black text-blue-600">{evaluation.score_scalability}/10</span>
                                                    </div>
                                                    {evaluation.comment_scalability && (
                                                        <p className="text-xs text-slate-500 italic">{evaluation.comment_scalability}</p>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Overall Comment */}
                                            {evaluation.comment && (
                                                <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                                                    <p className="text-xs font-bold text-blue-900 mb-2 uppercase tracking-widest">Nhận xét chung</p>
                                                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{evaluation.comment}</p>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Discussion */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
                            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-xl">
                                <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
                                    <span className="material-symbols-outlined text-slate-400">forum</span>
                                    Collaboration
                                </h3>
                                <span className="bg-slate-200 text-slate-600 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">{visibleComments.length} Comments</span>
                            </div>
                            <div className="p-6 flex flex-col gap-6 text-sm max-h-[500px] overflow-y-auto scroll-smooth">
                                {visibleComments.length === 0 ? (
                                    <div className="py-12 text-center flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-3">
                                            <span className="material-symbols-outlined text-slate-200 text-3xl">chat_bubble</span>
                                        </div>
                                        <p className="text-slate-400 font-medium">No comments yet. Start the conversation!</p>
                                    </div>
                                ) : (
                                    visibleComments.map((comment) => (
                                        <div key={comment.id} className="flex gap-4 group">
                                            <div className="h-9 w-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-bold text-sm border border-blue-100 shadow-sm">
                                                {comment.user?.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div className="flex-1 bg-slate-50/80 p-4 rounded-2xl rounded-tl-none border border-slate-100 group-hover:bg-slate-50 transition-colors">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="font-bold text-slate-800">{comment.user?.name}</span>
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                        {new Date(comment.created_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{comment.content}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                            <div className="p-4 border-t border-slate-100 bg-white rounded-b-xl">
                                <form onSubmit={submitComment} className="flex gap-4">
                                    <div className="h-9 w-9 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center shrink-0 border border-slate-200">
                                        <span className="material-symbols-outlined text-xl">person</span>
                                    </div>
                                    <div className="flex-1 relative">
                                        <input
                                            value={data.content}
                                            onChange={e => setData('content', e.target.value)}
                                            className="w-full text-sm border-slate-200 rounded-xl focus:ring-blue-500 focus:border-blue-500 bg-slate-50 shadow-inner px-4 py-2.5 transition-all"
                                            placeholder="Add a comment..."
                                            type="text"
                                        />
                                        <button
                                            type="submit"
                                            disabled={processing || !data.content.trim()}
                                            className="absolute right-2 top-1.5 h-7 w-7 rounded-lg bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm"
                                        >
                                            <span className="material-symbols-outlined text-sm">send</span>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Actions & Info) */}
                    <div className="flex flex-col gap-6">
                        {/* Actions */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                            <h3 className="font-bold text-sm text-slate-800 mb-5 flex items-center gap-2">
                                <span className="material-symbols-outlined text-slate-400">bolt</span>
                                Hành động
                            </h3>
                            <div className="flex flex-col gap-3">
                                {auth.user.id === idea.proposer.id && (['draft', 'submitted', 'in_sharpening'].includes(idea.status)) && (
                                    <Link href={route('ideas.edit', idea.id)} className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all shadow-sm flex items-center justify-center gap-2 group">
                                        <span className="material-symbols-outlined text-lg group-hover:rotate-12 transition-transform">edit</span>
                                        Chỉnh sửa ý tưởng
                                    </Link>
                                )}

                                {idea.status === 'in_sharpening' && (
                                    <Link href={route('sharpening.show', idea.id)} className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all shadow-sm flex items-center justify-center gap-2 group">
                                        <span className="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">architecture</span>
                                        Không gian làm việc
                                    </Link>
                                )}

                                <Link href={route('ideas.index')} className="w-full py-2.5 px-4 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs transition-all shadow-sm flex items-center justify-center gap-2 group">
                                    <span className="material-symbols-outlined text-lg text-slate-400 group-hover:-translate-x-1 transition-transform">keyboard_backspace</span>
                                    Quay lại danh sách
                                </Link>
                            </div>
                        </div>

                        {/* Contributors */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                            <h3 className="font-bold text-sm text-slate-800 mb-5 flex items-center gap-2">
                                <span className="material-symbols-outlined text-slate-400">group</span>
                                Người đóng góp
                            </h3>
                            <div className="flex flex-col gap-4">
                                {contributors.map((u) => (
                                    <div key={u.id} className="flex items-center gap-3 group">
                                        <div className="relative">
                                            <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 font-bold text-sm shadow-sm group-hover:scale-105 transition-transform uppercase">
                                                {u.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                                            </div>
                                            {u.is_owner && (
                                                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-slate-100 shadow-sm" title="Owner">
                                                    <span className="material-symbols-outlined text-amber-500 text-[14px] font-bold">grade</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-slate-800">{u.name}</span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{u.role}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Activity Timeline */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col h-[500px]">
                            <h3 className="font-bold text-sm text-slate-800 mb-6 flex items-center gap-2">
                                <span className="material-symbols-outlined text-slate-400">history</span>
                                Dòng thời gian hoạt động
                            </h3>
                            <div className="relative border-l-2 border-slate-100 ml-2 pl-6 space-y-8 overflow-y-auto flex-1 custom-scrollbar pr-2">
                                {activities && activities.length > 0 ? (
                                    activities.map((activity, idx) => (
                                        <div key={activity.id} className="relative">
                                            <span className={`
                                                absolute -left-[32px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm
                                                ${idx === 0 ? 'bg-blue-600 animate-pulse' : 'bg-slate-300'}
                                            `}></span>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                                                {new Date(activity.created_at).toLocaleString()}
                                            </p>
                                            <p className="text-xs font-bold text-slate-700 leading-snug">
                                                {activity.description}
                                            </p>
                                            <p className="text-[9px] font-bold text-slate-400 mt-1 flex items-center gap-1 uppercase tracking-tighter">
                                                <span className="material-symbols-outlined text-[10px]">person</span>
                                                {activity.user?.name}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-slate-400 text-xs text-center py-4 italic">Chưa có hoạt động nào được ghi nhận.</div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* File Preview Modal */}
            <FilePreviewModal
                file={previewFile}
                isOpen={isPreviewOpen}
                onClose={closePreview}
                allFiles={idea.attachments || []}
            />
        </MainLayout>
    );
}

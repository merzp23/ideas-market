import MainLayout from '@/Layouts/MainLayout';
import ConfirmationModal from '@/Components/ConfirmationModal';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import SafeHTML from '@/Components/SafeHTML';
import IdeaDisplay from '@/Components/IdeaDisplay';
import FilePreviewModal from '@/Components/FilePreviewModal';

export default function Show({ auth, idea }) {
    const { data, setData, post, processing, reset } = useForm({
        content: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [confirmingReady, setConfirmingReady] = useState(false);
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
        setIsSubmitting(true);
        post(route('sharpening.comments.store', idea.id), {
            onSuccess: () => {
                reset('content');
                setIsSubmitting(false);
            },
            onError: () => {
                setIsSubmitting(false);
            }
        });
    };

    const confirmMarkReady = () => {
        post(route('sharpening.mark-ready', idea.id), {
            onFinish: () => setConfirmingReady(false),
        });
    };

    return (
        <MainLayout>
            <Head title={`Mài giũa - Ý tưởng #${idea.id}`} />

            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Link
                                href={route('sharpening.index')}
                                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
                            >
                                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900">Ý tưởng #{idea.id}</h1>
                                <p className="text-sm text-slate-600">Mài giũa</p>
                            </div>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-700 uppercase">
                                Đang mài giũa
                            </span>
                        </div>
                        {auth.user.can_sharpen && auth.user.id !== idea.proposer_id && (
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setConfirmingReady(true)}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-700 transition-all shadow-sm flex items-center gap-2"
                                >
                                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                                    <span>Đánh dấu sẵn sàng để đánh giá</span>
                                </button>
                            </div>
                        )}
                    </div>

                    <ConfirmationModal
                        show={confirmingReady}
                        onClose={() => setConfirmingReady(false)}
                        title="Xác nhận sẵn sàng đánh giá"
                        content="Bạn có chắc chắn muốn đánh dấu ý tưởng này sẵn sàng để đánh giá không? Hành động này không thể hoàn tác."
                        onConfirm={confirmMarkReady}
                        confirmText="Xác nhận"
                        processing={processing}
                    />

                    {/* Main Content - Split Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Panel - Idea Content (2/3) */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Edit Button Header */}
                            {auth.user.id === idea.proposer_id && (
                                <div className="flex justify-end">
                                    <Link
                                        href={route('ideas.edit', idea.id)}
                                        className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1"
                                    >
                                        <span className="material-symbols-outlined text-[18px]">edit</span>
                                        Chỉnh sửa
                                    </Link>
                                </div>
                            )}

                            {/* Idea Display Component */}
                            <IdeaDisplay
                                idea={idea}
                                showTimeline={true}
                                showAttachments={true}
                                onPreviewAttachment={openPreview}
                            />
                        </div>

                        {/* Right Panel - Collaboration (1/3) */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden sticky top-24">
                                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                                    <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-[22px]">forum</span>
                                        <span>Cộng tác</span>
                                    </h2>
                                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                                        {visibleComments.length}
                                    </span>
                                </div>

                                {/* Comments List */}
                                <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
                                    {visibleComments.length === 0 ? (
                                        <div className="text-center py-8">
                                            <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">chat_bubble_outline</span>
                                            <p className="text-sm text-slate-500">Chưa có bình luận nào. Hãy bắt đầu cuộc hội thoại!</p>
                                        </div>
                                    ) : (
                                        visibleComments.map((comment) => (
                                            <div key={comment.id} className="flex gap-3">
                                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-sm shrink-0">
                                                    {comment.user?.name?.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-baseline gap-2 mb-1">
                                                        <span className="font-semibold text-sm text-slate-900">{comment.user?.name}</span>
                                                        <span className="text-xs text-slate-500">
                                                            {new Date(comment.created_at).toLocaleString('vi-VN', {
                                                                month: 'short',
                                                                day: 'numeric',
                                                                hour: 'numeric',
                                                                minute: '2-digit'
                                                            })}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-slate-700 whitespace-pre-wrap">{comment.content}</p>
                                                    <div className="flex items-center gap-3 mt-2">
                                                        <button className="text-xs text-slate-500 hover:text-blue-600 font-medium">Trả lời</button>
                                                        <button className="text-xs text-slate-500 hover:text-blue-600 font-medium">Thích</button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>

                                {/* Comment Input */}
                                <div className="p-4 border-t border-slate-200 bg-slate-50">
                                    <form onSubmit={submitComment} className="space-y-3">
                                        <textarea
                                            value={data.content}
                                            onChange={(e) => setData('content', e.target.value)}
                                            placeholder="Thêm bình luận..."
                                            rows="3"
                                            className="w-full rounded-lg border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm resize-none"
                                        />
                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() => reset('content')}
                                                className="px-3 py-1.5 text-sm text-slate-600 hover:text-slate-900 font-medium"
                                            >
                                                Hủy
                                            </button>
                                            <button
                                                type="submit"
                                                disabled={!data.content.trim() || processing || isSubmitting}
                                                className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                                            >
                                                <span className="material-symbols-outlined text-[16px]">send</span>
                                                <span>Gửi</span>
                                            </button>
                                        </div>
                                    </form>
                                </div>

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

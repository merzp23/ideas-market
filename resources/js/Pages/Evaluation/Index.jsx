import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, router } from '@inertiajs/react';

const stripHtml = (html) => (html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const getIdeaTitle = (idea, maxLen = 80) => {
    if (idea.title) {
        return idea.title;
    }
    const text = stripHtml(idea.problem_opportunity);
    if (!text) {
        return 'Chưa có tiêu đề';
    }
    return text.length <= maxLen ? text : `${text.slice(0, maxLen)}...`;
};

const getIdeaSummary = (idea, maxLen = 140) => {
    const text = stripHtml(idea.proposed_solution);
    if (!text) {
        return 'Chưa có mô tả';
    }
    return text.length <= maxLen ? text : `${text.slice(0, maxLen)}...`;
};

export default function Index({ auth, ideas }) {
    return (
        <MainLayout>
            <Head title="Hàng đợi đánh giá" />

            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Hàng đợi đánh giá</h1>
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
                                    {ideas.length} Chờ xử lý
                                </span>
                            </div>
                        </div>
                        <p className="text-slate-600">Xem xét các ý tưởng đang chờ và cung cấp điểm số của bạn.</p>
                    </div>

                    {/* Ideas List */}
                    <div className="space-y-4">
                        {ideas.length === 0 ? (
                            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-12 text-center">
                                <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">rate_review</span>
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">Hàng đợi trống</h3>
                                <p className="text-slate-600">Hiện không có ý tưởng nào đang chờ đánh giá.</p>
                            </div>
                        ) : (
                            ideas.map((idea) => (
                                <div
                                    key={idea.id}
                                    onClick={() => router.visit(route('ideas.show', idea.id))}
                                    className="bg-white rounded-lg shadow-sm border-l-4 border-amber-400 border-t border-r border-b border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase bg-amber-100 text-amber-700">
                                                    SẴN SÀNG ĐỂ ĐÁNH GIÁ
                                                </span>
                                            </div>

                                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                                ID-{idea.id} • {getIdeaTitle(idea)}
                                            </h3>

                                            <p className="text-slate-600 mb-4 line-clamp-2">
                                                {getIdeaSummary(idea)}
                                            </p>

                                            <div className="flex items-center gap-4 text-sm text-slate-500">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-xs">
                                                        {idea.proposer?.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span>{idea.proposer?.name}</span>
                                                </div>
                                                <span className="flex items-center gap-1">
                                                    <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                                                    {new Date(idea.created_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                                            <Link
                                                href={route('evaluation.create', idea.id)}
                                                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors text-center flex items-center gap-2"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">gavel</span>
                                                <span>Evaluate</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

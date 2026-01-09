import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ auth, ideas }) {
    // Helper to calculate average score if multiple evaluations exist (for now usually 1)
    const getScoreDisplay = (idea) => {
        if (!idea.evaluations || idea.evaluations.length === 0) return 'N/A';
        const avg = idea.evaluations.reduce((acc, curr) => acc + parseFloat(curr.total_score), 0) / idea.evaluations.length;
        return avg.toFixed(1);
    };

    return (
        <MainLayout>
            <Head title="Hộp thư hội đồng" />

            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Hộp thư hội đồng</h1>
                            <p className="text-slate-600 mt-1">Xem xét các ý tưởng đã được đánh giá và đưa ra quyết định cuối cùng</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {ideas.length === 0 ? (
                            <div className="text-center py-12 bg-white rounded-lg border border-dashed border-slate-300">
                                <span className="material-symbols-outlined text-4xl text-slate-300 mb-3">inbox</span>
                                <h3 className="text-lg font-medium text-slate-900">Không có ý tưởng chờ quyết định</h3>
                                <p className="text-slate-500">Làm tốt lắm! Bạn đã hoàn thành tất cả.</p>
                            </div>
                        ) : (
                            ideas.map((idea) => (
                                <div
                                    key={idea.id}
                                    onClick={() => router.visit(route('ideas.show', idea.id))}
                                    className="bg-white rounded-lg shadow-sm border-l-4 border-purple-500 border-t border-r border-b border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase bg-purple-100 text-purple-700">
                                                    ĐÃ ĐÁNH GIÁ
                                                </span>
                                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                                                    <span className="material-symbols-outlined text-[14px]">star</span>
                                                    Điểm: {getScoreDisplay(idea)}
                                                </span>
                                            </div>

                                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                                ID-{idea.id} • {idea.title || idea.problem_opportunity?.substring(0, 80)}
                                            </h3>

                                            <p className="text-slate-600 mb-4 line-clamp-2">
                                                {idea.proposed_solution}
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
                                                    {new Date(idea.created_at).toLocaleDateString('vi-VN')}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                                            <Link
                                                href={route('committee.show', idea.id)}
                                                className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold text-sm hover:bg-purple-700 transition-colors text-center flex items-center gap-2"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">policy</span>
                                                <span>Xem xét & Quyết định</span>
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

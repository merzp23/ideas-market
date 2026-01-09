import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

const stripHtml = (html) => (html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const getIdeaPreview = (idea, maxLen = 120) => {
    const text = stripHtml(idea.problem_opportunity);
    if (!text) {
        return 'Chưa có mô tả';
    }
    if (text.length <= maxLen) {
        return text;
    }
    return `${text.slice(0, maxLen)}...`;
};

export default function Index({ auth, ideasNeedingEvaluators, ideasNeedingCommittee }) {
    const [activeTab, setActiveTab] = useState('evaluators'); // 'evaluators' or 'committee'

    return (
        <MainLayout>
            <Head title="Bảng điều khiển Điều phối viên" />

            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-slate-900">Bảng điều khiển Điều phối viên</h1>
                        <p className="text-slate-600 mt-1">Phân công người đánh giá và thành viên hội đồng cho các ý tưởng</p>
                    </div>

                    {/* Tabs */}
                    <div className="border-b border-slate-200 mb-6">
                        <div className="flex gap-4">
                            <button
                                onClick={() => setActiveTab('evaluators')}
                                className={`pb-3 px-2 font-bold text-sm transition-all border-b-2 ${activeTab === 'evaluators'
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                Phân công Đánh giá
                                {ideasNeedingEvaluators.length > 0 && (
                                    <span className="ml-2 px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-black">
                                        {ideasNeedingEvaluators.length}
                                    </span>
                                )}
                            </button>
                            <button
                                onClick={() => setActiveTab('committee')}
                                className={`pb-3 px-2 font-bold text-sm transition-all border-b-2 ${activeTab === 'committee'
                                    ? 'border-purple-600 text-purple-600'
                                    : 'border-transparent text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                Phân công Hội đồng
                                {ideasNeedingCommittee.length > 0 && (
                                    <span className="ml-2 px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-xs font-black">
                                        {ideasNeedingCommittee.length}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Tab Content */}
                    {activeTab === 'evaluators' ? (
                        <div className="grid gap-4">
                            {ideasNeedingEvaluators.length === 0 ? (
                                <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                                    <span className="material-symbols-outlined text-6xl text-slate-200 mb-4">check_circle</span>
                                    <p className="text-slate-500 font-medium">Không có ý tưởng nào cần phân công đánh giá</p>
                                </div>
                            ) : (
                                ideasNeedingEvaluators.map((idea) => (
                                    <div
                                        key={idea.id}
                                        onClick={() => router.visit(route('ideas.show', idea.id))}
                                        className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">ID-{idea.id}</span>
                                                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase bg-blue-100 text-blue-700">
                                                        Sẵn sàng phân công
                                                    </span>
                                                </div>
                                                <h3 className="text-lg font-bold text-slate-900 mb-2">
                                                    {getIdeaPreview(idea)}
                                                </h3>
                                                <div className="flex items-center gap-4 text-sm text-slate-500">
                                                    <div className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[16px]">person</span>
                                                        <span>{idea.proposer?.name}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                                                        <span>{new Date(idea.created_at).toLocaleDateString('vi-VN')}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Link
                                                href={route('orchestrator.evaluator-assignment', idea.id)}
                                                onClick={(e) => e.stopPropagation()}
                                                className="ml-4 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-all shadow-sm flex items-center gap-2"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">group_add</span>
                                                Phân công
                                            </Link>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {ideasNeedingCommittee.length === 0 ? (
                                <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                                    <span className="material-symbols-outlined text-6xl text-slate-200 mb-4">check_circle</span>
                                    <p className="text-slate-500 font-medium">Không có ý tưởng nào cần phân công hội đồng</p>
                                </div>
                            ) : (
                                ideasNeedingCommittee.map((idea) => {
                                    const avgScore = idea.evaluations?.length > 0
                                        ? (idea.evaluations.reduce((acc, ev) => acc + parseFloat(ev.total_score), 0) / idea.evaluations.length).toFixed(1)
                                        : '0.0';

                                    return (
                                        <div
                                            key={idea.id}
                                            onClick={() => router.visit(route('ideas.show', idea.id))}
                                            className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">ID-{idea.id}</span>
                                                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase bg-purple-100 text-purple-700">
                                                            Đã đánh giá
                                                        </span>
                                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold bg-green-100 text-green-700">
                                                            <span className="material-symbols-outlined text-[14px]">star</span>
                                                            {avgScore}
                                                        </span>
                                                    </div>
                                                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                                                        {getIdeaPreview(idea)}
                                                    </h3>
                                                    <div className="flex items-center gap-4 text-sm text-slate-500">
                                                        <div className="flex items-center gap-1">
                                                            <span className="material-symbols-outlined text-[16px]">person</span>
                                                            <span>{idea.proposer?.name}</span>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <span className="material-symbols-outlined text-[16px]">fact_check</span>
                                                            <span>{idea.evaluations?.length || 0} đánh giá</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <Link
                                                    href={route('orchestrator.committee-assignment', idea.id)}
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="ml-4 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm transition-all shadow-sm flex items-center gap-2"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">group_add</span>
                                                    Phân công HĐ
                                                </Link>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}

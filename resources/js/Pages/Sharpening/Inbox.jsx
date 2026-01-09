import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Inbox({ auth, ideas, filters }) {
    const [search, setSearch] = useState(filters.search);

    // Helper function to strip HTML tags from content
    const stripHtml = (html) => {
        if (!html) return '';
        return html.replace(/<[^>]*>/g, '').trim();
    };

    const getStatusBadge = (status) => {
        const badges = {
            'submitted': { label: 'NHIỆM VỤ MỚI', color: 'blue', borderColor: 'border-blue-400' },
            'in_sharpening': { label: 'ĐANG THỰC HIỆN', color: 'purple', borderColor: 'border-purple-400' },
            'on_hold': { label: 'ĐANG TẠM DỪNG', color: 'gray', borderColor: 'border-gray-400' },
        };
        return badges[status] || badges['submitted'];
    };

    const getPriorityLabel = (idea) => {
        // Mock priority logic - you can implement based on criteria
        return idea.id % 3 === 0 ? 'ƯU TIÊN CAO' : null;
    };

    return (
        <MainLayout>
            <Head title="Nhiệm vụ mài giũa" />

            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Nhiệm vụ mài giũa</h1>
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
                                    {ideas.length} Hoạt động
                                </span>
                            </div>
                            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
                                <span className="material-symbols-outlined">notifications</span>
                            </button>
                        </div>
                        <p className="text-slate-600">Xem xét, tinh chỉnh và chuẩn bị ý tưởng cho giai đoạn đánh giá.</p>
                    </div>

                    {/* Search and Filter Bar */}
                    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 mb-6 flex items-center gap-4">
                        <div className="flex-1 relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Tìm kiếm nhiệm vụ..."
                                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">tune</span>
                            <span className="font-semibold text-sm">Lọc</span>
                        </button>
                    </div>

                    {/* Ideas List */}
                    <div className="space-y-4">
                        {ideas.length === 0 ? (
                            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-12 text-center">
                                <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">inbox</span>
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">Không có ý tưởng cần mài giũa</h3>
                                <p className="text-slate-600">Đã hoàn thành tất cả! Ý tưởng mới sẽ xuất hiện ở đây khi được gửi.</p>
                            </div>
                        ) : (
                            ideas.map((idea) => {
                                const statusBadge = getStatusBadge(idea.status);
                                const priority = getPriorityLabel(idea);
                                const updatedTime = new Date(idea.updated_at).getTime();
                                const createdTime = new Date(idea.created_at).getTime();
                                const isUpdated = updatedTime > createdTime + 1000; // 1s buffer for initial creation
                                const isRecent = (Date.now() - updatedTime) < (24 * 60 * 60 * 1000);
                                const showUpdatedBadge = isUpdated && isRecent;

                                return (
                                    <div
                                        key={idea.id}
                                        onClick={() => router.visit(route('ideas.show', idea.id))}
                                        className={`bg-white rounded-lg shadow-sm border-l-4 ${statusBadge.borderColor} border-t border-r border-b border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer`}
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                {/* Status Badges */}
                                                <div className="flex items-center gap-2 mb-3">
                                                    {priority && (
                                                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold bg-orange-100 text-orange-700 uppercase">
                                                            {priority}
                                                        </span>
                                                    )}
                                                    <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase bg-${statusBadge.color}-100 text-${statusBadge.color}-700`}>
                                                        {statusBadge.label}
                                                    </span>
                                                    {showUpdatedBadge && (
                                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold uppercase bg-emerald-100 text-emerald-700">
                                                            <span className="material-symbols-outlined text-[14px]">update</span>
                                                            ĐÃ CẬP NHẬT
                                                        </span>
                                                    )}
                                                    <span className="text-xs text-slate-500 flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                                                        Hạn trong 2 ngày
                                                    </span>
                                                </div>

                                                {/* Title */}
                                                <h3 className="text-lg font-bold text-slate-900 mb-2">
                                                    ID-{idea.id} • {stripHtml(idea.title || idea.problem_opportunity).substring(0, 80)}
                                                </h3>

                                                {/* Description */}
                                                <p className="text-slate-600 mb-4 line-clamp-2">
                                                    {stripHtml(idea.proposed_solution)}
                                                </p>

                                                {/* Meta Info */}
                                                <div className="flex items-center gap-4 text-sm text-slate-500">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-xs">
                                                            {idea.proposer?.name?.charAt(0).toUpperCase()}
                                                        </div>
                                                        <span>{idea.proposer?.name}</span>
                                                    </div>
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[16px]">business_center</span>
                                                        {idea.proposer?.department || 'Sales'}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                                                        {new Date(idea.created_at).toLocaleDateString('vi-VN', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex flex-col gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                                                <Link
                                                    href={route('sharpening.show', idea.id)}
                                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors text-center flex items-center gap-2"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">edit</span>
                                                    <span>Mài giũa</span>
                                                </Link>
                                                <Link
                                                    href={route('ideas.show', idea.id)}
                                                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold text-sm hover:bg-slate-50 transition-colors text-center"
                                                >
                                                    Xem chi tiết
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

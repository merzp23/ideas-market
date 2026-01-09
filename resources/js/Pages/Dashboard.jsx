import MainLayout from '@/Layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';
import WorkflowProgress from '@/Components/WorkflowProgress';

export default function Dashboard({ auth, stats, activities, myIdeasProgress }) {
    const getActionIcon = (action) => {
        const icons = {
            created: 'add_circle',
            updated: 'edit',
            sharpening_started: 'architecture',
            marked_ready: 'verified',
            evaluated: 'fact_check',
            approved: 'check_circle',
            rejected: 'cancel',
            claimed: 'storefront',
            commented: 'chat',
        };
        return icons[action] || 'info';
    };

    const getActionColor = (action) => {
        const colors = {
            created: 'text-blue-500 bg-blue-50',
            updated: 'text-amber-500 bg-amber-50',
            sharpening_started: 'text-indigo-500 bg-indigo-50',
            marked_ready: 'text-emerald-500 bg-emerald-50',
            evaluated: 'text-cyan-500 bg-cyan-50',
            approved: 'text-green-500 bg-green-50',
            rejected: 'text-red-500 bg-red-50',
            claimed: 'text-purple-500 bg-purple-50',
            commented: 'text-slate-500 bg-slate-50',
        };
        return colors[action] || 'text-slate-500 bg-slate-50';
    };

    return (
        <MainLayout>
            <Head title="Bảng điều khiển" />

            <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
                <div className="max-w-7xl mx-auto flex flex-col gap-8">

                    {/* Overview Stats */}
                    <div>
                        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-slate-400 text-xl font-bold">bar_chart</span>
                            Tổng quan
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex items-start justify-between group hover:border-blue-300 transition-all hover:shadow-md">
                                <div>
                                    <p className="text-slate-500 text-sm font-medium mb-1">Ý tưởng của tôi</p>
                                    <h4 className="text-3xl font-bold text-slate-800">{stats.my_ideas}</h4>
                                </div>
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined">lightbulb</span>
                                </div>
                            </div>
                            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex items-start justify-between group hover:border-amber-300 transition-all hover:shadow-md">
                                <div>
                                    <p className="text-slate-500 text-sm font-medium mb-1">Đang xem xét</p>
                                    <h4 className="text-3xl font-bold text-slate-800">{stats.in_review}</h4>
                                </div>
                                <div className="p-3 bg-amber-50 text-amber-600 rounded-lg group-hover:bg-amber-500 group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined">hourglass_empty</span>
                                </div>
                            </div>
                            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex items-start justify-between group hover:border-emerald-300 transition-all hover:shadow-md">
                                <div>
                                    <p className="text-slate-500 text-sm font-medium mb-1">Đã phê duyệt</p>
                                    <h4 className="text-3xl font-bold text-slate-800">{stats.approved}</h4>
                                </div>
                                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined">check_circle</span>
                                </div>
                            </div>
                            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex items-start justify-between group hover:border-purple-300 transition-all hover:shadow-md">
                                <div>
                                    <p className="text-slate-500 text-sm font-medium mb-1">Đang thực hiện</p>
                                    <h4 className="text-3xl font-bold text-slate-800">{stats.in_progress}</h4>
                                </div>
                                <div className="p-3 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-500 group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined">rocket_launch</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Grid: Quick Actions & Activity */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        {/* Quick Actions */}
                        <div className="xl:col-span-2">
                            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-slate-400">bolt</span>
                                Hành động nhanh
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                <Link href={route('ideas.create')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all text-left group flex flex-col items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors text-xl font-bold">
                                        <span className="material-symbols-outlined">edit_square</span>
                                    </div>
                                    <span className="font-semibold text-slate-700 group-hover:text-blue-700 transition-colors">Gửi ý tưởng mới</span>
                                </Link>

                                {auth.user.can_sharpen && (
                                    <Link href={route('sharpening.index')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-200 transition-all text-left group flex flex-col items-start gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors text-xl font-bold">
                                            <span className="material-symbols-outlined">edit</span>
                                        </div>
                                        <span className="font-semibold text-slate-700 group-hover:text-amber-700 transition-colors">Mài giũa ý tưởng</span>
                                    </Link>
                                )}

                                {auth.user.can_judge && (
                                    <Link href={route('evaluation.index')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all text-left group flex flex-col items-start gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors text-xl font-bold">
                                            <span className="material-symbols-outlined">fact_check</span>
                                        </div>
                                        <span className="font-semibold text-slate-700 group-hover:text-emerald-700 transition-colors">Đánh giá ý tưởng</span>
                                    </Link>
                                )}

                                {auth.user.can_decide && (
                                    <Link href={route('committee.index')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-purple-200 transition-all text-left group flex flex-col items-start gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-colors text-xl font-bold">
                                            <span className="material-symbols-outlined">groups</span>
                                        </div>
                                        <span className="font-semibold text-slate-700 group-hover:text-purple-700 transition-colors">Xem xét hội đồng</span>
                                    </Link>
                                )}

                                <Link href={route('marketplace.index')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-cyan-200 transition-all text-left group flex flex-col items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-white transition-colors text-xl font-bold">
                                        <span className="material-symbols-outlined">storefront</span>
                                    </div>
                                    <span className="font-semibold text-slate-700 group-hover:text-cyan-700 transition-colors">Chợ ý tưởng</span>
                                </Link>

                                {auth.user.is_admin && (
                                    <Link href={route('admin.users.index')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all text-left group flex flex-col items-start gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center group-hover:bg-slate-800 group-hover:text-white transition-colors text-xl font-bold">
                                            <span className="material-symbols-outlined">settings</span>
                                        </div>
                                        <span className="font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">Admin Panel</span>
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Activity Timeline */}
                        <div className="xl:col-span-1">
                            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-slate-400">history</span>
                                Dòng thời gian hoạt động
                            </h3>
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[520px]">
                                {activities.length > 0 ? (
                                    <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
                                        <div className="space-y-6">
                                            {activities.map((activity, index) => (
                                                <div key={activity.id} className="relative flex gap-4">
                                                    {index !== activities.length - 1 && (
                                                        <div className="absolute left-5 top-10 bottom-[-24px] w-0.5 bg-slate-100"></div>
                                                    )}

                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 shrink-0 ${getActionColor(activity.action)}`}>
                                                        <span className="material-symbols-outlined text-xl">{getActionIcon(activity.action)}</span>
                                                    </div>

                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex justify-between items-start mb-1">
                                                            <p className="text-sm font-bold text-slate-800 truncate">
                                                                {activity.user.name}
                                                            </p>
                                                            <span className="text-[10px] text-slate-400 font-medium bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                                                                {new Date(activity.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-slate-600 leading-snug">
                                                            {activity.description}
                                                        </p>
                                                        {activity.idea && (
                                                            <Link
                                                                href={activity.idea.status === 'approved' ? route('marketplace.show', activity.idea.id) : route('ideas.show', activity.idea.id)}
                                                                className="text-[11px] font-bold text-blue-600 hover:text-blue-800 transition-colors mt-2 inline-block whitespace-nowrap overflow-hidden text-ellipsis max-w-full"
                                                            >
                                                                {activity.idea.problem_opportunity}
                                                            </Link>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="p-12 text-center flex flex-col items-center justify-center">
                                        <div className="bg-slate-50 rounded-full p-5 mb-4 relative">
                                            <span className="material-symbols-outlined text-4xl text-slate-300">history_toggle_off</span>
                                        </div>
                                        <p className="text-slate-600 font-semibold">Chưa có hoạt động gần đây</p>
                                        <p className="text-slate-400 text-sm mt-1 max-w-[200px]">Các hành động trên ý tưởng sẽ tự động xuất hiện ở đây.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* My Ideas Progress (At Bottom) */}
                    <div>
                        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-slate-400 text-xl font-bold">trending_up</span>
                            Tiến độ quy trình (Ý tưởng của tôi)
                        </h3>
                        <div className="space-y-4">
                            {myIdeasProgress && myIdeasProgress.length > 0 ? (
                                myIdeasProgress.map((idea) => (
                                    <div key={idea.id} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center gap-6">
                                        <div className="md:w-1/4">
                                            <h4 className="text-sm font-bold text-slate-800 line-clamp-2 hover:text-blue-600 transition-colors">
                                                <Link href={route('ideas.show', idea.id)}>{idea.title}</Link>
                                            </h4>
                                            <div className="mt-2 flex items-center gap-2">
                                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">ID-{idea.id}</span>
                                                <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-500 uppercase">{idea.status}</span>
                                            </div>
                                        </div>

                                        <div className="flex-1">
                                            {/* Using inline progress - could extract if needed */}
                                            <div className="relative pb-6 pt-2">
                                                <div className="absolute top-5 left-0 w-full h-1 bg-slate-100 rounded-full"></div>
                                                <div
                                                    className="absolute top-5 left-0 h-1 bg-blue-500 rounded-full transition-all duration-1000 ease-out"
                                                    style={{ width: `${idea.current_stage_index >= 0 ? (idea.current_stage_index / (idea.stages.length - 1)) * 100 : 0}%` }}
                                                ></div>

                                                <div className="relative flex justify-between">
                                                    {idea.stages.map((stage, idx) => {
                                                        const isCompleted = idx < idea.current_stage_index;
                                                        const isCurrent = idx === idea.current_stage_index;

                                                        return (
                                                            <div key={stage} className="flex flex-col items-center">
                                                                <div className={`
                                                                    w-6 h-6 rounded-full flex items-center justify-center z-10 border-2
                                                                    ${isCompleted ? 'bg-blue-600 border-blue-100 text-white' :
                                                                        isCurrent ? 'bg-white border-blue-500 text-blue-600' :
                                                                            'bg-white border-slate-100 text-slate-300'}
                                                                `}>
                                                                    {isCompleted ? (
                                                                        <span className="material-symbols-outlined text-[14px]">check</span>
                                                                    ) : (
                                                                        <span className="text-[10px] font-bold">{idx + 1}</span>
                                                                    )}
                                                                </div>
                                                                <span className={`
                                                                    mt-2 text-[10px] font-bold
                                                                    ${isCurrent ? 'text-blue-600' : isCompleted ? 'text-slate-600' : 'text-slate-400'}
                                                                `}>
                                                                    {stage}
                                                                </span>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="md:w-20 text-right">
                                            <span className="text-xl font-black text-blue-600">{Math.round(idea.percentage)}%</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="bg-white rounded-xl p-12 border border-slate-200 border-dashed text-center">
                                    <p className="text-slate-400 font-medium">Chưa có ý tưởng nào được gửi.</p>
                                    <Link href={route('ideas.create')} className="text-blue-600 font-bold text-sm mt-2 inline-block">Đề xuất ý tưởng đầu tiên của bạn →</Link>
                                </div>

                            )}
                        </div>
                    </div>

                    <div className="h-8"></div>
                </div>
            </div>
        </MainLayout>
    );
}

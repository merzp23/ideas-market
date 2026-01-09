import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ ideas, filters }) {
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [searchQuery, setSearchQuery] = useState('');

    // Helper function to strip HTML tags from content
    const stripHtml = (html) => {
        if (!html) return '';
        return html.replace(/<[^>]*>/g, '').trim();
    };

    const handleStatusChange = (status) => {
        setStatusFilter(status);
        router.get(route('ideas.index'), { status }, { preserveState: true });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'approved': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
            case 'rejected': return 'bg-red-50 text-red-700 border-red-100';
            case 'submitted': // mapping 'submitted' to 'In Review' style for now as per design
            case 'in_review': return 'bg-amber-50 text-amber-700 border-amber-100';
            case 'draft': return 'bg-slate-100 text-slate-600 border-slate-200';
            default: return 'bg-blue-50 text-blue-700 border-blue-100';
        }
    };

    const getStatusDot = (status) => {
        switch (status) {
            case 'approved': return 'bg-emerald-500';
            case 'rejected': return 'bg-red-500';
            case 'submitted':
            case 'in_review': return 'bg-amber-500';
            case 'draft': return 'bg-slate-400';
            default: return 'bg-blue-500';
        }
    };

    const formatStatus = (status) => {
        const statusMap = {
            'approved': 'Đã phê duyệt',
            'rejected': 'Từ chối',
            'submitted': 'Đang xem xét',
            'in_review': 'Đang xem xét',
            'draft': 'Nháp'
        };
        return statusMap[status] || status.charAt(0).toUpperCase() + status.slice(1);
    }

    return (
        <MainLayout>
            <Head title="Ý tưởng của tôi" />

            <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
                <div className="max-w-7xl mx-auto flex flex-col gap-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                <span className="material-symbols-outlined text-slate-400">list_alt</span>
                                Tất cả ý tưởng
                            </h3>
                            <p className="text-slate-500 text-sm mt-1">Quản lý, theo dõi và cập nhật các ý tưởng đổi mới mà bạn đã gửi.</p>
                        </div>
                        <Link href={route('ideas.create')} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all shadow-sm hover:shadow-md">
                            <span className="material-symbols-outlined text-[20px]">add</span>
                            Gửi ý tưởng mới
                        </Link>
                    </div>

                    {/* Filters & Search */}
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto flex-1">
                            <div className="relative flex-1 max-w-md">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                                <input
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-slate-700 text-sm placeholder:text-slate-400 transition-all"
                                    placeholder="Tìm kiếm theo tiêu đề, từ khóa..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2 w-full sm:w-auto">
                                <button className="px-4 py-2.5 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors flex items-center gap-2 text-sm font-medium bg-white">
                                    <span className="material-symbols-outlined text-[18px]">filter_list</span>
                                    Bộ lọc
                                </button>
                                <button className="px-4 py-2.5 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors flex items-center gap-2 text-sm font-medium bg-white">
                                    <span className="material-symbols-outlined text-[18px]">sort</span>
                                    Sắp xếp
                                </button>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 p-1 bg-slate-50 rounded-lg border border-slate-100 overflow-x-auto max-w-full">
                            {['all', 'draft', 'submitted', 'approved'].map((status) => (
                                <button
                                    key={status}
                                    onClick={() => handleStatusChange(status)}
                                    className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-all ${statusFilter === status
                                        ? 'bg-white text-slate-800 shadow-sm font-semibold'
                                        : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
                                        }`}
                                >
                                    {status === 'all' ? 'Tất cả' : formatStatus(status)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex-1 flex flex-col">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[800px]">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-bold tracking-wider">
                                        <th className="px-6 py-4 w-5/12">Chi tiết ý tưởng</th>
                                        <th className="px-6 py-4 w-2/12">Ngày gửi</th>
                                        <th className="px-6 py-4 w-2/12">Trạng thái</th>
                                        <th className="px-6 py-4 w-1/12">Bình chọn</th>
                                        <th className="px-6 py-4 w-2/12 text-right">Hành động</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {ideas.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                                                Không tìm thấy ý tưởng nào. Hãy bắt đầu bằng cách gửi một ý tưởng mới!
                                            </td>
                                        </tr>
                                    ) : (
                                        ideas.map((idea) => (
                                            <tr key={idea.id} className="group hover:bg-blue-50/30 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col gap-1">
                                                        <Link href={route('ideas.show', idea.id)} className="text-slate-800 font-bold text-base group-hover:text-blue-600 transition-colors">
                                                            {stripHtml(idea.problem_opportunity).substring(0, 60)}...
                                                        </Link>
                                                        <p className="text-slate-500 text-sm line-clamp-1">{stripHtml(idea.proposed_solution).substring(0, 80)}...</p>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="text-slate-600 text-sm font-medium">
                                                        {new Date(idea.created_at).toLocaleDateString('vi-VN', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusColor(idea.status)}`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${getStatusDot(idea.status)}`}></span>
                                                        {formatStatus(idea.status)}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                                                        <span className="material-symbols-outlined text-emerald-500 text-[18px]">thumb_up</span>
                                                        -
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link href={route('ideas.show', idea.id)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Xem chi tiết">
                                                            <span className="material-symbols-outlined text-[20px]">visibility</span>
                                                        </Link>
                                                        {(idea.status === 'draft' || idea.status === 'submitted') && (
                                                            <Link href={route('ideas.edit', idea.id)} className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" title="Chỉnh sửa">
                                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                                            </Link>
                                                        )}
                                                        {idea.status === 'draft' && (
                                                            <Link href={route('ideas.destroy', idea.id)} method="delete" as="button" className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Xóa">
                                                                <span className="material-symbols-outlined text-[20px]">delete</span>
                                                            </Link>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Placeholder (Visual only for now) */}
                        <div className="p-4 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <span className="text-sm text-slate-500 font-medium">Hiển thị <span className="text-slate-800">{ideas.length}</span> kết quả</span>
                            <div className="flex items-center gap-2">
                                <button className="px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-sm text-slate-400 cursor-not-allowed shadow-sm" disabled>Trước</button>
                                <button className="px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors shadow-sm">Sau</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </MainLayout>
    );
}

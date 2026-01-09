import MainLayout from '@/Layouts/MainLayout';
import IdeaDisplay from '@/Components/IdeaDisplay';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function AssignCommittee({ auth, idea, availableCommitteeMembers, averageScore }) {
    const { data, setData, post, processing, errors } = useForm({
        committee_member_ids: idea.assigned_committee_members?.map(m => m.id) || [],
    });

    const [searchTerm, setSearchTerm] = useState('');

    const filteredMembers = availableCommitteeMembers.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleMember = (memberId) => {
        if (data.committee_member_ids.includes(memberId)) {
            setData('committee_member_ids', data.committee_member_ids.filter(id => id !== memberId));
        } else {
            if (data.committee_member_ids.length < 2) {
                setData('committee_member_ids', [...data.committee_member_ids, memberId]);
            }
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('orchestrator.assign-committee', idea.id));
    };

    return (
        <MainLayout>
            <Head title={`Phân công Hội đồng - Ý tưởng #${idea.id}`} />

            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-slate-900">Phân công Hội đồng</h1>
                        <p className="text-slate-600 mt-1">Chọn 2 thành viên hội đồng cho ý tưởng #{idea.id}</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Column - Idea Details & Evaluations */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">ID-{idea.id}</span>
                                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase bg-purple-100 text-purple-700">
                                            Đã đánh giá
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-black text-blue-600">{averageScore}</p>
                                        <p className="text-xs text-slate-500 font-bold">Điểm TB</p>
                                    </div>
                                </div>
                            </div>

                            <IdeaDisplay
                                idea={idea}
                                showTimeline={true}
                                showAttachments={true}
                            />

                            {/* Evaluation Summary */}
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="p-4 border-b border-slate-100 bg-green-50/50">
                                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-green-600">assessment</span>
                                        Tóm tắt Đánh giá ({idea.evaluations?.length || 0})
                                    </h3>
                                </div>
                                <div className="p-6">
                                    {idea.evaluations?.length > 0 ? (
                                        <div className="space-y-4">
                                            {idea.evaluations.map((evaluation) => (
                                                <div key={evaluation.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-8 w-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 font-bold text-xs">
                                                            {evaluation.user?.name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-bold text-slate-900">{evaluation.user?.name}</p>
                                                            <p className="text-xs text-slate-500">Người đánh giá</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-lg font-black text-blue-600">{parseFloat(evaluation.total_score).toFixed(1)}</p>
                                                        <p className="text-xs text-slate-500">Điểm</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-slate-500 text-center py-4">Chưa có đánh giá</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Committee Selection */}
                        <div className="space-y-6">
                            <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="p-6 border-b border-slate-100 bg-purple-50/50">
                                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-purple-600">gavel</span>
                                        Chọn thành viên hội đồng
                                    </h3>
                                    <p className="text-xs text-slate-600 mt-1">Chọn đúng 2 thành viên</p>
                                </div>

                                <div className="p-6">
                                    {/* Search */}
                                    <div className="mb-4">
                                        <input
                                            type="text"
                                            placeholder="Tìm kiếm thành viên..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-purple-500 focus:border-purple-500"
                                        />
                                    </div>

                                    {/* Selected Count */}
                                    <div className={`mb-4 p-3 rounded-lg border ${data.committee_member_ids.length === 2
                                            ? 'bg-green-50 border-green-200'
                                            : 'bg-slate-50 border-slate-200'
                                        }`}>
                                        <p className="text-sm font-bold text-slate-700">
                                            Đã chọn: <span className={data.committee_member_ids.length === 2 ? 'text-green-600' : 'text-purple-600'}>
                                                {data.committee_member_ids.length}/2
                                            </span> thành viên
                                        </p>
                                    </div>

                                    {/* Validation Error */}
                                    {errors.committee_member_ids && (
                                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                                            <p className="text-sm text-red-700">{errors.committee_member_ids}</p>
                                        </div>
                                    )}

                                    {/* Member List */}
                                    <div className="space-y-2 max-h-96 overflow-y-auto">
                                        {filteredMembers.length === 0 ? (
                                            <p className="text-sm text-slate-500 text-center py-4">Không tìm thấy thành viên nào</p>
                                        ) : (
                                            filteredMembers.map((member) => {
                                                const isSelected = data.committee_member_ids.includes(member.id);
                                                const canSelect = isSelected || data.committee_member_ids.length < 2;

                                                return (
                                                    <label
                                                        key={member.id}
                                                        className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${isSelected
                                                                ? 'border-purple-500 bg-purple-50 cursor-pointer'
                                                                : canSelect
                                                                    ? 'border-slate-200 hover:border-slate-300 bg-white cursor-pointer'
                                                                    : 'border-slate-100 bg-slate-50 cursor-not-allowed opacity-50'
                                                            }`}
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={isSelected}
                                                            onChange={() => toggleMember(member.id)}
                                                            disabled={!canSelect}
                                                            className="w-4 h-4 text-purple-600 border-slate-300 rounded focus:ring-purple-500 disabled:cursor-not-allowed"
                                                        />
                                                        <div className="flex-1">
                                                            <p className="text-sm font-bold text-slate-900">{member.name}</p>
                                                            <p className="text-xs text-slate-500">{member.email}</p>
                                                        </div>
                                                    </label>
                                                );
                                            })
                                        )}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => window.history.back()}
                                        className="flex-1 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm transition-all"
                                    >
                                        Hủy
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={processing || data.committee_member_ids.length !== 2}
                                        className="flex-1 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {processing ? 'Đang xử lý...' : 'Xác nhận phân công'}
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

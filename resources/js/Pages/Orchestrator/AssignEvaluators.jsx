import MainLayout from '@/Layouts/MainLayout';
import IdeaDisplay from '@/Components/IdeaDisplay';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function AssignEvaluators({ auth, idea, availableJudges }) {
    const { data, setData, post, processing } = useForm({
        judge_ids: idea.assigned_judges?.map(j => j.id) || [],
    });

    const [searchTerm, setSearchTerm] = useState('');

    const filteredJudges = availableJudges.filter(judge =>
        judge.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        judge.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleJudge = (judgeId) => {
        if (data.judge_ids.includes(judgeId)) {
            setData('judge_ids', data.judge_ids.filter(id => id !== judgeId));
        } else {
            setData('judge_ids', [...data.judge_ids, judgeId]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('orchestrator.assign-evaluators', idea.id));
    };

    return (
        <MainLayout>
            <Head title={`Phân công Người đánh giá - Ý tưởng #${idea.id}`} />

            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-slate-900">Phân công Người đánh giá</h1>
                        <p className="text-slate-600 mt-1">Chọn người đánh giá cho ý tưởng #{idea.id}</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Column - Idea Details */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">ID-{idea.id}</span>
                                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase bg-blue-100 text-blue-700">
                                        Sẵn sàng phân công
                                    </span>
                                </div>
                            </div>

                            <IdeaDisplay
                                idea={idea}
                                showTimeline={true}
                                showAttachments={true}
                            />
                        </div>

                        {/* Right Column - Judge Selection */}
                        <div className="space-y-6">
                            <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="p-6 border-b border-slate-100 bg-blue-50/50">
                                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-blue-600">group_add</span>
                                        Chọn người đánh giá
                                    </h3>
                                    <p className="text-xs text-slate-600 mt-1">Chọn ít nhất 1 người đánh giá</p>
                                </div>

                                <div className="p-6">
                                    {/* Search */}
                                    <div className="mb-4">
                                        <input
                                            type="text"
                                            placeholder="Tìm kiếm người đánh giá..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>

                                    {/* Selected Count */}
                                    <div className="mb-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                                        <p className="text-sm font-bold text-slate-700">
                                            Đã chọn: <span className="text-blue-600">{data.judge_ids.length}</span> người
                                        </p>
                                    </div>

                                    {/* Judge List */}
                                    <div className="space-y-2 max-h-96 overflow-y-auto">
                                        {filteredJudges.length === 0 ? (
                                            <p className="text-sm text-slate-500 text-center py-4">Không tìm thấy người đánh giá nào</p>
                                        ) : (
                                            filteredJudges.map((judge) => (
                                                <label
                                                    key={judge.id}
                                                    className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${data.judge_ids.includes(judge.id)
                                                            ? 'border-blue-500 bg-blue-50'
                                                            : 'border-slate-200 hover:border-slate-300 bg-white'
                                                        }`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={data.judge_ids.includes(judge.id)}
                                                        onChange={() => toggleJudge(judge.id)}
                                                        className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                                                    />
                                                    <div className="flex-1">
                                                        <p className="text-sm font-bold text-slate-900">{judge.name}</p>
                                                        <p className="text-xs text-slate-500">{judge.email}</p>
                                                    </div>
                                                </label>
                                            ))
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
                                        disabled={processing || data.judge_ids.length === 0}
                                        className="flex-1 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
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

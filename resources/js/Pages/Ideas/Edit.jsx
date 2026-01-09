import MainLayout from '@/Layouts/MainLayout';
import { Head, Link, useForm } from '@inertiajs/react';

const MockRichTextEditor = ({ id, value, onChange, placeholder, rows = 3, error, disabled = false }) => (
    <div>
        <div className={`border rounded-lg overflow-hidden shadow-sm transition-colors ${error ? 'border-red-300 ring-1 ring-red-200' : 'border-slate-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500'} ${disabled ? 'bg-slate-50' : ''}`}>
            {/* Toolbar */}
            <div className="flex items-center gap-1 p-2 border-b border-slate-200 bg-slate-50">
                <button type="button" disabled={disabled} className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-colors disabled:opacity-50" title="Bold">
                    <span className="material-symbols-outlined text-[20px]">format_bold</span>
                </button>
                <button type="button" disabled={disabled} className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-colors disabled:opacity-50" title="Italic">
                    <span className="material-symbols-outlined text-[20px]">format_italic</span>
                </button>
                <button type="button" disabled={disabled} className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-colors disabled:opacity-50" title="Underline">
                    <span className="material-symbols-outlined text-[20px]">format_underlined</span>
                </button>
                <div className="w-px h-5 bg-slate-300 mx-1"></div>
                <button type="button" disabled={disabled} className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-colors disabled:opacity-50" title="Bullet List">
                    <span className="material-symbols-outlined text-[20px]">format_list_bulleted</span>
                </button>
                <button type="button" disabled={disabled} className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-colors disabled:opacity-50" title="Numbered List">
                    <span className="material-symbols-outlined text-[20px]">format_list_numbered</span>
                </button>
                <div className="w-px h-5 bg-slate-300 mx-1"></div>
                <button type="button" disabled={disabled} className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-colors disabled:opacity-50" title="Insert Link">
                    <span className="material-symbols-outlined text-[20px]">link</span>
                </button>
                <button type="button" disabled={disabled} className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded transition-colors disabled:opacity-50" title="Insert Image">
                    <span className="material-symbols-outlined text-[20px]">image</span>
                </button>
            </div>
            {/* Textarea */}
            <textarea
                id={id}
                value={value || ''}
                onChange={onChange}
                placeholder={placeholder}
                rows={rows}
                disabled={disabled}
                className="w-full px-4 py-3 border-0 focus:ring-0 resize-none text-slate-800 placeholder:text-slate-400 disabled:bg-slate-50 disabled:text-slate-600"
            />
        </div>
        {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
    </div>
);

export default function Edit({ auth, idea }) {
    const { data, setData, put, processing, errors } = useForm({
        problem_opportunity: idea.problem_opportunity || '',
        ai_benefits: idea.ai_benefits || '',
        beneficiaries: idea.beneficiaries || '',
        proposed_solution: idea.proposed_solution || '',
        deployment_scope: idea.deployment_scope || '',
        implementation_timeline: idea.implementation_timeline || '',
        status: idea.status,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('ideas.update', idea.id));
    };

    const isReadOnly = !['draft', 'submitted', 'in_sharpening'].includes(idea.status);

    return (
        <MainLayout>
            <Head title="Chỉnh sửa ý tưởng" />

            <div className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-5xl mx-auto">
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Link
                                href={route('ideas.index')}
                                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all shadow-sm"
                            >
                                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                            </Link>
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Chỉnh sửa ý tưởng</h1>
                                <p className="text-sm text-slate-600 mt-1">Cập nhật bài gửi ý tưởng của bạn</p>
                            </div>
                        </div>
                        {isReadOnly && (
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
                                <span className="material-symbols-outlined text-yellow-600">info</span>
                                <p className="text-sm text-yellow-800 flex-1">
                                    This idea cannot be edited as it's already in review status.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Form Card */}
                    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                        <form onSubmit={handleSubmit}>
                            <div className="px-6 md:px-8 py-6 md:py-8 space-y-8">
                                <div className="space-y-6">
                                    {/* Field 1: Why */}
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="problem_opportunity">
                                            Điểm nghẽn - Vấn đề - Cơ hội (Why) <span className="text-red-500">*</span>
                                        </label>
                                        <MockRichTextEditor
                                            id="problem_opportunity"
                                            value={data.problem_opportunity}
                                            onChange={(e) => setData('problem_opportunity', e.target.value)}
                                            placeholder="Describe the bottleneck, problem, or opportunity..."
                                            rows={4}
                                            error={errors.problem_opportunity}
                                            disabled={isReadOnly}
                                        />
                                    </div>

                                    {/* Field 3: Who */}
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="beneficiaries">
                                            Đối tượng thụ hưởng (Who) <span className="text-red-500">*</span>
                                        </label>
                                        <MockRichTextEditor
                                            id="beneficiaries"
                                            value={data.beneficiaries}
                                            onChange={(e) => setData('beneficiaries', e.target.value)}
                                            placeholder="Who will benefit?"
                                            rows={3}
                                            error={errors.beneficiaries}
                                            disabled={isReadOnly}
                                        />
                                    </div>
                                </div>

                                <hr className="border-slate-100" />

                                <div className="space-y-6">
                                    {/* Field 4: How */}
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="proposed_solution">
                                            Giải pháp đề xuất (How) <span className="text-red-500">*</span>
                                        </label>
                                        <MockRichTextEditor
                                            id="proposed_solution"
                                            value={data.proposed_solution}
                                            onChange={(e) => setData('proposed_solution', e.target.value)}
                                            placeholder="Describe your proposed solution in detail..."
                                            rows={6}
                                            error={errors.proposed_solution}
                                            disabled={isReadOnly}
                                        />
                                    </div>

                                    {/* Field 2: What (Benefits) */}
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="ai_benefits">
                                            Lợi ích thu được khi ứng dụng AI (What) <span className="text-red-500">*</span>
                                        </label>
                                        <MockRichTextEditor
                                            id="ai_benefits"
                                            value={data.ai_benefits}
                                            onChange={(e) => setData('ai_benefits', e.target.value)}
                                            placeholder="Expected benefits, cost savings, efficiency gains..."
                                            rows={4}
                                            error={errors.ai_benefits}
                                            disabled={isReadOnly}
                                        />
                                    </div>

                                    {/* Field 5: Where */}
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="deployment_scope">
                                            Phạm vi triển khai (Where) <span className="text-red-500">*</span>
                                        </label>
                                        <MockRichTextEditor
                                            id="deployment_scope"
                                            value={data.deployment_scope}
                                            onChange={(e) => setData('deployment_scope', e.target.value)}
                                            placeholder="e.g. Sales Department, Entire Company"
                                            rows={3}
                                            error={errors.deployment_scope}
                                            disabled={isReadOnly}
                                        />
                                    </div>

                                    {/* Field 6: When */}
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="implementation_timeline">
                                            Thời gian triển khai (When) <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="implementation_timeline"
                                            value={data.implementation_timeline}
                                            onChange={(e) => setData('implementation_timeline', e.target.value)}
                                            disabled={isReadOnly}
                                            className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2.5 px-4 text-slate-800 placeholder:text-slate-400 disabled:bg-slate-50 disabled:text-slate-600"
                                            placeholder="e.g. Q1 2025"
                                        />
                                        {errors.implementation_timeline && <p className="text-sm text-red-600 mt-2">{errors.implementation_timeline}</p>}
                                    </div>

                                    {/* Field 7: Proposer */}
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="proposer">
                                            Người đề xuất (Proposer)
                                        </label>
                                        <input
                                            type="text"
                                            id="proposer"
                                            value={idea.proposer.name}
                                            disabled
                                            className="w-full rounded-lg border-slate-300 bg-slate-50 text-slate-600 py-2.5 px-4"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            {!isReadOnly && (
                                <div className="px-6 md:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-b-xl">
                                    <Link href={route('ideas.index')} className="text-slate-600 hover:text-slate-900 text-sm font-semibold px-2 py-1 transition-colors">
                                        Cancel
                                    </Link>
                                    <div className="flex items-center gap-3 w-full sm:w-auto">
                                        {idea.status === 'draft' && (
                                            <button
                                                type="button"
                                                onClick={(e) => { setData('status', 'draft'); handleSubmit(e); }}
                                                disabled={processing}
                                                className="flex-1 sm:flex-none px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm disabled:opacity-50"
                                            >
                                                Save Draft
                                            </button>
                                        )}
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            onClick={() => idea.status === 'draft' && setData('status', 'submitted')}
                                            className="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 hover:shadow-md hover:shadow-blue-200 transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            <span>{idea.status === 'draft' ? 'Cập nhật & Gửi' : 'Cập nhật ý tưởng'}</span>
                                            <span className="material-symbols-outlined text-[18px]">send</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

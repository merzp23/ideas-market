import SafeHTML from './SafeHTML';
import FileAttachment from './FileAttachment';

/**
 * IdeaDisplay Component
 * Displays idea content with visual hierarchy, SafeHTML rendering, and attachments
 * 
 * @param {object} idea - The idea object with all content fields
 * @param {boolean} showTimeline - Whether to show implementation timeline (default: true)
 * @param {boolean} showAttachments - Whether to show attachments section (default: true)
 * @param {function} onPreviewAttachment - Optional callback when preview button is clicked
 */
export default function IdeaDisplay({
    idea,
    showTimeline = true,
    showAttachments = true,
    onPreviewAttachment
}) {
    return (
        <div className="space-y-6">
            {/* Core Content */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
                {/* Problem/Opportunity Section */}
                <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-red-50 to-orange-50">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined text-white text-xl">error</span>
                        </div>
                        <h4 className="text-lg font-black text-slate-800 uppercase tracking-wide">Vấn đề / Cơ hội (Why)</h4>
                    </div>
                    <SafeHTML
                        content={idea.problem_opportunity}
                        className="text-slate-800 leading-loose text-base"
                    />
                </div>

                {/* Proposed Solution Section */}
                <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-purple-50 to-pink-50">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined text-white text-xl">engineering</span>
                        </div>
                        <h4 className="text-lg font-black text-slate-800 uppercase tracking-wide">Giải pháp đề xuất (How)</h4>
                    </div>
                    <SafeHTML
                        content={idea.proposed_solution}
                        className="text-slate-800 leading-loose text-base"
                    />
                </div>

                {/* AI Benefits Section */}
                <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-green-50 to-emerald-50">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined text-white text-xl">star</span>
                        </div>
                        <h4 className="text-lg font-black text-slate-800 uppercase tracking-wide">Lợi ích (What)</h4>
                    </div>
                    <SafeHTML
                        content={idea.ai_benefits}
                        className="text-slate-800 leading-loose text-base"
                    />
                </div>

                {/* Beneficiaries & Scope Grid */}
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gradient-to-br from-slate-50 to-blue-50">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="material-symbols-outlined text-blue-600">group</span>
                            <h4 className="text-sm font-black text-slate-700 uppercase tracking-wider">Đối tượng thụ hưởng (Who)</h4>
                        </div>
                        <SafeHTML
                            content={idea.beneficiaries}
                            className="text-sm text-slate-700 bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
                            fallback="Chưa xác định"
                        />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="material-symbols-outlined text-purple-600">location_on</span>
                            <h4 className="text-sm font-black text-slate-700 uppercase tracking-wider">Phạm vi (Where)</h4>
                        </div>
                        <SafeHTML
                            content={idea.deployment_scope}
                            className="text-sm text-slate-700 bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
                            fallback="Chưa xác định"
                        />
                    </div>

                    {/* Timeline (if enabled) */}
                    {showTimeline && idea.implementation_timeline && (
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="material-symbols-outlined text-amber-600">schedule</span>
                                <h4 className="text-sm font-black text-slate-700 uppercase tracking-wider">Thời gian triển khai (When)</h4>
                            </div>
                            <SafeHTML
                                content={idea.implementation_timeline}
                                className="text-sm text-slate-700 bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
                                fallback="Chưa xác định"
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Attachments Section */}
            {showAttachments && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                            <span className="material-symbols-outlined text-slate-600">attach_file</span>
                            Tập tin đính kèm {idea.attachments && idea.attachments.length > 0 && `(${idea.attachments.length})`}
                        </h3>
                    </div>
                    <div className="p-6">
                        {idea.attachments && idea.attachments.length > 0 ? (
                            <div className="grid grid-cols-1 gap-3">
                                {idea.attachments.map((attachment) => (
                                    <FileAttachment
                                        key={attachment.id}
                                        attachment={attachment}
                                        onPreview={onPreviewAttachment}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="text-slate-500 text-sm text-center py-4">Chưa có tập tin đính kèm</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

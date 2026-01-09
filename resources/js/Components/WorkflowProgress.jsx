/**
 * WorkflowProgress Component
 * Displays a visual workflow progress bar with stages and percentage
 * 
 * @param {object} progress - Progress object containing stages, current_stage_index, and percentage
 */
export default function WorkflowProgress({ progress }) {
    if (!progress || !progress.stages) {
        return null;
    }

    return (
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-6 flex items-center justify-between">
                <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-slate-400">trending_up</span>
                    Tiến độ quy trình
                </span>
                <span className="text-blue-600 font-black text-lg">{Math.round(progress.percentage)}%</span>
            </h3>

            <div className="relative px-2">
                {/* Background track */}
                <div className="absolute top-4 left-0 w-full h-1 bg-slate-100 rounded-full"></div>

                {/* Progress fill */}
                <div
                    className="absolute top-4 left-0 h-1 bg-blue-500 rounded-full transition-all duration-1000 ease-out"
                    style={{
                        width: `${progress.current_stage_index >= 0
                            ? (progress.current_stage_index / (progress.stages.length - 1)) * 100
                            : 0}%`
                    }}
                ></div>

                {/* Stage markers */}
                <div className="relative flex justify-between">
                    {progress.stages.map((stage, index) => {
                        const isCompleted = index < progress.current_stage_index;
                        const isCurrent = index === progress.current_stage_index;

                        return (
                            <div key={stage} className="flex flex-col items-center group">
                                {/* Circle marker */}
                                <div className={`
                                    w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all duration-500 border-2
                                    ${isCompleted ? 'bg-blue-600 border-blue-100 text-white' :
                                        isCurrent ? 'bg-white border-blue-500 text-blue-600 shadow-md shadow-blue-50' :
                                            'bg-white border-slate-100 text-slate-300'}
                                `}>
                                    {isCompleted ? (
                                        <span className="material-symbols-outlined text-sm font-bold">check</span>
                                    ) : (
                                        <span className="text-[10px] font-bold">{index + 1}</span>
                                    )}
                                </div>

                                {/* Stage label */}
                                <span className={`
                                    mt-2 text-[10px] font-bold transition-colors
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
    );
}

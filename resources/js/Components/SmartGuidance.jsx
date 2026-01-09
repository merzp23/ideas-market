import { useState } from 'react';

/**
 * SmartGuidance Component
 * Provides intelligent, expandable guidance with examples and tips
 * 
 * @param {string} title - Main guidance title
 * @param {array} examples - Array of example strings
 * @param {array} tips - Array of tip objects with {label, description}
 * @param {boolean} defaultExpanded - Whether to show expanded by default
 * @param {string} variant - Color variant: 'blue' (default), 'green', 'purple', 'amber'
 */
export default function SmartGuidance({
    title,
    examples = [],
    tips = [],
    defaultExpanded = false,
    variant = 'blue',
    children
}) {
    const [expanded, setExpanded] = useState(defaultExpanded);

    // Color variants
    const variants = {
        blue: {
            bg: 'bg-blue-50',
            border: 'border-blue-100',
            icon: 'text-blue-600',
            title: 'text-blue-900',
            button: 'text-blue-700 hover:text-blue-900',
            exampleBg: 'bg-white',
            exampleBorder: 'border-blue-200',
            exampleTitle: 'text-blue-900',
            text: 'text-blue-800',
        },
        green: {
            bg: 'bg-green-50',
            border: 'border-green-100',
            icon: 'text-green-600',
            title: 'text-green-900',
            button: 'text-green-700 hover:text-green-900',
            exampleBg: 'bg-white',
            exampleBorder: 'border-green-200',
            exampleTitle: 'text-green-900',
            text: 'text-green-800',
        },
        purple: {
            bg: 'bg-purple-50',
            border: 'border-purple-100',
            icon: 'text-purple-600',
            title: 'text-purple-900',
            button: 'text-purple-700 hover:text-purple-900',
            exampleBg: 'bg-white',
            exampleBorder: 'border-purple-200',
            exampleTitle: 'text-purple-900',
            text: 'text-purple-800',
        },
        amber: {
            bg: 'bg-amber-50',
            border: 'border-amber-100',
            icon: 'text-amber-600',
            title: 'text-amber-900',
            button: 'text-amber-700 hover:text-amber-900',
            exampleBg: 'bg-white',
            exampleBorder: 'border-amber-200',
            exampleTitle: 'text-amber-900',
            text: 'text-amber-800',
        },
    };

    const colors = variants[variant] || variants.blue;

    return (
        <div className={`mt-3 p-4 ${colors.bg} border ${colors.border} rounded-lg transition-all`}>
            <div className="flex items-start gap-3">
                <span className={`material-symbols-outlined ${colors.icon} text-[20px] mt-0.5 shrink-0`}>
                    lightbulb
                </span>
                <div className="flex-1 min-w-0">
                    <p className={`text-sm ${colors.title} font-semibold mb-1`}>{title}</p>

                    {(examples.length > 0 || tips.length > 0 || children) && (
                        <button
                            type="button"
                            onClick={() => setExpanded(!expanded)}
                            className={`text-xs ${colors.button} font-medium mt-1 flex items-center gap-1 transition-colors`}
                        >
                            {expanded ? (
                                <>
                                    <span className="material-symbols-outlined text-[16px]">expand_less</span>
                                    Ẩn hướng dẫn
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-[16px]">expand_more</span>
                                    Xem hướng dẫn chi tiết
                                </>
                            )}
                        </button>
                    )}

                    {expanded && (
                        <div className="mt-4 space-y-4 animate-fade-in">
                            {/* Tips Section */}
                            {tips.length > 0 && (
                                <div className={`text-sm ${colors.text} space-y-2`}>
                                    <ul className="list-none space-y-2">
                                        {tips.map((tip, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <span className={`material-symbols-outlined ${colors.icon} text-[18px] mt-0.5 shrink-0`}>
                                                    check_circle
                                                </span>
                                                <div className="flex-1">
                                                    {tip.label && (
                                                        <strong className="font-semibold">{tip.label}: </strong>
                                                    )}
                                                    <span>{tip.description || tip}</span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Custom Children Content */}
                            {children && (
                                <div className={`text-sm ${colors.text}`}>
                                    {children}
                                </div>
                            )}

                            {/* Examples Section */}
                            {examples.length > 0 && (
                                <div className={`p-3 ${colors.exampleBg} rounded-lg border ${colors.exampleBorder} shadow-sm`}>
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className={`material-symbols-outlined ${colors.icon} text-[18px]`}>
                                            auto_stories
                                        </span>
                                        <p className={`font-semibold ${colors.exampleTitle} text-sm`}>
                                            Ví dụ tham khảo:
                                        </p>
                                    </div>
                                    <div className="space-y-3">
                                        {examples.map((example, idx) => (
                                            <div
                                                key={idx}
                                                className={`pl-4 py-2 border-l-3 ${colors.exampleBorder} bg-slate-50/50 rounded-r`}
                                            >
                                                <p className="text-xs text-slate-700 leading-relaxed italic">
                                                    "{example}"
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

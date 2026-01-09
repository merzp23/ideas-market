import { useRef, useMemo, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import '../../css/quill-custom.css';

/**
 * RichTextEditor Component
 * A wrapper around Quill editor with customized toolbar and styling
 * 
 * @param {string} value - HTML content value
 * @param {function} onChange - Callback when content changes
 * @param {string} placeholder - Placeholder text
 * @param {string} error - Error message to display
 * @param {number} minHeight - Minimum height in pixels (default: 150)
 * @param {boolean} showCharCount - Show character count (default: false)
 */
export default function RichTextEditor({
    value = '',
    onChange,
    placeholder = 'Nhập nội dung...',
    error = null,
    minHeight = 150,
    showCharCount = false,
    id = 'editor'
}) {
    const quillRef = useRef(null);

    // Quill modules configuration
    const modules = useMemo(() => ({
        toolbar: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            [{ 'indent': '-1' }, { 'indent': '+1' }],
            ['link'],
            [{ 'color': [] }, { 'background': [] }],
            ['clean']
        ],
        clipboard: {
            matchVisual: false,
        }
    }), []);

    // Quill formats allowed
    const formats = [
        'header',
        'bold', 'italic', 'underline', 'strike',
        'list', 'bullet', 'indent',
        'link',
        'color', 'background'
    ];

    // Set dynamic min-height via useEffect
    useEffect(() => {
        const editors = document.querySelectorAll('.custom-quill-editor .ql-editor, .custom-quill-editor .ql-container');
        editors.forEach(editor => {
            editor.style.minHeight = `${minHeight}px`;
        });
    }, [minHeight]);

    // Calculate character count (strip HTML tags)
    const getCharCount = () => {
        if (!value) return 0;
        const text = value.replace(/<[^>]*>/g, '');
        return text.length;
    };

    const charCount = showCharCount ? getCharCount() : 0;

    return (
        <div className="rich-text-editor-wrapper">
            <div
                className={`
                    rounded-lg border transition-all
                    ${error
                        ? 'border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200'
                        : 'border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200'
                    }
                    bg-white shadow-sm
                `}
            >
                <ReactQuill
                    ref={quillRef}
                    theme="snow"
                    value={value}
                    onChange={onChange}
                    modules={modules}
                    formats={formats}
                    placeholder={placeholder}
                    className="custom-quill-editor"
                />
            </div>

            {/* Error Message */}
            {error && (
                <div className="flex items-center gap-1.5 mt-2">
                    <span className="material-symbols-outlined text-red-500 text-[16px]">error</span>
                    <p className="text-sm text-red-600 font-medium">{error}</p>
                </div>
            )}

            {/* Character Count */}
            {showCharCount && (
                <div className="mt-2 text-right">
                    <span className="text-xs text-slate-500 font-medium">
                        {charCount.toLocaleString()} ký tự
                    </span>
                </div>
            )}
        </div>
    );
}

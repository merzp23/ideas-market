import { useState } from 'react';

/**
 * FileAttachment Component
 * Displays a single file attachment with preview and download functionality
 * 
 * @param {object} attachment - The attachment object with file details
 * @param {function} onPreview - Optional callback when preview button is clicked
 */
export default function FileAttachment({ attachment, onPreview }) {
    const isImage = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml'].includes(attachment.mime_type);
    const isPDF = attachment.mime_type === 'application/pdf';
    const isCSV = attachment.mime_type === 'text/csv';
    const isExcel = attachment.mime_type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
        attachment.mime_type === 'application/vnd.ms-excel';

    const fileIcon = isImage ? 'image' :
        isPDF ? 'picture_as_pdf' :
            (isCSV || isExcel) ? 'table_chart' :
                'description';

    const fileUrl = `/storage/${attachment.file_path}`;
    const canPreview = isImage || isPDF;

    const handlePreview = () => {
        if (onPreview) {
            onPreview(attachment);
        }
    };

    return (
        <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors">
            {/* File Icon or Image Thumbnail */}
            {isImage ? (
                <div
                    className="w-16 h-16 rounded border border-slate-200 overflow-hidden shrink-0 cursor-pointer"
                    onClick={canPreview ? handlePreview : undefined}
                >
                    <img
                        src={fileUrl}
                        alt={attachment.original_name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform"
                    />
                </div>
            ) : (
                <div className="w-12 h-12 rounded bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                    <span className="material-symbols-outlined">{fileIcon}</span>
                </div>
            )}

            {/* File Info */}
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">
                    {attachment.original_name}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                    {(attachment.size / 1024).toFixed(2)} KB
                </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
                {/* Preview Button */}
                {canPreview && onPreview && (
                    <button
                        onClick={handlePreview}
                        className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-sm transition-colors flex items-center gap-1"
                        title="Preview file"
                    >
                        <span className="material-symbols-outlined text-[18px]">visibility</span>
                        <span>Preview</span>
                    </button>
                )}

                {/* Download Button */}
                <a
                    href={fileUrl}
                    download
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors flex items-center gap-1"
                    title={`Download ${attachment.original_name}`}
                >
                    <span className="material-symbols-outlined text-[18px]">download</span>
                </a>
            </div>
        </div>
    );
}

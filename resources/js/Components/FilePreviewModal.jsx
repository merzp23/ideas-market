import { useState, useEffect } from 'react';

export default function FilePreviewModal({ file, isOpen, onClose, allFiles = [] }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (file && allFiles.length > 0) {
            const index = allFiles.findIndex(f => f.id === file.id);
            setCurrentIndex(index);
        }
    }, [file, allFiles]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen) return;

            if (e.key === 'Escape') {
                onClose();
            } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
                setCurrentIndex(currentIndex - 1);
            } else if (e.key === 'ArrowRight' && currentIndex < allFiles.length - 1) {
                setCurrentIndex(currentIndex + 1);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, currentIndex, allFiles.length, onClose]);

    if (!isOpen || !file) return null;

    const currentFile = allFiles[currentIndex] || file;
    const fileUrl = `/storage/${currentFile.file_path}`;

    const isImage = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml'].includes(currentFile.mime_type);
    const isPDF = currentFile.mime_type === 'application/pdf';
    const isCSV = currentFile.mime_type === 'text/csv';
    const isExcel = currentFile.mime_type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
        currentFile.mime_type === 'application/vnd.ms-excel';

    const canNavigate = allFiles.length > 1;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={onClose}>
            <div className="relative w-full max-w-6xl max-h-[90vh] bg-white rounded-xl shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-slate-200">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                        <span className="material-symbols-outlined text-slate-600">
                            {isImage ? 'image' : isPDF ? 'picture_as_pdf' : (isCSV || isExcel) ? 'table_chart' : 'description'}
                        </span>
                        <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-slate-900 truncate">{currentFile.original_name}</h3>
                            <p className="text-xs text-slate-500">{(currentFile.size / 1024).toFixed(2)} KB</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="ml-4 p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        <span className="material-symbols-outlined text-slate-600">close</span>
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-auto p-4 bg-slate-50">
                    {isImage && (
                        <div className="flex items-center justify-center h-full">
                            <img
                                src={fileUrl}
                                alt={currentFile.original_name}
                                className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                            />
                        </div>
                    )}

                    {isPDF && (
                        <iframe
                            src={fileUrl}
                            className="w-full h-full min-h-[600px] rounded-lg border border-slate-200"
                            title={currentFile.original_name}
                        />
                    )}

                    {(isCSV || isExcel) && (
                        <div className="flex flex-col items-center justify-center h-full gap-4 py-20">
                            <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                                <span className="material-symbols-outlined text-3xl">table_chart</span>
                            </div>
                            <h3 className="font-bold text-slate-900">Preview not available</h3>
                            <p className="text-slate-600 text-center max-w-md">
                                {isCSV ? 'CSV' : 'Excel'} files cannot be previewed in the browser.
                                Please download the file to view it.
                            </p>
                            <a
                                href={fileUrl}
                                download
                                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
                            >
                                <span className="material-symbols-outlined">download</span>
                                Download File
                            </a>
                        </div>
                    )}
                </div>

                {/* Footer with Navigation */}
                <div className="flex items-center justify-between p-4 border-t border-slate-200 bg-white">
                    <div className="flex items-center gap-2">
                        {canNavigate && (
                            <>
                                <button
                                    onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
                                    disabled={currentIndex === 0}
                                    className="px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
                                >
                                    <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                                    Previous
                                </button>
                                <span className="text-sm text-slate-600 px-3">
                                    {currentIndex + 1} / {allFiles.length}
                                </span>
                                <button
                                    onClick={() => setCurrentIndex(Math.min(allFiles.length - 1, currentIndex + 1))}
                                    disabled={currentIndex === allFiles.length - 1}
                                    className="px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
                                >
                                    Next
                                    <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                                </button>
                            </>
                        )}
                    </div>
                    <a
                        href={fileUrl}
                        download
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold transition-colors flex items-center gap-2"
                    >
                        <span className="material-symbols-outlined text-[18px]">download</span>
                        Download
                    </a>
                </div>
            </div>
        </div>
    );
}

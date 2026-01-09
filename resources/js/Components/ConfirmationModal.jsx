import Modal from './Modal';
import SecondaryButton from './SecondaryButton';
import PrimaryButton from './PrimaryButton';

export default function ConfirmationModal({ show, onClose, title, content, onConfirm, confirmText = 'Confirm', confirmButtonClass = '', processing = false }) {
    return (
        <Modal show={show} maxWidth="md" onClose={onClose}>
            <div className="p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-3">{title}</h2>
                <div className="text-sm text-slate-600 mb-6 leading-relaxed">
                    {content}
                </div>
                <div className="flex justify-end gap-3">
                    <SecondaryButton onClick={onClose} disabled={processing}>
                        Cancel
                    </SecondaryButton>
                    <PrimaryButton className={`${confirmButtonClass || '!bg-blue-600 hover:!bg-blue-700 focus:!ring-blue-500'}`} onClick={onConfirm} disabled={processing}>
                        {confirmText}
                    </PrimaryButton>
                </div>
            </div>
        </Modal>
    );
}

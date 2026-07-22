import { useEffect } from 'react';

export default function Modal({ show, onClose, title, children, maxWidth = 'md' }) {
    useEffect(() => {
        function onKeydown(e) {
            if (e.key === 'Escape') onClose();
        }
        if (show) document.addEventListener('keydown', onKeydown);
        return () => document.removeEventListener('keydown', onKeydown);
    }, [show, onClose]);

    if (!show) return null;

    const widths = {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
        '2xl': 'max-w-2xl',
        '3xl': 'max-w-3xl',
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-ink/50" onClick={onClose} />
            <div className={`relative w-full ${widths[maxWidth]} max-h-[90vh] overflow-y-auto rounded-lg bg-white shadow-xl`}>
                <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
                    <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
                    <button onClick={onClose} className="text-ink/40 hover:text-ink" aria-label="Tutup">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}

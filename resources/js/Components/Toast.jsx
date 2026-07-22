import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

/**
 * Toast notifikasi inline berbasis flash message dari session Laravel
 * (dishare lewat HandleInertiaRequests -> props.flash).
 */
export default function Toast() {
    const { flash } = usePage().props;
    const [visible, setVisible] = useState({ success: null, error: null });

    useEffect(() => {
        if (flash?.success || flash?.error) {
            setVisible({ success: flash.success, error: flash.error });
            const timer = setTimeout(() => setVisible({ success: null, error: null }), 4000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    if (!visible.success && !visible.error) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
            {visible.success && (
                <div className="flex items-center gap-2 rounded-lg bg-godong px-4 py-3 text-sm font-medium text-white shadow-lg">
                    {visible.success}
                </div>
            )}
            {visible.error && (
                <div className="flex items-center gap-2 rounded-lg bg-signal px-4 py-3 text-sm font-medium text-white shadow-lg">
                    {visible.error}
                </div>
            )}
        </div>
    );
}

import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

const NAV_ITEMS = [
    { label: 'Ringkasan', href: 'owner.dashboard' },
    { label: 'Laporan Keuangan', href: 'owner.dashboard' }, // TODO: ganti saat fitur finance dibuat
    { label: 'Google Analytics', href: 'owner.dashboard' }, // TODO: ganti saat fitur GA4 dibuat
];

export default function OwnerLayout({ children, title }) {
    const { auth } = usePage().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-canvas">
            <aside
                className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-ink text-white transition-transform md:static md:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex h-16 items-center gap-2 border-b border-white/10 px-5">
                    <span className="font-display text-lg font-semibold">
                        Godong<span className="text-godong-light">Teknik</span>
                    </span>
                </div>
                <div className="px-5 py-2 text-xs uppercase tracking-wider text-white/40">Owner Panel</div>

                <nav className="mt-2 space-y-1 px-3">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.label}
                            href={route(item.href)}
                            className="block rounded-md px-3 py-2 text-sm text-white/80 transition hover:bg-godong/20 hover:text-white"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </aside>

            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <div className="flex flex-1 flex-col">
                <header className="flex h-16 items-center justify-between border-b border-black/5 bg-white px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <button
                            className="text-ink md:hidden"
                            onClick={() => setSidebarOpen((v) => !v)}
                            aria-label="Buka menu"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <h1 className="font-display text-lg font-semibold text-ink">{title}</h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-sm text-ink/60">{auth.user?.name}</span>
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="rounded-full bg-godong/10 px-3 py-1 text-xs font-medium text-godong-dark hover:bg-godong/20"
                        >
                            Keluar
                        </Link>
                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-6">{children}</main>
            </div>
        </div>
    );
}

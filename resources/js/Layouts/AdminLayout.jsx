import Toast from '@/Components/Toast';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

const NAV_GROUPS = [
    {
        label: 'Umum',
        items: [{ label: 'Dashboard', href: 'admin.dashboard' }],
    },
    {
        label: 'Katalog',
        items: [
            { label: 'Produk', href: 'admin.produk.index' },
            { label: 'Kategori', href: 'admin.kategori.index' },
            { label: 'Brand', href: 'admin.brand.index' },
            { label: 'Atribut Varian', href: 'admin.atribut.index' },
        ],
    },
    {
        label: 'Transaksi',
        items: [
            { label: 'Pesanan', href: 'admin.dashboard' }, // TODO: fase berikutnya
            { label: 'Booking Servis', href: 'admin.dashboard' },
            { label: 'Booking Sewa', href: 'admin.dashboard' },
            { label: 'Tukar Tambah', href: 'admin.dashboard' },
        ],
    },
    {
        label: 'Konten',
        items: [
            { label: 'Banner', href: 'admin.dashboard' },
            { label: 'Artikel', href: 'admin.dashboard' },
            { label: 'Testimoni', href: 'admin.dashboard' },
        ],
    },
];

export default function AdminLayout({ children, title }) {
    const { auth } = usePage().props;
    const currentUrl = usePage().url;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-canvas">
            <aside
                className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-steel-dark text-white transition-transform md:static md:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex h-16 items-center gap-2 border-b border-white/10 px-5">
                    <span className="font-display text-lg font-semibold">
                        Godong<span className="text-signal">Teknik</span>
                    </span>
                </div>
                <div className="px-5 py-2 text-xs uppercase tracking-wider text-white/40">Admin Panel</div>

                <nav className="mt-2 space-y-6 px-3 pb-8">
                    {NAV_GROUPS.map((group) => (
                        <div key={group.label}>
                            <p className="px-2 text-xs font-semibold uppercase tracking-wider text-white/40">
                                {group.label}
                            </p>
                            <div className="mt-1 space-y-1">
                                {group.items.map((item) => {
                                    const href = route(item.href);
                                    const active = currentUrl?.startsWith(new URL(href).pathname);
                                    return (
                                        <Link
                                            key={item.label}
                                            href={href}
                                            className={`block rounded-md px-3 py-2 text-sm transition ${
                                                active
                                                    ? 'bg-signal text-white'
                                                    : 'text-white/80 hover:bg-steel hover:text-white'
                                            }`}
                                        >
                                            {item.label}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>
            </aside>

            {sidebarOpen && (
                <div className="fixed inset-0 z-20 bg-black/40 md:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            <div className="flex flex-1 flex-col">
                <header className="flex h-16 items-center justify-between border-b border-black/5 bg-white px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <button className="text-ink md:hidden" onClick={() => setSidebarOpen((v) => !v)} aria-label="Buka menu">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <h1 className="font-display text-lg font-semibold text-ink">{title}</h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-sm text-ink/60">{auth.user?.name}</span>
                        <Link
                            href={route('profile.edit')}
                            className="rounded-full bg-steel/10 px-3 py-1 text-xs font-medium text-steel-dark hover:bg-steel/20"
                        >
                            Profil
                        </Link>
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="rounded-full bg-signal/10 px-3 py-1 text-xs font-medium text-signal hover:bg-signal/20"
                        >
                            Keluar
                        </Link>
                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-6">{children}</main>
            </div>

            <Toast />
        </div>
    );
}

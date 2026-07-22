import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function UserLayout({ children }) {
    const { auth, store } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { label: 'Beranda', href: route('home') },
        { label: 'Katalog', href: route('catalog.index') },
    ];

    return (
        <div className="flex min-h-screen flex-col bg-canvas text-ink">
            <header className="sticky top-0 z-40 bg-ink text-white">
                {/* garis hazard tipis sebagai signature Godong Teknik */}
                <div className="h-1 w-full bg-hazard-stripe" />

                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                    <Link href={route('home')} className="font-display text-xl font-700 tracking-tight">
                        Godong<span className="text-signal">Teknik</span>
                    </Link>

                    <nav className="hidden items-center gap-8 md:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="text-sm font-medium text-white/80 transition hover:text-signal"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-4 md:flex">
                        {auth.user ? (
                            <Link
                                href={
                                    auth.user.role === 'admin'
                                        ? route('admin.dashboard')
                                        : auth.user.role === 'owner'
                                        ? route('owner.dashboard')
                                        : route('account.orders.index')
                                }
                                className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white transition hover:bg-signal-dark"
                            >
                                Halo, {auth.user.name.split(' ')[0]}
                            </Link>
                        ) : (
                            <>
                                <Link href={route('login')} className="text-sm font-medium text-white/80 hover:text-white">
                                    Masuk
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white transition hover:bg-signal-dark"
                                >
                                    Daftar
                                </Link>
                            </>
                        )}
                    </div>

                    <button
                        className="text-white md:hidden"
                        onClick={() => setMenuOpen((v) => !v)}
                        aria-label="Buka menu"
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>

                {menuOpen && (
                    <div className="border-t border-white/10 px-4 pb-4 md:hidden">
                        {navLinks.map((link) => (
                            <Link key={link.label} href={link.href} className="block py-2 text-sm text-white/80">
                                {link.label}
                            </Link>
                        ))}
                        {auth.user ? (
                            <Link href={route('account.orders.index')} className="block py-2 text-sm text-signal">
                                Akun Saya
                            </Link>
                        ) : (
                            <div className="mt-2 flex gap-3">
                                <Link href={route('login')} className="text-sm text-white/80">Masuk</Link>
                                <Link href={route('register')} className="text-sm text-signal">Daftar</Link>
                            </div>
                        )}
                    </div>
                )}
            </header>

            <main className="flex-1">{children}</main>

            <footer className="mt-16 bg-ink text-white/70">
                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="grid gap-8 md:grid-cols-3">
                        <div>
                            <p className="font-display text-lg font-semibold text-white">
                                Godong<span className="text-signal">Teknik</span>
                            </p>
                            <p className="mt-2 text-sm">
                                Peralatan pertanian & bengkel teknik — jual, servis, sewa, dan tukar tambah.
                            </p>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-white">Butuh bantuan?</p>
                            <a
                                href={`https://wa.me/${store?.whatsapp ?? ''}`}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-2 inline-block text-sm text-godong-light hover:text-godong"
                            >
                                Chat WhatsApp Toko
                            </a>
                        </div>
                        <div className="text-sm">
                            &copy; {new Date().getFullYear()} Godong Teknik. Semua hak dilindungi.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

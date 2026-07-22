import UserLayout from '@/Layouts/UserLayout';
import { Head, Link } from '@inertiajs/react';

export default function Home({ banners, sections, featuredProducts, testimonials }) {
    const hero = banners?.[0];

    return (
        <UserLayout>
            <Head title="Godong Teknik — Alat Pertanian, Servis & Sewa" />

            {/* Hero */}
            <section className="relative overflow-hidden bg-ink text-white">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8">
                    <div className="flex flex-col justify-center">
                        <span className="w-fit rounded-full bg-signal/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-signal">
                            Toko & Bengkel Alat Pertanian
                        </span>
                        <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
                            {hero?.title ?? 'Alat pertanian tangguh, servis siap sedia.'}
                        </h1>
                        <p className="mt-4 max-w-md text-white/70">
                            Traktor, mesin bajak, hingga selang dan sparepart — lengkap dengan layanan servis,
                            sewa alat, dan konsultasi langsung dengan teknisi kami.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href={route('catalog.index')}
                                className="rounded-md bg-signal px-6 py-3 text-sm font-semibold text-white transition hover:bg-signal-dark"
                            >
                                Lihat Katalog
                            </Link>
                            <a
                                href="https://wa.me/6282136686757"
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-md border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                Konsultasi Gratis
                            </a>
                        </div>
                    </div>
                    <div className="relative hidden items-center justify-center md:flex">
                        <div className="h-full w-full overflow-hidden rounded-lg">
                            <img
                                src="/images/hero-toko.webp"
                                alt="Toko dan bengkel Godong Teknik"
                                className="h-full w-full rounded-lg object-cover"
                            />
                        </div>
                    </div>
                </div>
                <div className="h-1 w-full bg-hazard-stripe" />
            </section>

            {/* Produk unggulan */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between">
                    <h2 className="font-display text-2xl font-bold text-ink">Produk Unggulan</h2>
                    <Link href={route('catalog.index')} className="text-sm font-medium text-signal hover:underline">
                        Lihat semua &rarr;
                    </Link>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {(featuredProducts ?? []).length === 0 && (
                        <p className="col-span-full text-sm text-ink/50">
                            Belum ada produk unggulan. Tambahkan lewat Admin Panel.
                        </p>
                    )}
                    {(featuredProducts ?? []).map((product) => (
                        <Link
                            key={product.id}
                            href={route('catalog.show', product.slug)}
                            className="group rounded-lg border border-black/5 bg-white p-3 transition hover:shadow-md"
                        >
                            <div className="aspect-square w-full rounded-md bg-canvas" />
                            <p className="mt-3 line-clamp-2 text-sm font-medium text-ink group-hover:text-signal">
                                {product.name}
                            </p>
                            <p className="mt-1 font-mono text-sm font-semibold text-godong-dark">
                                Rp{Number(product.base_price).toLocaleString('id-ID')}
                            </p>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Kenapa pilih kami */}
            <section className="bg-white py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h2 className="font-display text-2xl font-bold text-ink">Kenapa Pilih Godong Teknik</h2>
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { title: 'Konsultasi Teknisi', desc: 'Tanya langsung sebelum beli, bukan sekadar checkout.' },
                            { title: 'Sewa Alat', desc: 'Traktor & mesin bisa disewa harian atau musiman.' },
                            { title: 'Servis & Garansi', desc: 'Booking servis rutin dan klaim garansi mudah.' },
                            { title: 'Tukar Tambah', desc: 'Alat lama bisa ditukar dengan yang baru.' },
                        ].map((item) => (
                            <div key={item.title} className="rounded-lg border border-black/5 p-5">
                                <div className="h-8 w-8 rounded-full bg-godong/10" />
                                <p className="mt-3 font-semibold text-ink">{item.title}</p>
                                <p className="mt-1 text-sm text-ink/60">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimoni */}
            {(testimonials ?? []).length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                    <h2 className="font-display text-2xl font-bold text-ink">Kata Pelanggan</h2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {testimonials.map((t) => (
                            <div key={t.id} className="rounded-lg bg-white p-5 shadow-sm">
                                <p className="text-sm text-ink/70">&ldquo;{t.content}&rdquo;</p>
                                <p className="mt-3 text-sm font-semibold text-ink">{t.customer_name}</p>
                                {t.customer_role && <p className="text-xs text-ink/50">{t.customer_role}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </UserLayout>
    );
}

import UserLayout from '@/Layouts/UserLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function CatalogIndex({ products, categories, filters }) {
    function handleSearch(e) {
        e.preventDefault();
        const cari = new FormData(e.target).get('cari');
        router.get(route('catalog.index'), { ...filters, cari }, { preserveState: true });
    }

    return (
        <UserLayout>
            <Head title="Katalog Produk" />

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="font-display text-2xl font-bold text-ink">Katalog Produk</h1>

                <div className="mt-6 grid gap-8 md:grid-cols-4">
                    {/* Sidebar filter kategori */}
                    <aside className="md:col-span-1">
                        <form onSubmit={handleSearch} className="mb-6">
                            <input
                                type="text"
                                name="cari"
                                defaultValue={filters?.cari ?? ''}
                                placeholder="Cari produk..."
                                className="w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                            />
                        </form>

                        <p className="text-xs font-semibold uppercase tracking-wider text-ink/40">Kategori</p>
                        <div className="mt-2 space-y-1">
                            <Link
                                href={route('catalog.index')}
                                className={`block rounded-md px-3 py-2 text-sm ${
                                    !filters?.kategori ? 'bg-signal/10 text-signal' : 'text-ink/70 hover:bg-canvas'
                                }`}
                            >
                                Semua Produk
                            </Link>
                            {(categories ?? []).map((cat) => (
                                <Link
                                    key={cat.id}
                                    href={route('catalog.index', { kategori: cat.slug })}
                                    className={`block rounded-md px-3 py-2 text-sm ${
                                        filters?.kategori === cat.slug
                                            ? 'bg-signal/10 text-signal'
                                            : 'text-ink/70 hover:bg-canvas'
                                    }`}
                                >
                                    {cat.name}
                                </Link>
                            ))}
                        </div>
                    </aside>

                    {/* Grid produk */}
                    <div className="md:col-span-3">
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                            {(products?.data ?? []).length === 0 && (
                                <p className="col-span-full text-sm text-ink/50">
                                    Tidak ada produk yang cocok dengan pencarian Anda.
                                </p>
                            )}
                            {(products?.data ?? []).map((product) => (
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

                        {/* Pagination sederhana */}
                        {products?.links && (
                            <div className="mt-8 flex flex-wrap gap-2">
                                {products.links.map((link, i) => (
                                    <Link
                                        key={i}
                                        href={link.url ?? '#'}
                                        preserveScroll
                                        className={`rounded-md px-3 py-1 text-sm ${
                                            link.active
                                                ? 'bg-signal text-white'
                                                : 'bg-white text-ink/60 hover:bg-canvas'
                                        } ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </UserLayout>
    );
}

import UserLayout from '@/Layouts/UserLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function CatalogShow({ product, relatedProducts }) {
    const { auth } = usePage().props;
    const price = auth.user?.is_reseller && product.reseller_price ? product.reseller_price : product.base_price;

    return (
        <UserLayout>
            <Head title={product.name} />

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid gap-10 md:grid-cols-2">
                    <div>
                        <div className="aspect-square w-full rounded-lg bg-white" />
                        <div className="mt-3 flex gap-2">
                            {(product.images ?? []).slice(0, 4).map((img) => (
                                <div key={img.id} className="h-16 w-16 rounded-md bg-white" />
                            ))}
                        </div>
                    </div>

                    <div>
                        {product.brand && (
                            <p className="text-xs font-semibold uppercase tracking-wider text-signal">
                                {product.brand.name}
                            </p>
                        )}
                        <h1 className="mt-1 font-display text-2xl font-bold text-ink">{product.name}</h1>
                        <p className="mt-2 font-mono text-2xl font-bold text-godong-dark">
                            Rp{Number(price).toLocaleString('id-ID')}
                        </p>

                        {product.short_description && (
                            <p className="mt-4 text-sm text-ink/70">{product.short_description}</p>
                        )}

                        <div className="mt-6 flex flex-wrap gap-3">
                            <button className="rounded-md bg-signal px-6 py-3 text-sm font-semibold text-white hover:bg-signal-dark">
                                Tambah ke Keranjang
                            </button>
                            {product.is_rentable && (
                                <button className="rounded-md border border-godong px-6 py-3 text-sm font-semibold text-godong-dark hover:bg-godong/5">
                                    Sewa Alat Ini
                                </button>
                            )}
                            <a
                                href={`https://wa.me/6282136686757?text=${encodeURIComponent(
                                    `Halo, saya ingin tanya tentang ${product.name}`
                                )}`}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-md border border-black/10 px-6 py-3 text-sm font-semibold text-ink/70 hover:bg-canvas"
                            >
                                Tanya Teknisi
                            </a>
                        </div>

                        {product.specifications && (
                            <div className="mt-8">
                                <p className="text-sm font-semibold text-ink">Spesifikasi</p>
                                <dl className="mt-2 divide-y divide-black/5 rounded-lg border border-black/5">
                                    {Object.entries(product.specifications).map(([key, value]) => (
                                        <div key={key} className="flex justify-between px-4 py-2 text-sm">
                                            <dt className="text-ink/50">{key}</dt>
                                            <dd className="font-mono text-ink">{value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        )}
                    </div>
                </div>

                {(relatedProducts ?? []).length > 0 && (
                    <div className="mt-16">
                        <h2 className="font-display text-xl font-bold text-ink">Produk Terkait</h2>
                        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                            {relatedProducts.map((p) => (
                                <Link
                                    key={p.id}
                                    href={route('catalog.show', p.slug)}
                                    className="rounded-lg border border-black/5 bg-white p-3 hover:shadow-md"
                                >
                                    <div className="aspect-square w-full rounded-md bg-canvas" />
                                    <p className="mt-2 line-clamp-2 text-sm text-ink">{p.name}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </UserLayout>
    );
}

import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function ProductsIndex({ products, categories, filters }) {
    const [confirmDelete, setConfirmDelete] = useState(null);

    function updateFilter(key, value) {
        router.get(route('admin.produk.index'), { ...filters, [key]: value || undefined }, {
            preserveState: true,
            replace: true,
        });
    }

    function handleDelete() {
        router.delete(route('admin.produk.destroy', confirmDelete.id), {
            onSuccess: () => setConfirmDelete(null),
        });
    }

    return (
        <AdminLayout title="Manajemen Produk">
            <Head title="Manajemen Produk" />

            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                    <input
                        type="text"
                        placeholder="Cari nama / SKU..."
                        defaultValue={filters?.cari ?? ''}
                        onChange={(e) => updateFilter('cari', e.target.value)}
                        className="rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                    />
                    <select
                        defaultValue={filters?.kategori ?? ''}
                        onChange={(e) => updateFilter('kategori', e.target.value)}
                        className="rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                    >
                        <option value="">Semua Kategori</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </select>
                    <select
                        defaultValue={filters?.status ?? ''}
                        onChange={(e) => updateFilter('status', e.target.value)}
                        className="rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                    >
                        <option value="">Semua Status</option>
                        <option value="aktif">Aktif</option>
                        <option value="nonaktif">Nonaktif</option>
                    </select>
                </div>

                <Link
                    href={route('admin.produk.create')}
                    className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark"
                >
                    + Tambah Produk
                </Link>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-black/5 bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="bg-canvas text-xs uppercase tracking-wider text-ink/50">
                        <tr>
                            <th className="px-4 py-3">Produk</th>
                            <th className="px-4 py-3">Kategori</th>
                            <th className="px-4 py-3">Harga</th>
                            <th className="px-4 py-3">Varian</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                        {products.data.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-4 py-8 text-center text-ink/50">
                                    Belum ada produk. Klik &quot;+ Tambah Produk&quot; untuk mulai.
                                </td>
                            </tr>
                        )}
                        {products.data.map((product) => (
                            <tr key={product.id}>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 shrink-0 rounded-md bg-canvas" />
                                        <div>
                                            <p className="font-medium text-ink">{product.name}</p>
                                            <p className="font-mono text-xs text-ink/40">{product.sku}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-ink/70">{product.category?.name}</td>
                                <td className="px-4 py-3 font-mono text-ink/70">
                                    Rp{Number(product.base_price).toLocaleString('id-ID')}
                                </td>
                                <td className="px-4 py-3 text-ink/70">{product.variants_count}</td>
                                <td className="px-4 py-3">
                                    <span
                                        className={`rounded-full px-2 py-1 text-xs font-medium ${
                                            product.is_active
                                                ? 'bg-godong/10 text-godong-dark'
                                                : 'bg-black/5 text-ink/40'
                                        }`}
                                    >
                                        {product.is_active ? 'Aktif' : 'Nonaktif'}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <div className="flex justify-end gap-3">
                                        <Link
                                            href={route('admin.produk.edit', product.id)}
                                            className="text-xs font-medium text-steel-dark hover:underline"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => setConfirmDelete(product)}
                                            className="text-xs font-medium text-signal hover:underline"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {products.links && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {products.links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.url ?? '#'}
                            preserveScroll
                            className={`rounded-md px-3 py-1 text-sm ${
                                link.active ? 'bg-signal text-white' : 'bg-white text-ink/60 hover:bg-canvas'
                            } ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            )}

            {confirmDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="fixed inset-0 bg-ink/50" onClick={() => setConfirmDelete(null)} />
                    <div className="relative w-full max-w-sm rounded-lg bg-white p-5 shadow-xl">
                        <p className="font-display text-lg font-semibold text-ink">Hapus produk?</p>
                        <p className="mt-1 text-sm text-ink/60">
                            &quot;{confirmDelete.name}&quot; akan dihapus. Tindakan ini bisa dipulihkan oleh developer via database.
                        </p>
                        <div className="mt-5 flex justify-end gap-3">
                            <button
                                onClick={() => setConfirmDelete(null)}
                                className="rounded-md px-4 py-2 text-sm text-ink/60 hover:bg-canvas"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleDelete}
                                className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark"
                            >
                                Ya, Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}

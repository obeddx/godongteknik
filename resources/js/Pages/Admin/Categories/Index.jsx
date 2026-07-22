import AdminLayout from '@/Layouts/AdminLayout';
import Modal from '@/Components/Modal';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

const emptyForm = {
    id: null,
    parent_id: '',
    name: '',
    icon: '',
    description: '',
    sort_order: 0,
    is_active: true,
};

export default function CategoriesIndex({ categories, parentOptions }) {
    const [showModal, setShowModal] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(null);
    const { data, setData, post, put, processing, errors, reset } = useForm(emptyForm);

    function openCreate() {
        reset();
        setData(emptyForm);
        setShowModal(true);
    }

    function openEdit(category) {
        setData({
            id: category.id,
            parent_id: category.parent_id ?? '',
            name: category.name,
            icon: category.icon ?? '',
            description: category.description ?? '',
            sort_order: category.sort_order ?? 0,
            is_active: category.is_active,
        });
        setShowModal(true);
    }

    function submit(e) {
        e.preventDefault();
        const onSuccess = () => setShowModal(false);

        if (data.id) {
            put(route('admin.kategori.update', data.id), { onSuccess });
        } else {
            post(route('admin.kategori.store'), { onSuccess });
        }
    }

    function handleDelete() {
        router.delete(route('admin.kategori.destroy', confirmDelete.id), {
            onSuccess: () => setConfirmDelete(null),
        });
    }

    return (
        <AdminLayout title="Kategori Produk">
            <Head title="Kategori Produk" />

            <div className="flex justify-end">
                <button
                    onClick={openCreate}
                    className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark"
                >
                    + Tambah Kategori
                </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-black/5 bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="bg-canvas text-xs uppercase tracking-wider text-ink/50">
                        <tr>
                            <th className="px-4 py-3">Nama</th>
                            <th className="px-4 py-3">Induk</th>
                            <th className="px-4 py-3">Jumlah Produk</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                        {categories.length === 0 && (
                            <tr><td colSpan={5} className="px-4 py-8 text-center text-ink/50">Belum ada kategori.</td></tr>
                        )}
                        {categories.map((cat) => (
                            <tr key={cat.id}>
                                <td className="px-4 py-3 font-medium text-ink">{cat.name}</td>
                                <td className="px-4 py-3 text-ink/60">{cat.parent?.name ?? '-'}</td>
                                <td className="px-4 py-3 text-ink/60">{cat.products_count}</td>
                                <td className="px-4 py-3">
                                    <span className={`rounded-full px-2 py-1 text-xs font-medium ${cat.is_active ? 'bg-godong/10 text-godong-dark' : 'bg-black/5 text-ink/40'}`}>
                                        {cat.is_active ? 'Aktif' : 'Nonaktif'}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <div className="flex justify-end gap-3">
                                        <button onClick={() => openEdit(cat)} className="text-xs font-medium text-steel-dark hover:underline">Edit</button>
                                        <button onClick={() => setConfirmDelete(cat)} className="text-xs font-medium text-signal hover:underline">Hapus</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)} title={data.id ? 'Edit Kategori' : 'Tambah Kategori'}>
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-ink">Nama Kategori</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                        />
                        {errors.name && <p className="mt-1 text-xs text-signal">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="text-sm font-medium text-ink">Kategori Induk (opsional)</label>
                        <select
                            value={data.parent_id}
                            onChange={(e) => setData('parent_id', e.target.value)}
                            className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                        >
                            <option value="">Tidak ada (kategori utama)</option>
                            {parentOptions.filter((p) => p.id !== data.id).map((p) => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-ink">Deskripsi</label>
                        <textarea
                            rows={3}
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                        />
                    </div>

                    <label className="flex items-center gap-2 text-sm text-ink">
                        <input
                            type="checkbox"
                            checked={data.is_active}
                            onChange={(e) => setData('is_active', e.target.checked)}
                            className="rounded border-black/20 text-signal focus:ring-signal"
                        />
                        Tampilkan di katalog
                    </label>

                    <div className="flex justify-end gap-3 pt-2">
                        <button type="button" onClick={() => setShowModal(false)} className="rounded-md px-4 py-2 text-sm text-ink/60 hover:bg-canvas">
                            Batal
                        </button>
                        <button type="submit" disabled={processing} className="rounded-md bg-signal px-5 py-2 text-sm font-semibold text-white hover:bg-signal-dark disabled:opacity-50">
                            Simpan
                        </button>
                    </div>
                </form>
            </Modal>

            <Modal show={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Hapus kategori?" maxWidth="sm">
                <p className="text-sm text-ink/60">&quot;{confirmDelete?.name}&quot; akan dihapus permanen.</p>
                <div className="mt-5 flex justify-end gap-3">
                    <button onClick={() => setConfirmDelete(null)} className="rounded-md px-4 py-2 text-sm text-ink/60 hover:bg-canvas">Batal</button>
                    <button onClick={handleDelete} className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark">Ya, Hapus</button>
                </div>
            </Modal>
        </AdminLayout>
    );
}

import AdminLayout from '@/Layouts/AdminLayout';
import Modal from '@/Components/Modal';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

const emptyForm = { id: null, name: '', description: '', logo: null, is_active: true };

export default function BrandsIndex({ brands }) {
    const [showModal, setShowModal] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(null);
    const { data, setData, processing, errors, reset } = useForm(emptyForm);

    function openCreate() {
        reset();
        setData(emptyForm);
        setShowModal(true);
    }

    function openEdit(brand) {
        setData({ id: brand.id, name: brand.name, description: brand.description ?? '', logo: null, is_active: brand.is_active });
        setShowModal(true);
    }

    function submit(e) {
        e.preventDefault();
        const payload = { ...data };
        const onSuccess = () => setShowModal(false);

        if (data.id) {
            payload._method = 'put';
            router.post(route('admin.brand.update', data.id), payload, { forceFormData: true, onSuccess });
        } else {
            router.post(route('admin.brand.store'), payload, { forceFormData: true, onSuccess });
        }
    }

    function handleDelete() {
        router.delete(route('admin.brand.destroy', confirmDelete.id), { onSuccess: () => setConfirmDelete(null) });
    }

    return (
        <AdminLayout title="Brand Produk">
            <Head title="Brand Produk" />

            <div className="flex justify-end">
                <button onClick={openCreate} className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark">
                    + Tambah Brand
                </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {brands.length === 0 && <p className="col-span-full text-sm text-ink/50">Belum ada brand.</p>}
                {brands.map((brand) => (
                    <div key={brand.id} className="rounded-lg border border-black/5 bg-white p-4">
                        <div className="h-12 w-12 rounded-md bg-canvas" />
                        <p className="mt-2 font-medium text-ink">{brand.name}</p>
                        <p className="text-xs text-ink/40">{brand.products_count} produk</p>
                        <div className="mt-3 flex gap-3">
                            <button onClick={() => openEdit(brand)} className="text-xs font-medium text-steel-dark hover:underline">Edit</button>
                            <button onClick={() => setConfirmDelete(brand)} className="text-xs font-medium text-signal hover:underline">Hapus</button>
                        </div>
                    </div>
                ))}
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)} title={data.id ? 'Edit Brand' : 'Tambah Brand'}>
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-ink">Nama Brand</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                        />
                        {errors.name && <p className="mt-1 text-xs text-signal">{errors.name}</p>}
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

                    <div>
                        <label className="text-sm font-medium text-ink">Logo</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setData('logo', e.target.files[0])}
                            className="mt-1 block w-full text-sm text-ink/70 file:mr-3 file:rounded-md file:border-0 file:bg-signal/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-signal"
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
                        <button type="button" onClick={() => setShowModal(false)} className="rounded-md px-4 py-2 text-sm text-ink/60 hover:bg-canvas">Batal</button>
                        <button type="submit" disabled={processing} className="rounded-md bg-signal px-5 py-2 text-sm font-semibold text-white hover:bg-signal-dark disabled:opacity-50">
                            Simpan
                        </button>
                    </div>
                </form>
            </Modal>

            <Modal show={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Hapus brand?" maxWidth="sm">
                <p className="text-sm text-ink/60">&quot;{confirmDelete?.name}&quot; akan dihapus permanen.</p>
                <div className="mt-5 flex justify-end gap-3">
                    <button onClick={() => setConfirmDelete(null)} className="rounded-md px-4 py-2 text-sm text-ink/60 hover:bg-canvas">Batal</button>
                    <button onClick={handleDelete} className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark">Ya, Hapus</button>
                </div>
            </Modal>
        </AdminLayout>
    );
}

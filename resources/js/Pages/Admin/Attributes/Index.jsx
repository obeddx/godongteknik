import AdminLayout from '@/Layouts/AdminLayout';
import Modal from '@/Components/Modal';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function AttributesIndex({ attributes }) {
    const [showModal, setShowModal] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [newValueText, setNewValueText] = useState({});
    const { data, setData, post, put, processing, errors, reset } = useForm({ id: null, name: '' });

    function openCreate() {
        reset();
        setData({ id: null, name: '' });
        setShowModal(true);
    }

    function openEdit(attr) {
        setData({ id: attr.id, name: attr.name });
        setShowModal(true);
    }

    function submit(e) {
        e.preventDefault();
        const onSuccess = () => setShowModal(false);

        if (data.id) {
            put(route('admin.atribut.update', data.id), { onSuccess });
        } else {
            post(route('admin.atribut.store'), { onSuccess });
        }
    }

    function handleDelete() {
        router.delete(route('admin.atribut.destroy', confirmDelete.id), { onSuccess: () => setConfirmDelete(null) });
    }

    function addValue(attributeId) {
        const value = newValueText[attributeId];
        if (!value) return;

        router.post(route('admin.atribut.values.store', attributeId), { value }, {
            preserveScroll: true,
            onSuccess: () => setNewValueText((prev) => ({ ...prev, [attributeId]: '' })),
        });
    }

    function removeValue(attributeId, valueId) {
        router.delete(route('admin.atribut.values.destroy', [attributeId, valueId]), { preserveScroll: true });
    }

    return (
        <AdminLayout title="Atribut Varian">
            <Head title="Atribut Varian" />

            <p className="max-w-2xl text-sm text-ink/50">
                Atribut dipakai untuk membentuk kombinasi varian produk, misalnya atribut &quot;Warna&quot; dengan
                nilai Merah/Biru, atau &quot;Ukuran Selang&quot; dengan nilai 10m/20m.
            </p>

            <div className="mt-4 flex justify-end">
                <button onClick={openCreate} className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark">
                    + Tambah Atribut
                </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
                {attributes.length === 0 && <p className="text-sm text-ink/50">Belum ada atribut.</p>}
                {attributes.map((attr) => (
                    <div key={attr.id} className="rounded-lg border border-black/5 bg-white p-4">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold text-ink">{attr.name}</p>
                            <div className="flex gap-3">
                                <button onClick={() => openEdit(attr)} className="text-xs font-medium text-steel-dark hover:underline">Edit</button>
                                <button onClick={() => setConfirmDelete(attr)} className="text-xs font-medium text-signal hover:underline">Hapus</button>
                            </div>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                            {attr.values.map((val) => (
                                <span key={val.id} className="flex items-center gap-1 rounded-full bg-canvas px-3 py-1 text-xs text-ink/70">
                                    {val.value}
                                    <button onClick={() => removeValue(attr.id, val.id)} className="text-ink/30 hover:text-signal">&times;</button>
                                </span>
                            ))}
                        </div>

                        <div className="mt-3 flex gap-2">
                            <input
                                type="text"
                                placeholder="Tambah nilai baru..."
                                value={newValueText[attr.id] ?? ''}
                                onChange={(e) => setNewValueText((prev) => ({ ...prev, [attr.id]: e.target.value }))}
                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addValue(attr.id))}
                                className="flex-1 rounded-md border-black/10 text-xs focus:border-signal focus:ring-signal"
                            />
                            <button onClick={() => addValue(attr.id)} className="rounded-md bg-steel/10 px-3 text-xs font-medium text-steel-dark hover:bg-steel/20">
                                Tambah
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <Modal show={showModal} onClose={() => setShowModal(false)} title={data.id ? 'Edit Atribut' : 'Tambah Atribut'} maxWidth="sm">
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-ink">Nama Atribut</label>
                        <input
                            type="text"
                            placeholder="mis. Warna, Ukuran Selang"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                        />
                        {errors.name && <p className="mt-1 text-xs text-signal">{errors.name}</p>}
                    </div>
                    <div className="flex justify-end gap-3 pt-2">
                        <button type="button" onClick={() => setShowModal(false)} className="rounded-md px-4 py-2 text-sm text-ink/60 hover:bg-canvas">Batal</button>
                        <button type="submit" disabled={processing} className="rounded-md bg-signal px-5 py-2 text-sm font-semibold text-white hover:bg-signal-dark disabled:opacity-50">
                            Simpan
                        </button>
                    </div>
                </form>
            </Modal>

            <Modal show={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Hapus atribut?" maxWidth="sm">
                <p className="text-sm text-ink/60">
                    &quot;{confirmDelete?.name}&quot; beserta semua nilainya akan dihapus permanen.
                </p>
                <div className="mt-5 flex justify-end gap-3">
                    <button onClick={() => setConfirmDelete(null)} className="rounded-md px-4 py-2 text-sm text-ink/60 hover:bg-canvas">Batal</button>
                    <button onClick={handleDelete} className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-white hover:bg-signal-dark">Ya, Hapus</button>
                </div>
            </Modal>
        </AdminLayout>
    );
}

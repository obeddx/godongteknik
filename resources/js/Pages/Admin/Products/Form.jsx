import AdminLayout from '@/Layouts/AdminLayout';
import VariantBuilder from '@/Components/Admin/VariantBuilder';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function ProductForm({ mode, product, categories, brands, attributes }) {
    const isEdit = mode === 'edit';

    // Normalisasi varian dari data eksisting (edit) agar sesuai bentuk yang dipakai VariantBuilder
    const initialVariants = (product?.variants ?? []).map((v) => ({
        id: v.id,
        sku: v.sku,
        name: v.name,
        price: v.price,
        reseller_price: v.reseller_price,
        stock: v.stock,
        attribute_value_ids: (v.attribute_values ?? []).map((av) => av.id),
        attribute_value_ids_detail: (v.attribute_values ?? []).map((av) => ({
            id: av.id,
            value: av.value,
            attributeName: av.attribute?.name,
        })),
    }));

    const initialSpecs = product?.specifications
        ? Object.entries(product.specifications).map(([key, value]) => ({ key, value }))
        : [];

    const { data, setData, processing, errors } = useForm({
        product_category_id: product?.product_category_id ?? '',
        brand_id: product?.brand_id ?? '',
        name: product?.name ?? '',
        sku: product?.sku ?? '',
        short_description: product?.short_description ?? '',
        description: product?.description ?? '',
        base_price: product?.base_price ?? '',
        reseller_price: product?.reseller_price ?? '',
        weight_kg: product?.weight_kg ?? '',
        dimensions: product?.dimensions ?? '',
        is_rentable: product?.is_rentable ?? false,
        has_variants: product?.has_variants ?? false,
        is_featured: product?.is_featured ?? false,
        is_active: product?.is_active ?? true,
        specifications: initialSpecs,
        images: [],
        deleted_image_ids: [],
        variants: initialVariants,
        default_stock: initialVariants[0]?.stock ?? 0,
    });

    const [existingImages, setExistingImages] = useState(product?.images ?? []);
    const [newImagePreviews, setNewImagePreviews] = useState([]);

    function handleImageChange(e) {
        const files = Array.from(e.target.files);
        setData('images', files);
        setNewImagePreviews(files.map((f) => URL.createObjectURL(f)));
    }

    function toggleDeleteExisting(imageId) {
        setData('deleted_image_ids', data.deleted_image_ids.includes(imageId)
            ? data.deleted_image_ids.filter((id) => id !== imageId)
            : [...data.deleted_image_ids, imageId]);
    }

    function setPrimaryExisting(imageId) {
        router.patch(route('admin.produk.gambar.utama', [product.id, imageId]), {}, {
            preserveScroll: true,
            onSuccess: () => {
                setExistingImages((imgs) => imgs.map((img) => ({ ...img, is_primary: img.id === imageId })));
            },
        });
    }

    function addSpecRow() {
        setData('specifications', [...data.specifications, { key: '', value: '' }]);
    }

    function updateSpecRow(index, field, value) {
        const next = data.specifications.slice();
        next[index] = { ...next[index], [field]: value };
        setData('specifications', next);
    }

    function removeSpecRow(index) {
        setData('specifications', data.specifications.filter((_, i) => i !== index));
    }

    function submit(e) {
        e.preventDefault();

        const payload = { ...data };
        if (isEdit) {
            payload._method = 'put';
            router.post(route('admin.produk.update', product.id), payload, { forceFormData: true });
        } else {
            router.post(route('admin.produk.store'), payload, { forceFormData: true });
        }
    }

    return (
        <AdminLayout title={isEdit ? 'Edit Produk' : 'Tambah Produk'}>
            <Head title={isEdit ? 'Edit Produk' : 'Tambah Produk'} />

            <form onSubmit={submit} className="space-y-6">
                {/* Informasi dasar */}
                <section className="rounded-lg border border-black/5 bg-white p-5">
                    <h2 className="font-display text-lg font-semibold text-ink">Informasi Dasar</h2>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="text-sm font-medium text-ink">Nama Produk</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                            />
                            {errors.name && <p className="mt-1 text-xs text-signal">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="text-sm font-medium text-ink">SKU</label>
                            <input
                                type="text"
                                value={data.sku}
                                onChange={(e) => setData('sku', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 font-mono text-sm focus:border-signal focus:ring-signal"
                            />
                            {errors.sku && <p className="mt-1 text-xs text-signal">{errors.sku}</p>}
                        </div>

                        <div>
                            <label className="text-sm font-medium text-ink">Kategori</label>
                            <select
                                value={data.product_category_id}
                                onChange={(e) => setData('product_category_id', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                            >
                                <option value="">Pilih kategori...</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                            {errors.product_category_id && <p className="mt-1 text-xs text-signal">{errors.product_category_id}</p>}
                        </div>

                        <div>
                            <label className="text-sm font-medium text-ink">Brand</label>
                            <select
                                value={data.brand_id}
                                onChange={(e) => setData('brand_id', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                            >
                                <option value="">Tanpa brand</option>
                                {brands.map((b) => (
                                    <option key={b.id} value={b.id}>{b.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="text-sm font-medium text-ink">Deskripsi Singkat</label>
                            <input
                                type="text"
                                value={data.short_description}
                                onChange={(e) => setData('short_description', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="text-sm font-medium text-ink">Deskripsi Lengkap</label>
                            <textarea
                                rows={4}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                            />
                        </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-6">
                        {[
                            ['is_active', 'Tampilkan di toko'],
                            ['is_featured', 'Produk unggulan'],
                            ['is_rentable', 'Bisa disewa'],
                            ['has_variants', 'Punya varian (warna/ukuran/dll)'],
                        ].map(([field, label]) => (
                            <label key={field} className="flex items-center gap-2 text-sm text-ink">
                                <input
                                    type="checkbox"
                                    checked={data[field]}
                                    onChange={(e) => setData(field, e.target.checked)}
                                    className="rounded border-black/20 text-signal focus:ring-signal"
                                />
                                {label}
                            </label>
                        ))}
                    </div>
                </section>

                {/* Harga & dimensi */}
                <section className="rounded-lg border border-black/5 bg-white p-5">
                    <h2 className="font-display text-lg font-semibold text-ink">Harga & Dimensi</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                            <label className="text-sm font-medium text-ink">Harga Dasar (Rp)</label>
                            <input
                                type="number"
                                min="0"
                                value={data.base_price}
                                onChange={(e) => setData('base_price', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 font-mono text-sm focus:border-signal focus:ring-signal"
                            />
                            {errors.base_price && <p className="mt-1 text-xs text-signal">{errors.base_price}</p>}
                        </div>
                        <div>
                            <label className="text-sm font-medium text-ink">Harga Reseller (Rp)</label>
                            <input
                                type="number"
                                min="0"
                                value={data.reseller_price}
                                onChange={(e) => setData('reseller_price', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 font-mono text-sm focus:border-signal focus:ring-signal"
                            />
                            <p className="mt-1 text-xs text-ink/40">Untuk pembeli koperasi/gapoktan</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-ink">Berat (kg)</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.weight_kg}
                                onChange={(e) => setData('weight_kg', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-ink">Dimensi (P x L x T cm)</label>
                            <input
                                type="text"
                                value={data.dimensions}
                                onChange={(e) => setData('dimensions', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                            />
                        </div>
                    </div>

                    {!data.has_variants && (
                        <div className="mt-4 max-w-xs">
                            <label className="text-sm font-medium text-ink">Stok</label>
                            <input
                                type="number"
                                min="0"
                                value={data.default_stock}
                                onChange={(e) => setData('default_stock', e.target.value)}
                                className="mt-1 w-full rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                            />
                            {errors.default_stock && <p className="mt-1 text-xs text-signal">{errors.default_stock}</p>}
                        </div>
                    )}
                </section>

                {/* Spesifikasi teknis */}
                <section className="rounded-lg border border-black/5 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <h2 className="font-display text-lg font-semibold text-ink">Spesifikasi Teknis</h2>
                        <button
                            type="button"
                            onClick={addSpecRow}
                            className="text-sm font-medium text-signal hover:underline"
                        >
                            + Tambah baris
                        </button>
                    </div>

                    <div className="mt-4 space-y-2">
                        {data.specifications.length === 0 && (
                            <p className="text-sm text-ink/40">
                                Contoh: "Daya Mesin" → "8 HP", "Jenis Bahan Bakar" → "Solar".
                            </p>
                        )}
                        {data.specifications.map((spec, index) => (
                            <div key={index} className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Nama spesifikasi"
                                    value={spec.key}
                                    onChange={(e) => updateSpecRow(index, 'key', e.target.value)}
                                    className="w-1/3 rounded-md border-black/10 text-sm focus:border-signal focus:ring-signal"
                                />
                                <input
                                    type="text"
                                    placeholder="Nilai"
                                    value={spec.value}
                                    onChange={(e) => updateSpecRow(index, 'value', e.target.value)}
                                    className="flex-1 rounded-md border-black/10 font-mono text-sm focus:border-signal focus:ring-signal"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeSpecRow(index)}
                                    className="px-2 text-xs font-medium text-signal hover:underline"
                                >
                                    Hapus
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Gambar produk */}
                <section className="rounded-lg border border-black/5 bg-white p-5">
                    <h2 className="font-display text-lg font-semibold text-ink">Gambar Produk</h2>

                    {existingImages.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-3">
                            {existingImages.map((img) => {
                                const marked = data.deleted_image_ids.includes(img.id);
                                return (
                                    <div key={img.id} className={`relative rounded-md border p-1 ${marked ? 'border-signal opacity-40' : 'border-black/10'}`}>
                                        <div className="h-20 w-20 rounded bg-canvas" />
                                        {img.is_primary && !marked && (
                                            <span className="absolute left-1 top-1 rounded bg-godong px-1.5 py-0.5 text-[10px] font-semibold text-white">
                                                Utama
                                            </span>
                                        )}
                                        <div className="mt-1 flex justify-center gap-2">
                                            {!marked && !img.is_primary && (
                                                <button
                                                    type="button"
                                                    onClick={() => setPrimaryExisting(img.id)}
                                                    className="text-[10px] text-steel-dark hover:underline"
                                                >
                                                    Jadikan utama
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => toggleDeleteExisting(img.id)}
                                                className="text-[10px] text-signal hover:underline"
                                            >
                                                {marked ? 'Batal hapus' : 'Hapus'}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    <div className="mt-4">
                        <label className="text-sm font-medium text-ink">Tambah Gambar Baru</label>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleImageChange}
                            className="mt-1 block w-full text-sm text-ink/70 file:mr-3 file:rounded-md file:border-0 file:bg-signal/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-signal"
                        />
                        {newImagePreviews.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-3">
                                {newImagePreviews.map((src, i) => (
                                    <img key={i} src={src} alt="" className="h-20 w-20 rounded-md object-cover" />
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* Varian */}
                {data.has_variants && (
                    <section className="rounded-lg border border-black/5 bg-white p-5">
                        <h2 className="font-display text-lg font-semibold text-ink">Varian Produk</h2>
                        <VariantBuilder
                            attributes={attributes}
                            baseSku={data.sku}
                            baseName={data.name}
                            variants={data.variants}
                            onChange={(next) => setData('variants', next)}
                        />
                        {errors.variants && <p className="mt-2 text-xs text-signal">{errors.variants}</p>}
                    </section>
                )}

                <div className="flex justify-end gap-3">
                    <Link
                        href={route('admin.produk.index')}
                        className="rounded-md px-5 py-2.5 text-sm font-medium text-ink/60 hover:bg-canvas"
                    >
                        Batal
                    </Link>
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-md bg-signal px-6 py-2.5 text-sm font-semibold text-white hover:bg-signal-dark disabled:opacity-50"
                    >
                        {processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Simpan Produk'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}

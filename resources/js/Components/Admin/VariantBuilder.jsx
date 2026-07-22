import { cartesianAttributeCombinations } from '@/Utils/cartesian';
import { useState } from 'react';

/**
 * Pembangun varian produk berbasis kombinasi atribut (mis. Warna x Ukuran).
 * - Admin centang atribut & nilai yang relevan untuk produk ini.
 * - Klik "Buat Kombinasi Varian" untuk generate baris varian otomatis.
 * - Baris yang kombinasi atributnya sama dengan varian yang sudah ada akan
 *   mempertahankan sku/harga/stok yang sudah diisi (tidak ditimpa).
 */
export default function VariantBuilder({ attributes, baseSku, baseName, variants, onChange }) {
    const [selectedValues, setSelectedValues] = useState(() => {
        // pra-isi seleksi dari varian yang sudah ada (mode edit)
        const initial = {};
        for (const variant of variants) {
            for (const av of variant.attribute_value_ids_detail ?? []) {
                initial[av.id] = true;
            }
        }
        return initial;
    });

    function toggleValue(valueId) {
        setSelectedValues((prev) => ({ ...prev, [valueId]: !prev[valueId] }));
    }

    function generateVariants() {
        const groups = attributes
            .map((attr) => ({
                attributeName: attr.name,
                values: attr.values.filter((v) => selectedValues[v.id]).map((v) => ({ id: v.id, value: v.value })),
            }))
            .filter((g) => g.values.length > 0);

        if (groups.length === 0) {
            alert('Pilih minimal satu nilai atribut terlebih dahulu.');
            return;
        }

        const combinations = cartesianAttributeCombinations(groups);

        const newVariants = combinations.map((combo, index) => {
            const attributeValueIds = combo.map((c) => c.id);
            const comboLabel = combo.map((c) => c.value).join(' - ');

            // cari varian existing dengan kombinasi attribute_value_ids yang sama persis
            const existing = variants.find((v) => {
                const vIds = (v.attribute_value_ids ?? []).slice().sort();
                const newIds = attributeValueIds.slice().sort();
                return vIds.length === newIds.length && vIds.every((id, i) => id === newIds[i]);
            });

            if (existing) return existing;

            return {
                id: null,
                sku: `${baseSku || 'SKU'}-${index + 1}`,
                name: `${baseName || 'Produk'} - ${comboLabel}`,
                price: '',
                reseller_price: '',
                stock: 0,
                attribute_value_ids: attributeValueIds,
                attribute_value_ids_detail: combo,
            };
        });

        onChange(newVariants);
    }

    function updateVariantField(index, field, value) {
        const next = variants.slice();
        next[index] = { ...next[index], [field]: value };
        onChange(next);
    }

    function removeVariant(index) {
        onChange(variants.filter((_, i) => i !== index));
    }

    return (
        <div className="space-y-6">
            <div>
                <p className="text-sm font-semibold text-ink">Pilih Atribut & Nilai</p>
                <p className="text-xs text-ink/50">Centang kombinasi yang tersedia untuk produk ini (mis. Warna: Merah, Biru).</p>

                <div className="mt-3 space-y-4">
                    {attributes.length === 0 && (
                        <p className="text-sm text-ink/40">
                            Belum ada atribut. Tambahkan lewat menu &quot;Atribut Varian&quot; terlebih dahulu.
                        </p>
                    )}
                    {attributes.map((attr) => (
                        <div key={attr.id}>
                            <p className="text-xs font-semibold uppercase tracking-wider text-ink/40">{attr.name}</p>
                            <div className="mt-1 flex flex-wrap gap-2">
                                {attr.values.map((val) => (
                                    <label
                                        key={val.id}
                                        className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition ${
                                            selectedValues[val.id]
                                                ? 'border-signal bg-signal/10 text-signal'
                                                : 'border-black/10 text-ink/60 hover:bg-canvas'
                                        }`}
                                    >
                                        <input
                                            type="checkbox"
                                            className="hidden"
                                            checked={!!selectedValues[val.id]}
                                            onChange={() => toggleValue(val.id)}
                                        />
                                        {val.value}
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={generateVariants}
                    className="mt-4 rounded-md bg-steel px-4 py-2 text-sm font-semibold text-white hover:bg-steel-dark"
                >
                    Buat / Perbarui Kombinasi Varian
                </button>
            </div>

            {variants.length > 0 && (
                <div className="overflow-x-auto rounded-lg border border-black/5">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-canvas text-xs uppercase tracking-wider text-ink/50">
                            <tr>
                                <th className="px-3 py-2">Kombinasi</th>
                                <th className="px-3 py-2">SKU</th>
                                <th className="px-3 py-2">Nama Varian</th>
                                <th className="px-3 py-2">Harga</th>
                                <th className="px-3 py-2">Harga Reseller</th>
                                <th className="px-3 py-2">Stok</th>
                                <th className="px-3 py-2"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5">
                            {variants.map((variant, index) => (
                                <tr key={variant.id ?? `new-${index}`}>
                                    <td className="px-3 py-2 text-xs text-ink/60">
                                        {(variant.attribute_value_ids_detail ?? []).map((v) => v.value).join(', ')}
                                    </td>
                                    <td className="px-3 py-2">
                                        <input
                                            type="text"
                                            value={variant.sku}
                                            onChange={(e) => updateVariantField(index, 'sku', e.target.value)}
                                            className="w-28 rounded-md border-black/10 text-xs focus:border-signal focus:ring-signal"
                                        />
                                    </td>
                                    <td className="px-3 py-2">
                                        <input
                                            type="text"
                                            value={variant.name}
                                            onChange={(e) => updateVariantField(index, 'name', e.target.value)}
                                            className="w-40 rounded-md border-black/10 text-xs focus:border-signal focus:ring-signal"
                                        />
                                    </td>
                                    <td className="px-3 py-2">
                                        <input
                                            type="number"
                                            min="0"
                                            value={variant.price}
                                            onChange={(e) => updateVariantField(index, 'price', e.target.value)}
                                            className="w-24 rounded-md border-black/10 text-xs focus:border-signal focus:ring-signal"
                                        />
                                    </td>
                                    <td className="px-3 py-2">
                                        <input
                                            type="number"
                                            min="0"
                                            value={variant.reseller_price ?? ''}
                                            onChange={(e) => updateVariantField(index, 'reseller_price', e.target.value)}
                                            className="w-24 rounded-md border-black/10 text-xs focus:border-signal focus:ring-signal"
                                        />
                                    </td>
                                    <td className="px-3 py-2">
                                        <input
                                            type="number"
                                            min="0"
                                            value={variant.stock}
                                            onChange={(e) => updateVariantField(index, 'stock', e.target.value)}
                                            className="w-20 rounded-md border-black/10 text-xs focus:border-signal focus:ring-signal"
                                        />
                                    </td>
                                    <td className="px-3 py-2 text-right">
                                        <button
                                            type="button"
                                            onClick={() => removeVariant(index)}
                                            className="text-xs font-medium text-signal hover:underline"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

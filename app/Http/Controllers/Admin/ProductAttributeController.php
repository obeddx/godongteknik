<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\ProductAttribute;
use App\Models\ProductAttributeValue;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Mengelola atribut produk (mis. "Warna", "Ukuran Selang") beserta
 * daftar nilainya, yang dipakai untuk membentuk kombinasi varian produk.
 */
class ProductAttributeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Attributes/Index', [
            'attributes' => ProductAttribute::with('values')->orderBy('name')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:product_attributes,name'],
        ]);

        $attribute = ProductAttribute::create($validated);
        ActivityLog::record('create_attribute', $attribute);

        return back()->with('success', "Atribut \"{$attribute->name}\" berhasil ditambahkan.");
    }

    public function update(Request $request, ProductAttribute $attribute)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:product_attributes,name,' . $attribute->id],
        ]);

        $attribute->update($validated);
        ActivityLog::record('update_attribute', $attribute, $validated);

        return back()->with('success', "Atribut \"{$attribute->name}\" berhasil diperbarui.");
    }

    public function destroy(ProductAttribute $attribute)
    {
        $nama = $attribute->name;
        $attribute->delete(); // cascade menghapus values (lihat migrasi)

        ActivityLog::record('delete_attribute', $attribute);

        return back()->with('success', "Atribut \"{$nama}\" berhasil dihapus.");
    }

    public function storeValue(Request $request, ProductAttribute $attribute)
    {
        $validated = $request->validate([
            'value' => ['required', 'string', 'max:255'],
        ]);

        $attribute->values()->create($validated);

        return back()->with('success', 'Nilai atribut berhasil ditambahkan.');
    }

    public function destroyValue(ProductAttribute $attribute, ProductAttributeValue $value)
    {
        $value->delete();

        return back()->with('success', 'Nilai atribut berhasil dihapus.');
    }
}

<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // otorisasi role sudah ditangani middleware route
    }

    public function rules(): array
    {
        return [
            'product_category_id' => ['required', 'exists:product_categories,id'],
            'brand_id' => ['nullable', 'exists:brands,id'],
            'name' => ['required', 'string', 'max:255'],
            'sku' => ['required', 'string', 'max:100', 'unique:products,sku'],
            'short_description' => ['nullable', 'string', 'max:500'],
            'description' => ['nullable', 'string'],
            'base_price' => ['required', 'numeric', 'min:0'],
            'reseller_price' => ['nullable', 'numeric', 'min:0'],
            'weight_kg' => ['nullable', 'numeric', 'min:0'],
            'dimensions' => ['nullable', 'string', 'max:100'],
            'is_rentable' => ['boolean'],
            'has_variants' => ['boolean'],
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],

            // Spesifikasi teknis: array pasangan key-value dari form
            'specifications' => ['nullable', 'array'],
            'specifications.*.key' => ['required_with:specifications', 'string', 'max:100'],
            'specifications.*.value' => ['required_with:specifications', 'string', 'max:255'],

            // Gambar produk (multi-upload)
            'images' => ['nullable', 'array'],
            'images.*' => ['file', 'image', 'max:4096'],
            'primary_image_index' => ['nullable', 'integer', 'min:0'],

            // Varian (jika has_variants = true)
            'variants' => ['required_if:has_variants,true', 'array', 'min:1'],
            'variants.*.sku' => ['required', 'string', 'max:100', 'distinct'],
            'variants.*.name' => ['required', 'string', 'max:255'],
            'variants.*.price' => ['required', 'numeric', 'min:0'],
            'variants.*.reseller_price' => ['nullable', 'numeric', 'min:0'],
            'variants.*.stock' => ['required', 'integer', 'min:0'],
            'variants.*.attribute_value_ids' => ['nullable', 'array'],
            'variants.*.attribute_value_ids.*' => ['exists:product_attribute_values,id'],

            // Stok produk tanpa varian (dipakai untuk buat 1 varian default)
            'default_stock' => ['required_if:has_variants,false', 'nullable', 'integer', 'min:0'],
        ];
    }

    public function messages(): array
    {
        return [
            'product_category_id.required' => 'Kategori produk wajib dipilih.',
            'name.required' => 'Nama produk wajib diisi.',
            'sku.required' => 'SKU wajib diisi.',
            'sku.unique' => 'SKU ini sudah dipakai produk lain.',
            'base_price.required' => 'Harga dasar wajib diisi.',
            'variants.required_if' => 'Minimal harus ada 1 varian jika produk memiliki varian.',
            'default_stock.required_if' => 'Stok wajib diisi untuk produk tanpa varian.',
        ];
    }
}

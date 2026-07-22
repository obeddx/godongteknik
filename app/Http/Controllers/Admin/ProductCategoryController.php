<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\ProductCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductCategoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Categories/Index', [
            'categories' => ProductCategory::with('parent:id,name')
                ->withCount('products')
                ->orderBy('sort_order')
                ->get(),
            'parentOptions' => ProductCategory::whereNull('parent_id')->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'parent_id' => ['nullable', 'exists:product_categories,id'],
            'name' => ['required', 'string', 'max:255'],
            'icon' => ['nullable', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'sort_order' => ['nullable', 'integer'],
            'is_active' => ['boolean'],
        ]);

        $category = ProductCategory::create([
            ...$validated,
            'slug' => $this->uniqueSlug($validated['name']),
            'is_active' => $request->boolean('is_active', true),
        ]);

        ActivityLog::record('create_category', $category);

        return back()->with('success', "Kategori \"{$category->name}\" berhasil ditambahkan.");
    }

    public function update(Request $request, ProductCategory $kategori)
    {
        $validated = $request->validate([
            'parent_id' => ['nullable', 'exists:product_categories,id'],
            'name' => ['required', 'string', 'max:255'],
            'icon' => ['nullable', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'sort_order' => ['nullable', 'integer'],
            'is_active' => ['boolean'],
        ]);

        $kategori->update([
            ...$validated,
            'slug' => $kategori->name === $validated['name'] ? $kategori->slug : $this->uniqueSlug($validated['name'], $kategori->id),
            'is_active' => $request->boolean('is_active', true),
        ]);

        ActivityLog::record('update_category', $kategori, $validated);

        return back()->with('success', "Kategori \"{$kategori->name}\" berhasil diperbarui.");
    }

    public function destroy(ProductCategory $kategori)
    {
        if ($kategori->products()->exists()) {
            return back()->with('error', 'Kategori tidak bisa dihapus karena masih memiliki produk.');
        }

        $nama = $kategori->name;
        $kategori->delete();

        ActivityLog::record('delete_category', $kategori);

        return back()->with('success', "Kategori \"{$nama}\" berhasil dihapus.");
    }

    private function uniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name);
        $slug = $base;
        $i = 1;

        while (ProductCategory::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = "{$base}-{$i}";
            $i++;
        }

        return $slug;
    }
}

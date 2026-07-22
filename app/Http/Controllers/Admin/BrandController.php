<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Brand;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class BrandController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Brands/Index', [
            'brands' => Brand::withCount('products')->orderBy('name')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'logo' => ['nullable', 'file', 'image', 'max:2048'],
            'is_active' => ['boolean'],
        ]);

        $brand = Brand::create([
            'name' => $validated['name'],
            'slug' => $this->uniqueSlug($validated['name']),
            'description' => $validated['description'] ?? null,
            'logo' => $request->hasFile('logo') ? $request->file('logo')->store('brands', 'public') : null,
            'is_active' => $request->boolean('is_active', true),
        ]);

        ActivityLog::record('create_brand', $brand);

        return back()->with('success', "Brand \"{$brand->name}\" berhasil ditambahkan.");
    }

    public function update(Request $request, Brand $brand)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'logo' => ['nullable', 'file', 'image', 'max:2048'],
            'is_active' => ['boolean'],
        ]);

        $brand->update([
            'name' => $validated['name'],
            'slug' => $brand->name === $validated['name'] ? $brand->slug : $this->uniqueSlug($validated['name'], $brand->id),
            'description' => $validated['description'] ?? null,
            'logo' => $request->hasFile('logo') ? $request->file('logo')->store('brands', 'public') : $brand->logo,
            'is_active' => $request->boolean('is_active', true),
        ]);

        ActivityLog::record('update_brand', $brand, $validated);

        return back()->with('success', "Brand \"{$brand->name}\" berhasil diperbarui.");
    }

    public function destroy(Brand $brand)
    {
        if ($brand->products()->exists()) {
            return back()->with('error', 'Brand tidak bisa dihapus karena masih dipakai produk.');
        }

        $nama = $brand->name;
        $brand->delete();

        ActivityLog::record('delete_brand', $brand);

        return back()->with('success', "Brand \"{$nama}\" berhasil dihapus.");
    }

    private function uniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name);
        $slug = $base;
        $i = 1;

        while (Brand::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = "{$base}-{$i}";
            $i++;
        }

        return $slug;
    }
}

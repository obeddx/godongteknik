<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProductRequest;
use App\Http\Requests\Admin\UpdateProductRequest;
use App\Models\ActivityLog;
use App\Models\Brand;
use App\Models\Product;
use App\Models\ProductAttribute;
use App\Models\ProductCategory;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use App\Models\StockMovement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $products = Product::query()
            ->with(['category', 'brand', 'primaryImage', 'variants'])
            ->withCount('variants')
            ->when($request->filled('cari'), fn ($q) => $q->where(function ($sub) use ($request) {
                $sub->where('name', 'like', '%' . $request->string('cari') . '%')
                    ->orWhere('sku', 'like', '%' . $request->string('cari') . '%');
            }))
            ->when($request->filled('kategori'), fn ($q) => $q->where('product_category_id', $request->integer('kategori')))
            ->when($request->filled('status'), function ($q) use ($request) {
                $q->where('is_active', $request->string('status') === 'aktif');
            })
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
            'categories' => ProductCategory::orderBy('name')->get(['id', 'name']),
            'filters' => $request->only(['cari', 'kategori', 'status']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Products/Form', [
            'mode' => 'create',
            'product' => null,
            'categories' => ProductCategory::orderBy('name')->get(['id', 'name']),
            'brands' => Brand::orderBy('name')->get(['id', 'name']),
            'attributes' => ProductAttribute::with('values')->orderBy('name')->get(),
        ]);
    }

    public function store(StoreProductRequest $request)
    {
        $validated = $request->validated();

        $product = DB::transaction(function () use ($validated, $request) {
            $product = Product::create([
                'product_category_id' => $validated['product_category_id'],
                'brand_id' => $validated['brand_id'] ?? null,
                'name' => $validated['name'],
                'slug' => $this->uniqueSlug($validated['name']),
                'sku' => $validated['sku'],
                'short_description' => $validated['short_description'] ?? null,
                'description' => $validated['description'] ?? null,
                'specifications' => $this->specsToAssoc($validated['specifications'] ?? []),
                'base_price' => $validated['base_price'],
                'reseller_price' => $validated['reseller_price'] ?? null,
                'weight_kg' => $validated['weight_kg'] ?? null,
                'dimensions' => $validated['dimensions'] ?? null,
                'is_rentable' => $request->boolean('is_rentable'),
                'has_variants' => $request->boolean('has_variants'),
                'is_featured' => $request->boolean('is_featured'),
                'is_active' => $request->boolean('is_active', true),
            ]);

            $this->syncImages($product, $request);
            $this->syncVariants($product, $validated, $request);

            ActivityLog::record('create_product', $product);

            return $product;
        });

        return redirect()->route('admin.produk.index')->with('success', "Produk \"{$product->name}\" berhasil ditambahkan.");
    }

    public function edit(Product $produk): Response
    {
        $produk->load([
            'images' => fn ($q) => $q->orderBy('sort_order'),
            'variants.attributeValues.attribute',
        ]);

        return Inertia::render('Admin/Products/Form', [
            'mode' => 'edit',
            'product' => $produk,
            'categories' => ProductCategory::orderBy('name')->get(['id', 'name']),
            'brands' => Brand::orderBy('name')->get(['id', 'name']),
            'attributes' => ProductAttribute::with('values')->orderBy('name')->get(),
        ]);
    }

    public function update(UpdateProductRequest $request, Product $produk)
    {
        $validated = $request->validated();

        DB::transaction(function () use ($validated, $request, $produk) {
            $produk->update([
                'product_category_id' => $validated['product_category_id'],
                'brand_id' => $validated['brand_id'] ?? null,
                'name' => $validated['name'],
                'slug' => $produk->name === $validated['name'] ? $produk->slug : $this->uniqueSlug($validated['name'], $produk->id),
                'sku' => $validated['sku'],
                'short_description' => $validated['short_description'] ?? null,
                'description' => $validated['description'] ?? null,
                'specifications' => $this->specsToAssoc($validated['specifications'] ?? []),
                'base_price' => $validated['base_price'],
                'reseller_price' => $validated['reseller_price'] ?? null,
                'weight_kg' => $validated['weight_kg'] ?? null,
                'dimensions' => $validated['dimensions'] ?? null,
                'is_rentable' => $request->boolean('is_rentable'),
                'has_variants' => $request->boolean('has_variants'),
                'is_featured' => $request->boolean('is_featured'),
                'is_active' => $request->boolean('is_active', true),
            ]);

            $this->deleteImages($validated['deleted_image_ids'] ?? []);
            $this->syncImages($produk, $request);
            $this->syncVariants($produk, $validated, $request);

            ActivityLog::record('update_product', $produk, $validated);
        });

        return redirect()->route('admin.produk.index')->with('success', "Produk \"{$produk->name}\" berhasil diperbarui.");
    }

    public function destroy(Product $produk)
    {
        $nama = $produk->name;
        $produk->delete(); // soft delete

        ActivityLog::record('delete_product', $produk);

        return redirect()->route('admin.produk.index')->with('success', "Produk \"{$nama}\" berhasil dihapus.");
    }

    public function setPrimaryImage(Product $produk, ProductImage $gambar)
    {
        abort_unless($gambar->product_id === $produk->id, 404);

        $produk->images()->update(['is_primary' => false]);
        $gambar->update(['is_primary' => true]);

        return back()->with('success', 'Gambar utama berhasil diperbarui.');
    }

    // ==================== Helper privat ====================

    private function uniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name);
        $slug = $base;
        $i = 1;

        while (Product::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = "{$base}-{$i}";
            $i++;
        }

        return $slug;
    }

    /**
     * Frontend mengirim specifications sebagai array [{key, value}, ...]
     * supaya urutan terjaga di form; disimpan sebagai JSON asosiatif di DB.
     */
    private function specsToAssoc(array $specs): array
    {
        $result = [];
        foreach ($specs as $row) {
            if (! empty($row['key'])) {
                $result[$row['key']] = $row['value'];
            }
        }

        return $result;
    }

    private function syncImages(Product $product, Request $request): void
    {
        if ($request->hasFile('images')) {
            $existingCount = $product->images()->count();

            foreach ($request->file('images') as $index => $file) {
                $path = $file->store('products', 'public');

                $product->images()->create([
                    'path' => $path,
                    'is_primary' => $request->integer('primary_image_index') === $index && $existingCount === 0,
                    'sort_order' => $existingCount + $index,
                ]);
            }
        }

        // Pastikan selalu ada tepat 1 gambar primary jika ada gambar sama sekali
        if ($product->images()->where('is_primary', true)->doesntExist()) {
            $first = $product->images()->orderBy('sort_order')->first();
            $first?->update(['is_primary' => true]);
        }
    }

    private function deleteImages(array $imageIds): void
    {
        if (empty($imageIds)) {
            return;
        }

        $images = ProductImage::whereIn('id', $imageIds)->get();
        foreach ($images as $image) {
            Storage::disk('public')->delete($image->path);
            $image->delete();
        }
    }

    /**
     * Buat/perbarui varian produk.
     * - Jika has_variants = false: pastikan tepat 1 "varian default" untuk menyimpan harga & stok.
     * - Jika has_variants = true: sync varian sesuai kombinasi atribut yang dikirim frontend.
     */
    private function syncVariants(Product $product, array $validated, Request $request): void
    {
        if (! $request->boolean('has_variants')) {
            $variant = $product->variants()->first();

            if ($variant) {
                $this->logStockAdjustment($product, $variant, $validated['default_stock'] ?? 0);
                $variant->update([
                    'sku' => $product->sku,
                    'name' => $product->name,
                    'price' => $product->base_price,
                    'reseller_price' => $product->reseller_price,
                    'stock' => $validated['default_stock'] ?? 0,
                ]);
            } else {
                $variant = $product->variants()->create([
                    'sku' => $product->sku,
                    'name' => $product->name,
                    'price' => $product->base_price,
                    'reseller_price' => $product->reseller_price,
                    'stock' => $validated['default_stock'] ?? 0,
                ]);
                $this->logStockAdjustment($product, $variant, $validated['default_stock'] ?? 0, isNew: true);
            }

            // hapus varian lain jika sebelumnya produk punya banyak varian lalu diubah jadi non-varian
            $product->variants()->where('id', '!=', $variant->id)->delete();

            return;
        }

        $sentIds = [];

        foreach ($validated['variants'] as $variantData) {
            $variant = isset($variantData['id'])
                ? ProductVariant::find($variantData['id'])
                : null;

            $isNew = ! $variant;
            $previousStock = $variant->stock ?? 0;

            $variant = $product->variants()->updateOrCreate(
                ['id' => $variantData['id'] ?? null],
                [
                    'sku' => $variantData['sku'],
                    'name' => $variantData['name'],
                    'price' => $variantData['price'],
                    'reseller_price' => $variantData['reseller_price'] ?? null,
                    'stock' => $variantData['stock'],
                ]
            );

            $variant->attributeValues()->sync($variantData['attribute_value_ids'] ?? []);

            $stockDelta = $variantData['stock'] - $previousStock;
            if ($isNew && $variantData['stock'] > 0) {
                $this->logStockAdjustment($product, $variant, $variantData['stock'], isNew: true);
            } elseif (! $isNew && $stockDelta !== 0) {
                $this->logStockAdjustment($product, $variant, abs($stockDelta), isAdjustment: true, isIncrease: $stockDelta > 0);
            }

            $sentIds[] = $variant->id;
        }

        // Hapus varian yang tidak lagi dikirim dari form (dihapus admin di UI)
        $product->variants()->whereNotIn('id', $sentIds)->delete();
    }

    private function logStockAdjustment(
        Product $product,
        ProductVariant $variant,
        int $quantity,
        bool $isNew = false,
        bool $isAdjustment = false,
        bool $isIncrease = true
    ): void {
        if ($quantity === 0) {
            return;
        }

        StockMovement::create([
            'product_id' => $product->id,
            'product_variant_id' => $variant->id,
            'type' => $isAdjustment ? 'adjustment' : 'in',
            'quantity' => $quantity,
            'reason' => $isNew ? 'Stok awal produk baru' : ($isAdjustment ? ($isIncrease ? 'Penyesuaian stok (tambah) via Admin' : 'Penyesuaian stok (kurang) via Admin') : 'Update stok via Admin'),
            'user_id' => auth()->id(),
        ]);
    }
}

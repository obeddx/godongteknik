<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CatalogController extends Controller
{
    public function index(Request $request): Response
    {
        $products = Product::query()
            ->with(['primaryImage', 'brand', 'category'])
            ->where('is_active', true)
            ->when($request->filled('kategori'), fn ($q) => $q->whereHas(
                'category',
                fn ($cat) => $cat->where('slug', $request->string('kategori'))
            ))
            ->when($request->filled('cari'), fn ($q) => $q->where('name', 'like', '%' . $request->string('cari') . '%'))
            ->orderByDesc('is_featured')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('User/Catalog/Index', [
            'products' => $products,
            'categories' => ProductCategory::whereNull('parent_id')
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get(),
            'filters' => $request->only(['kategori', 'cari']),
        ]);
    }

    public function show(Product $product): Response
    {
        $product->increment('view_count');

        $product->load([
            'images',
            'brand',
            'category',
            'variants.attributeValues.attribute',
            'approvedReviews.user',
        ]);

        return Inertia::render('User/Catalog/Show', [
            'product' => $product,
            'relatedProducts' => Product::where('product_category_id', $product->product_category_id)
                ->where('id', '!=', $product->id)
                ->where('is_active', true)
                ->with('primaryImage')
                ->take(4)
                ->get(),
        ]);
    }
}

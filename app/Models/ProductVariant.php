<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductVariant extends Model
{
    protected $fillable = [
        'product_id', 'sku', 'name', 'price', 'reseller_price',
        'stock', 'image', 'is_active',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'reseller_price' => 'decimal:2',
            'is_active' => 'boolean',
        ];
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function attributeValues()
    {
        return $this->belongsToMany(
            ProductAttributeValue::class,
            'variant_attribute_values',
            'product_variant_id',
            'product_attribute_value_id'
        );
    }

    public function stockMovements()
    {
        return $this->hasMany(StockMovement::class);
    }

    public function priceFor(?User $user = null): float
    {
        if ($user && $user->is_reseller && $this->reseller_price) {
            return (float) $this->reseller_price;
        }

        return (float) $this->price;
    }
}

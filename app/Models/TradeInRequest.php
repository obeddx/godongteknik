<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TradeInRequest extends Model
{
    protected $fillable = [
        'user_id', 'target_product_id', 'old_equipment_name', 'old_equipment_brand',
        'old_equipment_year', 'old_equipment_condition', 'photos',
        'estimated_value', 'status', 'admin_notes',
    ];

    protected function casts(): array
    {
        return [
            'photos' => 'array',
            'estimated_value' => 'decimal:2',
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function targetProduct()
    {
        return $this->belongsTo(Product::class, 'target_product_id');
    }
}

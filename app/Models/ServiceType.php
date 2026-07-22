<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServiceType extends Model
{
    protected $fillable = [
        'name', 'description', 'estimated_price', 'estimated_duration_minutes', 'is_active',
    ];

    protected function casts(): array
    {
        return [
            'estimated_price' => 'decimal:2',
            'is_active' => 'boolean',
        ];
    }

    public function bookings()
    {
        return $this->hasMany(ServiceBooking::class);
    }
}

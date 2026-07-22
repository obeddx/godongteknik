<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class RentalBooking extends Model
{
    protected $fillable = [
        'booking_number', 'user_id', 'product_id', 'daily_rate',
        'start_date', 'end_date', 'rental_days', 'deposit_amount',
        'delivery_address', 'status', 'total_cost',
        'condition_notes_before', 'condition_notes_after',
    ];

    protected function casts(): array
    {
        return [
            'daily_rate' => 'decimal:2',
            'start_date' => 'date',
            'end_date' => 'date',
            'deposit_amount' => 'decimal:2',
            'total_cost' => 'decimal:2',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (RentalBooking $booking) {
            if (empty($booking->booking_number)) {
                $booking->booking_number = 'RNT-' . now()->format('Ymd') . '-' . strtoupper(Str::random(5));
            }
        });
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}

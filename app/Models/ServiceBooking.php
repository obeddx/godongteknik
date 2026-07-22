<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class ServiceBooking extends Model
{
    protected $fillable = [
        'booking_number', 'user_id', 'service_type_id', 'order_item_id',
        'equipment_name', 'problem_description', 'service_location', 'address',
        'scheduled_at', 'status', 'final_cost', 'technician_notes',
    ];

    protected function casts(): array
    {
        return [
            'scheduled_at' => 'datetime',
            'final_cost' => 'decimal:2',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (ServiceBooking $booking) {
            if (empty($booking->booking_number)) {
                $booking->booking_number = 'SVC-' . now()->format('Ymd') . '-' . strtoupper(Str::random(5));
            }
        });
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function serviceType()
    {
        return $this->belongsTo(ServiceType::class);
    }

    public function orderItem()
    {
        return $this->belongsTo(OrderItem::class);
    }

    public function isWarrantyClaim(): bool
    {
        return ! is_null($this->order_item_id);
    }
}

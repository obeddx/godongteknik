<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ConsultationRequest extends Model
{
    protected $fillable = [
        'user_id', 'guest_name', 'guest_phone', 'product_id', 'question',
        'channel', 'status', 'handled_by',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function handledBy()
    {
        return $this->belongsTo(User::class, 'handled_by');
    }

    public function requesterName(): string
    {
        return $this->user?->name ?? $this->guest_name ?? 'Guest';
    }
}

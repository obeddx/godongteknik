<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // USP: sewa alat (traktor, mesin bajak) harian/mingguan/musiman
        Schema::create('rental_bookings', function (Blueprint $table) {
            $table->id();
            $table->string('booking_number')->unique();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete(); // product dengan is_rentable = true
            $table->decimal('daily_rate', 15, 2);
            $table->date('start_date');
            $table->date('end_date');
            $table->integer('rental_days');
            $table->decimal('deposit_amount', 15, 2)->default(0);
            $table->text('delivery_address')->nullable();
            $table->enum('status', [
                'requested', 'confirmed', 'ongoing', 'returned', 'completed', 'cancelled',
            ])->default('requested');
            $table->decimal('total_cost', 15, 2);
            $table->text('condition_notes_before')->nullable();
            $table->text('condition_notes_after')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rental_bookings');
    }
};

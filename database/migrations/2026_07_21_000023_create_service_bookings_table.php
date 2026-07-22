<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // USP: booking servis/maintenance alat, termasuk klaim garansi produk yang dibeli di toko
        Schema::create('service_bookings', function (Blueprint $table) {
            $table->id();
            $table->string('booking_number')->unique();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('service_type_id')->constrained()->cascadeOnDelete();
            $table->foreignId('order_item_id')->nullable()->constrained()->nullOnDelete(); // jika klaim garansi produk yg dibeli di toko
            $table->string('equipment_name'); // nama alat yang diservis
            $table->text('problem_description')->nullable();
            $table->enum('service_location', ['di_toko', 'panggil_teknisi'])->default('di_toko');
            $table->text('address')->nullable(); // jika panggil teknisi ke lokasi
            $table->dateTime('scheduled_at');
            $table->enum('status', ['requested', 'confirmed', 'in_progress', 'completed', 'cancelled'])->default('requested');
            $table->decimal('final_cost', 15, 2)->nullable();
            $table->text('technician_notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('service_bookings');
    }
};

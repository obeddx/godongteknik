<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // USP: tukar tambah alat lama dengan alat baru
        Schema::create('trade_in_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('target_product_id')->nullable()->constrained('products')->nullOnDelete(); // produk baru yang diincar
            $table->string('old_equipment_name');
            $table->string('old_equipment_brand')->nullable();
            $table->integer('old_equipment_year')->nullable();
            $table->text('old_equipment_condition');
            $table->json('photos')->nullable();
            $table->decimal('estimated_value', 15, 2)->nullable(); // diisi admin setelah dinilai
            $table->enum('status', ['submitted', 'under_review', 'offer_made', 'accepted', 'rejected', 'completed'])->default('submitted');
            $table->text('admin_notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('trade_in_requests');
    }
};

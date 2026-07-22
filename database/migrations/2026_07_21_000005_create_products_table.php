<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_category_id')->constrained()->cascadeOnDelete();
            $table->foreignId('brand_id')->nullable()->constrained()->nullOnDelete();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('sku')->unique();
            $table->text('short_description')->nullable();
            $table->longText('description')->nullable();
            $table->json('specifications')->nullable(); // { "Daya Mesin": "8 HP", "Jenis Bahan Bakar": "Solar", ... }
            $table->decimal('base_price', 15, 2);
            $table->decimal('reseller_price', 15, 2)->nullable(); // harga khusus koperasi/gapoktan
            $table->decimal('weight_kg', 8, 2)->nullable(); // untuk kalkulasi ongkir
            $table->string('dimensions')->nullable(); // "P x L x T cm"
            $table->boolean('is_rentable')->default(false); // bisa disewa
            $table->boolean('has_variants')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('view_count')->default(0);
            $table->unsignedInteger('sold_count')->default(0);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // USP: konsultasi produk dengan teknisi/sales sebelum beli (bisa jadi lead sebelum checkout)
        Schema::create('consultation_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete(); // bisa juga guest
            $table->string('guest_name')->nullable();
            $table->string('guest_phone')->nullable();
            $table->foreignId('product_id')->nullable()->constrained()->nullOnDelete();
            $table->text('question');
            $table->enum('channel', ['whatsapp', 'chat', 'telepon'])->default('whatsapp');
            $table->enum('status', ['new', 'responded', 'closed'])->default('new');
            $table->foreignId('handled_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('consultation_requests');
    }
};

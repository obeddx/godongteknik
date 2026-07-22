<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', ['customer', 'admin', 'owner', 'staff'])->default('customer')->after('email');
            $table->string('phone')->nullable()->after('role');
            $table->string('avatar')->nullable()->after('phone');
            $table->string('company_name')->nullable()->after('avatar'); // untuk pembeli koperasi/gapoktan
            $table->boolean('is_reseller')->default(false)->after('company_name'); // harga grosir
            $table->boolean('is_active')->default(true)->after('is_reseller');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'phone', 'avatar', 'company_name', 'is_reseller', 'is_active']);
        });
    }
};

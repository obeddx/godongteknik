<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seeder akun percobaan untuk menguji 3 site (User/Admin/Owner).
     * Jalankan: php artisan db:seed
     */
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'owner@godongteknik.test'],
            [
                'name' => 'Pak Owner',
                'password' => bcrypt('password'),
                'role' => 'owner',
                'email_verified_at' => now(),
            ]
        );

        User::firstOrCreate(
            ['email' => 'admin@godongteknik.test'],
            [
                'name' => 'Admin Toko',
                'password' => bcrypt('password'),
                'role' => 'admin',
                'email_verified_at' => now(),
            ]
        );

        User::firstOrCreate(
            ['email' => 'staff@godongteknik.test'],
            [
                'name' => 'Staff Toko',
                'password' => bcrypt('password'),
                'role' => 'staff',
                'email_verified_at' => now(),
            ]
        );

        User::firstOrCreate(
            ['email' => 'customer@godongteknik.test'],
            [
                'name' => 'Budi Petani',
                'password' => bcrypt('password'),
                'role' => 'customer',
                'phone' => '081234567890',
                'email_verified_at' => now(),
            ]
        );
    }
}

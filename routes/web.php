<?php

use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Owner\DashboardController as OwnerDashboardController;
use App\Http\Controllers\User\HomeController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| USER SITE (Publik + Customer)
|--------------------------------------------------------------------------
| Landing page, katalog produk, keranjang, checkout, akun customer.
| Bisa diakses tanpa login (guest) kecuali bagian akun/checkout.
*/
Route::get('/', [HomeController::class, 'index'])->name('home');

require __DIR__ . '/user.php';

/*
|--------------------------------------------------------------------------
| ADMIN SITE
|--------------------------------------------------------------------------
| Manajemen produk, konten landing page, order, booking servis/sewa.
| Role: admin & staff (staff dibatasi lebih lanjut di controller/policy bila perlu).
*/
Route::middleware(['auth', 'verified', 'backoffice', 'role:admin,staff'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
        require __DIR__ . '/admin.php';
    });

/*
|--------------------------------------------------------------------------
| OWNER SITE
|--------------------------------------------------------------------------
| Google Analytics ringkasan & laporan keuangan. Khusus role owner.
*/
Route::middleware(['auth', 'verified', 'backoffice', 'role:owner'])
    ->prefix('owner')
    ->name('owner.')
    ->group(function () {
        Route::get('/dashboard', [OwnerDashboardController::class, 'index'])->name('dashboard');
        require __DIR__ . '/owner.php';
    });

/*
|--------------------------------------------------------------------------
| Akun (shared, semua role login) - bawaan Breeze
|--------------------------------------------------------------------------
*/
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';

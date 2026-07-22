<?php

use App\Http\Controllers\User\AccountOrderController;
use App\Http\Controllers\User\CatalogController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Katalog publik (bisa diakses guest maupun customer login)
|--------------------------------------------------------------------------
*/
Route::get('/katalog', [CatalogController::class, 'index'])->name('catalog.index');
Route::get('/produk/{product:slug}', [CatalogController::class, 'show'])->name('catalog.show');

/*
|--------------------------------------------------------------------------
| Area customer (wajib login, role customer)
| NOTE: cart, checkout, wishlist, service/rental booking, trade-in, dan
| consultation akan ditambahkan sebagai fitur terpisah pada fase berikutnya.
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified', 'role:customer'])
    ->prefix('akun')
    ->name('account.')
    ->group(function () {
        Route::get('/pesanan', [AccountOrderController::class, 'index'])->name('orders.index');
        Route::get('/pesanan/{order:order_number}', [AccountOrderController::class, 'show'])->name('orders.show');
    });

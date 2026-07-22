<?php

use App\Http\Controllers\Admin\BrandController;
use App\Http\Controllers\Admin\ProductAttributeController;
use App\Http\Controllers\Admin\ProductCategoryController;
use App\Http\Controllers\Admin\ProductController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Manajemen Produk (CRUD + varian + gambar + spesifikasi ditangani
| langsung di dalam store/update ProductController)
|--------------------------------------------------------------------------
*/
Route::resource('produk', ProductController::class)->except(['show']);
Route::patch('produk/{produk}/gambar/{gambar}/utama', [ProductController::class, 'setPrimaryImage'])
    ->name('produk.gambar.utama');

/*
|--------------------------------------------------------------------------
| Data pendukung produk: Kategori, Brand, Atribut (CRUD via modal)
|--------------------------------------------------------------------------
*/
Route::controller(ProductCategoryController::class)
    ->prefix('kategori')
    ->name('kategori.')
    ->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{kategori}', 'update')->name('update');
        Route::delete('/{kategori}', 'destroy')->name('destroy');
    });

Route::controller(BrandController::class)
    ->prefix('brand')
    ->name('brand.')
    ->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{brand}', 'update')->name('update');
        Route::delete('/{brand}', 'destroy')->name('destroy');
    });

Route::controller(ProductAttributeController::class)
    ->prefix('atribut')
    ->name('atribut.')
    ->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('/{attribute}', 'update')->name('update');
        Route::delete('/{attribute}', 'destroy')->name('destroy');
        Route::post('/{attribute}/nilai', 'storeValue')->name('values.store');
        Route::delete('/{attribute}/nilai/{value}', 'destroyValue')->name('values.destroy');
    });

/*
|--------------------------------------------------------------------------
| Rute admin site lainnya (order, CMS, booking) - fase berikutnya
|--------------------------------------------------------------------------
*/
// Route::resource('pesanan', OrderController::class)->only(['index', 'show', 'update']);
// Route::resource('banner', BannerController::class);
// Route::resource('artikel', ArticleController::class);
// Route::resource('testimoni', TestimonialController::class);
// Route::resource('booking-servis', ServiceBookingController::class);
// Route::resource('booking-sewa', RentalBookingController::class);
// Route::resource('tukar-tambah', TradeInRequestController::class);

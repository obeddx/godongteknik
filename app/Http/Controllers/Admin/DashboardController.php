<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\RentalBooking;
use App\Models\ServiceBooking;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalProduk' => Product::count(),
                'pesananBaru' => Order::where('status', 'paid')->count(),
                'pesananDiproses' => Order::whereIn('status', ['processing', 'shipped'])->count(),
                'bookingServisMenunggu' => ServiceBooking::where('status', 'requested')->count(),
                'bookingSewaAktif' => RentalBooking::whereIn('status', ['confirmed', 'ongoing'])->count(),
            ],
            'recentOrders' => Order::with('user')->latest()->take(8)->get(),
        ]);
    }
}

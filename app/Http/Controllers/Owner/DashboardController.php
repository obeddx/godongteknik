<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\FinancialTransaction;
use App\Models\Order;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $bulanIni = now()->startOfMonth();

        $pemasukanBulanIni = FinancialTransaction::income()
            ->where('transaction_date', '>=', $bulanIni)
            ->sum('amount');

        $pengeluaranBulanIni = FinancialTransaction::expense()
            ->where('transaction_date', '>=', $bulanIni)
            ->sum('amount');

        $omzetHarian = Order::where('status', '!=', 'cancelled')
            ->where('created_at', '>=', now()->subDays(14))
            ->select(DB::raw('DATE(created_at) as tanggal'), DB::raw('SUM(total) as total'))
            ->groupBy('tanggal')
            ->orderBy('tanggal')
            ->get();

        return Inertia::render('Owner/Dashboard', [
            'summary' => [
                'pemasukanBulanIni' => (float) $pemasukanBulanIni,
                'pengeluaranBulanIni' => (float) $pengeluaranBulanIni,
                'labaBersihBulanIni' => (float) ($pemasukanBulanIni - $pengeluaranBulanIni),
                'totalOrderBulanIni' => Order::where('created_at', '>=', $bulanIni)->count(),
            ],
            'omzetHarian' => $omzetHarian,
            // NOTE: integrasi Google Analytics (GA4) akan ditambahkan sebagai
            // GoogleAnalyticsService terpisah pada fase Owner Site berikutnya.
        ]);
    }
}

import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';

const STAT_LABELS = {
    totalProduk: 'Total Produk',
    pesananBaru: 'Pesanan Baru (Dibayar)',
    pesananDiproses: 'Sedang Diproses',
    bookingServisMenunggu: 'Booking Servis Menunggu',
    bookingSewaAktif: 'Sewa Alat Aktif',
};

export default function Dashboard({ stats, recentOrders }) {
    return (
        <AdminLayout title="Dashboard">
            <Head title="Admin Dashboard" />

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {Object.entries(stats ?? {}).map(([key, value]) => (
                    <div key={key} className="rounded-lg border border-black/5 bg-white p-4">
                        <p className="text-xs text-ink/50">{STAT_LABELS[key] ?? key}</p>
                        <p className="mt-1 font-display text-2xl font-bold text-ink">{value}</p>
                    </div>
                ))}
            </div>

            <div className="mt-8 rounded-lg border border-black/5 bg-white">
                <div className="border-b border-black/5 p-4">
                    <h2 className="font-display text-lg font-semibold text-ink">Pesanan Terbaru</h2>
                </div>
                <div className="divide-y divide-black/5">
                    {(recentOrders ?? []).length === 0 && (
                        <p className="p-4 text-sm text-ink/50">Belum ada pesanan.</p>
                    )}
                    {(recentOrders ?? []).map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-4">
                            <div>
                                <p className="font-mono text-sm font-semibold text-ink">{order.order_number}</p>
                                <p className="text-xs text-ink/50">{order.user?.name}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-mono text-sm font-semibold text-godong-dark">
                                    Rp{Number(order.total).toLocaleString('id-ID')}
                                </p>
                                <p className="text-xs text-signal">{order.status}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
}

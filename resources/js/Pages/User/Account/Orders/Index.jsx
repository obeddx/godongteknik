import UserLayout from '@/Layouts/UserLayout';
import { Head, Link } from '@inertiajs/react';

const STATUS_LABEL = {
    pending_payment: 'Menunggu Pembayaran',
    paid: 'Dibayar',
    processing: 'Diproses',
    shipped: 'Dikirim',
    delivered: 'Sampai Tujuan',
    completed: 'Selesai',
    cancelled: 'Dibatalkan',
    refunded: 'Dana Dikembalikan',
};

export default function OrdersIndex({ orders }) {
    return (
        <UserLayout>
            <Head title="Pesanan Saya" />

            <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="font-display text-2xl font-bold text-ink">Pesanan Saya</h1>

                <div className="mt-6 space-y-3">
                    {(orders?.data ?? []).length === 0 && (
                        <p className="text-sm text-ink/50">Anda belum memiliki pesanan.</p>
                    )}
                    {(orders?.data ?? []).map((order) => (
                        <Link
                            key={order.id}
                            href={route('account.orders.show', order.order_number)}
                            className="flex items-center justify-between rounded-lg border border-black/5 bg-white p-4 hover:shadow-sm"
                        >
                            <div>
                                <p className="font-mono text-sm font-semibold text-ink">{order.order_number}</p>
                                <p className="text-xs text-ink/50">{order.items?.length ?? 0} item</p>
                            </div>
                            <div className="text-right">
                                <p className="font-mono text-sm font-semibold text-godong-dark">
                                    Rp{Number(order.total).toLocaleString('id-ID')}
                                </p>
                                <p className="text-xs text-signal">{STATUS_LABEL[order.status] ?? order.status}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </UserLayout>
    );
}

import UserLayout from '@/Layouts/UserLayout';
import { Head } from '@inertiajs/react';

export default function OrderShow({ order }) {
    return (
        <UserLayout>
            <Head title={`Pesanan ${order.order_number}`} />

            <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="font-display text-2xl font-bold text-ink">Pesanan {order.order_number}</h1>
                <p className="mt-1 text-sm text-signal">{order.status}</p>

                <div className="mt-6 rounded-lg border border-black/5 bg-white">
                    {(order.items ?? []).map((item) => (
                        <div key={item.id} className="flex justify-between border-b border-black/5 p-4 last:border-0">
                            <div>
                                <p className="text-sm font-medium text-ink">{item.product_name_snapshot}</p>
                                <p className="font-mono text-xs text-ink/40">{item.sku_snapshot}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-ink/60">{item.quantity}x</p>
                                <p className="font-mono text-sm font-semibold text-godong-dark">
                                    Rp{Number(item.subtotal).toLocaleString('id-ID')}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-4 flex justify-end">
                    <p className="font-mono text-lg font-bold text-ink">
                        Total: Rp{Number(order.total).toLocaleString('id-ID')}
                    </p>
                </div>

                {(order.statusHistories ?? []).length > 0 && (
                    <div className="mt-10">
                        <h2 className="font-display text-lg font-bold text-ink">Riwayat Status</h2>
                        <div className="mt-3 space-y-2">
                            {order.statusHistories.map((h) => (
                                <div key={h.id} className="rounded-md bg-white p-3 text-sm">
                                    <span className="font-semibold text-ink">{h.status}</span>
                                    {h.note && <span className="text-ink/50"> — {h.note}</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </UserLayout>
    );
}

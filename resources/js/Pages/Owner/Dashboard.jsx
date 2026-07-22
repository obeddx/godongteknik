import OwnerLayout from '@/Layouts/OwnerLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ summary, omzetHarian }) {
    const maxOmzet = Math.max(...(omzetHarian ?? []).map((o) => Number(o.total)), 1);

    return (
        <OwnerLayout title="Ringkasan">
            <Head title="Owner Dashboard" />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border border-black/5 bg-white p-4">
                    <p className="text-xs text-ink/50">Pemasukan Bulan Ini</p>
                    <p className="mt-1 font-display text-xl font-bold text-godong-dark">
                        Rp{Number(summary?.pemasukanBulanIni ?? 0).toLocaleString('id-ID')}
                    </p>
                </div>
                <div className="rounded-lg border border-black/5 bg-white p-4">
                    <p className="text-xs text-ink/50">Pengeluaran Bulan Ini</p>
                    <p className="mt-1 font-display text-xl font-bold text-signal">
                        Rp{Number(summary?.pengeluaranBulanIni ?? 0).toLocaleString('id-ID')}
                    </p>
                </div>
                <div className="rounded-lg border border-black/5 bg-white p-4">
                    <p className="text-xs text-ink/50">Laba Bersih Bulan Ini</p>
                    <p className="mt-1 font-display text-xl font-bold text-ink">
                        Rp{Number(summary?.labaBersihBulanIni ?? 0).toLocaleString('id-ID')}
                    </p>
                </div>
                <div className="rounded-lg border border-black/5 bg-white p-4">
                    <p className="text-xs text-ink/50">Total Order Bulan Ini</p>
                    <p className="mt-1 font-display text-xl font-bold text-ink">
                        {summary?.totalOrderBulanIni ?? 0}
                    </p>
                </div>
            </div>

            <div className="mt-8 rounded-lg border border-black/5 bg-white p-5">
                <h2 className="font-display text-lg font-semibold text-ink">Omzet 14 Hari Terakhir</h2>
                <div className="mt-4 flex h-40 items-end gap-2">
                    {(omzetHarian ?? []).length === 0 && (
                        <p className="text-sm text-ink/50">Belum ada data transaksi.</p>
                    )}
                    {(omzetHarian ?? []).map((row) => (
                        <div key={row.tanggal} className="flex flex-1 flex-col items-center gap-1">
                            <div
                                className="w-full rounded-t bg-godong"
                                style={{ height: `${(Number(row.total) / maxOmzet) * 100}%` }}
                            />
                            <span className="text-[10px] text-ink/40">{row.tanggal.slice(5)}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-8 rounded-lg border border-dashed border-black/10 bg-white/50 p-5 text-sm text-ink/50">
                Integrasi Google Analytics (GA4) akan tampil di sini pada fase pengembangan Owner Site berikutnya.
            </div>
        </OwnerLayout>
    );
}

import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Log in" />

            <div className="flex min-h-screen w-full bg-black text-white">
                <div className="mx-auto flex w-full max-w-7xl flex-col lg:flex-row lg:items-stretch">

                    {/* Panel kiri — branding, tampil di layar lebar */}
                    <div className="hidden flex-1 flex-col justify-center px-12 lg:flex">
                        <span className="w-fit rounded-full bg-signal/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-signal">
                            Toko & Bengkel Alat Pertanian
                        </span>
                        <h1 className="mt-4 font-display text-4xl font-bold leading-tight">
                            Godong Teknik
                        </h1>
                        <p className="mt-4 max-w-sm text-white/60">
                            Masuk untuk mengelola pesanan, jadwal servis, dan sewa alat Anda.
                        </p>
                        <div className="mt-8 h-1 w-24 bg-hazard-stripe" />
                    </div>

                    {/* Panel kanan — form */}
                    <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-12">
                        <div className="w-full max-w-md">
                            <span className="w-fit rounded-full bg-signal/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-signal lg:hidden">
                                Godong Teknik
                            </span>
                            <h2 className="mt-4 font-display text-2xl font-bold leading-tight lg:mt-0">
                                Masuk ke Akun Anda
                            </h2>
                            <p className="mt-2 text-sm text-white/50">
                                Kelola pesanan, servis, dan sewa alat Anda di sini.
                            </p>

                            {status && (
                                <div className="mt-4 rounded-md bg-godong/10 px-4 py-3 text-sm font-medium text-godong-light">
                                    {status}
                                </div>
                            )}

                            <form onSubmit={submit} className="mt-8">
                                <div>
                                    <InputLabel
                                        htmlFor="email"
                                        value="Email"
                                        className="text-sm font-semibold text-white/80"
                                    />

                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="mt-1 block w-full rounded-md border-white/10 bg-white/5 text-white placeholder-white/30 focus:border-signal focus:ring-signal"
                                        autoComplete="username"
                                        isFocused={true}
                                        onChange={(e) => setData('email', e.target.value)}
                                    />

                                    <InputError message={errors.email} className="mt-2" />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="password"
                                        value="Password"
                                        className="text-sm font-semibold text-white/80"
                                    />

                                    <TextInput
                                        id="password"
                                        type="password"
                                        name="password"
                                        value={data.password}
                                        className="mt-1 block w-full rounded-md border-white/10 bg-white/5 text-white placeholder-white/30 focus:border-signal focus:ring-signal"
                                        autoComplete="current-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                    />

                                    <InputError message={errors.password} className="mt-2" />
                                </div>

                                <div className="mt-4 block">
                                    <label className="flex items-center">
                                        <Checkbox
                                            name="remember"
                                            checked={data.remember}
                                            onChange={(e) =>
                                                setData('remember', e.target.checked)
                                            }
                                            className="border-white/20 bg-white/5 text-signal focus:ring-signal"
                                        />
                                        <span className="ms-2 text-sm text-white/60">
                                            Ingat saya
                                        </span>
                                    </label>
                                </div>

                                <div className="mt-6 flex items-center justify-between">
                                    {canResetPassword ? (
                                        <Link
                                            href={route('password.request')}
                                            className="rounded-md text-sm text-white/50 underline hover:text-signal focus:outline-none focus:ring-2 focus:ring-signal focus:ring-offset-2 focus:ring-offset-black"
                                        >
                                            Lupa password?
                                        </Link>
                                    ) : (
                                        <span />
                                    )}

                                    <PrimaryButton
                                        className="rounded-md bg-signal px-6 py-3 text-sm font-semibold hover:bg-signal-dark focus:ring-signal focus:ring-offset-black"
                                        disabled={processing}
                                    >
                                        Masuk
                                    </PrimaryButton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
           </> 
        
    );
}
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
// import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register" />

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
                            Daftar untuk mulai belanja, booking servis, dan sewa alat pertanian dengan mudah.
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
                                Buat Akun Baru
                            </h2>
                            <p className="mt-2 text-sm text-white/50">
                                Lengkapi data di bawah untuk mendaftar.
                            </p>

                            <form onSubmit={submit} className="mt-8">
                                <div>
                                    <InputLabel
                                        htmlFor="name"
                                        value="Nama"
                                        className="text-sm font-semibold text-white/80"
                                    />

                                    <TextInput
                                        id="name"
                                        name="name"
                                        value={data.name}
                                        className="mt-1 block w-full rounded-md border-white/10 bg-white/5 text-white placeholder-white/30 focus:border-signal focus:ring-signal"
                                        autoComplete="name"
                                        isFocused={true}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />

                                    <InputError message={errors.name} className="mt-2" />
                                </div>

                                <div className="mt-4">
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
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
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
                                        autoComplete="new-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        required
                                    />

                                    <InputError message={errors.password} className="mt-2" />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="password_confirmation"
                                        value="Konfirmasi Password"
                                        className="text-sm font-semibold text-white/80"
                                    />

                                    <TextInput
                                        id="password_confirmation"
                                        type="password"
                                        name="password_confirmation"
                                        value={data.password_confirmation}
                                        className="mt-1 block w-full rounded-md border-white/10 bg-white/5 text-white placeholder-white/30 focus:border-signal focus:ring-signal"
                                        autoComplete="new-password"
                                        onChange={(e) =>
                                            setData('password_confirmation', e.target.value)
                                        }
                                        required
                                    />

                                    <InputError
                                        message={errors.password_confirmation}
                                        className="mt-2"
                                    />
                                </div>

                                <div className="mt-6 flex items-center justify-between">
                                    <Link
                                        href={route('login')}
                                        className="rounded-md text-sm text-white/50 underline hover:text-signal focus:outline-none focus:ring-2 focus:ring-signal focus:ring-offset-2 focus:ring-offset-black"
                                    >
                                        Sudah punya akun?
                                    </Link>

                                    <PrimaryButton
                                        className="rounded-md bg-signal px-6 py-3 text-sm font-semibold hover:bg-signal-dark focus:ring-signal focus:ring-offset-black"
                                        disabled={processing}
                                    >
                                        Daftar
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
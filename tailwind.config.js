import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                // Display: berkarakter teknis/industrial untuk judul & angka besar
                display: ['"Space Grotesk"', ...defaultTheme.fontFamily.sans],
                // Body: netral & mudah dibaca untuk teks panjang
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
                // Utility: untuk SKU, harga, spesifikasi teknis (terasa seperti label alat)
                mono: ['"JetBrains Mono"', ...defaultTheme.fontFamily.mono],
            },
            colors: {
                // Godong Teknik brand tokens
                ink: '#1C1F1D',       // teks utama, header gelap
                steel: {
                    DEFAULT: '#3B4A54', // sidebar admin/owner, elemen struktural
                    dark: '#262F35',
                    light: '#5C6C77',
                },
                signal: {
                    DEFAULT: '#E8600A', // aksen utama / CTA - oranye safety
                    dark: '#C24E06',
                    light: '#FF8A3D',
                },
                godong: {
                    DEFAULT: '#4C7A3D', // hijau daun - identitas nama "Godong" (daun)
                    dark: '#3A5E2E',
                    light: '#6B9C5A',
                },
                canvas: '#F7F5F0',    // background utama, hangat tapi netral
            },
            backgroundImage: {
                // aksen garis hazard tipis, terinspirasi label peringatan kuning di toko
                'hazard-stripe':
                    'repeating-linear-gradient(135deg, #E8600A 0px, #E8600A 10px, #1C1F1D 10px, #1C1F1D 20px)',
            },
        },
    },

    plugins: [forms],
};

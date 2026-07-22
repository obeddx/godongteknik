<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\LandingSection;
use App\Models\Product;
use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('User/Home', [
            'banners' => Banner::activeNow()->where('placement', 'homepage_hero')->orderBy('sort_order')->get(),
            'sections' => LandingSection::where('is_active', true)->orderBy('sort_order')->get(),
            'featuredProducts' => Product::with(['primaryImage', 'brand'])
                ->where('is_active', true)
                ->where('is_featured', true)
                ->latest()
                ->take(8)
                ->get(),
            'testimonials' => Testimonial::where('is_featured', true)->orderBy('sort_order')->take(6)->get(),
        ]);
    }
}

<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Middleware untuk membedakan area backoffice (admin/owner/staff)
 * dari area customer/publik. Dipakai sebagai gate awal sebelum
 * middleware role spesifik lain diterapkan per-route.
 */
class EnsureUserIsBackoffice
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (! $user || ! $user->isBackofficeUser()) {
            abort(403, 'Halaman ini khusus untuk staf Godong Teknik.');
        }

        return $next($request);
    }
}

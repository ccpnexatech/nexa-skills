<?php

declare(strict_types=1);

namespace App\Appointment\Infrastructure\Http;

use Illuminate\Support\Facades\Route;

final class AppointmentRoute
{
    public static function register(): void
    {
        Route::get('/appointments', [AppointmentController::class, 'index']);
        Route::post('/appointments', [AppointmentController::class, 'store']);
    }
}

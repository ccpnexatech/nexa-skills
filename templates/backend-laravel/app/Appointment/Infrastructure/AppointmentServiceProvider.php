<?php

declare(strict_types=1);

namespace App\Appointment\Infrastructure;

use App\Appointment\Domain\Repository\AppointmentRepository;
use App\Appointment\Infrastructure\Repository\AppointmentRepositoryDatabase;
use Illuminate\Support\ServiceProvider;

final class AppointmentServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(AppointmentRepository::class, AppointmentRepositoryDatabase::class);
    }
}

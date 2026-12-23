<?php

declare(strict_types=1);

namespace App\Providers;

use App\Shared\Domain\Clock;
use App\Shared\Infrastructure\SystemClock;
use Illuminate\Support\ServiceProvider;

final class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(Clock::class, SystemClock::class);
    }
}

<?php

declare(strict_types=1);

namespace App\Appointment\Domain\UseCases\ScheduleAppointment;

use DateTimeImmutable;

final readonly class InputData
{
    public function __construct(
        public string $customerName,
        public DateTimeImmutable $startsAt,
    ) {}
}

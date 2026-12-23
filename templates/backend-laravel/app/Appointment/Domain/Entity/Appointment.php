<?php

declare(strict_types=1);

namespace App\Appointment\Domain\Entity;

use App\Appointment\Domain\Exception\AppointmentInThePast;
use DateTimeImmutable;

final readonly class Appointment
{
    private function __construct(
        public string $id,
        public string $customerName,
        public DateTimeImmutable $startsAt,
    ) {}

    public static function schedule(
        string $id,
        string $customerName,
        DateTimeImmutable $startsAt,
        DateTimeImmutable $now,
    ): self {
        if ($startsAt <= $now) {
            throw new AppointmentInThePast;
        }

        return new self($id, $customerName, $startsAt);
    }

    /** Rebuilds a stored appointment, which may already be in the past. */
    public static function restore(string $id, string $customerName, DateTimeImmutable $startsAt): self
    {
        return new self($id, $customerName, $startsAt);
    }
}

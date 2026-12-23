<?php

declare(strict_types=1);

namespace App\Appointment\Infrastructure\Repository;

use App\Appointment\Domain\Entity\Appointment;
use App\Appointment\Domain\Exception\SlotAlreadyTaken;
use App\Appointment\Domain\Repository\AppointmentRepository;

final class AppointmentRepositoryMemory implements AppointmentRepository
{
    /** @var array<int, Appointment> keyed by start timestamp */
    private array $appointments = [];

    private int $sequence = 0;

    public function nextId(): string
    {
        return 'appointment-'.++$this->sequence;
    }

    public function add(Appointment $appointment): void
    {
        $slot = $appointment->startsAt->getTimestamp();

        if (isset($this->appointments[$slot])) {
            throw new SlotAlreadyTaken;
        }

        $this->appointments[$slot] = $appointment;
    }

    public function all(): array
    {
        ksort($this->appointments);

        return array_values($this->appointments);
    }
}

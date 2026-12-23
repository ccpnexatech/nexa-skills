<?php

declare(strict_types=1);

namespace App\Appointment\Domain\Repository;

use App\Appointment\Domain\Entity\Appointment;
use App\Appointment\Domain\Exception\SlotAlreadyTaken;

interface AppointmentRepository
{
    public function nextId(): string;

    /** @throws SlotAlreadyTaken when another appointment holds the same start time */
    public function add(Appointment $appointment): void;

    /** @return list<Appointment> ordered by start time */
    public function all(): array;
}

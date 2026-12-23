<?php

declare(strict_types=1);

namespace App\Appointment\Domain\UseCases\ListAppointments;

use App\Appointment\Domain\Entity\Appointment;
use App\Appointment\Domain\Repository\AppointmentRepository;

final readonly class ListAppointments
{
    public function __construct(private AppointmentRepository $appointments) {}

    /** @return list<Appointment> */
    public function execute(): array
    {
        return $this->appointments->all();
    }
}

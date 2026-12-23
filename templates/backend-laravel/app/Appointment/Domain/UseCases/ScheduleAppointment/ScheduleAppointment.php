<?php

declare(strict_types=1);

namespace App\Appointment\Domain\UseCases\ScheduleAppointment;

use App\Appointment\Domain\Entity\Appointment;
use App\Appointment\Domain\Repository\AppointmentRepository;
use App\Shared\Domain\Clock;

final readonly class ScheduleAppointment
{
    public function __construct(
        private AppointmentRepository $appointments,
        private Clock $clock,
    ) {}

    public function execute(InputData $input): Appointment
    {
        $appointment = Appointment::schedule(
            $this->appointments->nextId(),
            $input->customerName,
            $input->startsAt,
            $this->clock->now(),
        );

        $this->appointments->add($appointment);

        return $appointment;
    }
}

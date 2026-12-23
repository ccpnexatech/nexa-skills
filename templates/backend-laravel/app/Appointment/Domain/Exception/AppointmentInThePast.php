<?php

declare(strict_types=1);

namespace App\Appointment\Domain\Exception;

use App\Shared\Domain\DomainException;

final class AppointmentInThePast extends DomainException
{
    public function __construct()
    {
        parent::__construct('Appointments must start in the future.');
    }

    public function errorCode(): string
    {
        return 'APPOINTMENT_IN_THE_PAST';
    }
}

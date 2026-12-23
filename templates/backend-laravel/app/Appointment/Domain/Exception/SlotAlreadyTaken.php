<?php

declare(strict_types=1);

namespace App\Appointment\Domain\Exception;

use App\Shared\Domain\DomainException;

final class SlotAlreadyTaken extends DomainException
{
    public function __construct()
    {
        parent::__construct('This time slot is already taken.');
    }

    public function errorCode(): string
    {
        return 'SLOT_ALREADY_TAKEN';
    }

    public function httpStatus(): int
    {
        return 409;
    }
}

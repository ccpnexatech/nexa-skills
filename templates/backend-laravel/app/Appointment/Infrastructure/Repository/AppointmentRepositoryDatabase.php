<?php

declare(strict_types=1);

namespace App\Appointment\Infrastructure\Repository;

use App\Appointment\Domain\Entity\Appointment;
use App\Appointment\Domain\Exception\SlotAlreadyTaken;
use App\Appointment\Domain\Repository\AppointmentRepository;
use App\Appointment\Infrastructure\Models\AppointmentModel;
use DateTimeImmutable;
use DateTimeZone;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Str;

final class AppointmentRepositoryDatabase implements AppointmentRepository
{
    public function nextId(): string
    {
        return (string) Str::uuid7();
    }

    public function add(Appointment $appointment): void
    {
        // The unique index decides, so two simultaneous requests cannot both win.
        try {
            AppointmentModel::query()->create([
                'id' => $appointment->id,
                'customer_name' => $appointment->customerName,
                'starts_at' => $appointment->startsAt->setTimezone(new DateTimeZone('UTC'))->format('Y-m-d H:i:s'),
            ]);
        } catch (UniqueConstraintViolationException) {
            throw new SlotAlreadyTaken;
        }
    }

    public function all(): array
    {
        return array_values(
            AppointmentModel::query()
                ->orderBy('starts_at')
                ->get()
                ->map(static fn (AppointmentModel $row): Appointment => Appointment::restore(
                    $row->id,
                    $row->customer_name,
                    new DateTimeImmutable($row->starts_at, new DateTimeZone('UTC')),
                ))
                ->all(),
        );
    }
}

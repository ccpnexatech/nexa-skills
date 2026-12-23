<?php

declare(strict_types=1);

namespace Tests\Integration\Appointment;

use App\Appointment\Domain\Entity\Appointment;
use App\Appointment\Domain\Exception\SlotAlreadyTaken;
use App\Appointment\Infrastructure\Repository\AppointmentRepositoryDatabase;
use DateTimeImmutable;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

final class AppointmentRepositoryDatabaseTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_returns_appointments_in_chronological_order(): void
    {
        $this->add('2030-01-12T10:00:00Z');
        $this->add('2030-01-11T10:00:00-03:00');

        $stored = array_map(
            static fn (Appointment $appointment): string => $appointment->startsAt->format(DATE_ATOM),
            (new AppointmentRepositoryDatabase)->all(),
        );

        self::assertSame(['2030-01-11T13:00:00+00:00', '2030-01-12T10:00:00+00:00'], $stored);
    }

    public function test_the_database_refuses_a_duplicated_slot(): void
    {
        $this->add('2030-01-11T12:00:00Z');

        $this->expectException(SlotAlreadyTaken::class);

        $this->add('2030-01-11T09:00:00-03:00');
    }

    private function add(string $startsAt): void
    {
        $repository = new AppointmentRepositoryDatabase;
        $repository->add(Appointment::restore($repository->nextId(), 'Ana', new DateTimeImmutable($startsAt)));
    }
}

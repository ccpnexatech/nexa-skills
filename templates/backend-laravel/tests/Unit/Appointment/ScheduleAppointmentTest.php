<?php

declare(strict_types=1);

namespace Tests\Unit\Appointment;

use App\Appointment\Domain\Entity\Appointment;
use App\Appointment\Domain\Exception\AppointmentInThePast;
use App\Appointment\Domain\Exception\SlotAlreadyTaken;
use App\Appointment\Domain\UseCases\ScheduleAppointment\InputData;
use App\Appointment\Domain\UseCases\ScheduleAppointment\ScheduleAppointment;
use App\Appointment\Infrastructure\Repository\AppointmentRepositoryMemory;
use App\Shared\Domain\Clock;
use DateTimeImmutable;
use PHPUnit\Framework\TestCase;

final class ScheduleAppointmentTest extends TestCase
{
    private AppointmentRepositoryMemory $appointments;

    private ScheduleAppointment $scheduleAppointment;

    protected function setUp(): void
    {
        $clock = new class implements Clock
        {
            public function now(): DateTimeImmutable
            {
                return new DateTimeImmutable('2030-01-10T12:00:00Z');
            }
        };
        $this->appointments = new AppointmentRepositoryMemory;
        $this->scheduleAppointment = new ScheduleAppointment($this->appointments, $clock);
    }

    public function test_it_schedules_a_future_appointment(): void
    {
        $appointment = $this->schedule('2030-01-10T12:00:01Z');

        self::assertSame('Ana', $appointment->customerName);
        self::assertEquals([$appointment], $this->appointments->all());
    }

    public function test_it_rejects_the_current_instant(): void
    {
        $this->expectException(AppointmentInThePast::class);

        $this->schedule('2030-01-10T12:00:00Z');
    }

    public function test_it_rejects_the_same_slot_written_in_another_timezone(): void
    {
        $this->schedule('2030-01-11T12:00:00Z');

        $this->expectException(SlotAlreadyTaken::class);

        $this->schedule('2030-01-11T09:00:00-03:00');
    }

    private function schedule(string $startsAt): Appointment
    {
        return $this->scheduleAppointment->execute(new InputData('Ana', new DateTimeImmutable($startsAt)));
    }
}

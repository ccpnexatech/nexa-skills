<?php

declare(strict_types=1);

namespace App\Appointment\Infrastructure\Http;

use App\Appointment\Domain\Entity\Appointment;
use App\Appointment\Domain\UseCases\ListAppointments\ListAppointments;
use App\Appointment\Domain\UseCases\ScheduleAppointment\ScheduleAppointment;
use DateTimeZone;
use Illuminate\Http\JsonResponse;

final class AppointmentController
{
    public function index(ListAppointments $listAppointments): JsonResponse
    {
        return new JsonResponse(['data' => array_map($this->present(...), $listAppointments->execute())]);
    }

    public function store(ScheduleAppointmentRequest $request, ScheduleAppointment $scheduleAppointment): JsonResponse
    {
        $appointment = $scheduleAppointment->execute($request->toInput());

        return new JsonResponse(['data' => $this->present($appointment)], 201);
    }

    /** @return array{id: string, customerName: string, startsAt: string} */
    private function present(Appointment $appointment): array
    {
        return [
            'id' => $appointment->id,
            'customerName' => $appointment->customerName,
            'startsAt' => $appointment->startsAt->setTimezone(new DateTimeZone('UTC'))->format('Y-m-d\TH:i:s\Z'),
        ];
    }
}

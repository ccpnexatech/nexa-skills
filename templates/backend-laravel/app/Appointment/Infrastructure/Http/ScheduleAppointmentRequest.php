<?php

declare(strict_types=1);

namespace App\Appointment\Infrastructure\Http;

use App\Appointment\Domain\UseCases\ScheduleAppointment\InputData;
use DateTimeImmutable;
use Illuminate\Foundation\Http\FormRequest;

final class ScheduleAppointmentRequest extends FormRequest
{
    /** @return array<string, list<string>> */
    public function rules(): array
    {
        return [
            'customerName' => ['required', 'string', 'max:120'],
            'startsAt' => ['required', 'string', 'date_format:Y-m-d\TH:i:sP,Y-m-d\TH:i:sp,Y-m-d\TH:i:s.vP,Y-m-d\TH:i:s.vp'],
        ];
    }

    public function toInput(): InputData
    {
        return new InputData(
            $this->string('customerName')->trim()->toString(),
            new DateTimeImmutable($this->string('startsAt')->toString()),
        );
    }
}

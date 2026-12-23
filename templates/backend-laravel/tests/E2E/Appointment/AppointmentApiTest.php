<?php

declare(strict_types=1);

namespace Tests\E2E\Appointment;

use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\TestWith;
use Tests\TestCase;

final class AppointmentApiTest extends TestCase
{
    use RefreshDatabase;

    #[TestWith(['2999-01-10T09:00:00-03:00'])]
    #[TestWith(['2999-01-10T12:00:00.000Z'])]
    public function test_it_creates_and_lists_an_appointment(string $startsAt): void
    {
        $this->postJson('/api/v1/appointments', ['customerName' => ' Ana ', 'startsAt' => $startsAt])
            ->assertCreated()
            ->assertJsonPath('data.customerName', 'Ana')
            ->assertJsonPath('data.startsAt', '2999-01-10T12:00:00Z');

        $this->getJson('/api/v1/appointments')->assertOk()->assertJsonCount(1, 'data');
    }

    public function test_it_reports_invalid_fields(): void
    {
        $this->postJson('/api/v1/appointments', ['startsAt' => 'tomorrow'])
            ->assertUnprocessable()
            ->assertJsonPath('error.code', 'VALIDATION_FAILED')
            ->assertJsonStructure(['error' => ['fields' => ['customerName', 'startsAt']]]);
    }

    public function test_it_reports_broken_business_rules(): void
    {
        $slot = ['customerName' => 'Ana', 'startsAt' => '2999-01-10T12:00:00Z'];
        $this->postJson('/api/v1/appointments', $slot)->assertCreated();

        $this->postJson('/api/v1/appointments', $slot)
            ->assertConflict()
            ->assertJsonPath('error.code', 'SLOT_ALREADY_TAKEN');
        $this->postJson('/api/v1/appointments', [...$slot, 'startsAt' => '2000-01-10T12:00:00Z'])
            ->assertUnprocessable()
            ->assertJsonPath('error.code', 'APPOINTMENT_IN_THE_PAST');
    }

    #[TestWith(['es-MX', 'es', 'Ese horario ya pasó. Elige uno en el futuro.'])]
    #[TestWith(['en', 'en', 'That time has passed. Choose one in the future.'])]
    #[TestWith(['ja', 'pt-BR', 'Esse horário já passou. Escolha um no futuro.'])]
    public function test_it_answers_in_the_language_of_the_client(string $asked, string $language, string $message): void
    {
        $this->withHeader('Accept-Language', $asked)
            ->postJson('/api/v1/appointments', ['customerName' => 'Ana', 'startsAt' => '2000-01-10T12:00:00Z'])
            ->assertUnprocessable()
            ->assertHeader('Content-Language', $language)
            ->assertJsonPath('error', ['code' => 'APPOINTMENT_IN_THE_PAST', 'message' => $message]);
    }

    public function test_it_keeps_the_same_shape_for_an_unknown_address(): void
    {
        $this->withHeader('Accept-Language', 'pt-BR')
            ->getJson('/api/v1/nothing')
            ->assertNotFound()
            ->assertJsonPath('error', ['code' => 'NOT_FOUND', 'message' => 'Não encontramos o que você pediu.']);
    }
}

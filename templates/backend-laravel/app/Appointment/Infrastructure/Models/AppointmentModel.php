<?php

declare(strict_types=1);

namespace App\Appointment\Infrastructure\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * @property string $id
 * @property string $customer_name
 * @property string $starts_at UTC, stored as Y-m-d H:i:s
 */
final class AppointmentModel extends Model
{
    protected $table = 'appointments';

    protected $keyType = 'string';

    public $incrementing = false;

    protected $fillable = ['id', 'customer_name', 'starts_at'];
}

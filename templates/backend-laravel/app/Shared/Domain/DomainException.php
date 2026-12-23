<?php

declare(strict_types=1);

namespace App\Shared\Domain;

use RuntimeException;

/** Business rule broken by the request. Rendered as JSON in bootstrap/app.php. */
abstract class DomainException extends RuntimeException
{
    abstract public function errorCode(): string;

    public function httpStatus(): int
    {
        return 422;
    }
}

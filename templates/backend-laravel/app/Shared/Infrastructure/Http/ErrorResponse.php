<?php

declare(strict_types=1);

namespace App\Shared\Infrastructure\Http;

use Illuminate\Http\JsonResponse;

/** Every failure leaves with the same shape: a stable code and a sentence for the person. */
final class ErrorResponse
{
    /** @param  array<string, mixed>|null  $fields */
    public static function make(string $code, int $status, ?array $fields = null): JsonResponse
    {
        $key = "error.{$code}";
        $message = trans()->has($key) ? __($key) : __('error.UNKNOWN');
        $error = ['code' => $code, 'message' => $message];

        return new JsonResponse(['error' => $fields === null ? $error : [...$error, 'fields' => $fields]], $status);
    }
}

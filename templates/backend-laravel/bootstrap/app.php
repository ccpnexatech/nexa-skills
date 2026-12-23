<?php

use App\Shared\Domain\DomainException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        apiPrefix: 'api/v1',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        //
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api', 'api/*') || $request->expectsJson(),
        );
        $exceptions->dontReport(DomainException::class);
        $exceptions->render(fn (DomainException $exception) => new JsonResponse([
            'error' => ['code' => $exception->errorCode(), 'message' => $exception->getMessage()],
        ], $exception->httpStatus()));
        $exceptions->render(fn (ValidationException $exception) => new JsonResponse([
            'error' => [
                'code' => 'VALIDATION_FAILED',
                'message' => 'The request is invalid.',
                'fields' => $exception->errors(),
            ],
        ], 422));
    })->create();

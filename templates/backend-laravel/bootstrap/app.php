<?php

use App\Shared\Domain\DomainException;
use App\Shared\Infrastructure\Http\ChooseLanguage;
use App\Shared\Infrastructure\Http\ErrorResponse;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        apiPrefix: 'api/v1',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->prepend(ChooseLanguage::class);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api', 'api/*') || $request->expectsJson(),
        );
        $exceptions->dontReport(DomainException::class);
        $exceptions->render(fn (DomainException $exception) => ErrorResponse::make(
            $exception->errorCode(),
            $exception->httpStatus(),
        ));
        $exceptions->render(fn (ValidationException $exception) => ErrorResponse::make(
            'VALIDATION_FAILED',
            422,
            $exception->errors(),
        ));
        $exceptions->render(fn (HttpExceptionInterface $exception) => $exception->getStatusCode() < 500
            ? ErrorResponse::make(
                $exception->getStatusCode() === 404 ? 'NOT_FOUND' : 'BAD_REQUEST',
                $exception->getStatusCode(),
            )
            : ErrorResponse::make('INTERNAL_ERROR', $exception->getStatusCode()));
        // With APP_DEBUG the details stay visible. Without it, only the log has them.
        $exceptions->render(fn (Throwable $exception) => config('app.debug')
            ? null
            : ErrorResponse::make('INTERNAL_ERROR', 500));
    })->create();

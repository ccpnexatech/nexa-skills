<?php

declare(strict_types=1);

namespace App\Shared\Infrastructure\Http;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Symfony\Component\HttpFoundation\Response;

/** Answers in the language of the Accept-Language header. The sentences are in lang/. */
final class ChooseLanguage
{
    private const array LOCALES = ['pt_BR', 'en', 'es'];

    /** @param  Closure(Request): Response  $next */
    public function handle(Request $request, Closure $next): Response
    {
        $locale = $this->pick($request);
        App::setLocale($locale);

        $response = $next($request);
        $response->headers->set('Content-Language', str_replace('_', '-', $locale));
        $response->setVary('Accept-Language', false);

        return $response;
    }

    private function pick(Request $request): string
    {
        foreach ($request->getLanguages() as $wanted) {
            foreach (self::LOCALES as $locale) {
                if (substr($wanted, 0, 2) === substr($locale, 0, 2)) {
                    return $locale;
                }
            }
        }

        return self::LOCALES[0];
    }
}

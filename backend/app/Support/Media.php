<?php

namespace App\Support;

use Illuminate\Support\Facades\Storage;

class Media
{
    /** Public URL for a file stored on the "public" disk (or an absolute URL as-is). */
    public static function url(?string $path): ?string
    {
        if (! $path) {
            return null;
        }
        if (preg_match('#^(https?:)?//#', $path)) {
            return $path;
        }

        return Storage::disk('public')->url($path);
    }

    /** Multiline text -> array of non-empty lines (headings are revealed line by line). */
    public static function lines(?string $text): array
    {
        return array_values(array_filter(array_map('trim', preg_split('/\R/', (string) $text)), fn ($l) => $l !== ''));
    }
}

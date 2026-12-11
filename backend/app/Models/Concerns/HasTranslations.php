<?php

namespace App\Models\Concerns;

/**
 * English is stored in the regular columns; other languages in the `translations` JSON column.
 * tr('title', 'ka') returns the Georgian text, or the English one when it is empty.
 */
trait HasTranslations
{
    public function initializeHasTranslations(): void
    {
        $this->mergeCasts(['translations' => 'array']);
    }

    public function tr(string $field, string $locale): ?string
    {
        if ($locale !== 'en') {
            $value = $this->translations[$locale][$field] ?? null;
            if (is_string($value) && trim($value) !== '') {
                return $value;
            }
        }

        return $this->getAttribute($field);
    }
}

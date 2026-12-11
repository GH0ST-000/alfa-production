<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UiString extends Model
{
    protected $guarded = ['id'];

    /** key => text for a locale, falling back to English. */
    public static function map(string $locale): array
    {
        return static::query()->orderBy('sort_order')->get()
            ->mapWithKeys(fn (self $s) => [$s->key => ($locale !== 'en' && filled($s->{$locale} ?? null)) ? $s->{$locale} : $s->en])
            ->all();
    }
}

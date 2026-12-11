<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    use HasTranslations;

    protected $guarded = ['id'];

    protected $casts = ['opening_hours' => 'array'];

    public static function current(): self
    {
        return static::query()->firstOrCreate([]);
    }
}

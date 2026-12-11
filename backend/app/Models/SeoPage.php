<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Model;

class SeoPage extends Model
{
    use HasTranslations;

    public const KEYS = ['home' => 'Home', 'work' => 'Work', 'services' => 'Services', 'about' => 'About', 'contact' => 'Contact'];

    protected $guarded = ['id'];

    protected $casts = ['noindex' => 'boolean'];
}

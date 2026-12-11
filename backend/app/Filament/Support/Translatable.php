<?php

namespace App\Filament\Support;

use Closure;
use Filament\Forms\Components\Field;
use Filament\Schemas\Components\Tabs;
use Filament\Schemas\Components\Tabs\Tab;

/**
 * English / ქართული tabs for text fields.
 * $fields receives the state-path prefix ('' for English, 'translations.ka.' for Georgian)
 * and whether it is building the English tab, and returns the field components.
 */
class Translatable
{
    public const LANGUAGES = ['ka' => 'ქართული'];

    public static function tabs(Closure $fields, int $columns = 2): Tabs
    {
        $tabs = [
            Tab::make('English')->schema($fields('', true))->columns($columns),
        ];
        foreach (self::LANGUAGES as $code => $label) {
            $tabs[] = Tab::make($label)
                ->schema(array_map(
                    fn ($c) => $c instanceof Field ? $c->required(false)->hint('Empty → English is shown') : $c,
                    $fields("translations.{$code}.", false),
                ))
                ->columns($columns);
        }

        return Tabs::make('Language')->tabs($tabs)->columnSpanFull();
    }
}

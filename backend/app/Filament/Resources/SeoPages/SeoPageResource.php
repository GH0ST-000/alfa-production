<?php

namespace App\Filament\Resources\SeoPages;

use App\Filament\Resources\SeoPages\Pages\EditSeoPage;
use App\Filament\Resources\SeoPages\Pages\ListSeoPages;
use App\Filament\Support\Translatable;
use App\Models\SeoPage;
use BackedEnum;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Infolists\Components\TextEntry;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Get;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Support\HtmlString;

/** Search & sharing texts for each page of the site, per language. */
class SeoPageResource extends Resource
{
    protected static ?string $model = SeoPage::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedMagnifyingGlass;

    protected static ?string $navigationLabel = 'SEO';

    protected static ?string $modelLabel = 'page SEO';

    protected static ?string $pluralModelLabel = 'SEO';

    protected static ?int $navigationSort = 7;

    public const TITLE_MAX = 60;

    public const DESC_MAX = 160;

    public static function canCreate(): bool
    {
        return false; // one row per page of the site
    }

    public static function counter(int $max): \Closure
    {
        return function (?string $state) use ($max): HtmlString {
            $n = mb_strlen(trim((string) $state));
            $color = $n === 0 ? '#9ca3af' : ($n > $max ? '#dc2626' : ($n < $max * 0.5 ? '#d97706' : '#16a34a'));

            return new HtmlString("<span style=\"color:{$color}\">{$n} / {$max}</span>");
        };
    }

    /** Google-style result preview built from the fields of the current tab. */
    public static function preview(string $p): TextEntry
    {
        return TextEntry::make($p.'preview')
            ->label('Google preview')
            ->columnSpanFull()
            ->state(function (Get $get, ?SeoPage $record) use ($p): HtmlString {
                $title = trim((string) $get($p.'title')) ?: trim((string) $get('title'));
                $desc = trim((string) $get($p.'description')) ?: trim((string) $get('description'));
                $path = ['home' => '', 'work' => 'work', 'services' => 'services', 'about' => 'about', 'contact' => 'contact'][$record?->key] ?? '';
                $url = rtrim((string) config('app.site_url'), '/').($p ? '/ka' : '').($path ? '/'.$path : '');
                $cut = fn (string $s, int $n) => mb_strlen($s) > $n ? mb_substr($s, 0, $n - 1).'…' : $s;

                return new HtmlString(
                    '<div style="font-family:arial,sans-serif;max-width:600px;padding:14px 16px;border:1px solid #e5e7eb;border-radius:12px;background:#fff">'
                    .'<div style="font-size:12px;color:#4d5156;margin-bottom:4px">'.e($url).'</div>'
                    .'<div style="font-size:20px;line-height:1.3;color:#1a0dab;margin-bottom:4px">'.e($cut($title, 62)).'</div>'
                    .'<div style="font-size:14px;line-height:1.58;color:#4d5156">'.e($cut($desc, 162)).'</div></div>'
                );
            });
    }

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Search result')
                ->description('What Google shows for this page. Keep the title under 60 and the description under 160 characters.')
                ->columnSpanFull()
                ->schema([
                    Translatable::tabs(fn (string $p) => [
                        TextInput::make($p.'title')->label('Title')->required()->maxLength(120)
                            ->live(debounce: 400)->helperText(self::counter(self::TITLE_MAX)),
                        Textarea::make($p.'description')->label('Description')->rows(3)->required()->maxLength(320)
                            ->live(debounce: 400)->helperText(self::counter(self::DESC_MAX)),
                        self::preview($p),
                    ], columns: 1),
                ]),
            Section::make('Sharing & indexing')
                ->columns(2)
                ->columnSpanFull()
                ->schema([
                    FileUpload::make('og_image')->label('Share image')
                        ->image()->disk('public')->directory('seo')
                        ->helperText('1200×630 JPG/PNG. Empty → the default share image from Site settings.'),
                    Toggle::make('noindex')->label('Hide from search engines (noindex)')
                        ->helperText('Leave off unless the page should not appear in Google.')
                        ->inline(false),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        $len = fn (int $max) => fn (?string $state) => mb_strlen((string) $state) > $max ? 'danger' : 'gray';

        return $table
            ->defaultSort('sort_order')
            ->paginated(false)
            ->recordUrl(fn (SeoPage $record) => static::getUrl('edit', ['record' => $record]))
            ->columns([
                TextColumn::make('label')->label('Page')->weight('bold'),
                TextColumn::make('title')->wrap()->description(fn (SeoPage $r) => mb_strlen((string) $r->title).' / '.self::TITLE_MAX),
                TextColumn::make('description')->wrap()->limit(110)->color('gray')
                    ->description(fn (SeoPage $r) => mb_strlen((string) $r->description).' / '.self::DESC_MAX),
                IconColumn::make('ka')->label('ქართული')->boolean()
                    ->state(fn (SeoPage $r) => filled($r->translations['ka']['title'] ?? null) && filled($r->translations['ka']['description'] ?? null)),
                IconColumn::make('noindex')->label('Indexed')->boolean()
                    ->state(fn (SeoPage $r) => ! $r->noindex),
            ])
            ->recordActions([EditAction::make()]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListSeoPages::route('/'),
            'edit' => EditSeoPage::route('/{record}/edit'),
        ];
    }
}

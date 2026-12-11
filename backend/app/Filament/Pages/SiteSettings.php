<?php

namespace App\Filament\Pages;

use App\Filament\Support\Translatable;
use App\Models\SiteSetting;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\CheckboxList;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\TimePicker;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Schemas\Components\Actions;
use Filament\Schemas\Components\EmbeddedSchema;
use Filament\Schemas\Components\Form;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;

/** One form for every text and media block that isn't a list (hero, about, contact, footer). */
class SiteSettings extends Page
{
    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedCog6Tooth;

    protected static ?string $navigationLabel = 'Site settings';

    protected static ?string $title = 'Site settings';

    protected static ?string $slug = 'site-settings';

    protected static ?int $navigationSort = 1;

    public ?array $data = [];

    public function mount(): void
    {
        $this->form->fill(SiteSetting::current()->attributesToArray());
    }

    public function form(Schema $schema): Schema
    {
        $lines = 'One line per row — each row is revealed as its own line.';

        return $schema
            ->model(SiteSetting::current())
            ->statePath('data')
            ->components([
                Section::make('Hero')
                    ->description('Full-screen showreel at the top of the home page.')
                    ->columns(2)
                    ->schema([
                        FileUpload::make('hero_video')->label('Showreel video')
                            ->disk('public')->directory('site')
                            ->acceptedFileTypes(['video/mp4', 'video/webm'])
                            ->maxSize(204800)
                            ->helperText('MP4 or WebM, up to 200 MB. Plays muted until the visitor interacts.'),
                        FileUpload::make('hero_poster')->label('Poster image')
                            ->image()->disk('public')->directory('site')
                            ->helperText('Shown while the video loads.'),
                        Translatable::tabs(fn (string $p) => [
                            Textarea::make($p.'hero_title')->label('Title')->rows(2)->helperText($lines)->required(),
                            Textarea::make($p.'hero_subtitle')->label('Subtitle')->rows(2)->helperText($lines),
                            TextInput::make($p.'hero_foot_left')->label('Bottom line (left)'),
                            TextInput::make($p.'hero_foot_right')->label('Bottom line (right)'),
                        ]),
                    ]),
                Section::make('About')
                    ->schema([
                        FileUpload::make('about_image')->label('Image')->image()->disk('public')->directory('site'),
                        Translatable::tabs(fn (string $p) => [
                            Textarea::make($p.'about_title')->label('Title')->rows(2)->helperText($lines),
                            Textarea::make($p.'about_close')->label('Closing line')->rows(2)->helperText($lines),
                            Textarea::make($p.'about_text')->label('Text')->rows(3)->columnSpanFull(),
                        ]),
                    ]),
                Section::make('SEO & sharing')
                    ->description('Site-wide search and social settings. Per-page titles and descriptions are in the SEO section.')
                    ->columns(2)
                    ->collapsible()
                    ->schema([
                        Translatable::tabs(fn (string $p) => [
                            TextInput::make($p.'site_name')->label('Brand name')
                                ->helperText('Used in share previews and structured data, e.g. “Studio Name”.'),
                        ], columns: 1),
                        FileUpload::make('og_image')->label('Default share image (English)')
                            ->image()->disk('public')->directory('seo')
                            ->helperText('1200×630. Shown when a link is shared on Facebook, LinkedIn, Messenger, X…'),
                        FileUpload::make('og_image_ka')->label('Default share image (ქართული)')
                            ->image()->disk('public')->directory('seo')
                            ->helperText('Empty → the English image.'),
                        TextInput::make('google_verification')->label('Google Search Console code')
                            ->helperText('Only the content="…" value of the HTML-tag verification.'),
                        TextInput::make('bing_verification')->label('Bing Webmaster code'),
                        TextInput::make('twitter_handle')->label('X / Twitter handle')->prefix('@'),
                        TextInput::make('address_street')->label('Street address')
                            ->helperText('Studio address for Google (local search). Leave empty if you don’t receive clients.'),
                        TextInput::make('address_city')->label('City'),
                        TextInput::make('address_country')->label('Country code')->maxLength(2)->placeholder('GE'),
                        TextInput::make('postal_code')->label('Postal code'),
                        Select::make('price_range')->label('Price level')
                            ->options(['$' => '$ — budget', '$$' => '$$ — mid-range', '$$$' => '$$$ — premium', '$$$$' => '$$$$ — luxury'])
                            ->helperText('Shown by Google for local businesses.'),
                        TextInput::make('latitude')->label('Latitude')->numeric()->placeholder('41.7151')
                            ->helperText('Right-click the studio in Google Maps → the first line is “latitude, longitude”.'),
                        TextInput::make('longitude')->label('Longitude')->numeric()->placeholder('44.8271'),
                        Repeater::make('opening_hours')->label('Opening hours')
                            ->schema([
                                CheckboxList::make('days')->label('Days')->required()->columns(7)->columnSpanFull()
                                    ->options(['Mo' => 'Mon', 'Tu' => 'Tue', 'We' => 'Wed', 'Th' => 'Thu', 'Fr' => 'Fri', 'Sa' => 'Sat', 'Su' => 'Sun']),
                                TimePicker::make('opens')->label('Opens')->seconds(false)->required(),
                                TimePicker::make('closes')->label('Closes')->seconds(false)->required(),
                            ])
                            ->columns(2)->defaultItems(0)->addActionLabel('Add hours')
                            ->helperText('Leave empty if clients only come by appointment.')
                            ->columnSpanFull(),
                    ]),
                Section::make('Contact & footer')
                    ->columns(2)
                    ->schema([
                        TextInput::make('contact_email')->label('Email')->email(),
                        TextInput::make('contact_phone')->label('Phone')->tel(),
                        Translatable::tabs(fn (string $p) => [
                            Textarea::make($p.'contact_title')->label('Contact title')->rows(2)->helperText($lines),
                            Textarea::make($p.'contact_intro')->label('Contact intro')->rows(2)->helperText($lines),
                            TextInput::make($p.'footer_tagline')->label('Footer tagline')->columnSpanFull(),
                        ]),
                    ]),
            ]);
    }

    public function content(Schema $schema): Schema
    {
        return $schema->components([
            Form::make([EmbeddedSchema::make('form')])
                ->id('form')
                ->livewireSubmitHandler('save')
                ->footer([
                    Actions::make([
                        Action::make('save')->label('Save changes')->submit('save')->keyBindings(['mod+s']),
                    ])->sticky()->key('form-actions'),
                ]),
        ]);
    }

    public function save(): void
    {
        SiteSetting::current()->update($this->form->getState());

        Notification::make()->success()->title('Saved — the site updates within 30 seconds.')->send();
    }
}

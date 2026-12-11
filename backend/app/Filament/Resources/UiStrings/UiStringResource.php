<?php

namespace App\Filament\Resources\UiStrings;

use App\Filament\Resources\UiStrings\Pages\ManageUiStrings;
use App\Models\UiString;
use BackedEnum;
use Filament\Actions\EditAction;
use Filament\Forms\Components\Textarea;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Grouping\Group;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;

/** Fixed interface text of the site (menu, buttons, form labels…) in every language. */
class UiStringResource extends Resource
{
    protected static ?string $model = UiString::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedLanguage;

    protected static ?string $navigationLabel = 'Interface text';

    protected static ?string $modelLabel = 'interface text';

    protected static ?string $pluralModelLabel = 'Interface text';

    protected static ?int $navigationSort = 6;

    public static function canCreate(): bool
    {
        return false; // keys are defined by the frontend
    }

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Textarea::make('en')->label('English')->required()->rows(2)->autosize(),
            Textarea::make('ka')->label('ქართული')->rows(2)->autosize()
                ->helperText('Empty → English is shown. Keep line breaks where the English has them.'),
        ])->columns(1);
    }

    public static function table(Table $table): Table
    {
        $show = fn (?string $state) => str_replace("\n", ' ⏎ ', (string) $state);

        return $table
            ->defaultSort('sort_order')
            ->defaultGroup(Group::make('group')->label('Section')->collapsible())
            ->paginated(false)
            ->recordAction('edit')
            ->columns([
                TextColumn::make('en')->label('English')->formatStateUsing($show)->searchable()->wrap()
                    ->description(fn (UiString $record) => $record->key),
                TextColumn::make('ka')->label('ქართული')->formatStateUsing($show)->searchable()->wrap()
                    ->placeholder('— not translated —'),
            ])
            ->filters([
                SelectFilter::make('missing')->label('Status')
                    ->options(['missing' => 'Not translated'])
                    ->query(fn (Builder $q, array $data) => ($data['value'] ?? null) === 'missing' ? $q->where(fn ($w) => $w->whereNull('ka')->orWhere('ka', '')) : $q),
            ])
            ->recordActions([EditAction::make()->modalWidth('2xl')]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManageUiStrings::route('/'),
        ];
    }
}

<?php

namespace App\Filament\Resources\WorkItems;

use App\Filament\Resources\WorkItems\Pages\CreateWorkItem;
use App\Filament\Resources\WorkItems\Pages\EditWorkItem;
use App\Filament\Resources\WorkItems\Pages\ListWorkItems;
use App\Filament\Support\Translatable;
use App\Models\WorkItem;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Components\ToggleButtons;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Get;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class WorkItemResource extends Resource
{
    protected static ?string $model = WorkItem::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedFilm;

    protected static ?string $navigationLabel = 'Work';

    protected static ?string $modelLabel = 'work item';

    protected static ?int $navigationSort = 2;

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make()->columns(2)->columnSpanFull()->schema([
                ToggleButtons::make('type')
                    ->options(['video' => 'Video', 'photo' => 'Photo'])
                    ->icons(['video' => Heroicon::OutlinedFilm, 'photo' => Heroicon::OutlinedPhoto])
                    ->default('video')->inline()->live()->required(),
                ToggleButtons::make('orientation')
                    ->label('Frame on the Work page')
                    ->options(['landscape' => 'Landscape 16:9', 'vertical' => 'Vertical 9:16'])
                    ->icons(['landscape' => Heroicon::OutlinedRectangleStack, 'vertical' => Heroicon::OutlinedDevicePhoneMobile])
                    ->default('landscape')->inline()
                    ->helperText('Vertical frames sit as narrow tiles in the video grid.')
                    ->visible(fn (Get $get) => $get('type') === 'video'),
                FileUpload::make('image')
                    ->label(fn (Get $get) => $get('type') === 'video' ? 'Poster image' : 'Photo')
                    ->image()->disk('public')->directory('work')->required(),
                FileUpload::make('video')
                    ->label('Video loop')
                    ->disk('public')->directory('work')
                    ->acceptedFileTypes(['video/mp4', 'video/webm'])
                    ->maxSize(102400)
                    ->helperText('A short, silent loop (a few seconds). MP4 or WebM.')
                    ->visible(fn (Get $get) => $get('type') === 'video')
                    ->required(fn (Get $get) => $get('type') === 'video'),
                Translatable::tabs(fn (string $p) => [
                    TextInput::make($p.'title')->label('Title')->required()->maxLength(120),
                    TextInput::make($p.'alt')->label('Alt text')->helperText('Describes the image for screen readers.')->maxLength(255),
                ]),
                Toggle::make('is_published')->label('Published')->default(true),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->reorderable('sort_order')
            ->defaultSort('sort_order')
            ->columns([
                ImageColumn::make('image')->disk('public')->label('')->imageHeight(48),
                TextColumn::make('title')->searchable(),
                TextColumn::make('type')->badge()->color(fn (string $state) => $state === 'video' ? 'primary' : 'gray'),
                TextColumn::make('orientation')->label('Frame')->color('gray')
                    ->formatStateUsing(fn (?string $state, WorkItem $record) => $record->type === 'video' ? ($state === 'vertical' ? '9:16' : '16:9') : '—'),
                ToggleColumn::make('is_published')->label('Published'),
                TextColumn::make('updated_at')->since()->label('Updated')->color('gray'),
            ])
            ->filters([
                SelectFilter::make('type')->options(['video' => 'Video', 'photo' => 'Photo']),
            ])
            ->recordActions([EditAction::make()])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListWorkItems::route('/'),
            'create' => CreateWorkItem::route('/create'),
            'edit' => EditWorkItem::route('/{record}/edit'),
        ];
    }
}

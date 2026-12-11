<?php

namespace App\Filament\Resources\Services;

use App\Filament\Resources\Services\Pages\CreateService;
use App\Filament\Resources\Services\Pages\EditService;
use App\Filament\Resources\Services\Pages\ListServices;
use App\Filament\Support\Translatable;
use App\Models\Service;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Table;

class ServiceResource extends Resource
{
    protected static ?string $model = Service::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedSparkles;

    protected static ?int $navigationSort = 3;

    public static function form(Schema $schema): Schema
    {
        $lines = 'One line per row — each row is revealed as its own line.';

        return $schema->components([
            Section::make('Image')->columns(2)->columnSpanFull()->schema([
                FileUpload::make('image')->image()->disk('public')->directory('services')->required(),
                Toggle::make('is_published')->label('Published')->default(true)->inline(false),
            ]),
            Section::make('Text')->columnSpanFull()->schema([
                Translatable::tabs(fn (string $p) => [
                    Textarea::make($p.'title')->label('Title')->rows(2)->required()->helperText($lines),
                    Textarea::make($p.'description')->label('Description')->rows(2)->required()->helperText($lines),
                    TextInput::make($p.'caption_title')->label('Caption title')->maxLength(255),
                    TextInput::make($p.'caption_text')->label('Caption text')->maxLength(255),
                    TextInput::make($p.'alt')->label('Alt text')->maxLength(255),
                ]),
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
                TextColumn::make('title')->formatStateUsing(fn (?string $state) => str_replace("\n", ' ', (string) $state))->searchable(),
                TextColumn::make('caption_title')->label('Caption')->color('gray'),
                ToggleColumn::make('is_published')->label('Published'),
            ])
            ->recordActions([EditAction::make()])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListServices::route('/'),
            'create' => CreateService::route('/create'),
            'edit' => EditService::route('/{record}/edit'),
        ];
    }
}

<?php

namespace App\Filament\Resources\Inquiries;

use App\Filament\Resources\Inquiries\Pages\ListInquiries;
use App\Filament\Resources\Inquiries\Pages\ViewInquiry;
use App\Models\Inquiry;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\ViewAction;
use Filament\Infolists\Components\TextEntry;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;

class InquiryResource extends Resource
{
    protected static ?string $model = Inquiry::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedInboxArrowDown;

    protected static ?string $navigationLabel = 'Inquiries';

    protected static ?int $navigationSort = 5;

    public static function getNavigationBadge(): ?string
    {
        $n = Inquiry::whereNull('read_at')->count();

        return $n ? (string) $n : null;
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function infolist(Schema $schema): Schema
    {
        return $schema->components([
            Section::make()->columns(2)->columnSpanFull()->schema([
                TextEntry::make('name'),
                TextEntry::make('email')->url(fn (Inquiry $r) => 'mailto:'.$r->email)->copyable(),
                TextEntry::make('created_at')->label('Received')->dateTime(),
                TextEntry::make('ip')->label('IP')->placeholder('—'),
                TextEntry::make('note')->label('Project note')->placeholder('No note')->columnSpanFull(),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                IconColumn::make('read_at')->label('')->boolean()
                    ->state(fn (Inquiry $r) => $r->read_at === null)
                    ->trueIcon(Heroicon::OutlinedEnvelope)->trueColor('primary')
                    ->falseIcon(Heroicon::OutlinedEnvelopeOpen)->falseColor('gray'),
                TextColumn::make('name')->searchable()->weight(fn (Inquiry $r) => $r->read_at ? null : 'bold'),
                TextColumn::make('email')->searchable()->copyable(),
                TextColumn::make('note')->limit(60)->color('gray')->placeholder('—'),
                TextColumn::make('created_at')->label('Received')->since()->sortable(),
            ])
            ->filters([
                TernaryFilter::make('unread')->label('Unread only')
                    ->queries(
                        true: fn (Builder $q) => $q->whereNull('read_at'),
                        false: fn (Builder $q) => $q->whereNotNull('read_at'),
                    ),
            ])
            ->recordActions([
                ViewAction::make(),
                Action::make('reply')->icon(Heroicon::OutlinedEnvelope)->color('gray')
                    ->url(fn (Inquiry $r) => 'mailto:'.$r->email, shouldOpenInNewTab: true),
                DeleteAction::make(),
            ])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListInquiries::route('/'),
            'view' => ViewInquiry::route('/{record}'),
        ];
    }
}

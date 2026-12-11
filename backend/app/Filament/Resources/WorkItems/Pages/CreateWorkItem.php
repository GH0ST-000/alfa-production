<?php

namespace App\Filament\Resources\WorkItems\Pages;

use App\Filament\Resources\WorkItems\WorkItemResource;
use App\Models\WorkItem;
use Filament\Resources\Pages\CreateRecord;

class CreateWorkItem extends CreateRecord
{
    protected static string $resource = WorkItemResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $data['sort_order'] = (int) WorkItem::max('sort_order') + 1;

        return $data;
    }

    protected function getRedirectUrl(): string
    {
        return static::getResource()::getUrl('index');
    }
}

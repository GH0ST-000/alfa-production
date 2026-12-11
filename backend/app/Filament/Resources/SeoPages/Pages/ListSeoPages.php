<?php

namespace App\Filament\Resources\SeoPages\Pages;

use App\Filament\Resources\SeoPages\SeoPageResource;
use Filament\Resources\Pages\ListRecords;

class ListSeoPages extends ListRecords
{
    protected static string $resource = SeoPageResource::class;

    public function getSubheading(): ?string
    {
        return 'Titles, descriptions and share images for each page. Site-wide settings (brand name, default share image, verification codes, address) are in Site settings → SEO & sharing.';
    }
}

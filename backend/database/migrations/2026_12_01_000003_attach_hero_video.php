<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

return new class extends Migration
{
    // One-off: link the showreel that was copied to storage/app/public/site/hero-new.mp4.
    public function up(): void
    {
        if (Storage::disk('public')->exists('site/hero-new.mp4')) {
            DB::table('site_settings')->whereNull('hero_video')->update(['hero_video' => 'site/hero-new.mp4']);
        }
    }

    public function down(): void
    {
        //
    }
};

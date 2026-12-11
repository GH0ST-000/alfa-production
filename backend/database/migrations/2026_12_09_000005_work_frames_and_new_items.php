<?php

use Database\Seeders\TranslationsSeeder;
use Database\Seeders\WorkItemsV2Seeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Frame shape of a video card on the Work page grid: landscape (16:9) or vertical (9:16).
        Schema::table('work_items', function (Blueprint $t) {
            $t->string('orientation', 10)->default('landscape')->after('type');
        });

        (new WorkItemsV2Seeder)->run();   // the new design's extra work items (never touches existing ones)
        (new TranslationsSeeder)->run();  // new interface text + Georgian titles
    }

    public function down(): void
    {
        Schema::table('work_items', fn (Blueprint $t) => $t->dropColumn('orientation'));
    }
};

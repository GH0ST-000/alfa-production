<?php

use Database\Seeders\TranslationsSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Non-English text lives in a JSON column: {"ka": {"title": "…", …}}. English stays in the normal columns.
        foreach (['site_settings', 'work_items', 'services'] as $table) {
            Schema::table($table, function (Blueprint $t) {
                $t->json('translations')->nullable();
            });
        }

        // Fixed interface text (menu, buttons, form labels…), editable per language.
        Schema::create('ui_strings', function (Blueprint $t) {
            $t->id();
            $t->string('key')->unique();
            $t->string('group')->index();
            $t->text('en');
            $t->text('ka')->nullable();
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        // Fill the interface strings and the Georgian drafts (never overwrites existing text).
        (new TranslationsSeeder)->run();
    }

    public function down(): void
    {
        Schema::dropIfExists('ui_strings');
        foreach (['site_settings', 'work_items', 'services'] as $table) {
            Schema::table($table, fn (Blueprint $t) => $t->dropColumn('translations'));
        }
    }
};

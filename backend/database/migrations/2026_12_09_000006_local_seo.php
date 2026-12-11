<?php

use Database\Seeders\TranslationsSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Local search (Google Maps / "near me"): opening hours, map position, price level.
        Schema::table('site_settings', function (Blueprint $t) {
            $t->json('opening_hours')->nullable();   // [{days: [Mo, Tu…], opens: "10:00", closes: "19:00"}]
            $t->decimal('latitude', 10, 7)->nullable();
            $t->decimal('longitude', 10, 7)->nullable();
            $t->string('price_range', 8)->nullable(); // $, $$, $$$
            $t->string('postal_code', 16)->nullable();
        });

        (new TranslationsSeeder)->run(); // Georgian alt texts + new interface text
    }

    public function down(): void
    {
        Schema::table('site_settings', fn (Blueprint $t) => $t->dropColumn(['opening_hours', 'latitude', 'longitude', 'price_range', 'postal_code']));
    }
};

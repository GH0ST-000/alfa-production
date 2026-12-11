<?php

use Database\Seeders\SeoSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('site_settings', function (Blueprint $t) {
            $t->string('site_name')->nullable();          // brand name in titles, Open Graph and structured data
            $t->string('og_image')->nullable();           // default share image (1200×630), English
            $t->string('og_image_ka')->nullable();        // default share image, Georgian
            $t->string('twitter_handle')->nullable();
            $t->string('google_verification')->nullable();
            $t->string('bing_verification')->nullable();
            $t->string('address_street')->nullable();
            $t->string('address_city')->nullable();
            $t->string('address_country', 2)->nullable();
        });

        // Title / description / share image for every page, per language.
        Schema::create('seo_pages', function (Blueprint $t) {
            $t->id();
            $t->string('key')->unique();                  // home, work, services, about, contact
            $t->string('label');
            $t->string('title')->nullable();
            $t->text('description')->nullable();
            $t->string('og_image')->nullable();
            $t->boolean('noindex')->default(false);
            $t->json('translations')->nullable();
            $t->unsignedInteger('sort_order')->default(0);
            $t->timestamps();
        });

        (new SeoSeeder)->run();
    }

    public function down(): void
    {
        Schema::dropIfExists('seo_pages');
        Schema::table('site_settings', fn (Blueprint $t) => $t->dropColumn([
            'site_name', 'og_image', 'og_image_ka', 'twitter_handle', 'google_verification', 'bing_verification',
            'address_street', 'address_city', 'address_country',
        ]));
    }
};

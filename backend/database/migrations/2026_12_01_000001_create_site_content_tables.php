<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // One row: the texts and media that appear across the site.
        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();
            $table->text('hero_title')->nullable();
            $table->text('hero_subtitle')->nullable();
            $table->string('hero_video')->nullable();
            $table->string('hero_poster')->nullable();
            $table->string('hero_foot_left')->nullable();
            $table->string('hero_foot_right')->nullable();
            $table->string('about_image')->nullable();
            $table->text('about_title')->nullable();
            $table->text('about_text')->nullable();
            $table->text('about_close')->nullable();
            $table->text('contact_title')->nullable();
            $table->text('contact_intro')->nullable();
            $table->string('footer_tagline')->nullable();
            $table->string('contact_email')->nullable();
            $table->string('contact_phone')->nullable();
            $table->timestamps();
        });

        Schema::create('work_items', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('type', 10)->default('photo'); // video | photo
            $table->string('image');                      // photo, or the poster frame for a video
            $table->string('video')->nullable();
            $table->string('alt')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });

        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->text('title');        // one line per row
            $table->text('description');  // one line per row
            $table->string('caption_title')->nullable();
            $table->string('caption_text')->nullable();
            $table->string('image');
            $table->string('alt')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });

        Schema::create('social_links', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('url');
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->text('note')->nullable();
            $table->string('ip', 45)->nullable();
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inquiries');
        Schema::dropIfExists('social_links');
        Schema::dropIfExists('services');
        Schema::dropIfExists('work_items');
        Schema::dropIfExists('site_settings');
    }
};

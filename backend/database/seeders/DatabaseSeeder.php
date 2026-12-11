<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Filament admin login: set ADMIN_EMAIL / ADMIN_PASSWORD in .env before seeding.
        User::updateOrCreate(
            ['email' => env('ADMIN_EMAIL', 'admin@studio.test')],
            ['name' => 'Admin', 'password' => bcrypt(env('ADMIN_PASSWORD', 'change-me-now'))],
        );

        $this->call([SiteContentSeeder::class, TranslationsSeeder::class, SeoSeeder::class]);
    }
}

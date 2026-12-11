<?php

namespace Database\Seeders;

use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\SocialLink;
use App\Models\WorkItem;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

/** Fills the CMS with the prototype's content and media (database/seeders/media). */
class SiteContentSeeder extends Seeder
{
    public function run(): void
    {
        $put = function (string $file, string $dir): ?string {
            $src = database_path('seeders/media/'.$file);
            if (! File::exists($src)) {
                return null;
            }
            $path = $dir.'/'.$file;
            Storage::disk('public')->put($path, File::get($src));

            return $path;
        };

        SiteSetting::query()->delete();
        SiteSetting::create([
            'hero_title' => "Stories\nin motion.",
            'hero_subtitle' => "Photography & film.\nMade to move you.",
            'hero_video' => $put('hero-new.mp4', 'site'),
            'hero_poster' => $put('hero-new-poster.jpg', 'site'),
            'hero_foot_left' => 'INDEPENDENT PHOTOGRAPHY & FILM',
            'hero_foot_right' => 'A DIFFERENT WAY OF SEEING',
            'about_image' => $put('bts.jpg', 'site'),
            'about_title' => "Curious minds.\nA shared vision.",
            'about_text' => 'We’re an independent creative studio working across photography and film. We bring a thoughtful eye and a hands-on approach to every story we tell.',
            'about_close' => "From a small spark to the big picture,\nwe make things worth looking at.",
            'contact_title' => "Something\nin mind?",
            'contact_intro' => "Tell us what you’re imagining.\nLet’s make it happen.",
            'footer_tagline' => 'A different way of seeing.',
            'contact_email' => 'hello@yourstudio.com',
            'contact_phone' => '+995 500 00 00 00',
        ]);

        WorkItem::query()->delete();
        (new WorkItemsV2Seeder)->run();

        Service::query()->delete();
        $services = [
            ["Photo\nproduction", "Still images.\nLasting impressions.", 'portrait-tall', 'Fashion portrait in a blue dress', 'Every frame, considered.', 'Photography from first idea to final image.'],
            ["Post-\nproduction", "The final cut.\nThe right feeling.", 'edit', 'Editor color grading footage at a workstation', 'Cut. Color. Finish.', 'Editing and color that bring every story together.'],
            ["Commercial\nproduction", "Your brand.\nA new perspective.", 'glass', 'Product still life with orange glass and chrome sphere', 'Made to make an impact.', 'Campaigns and product films with a distinct point of view.'],
            ["Film\nproduction", "Real stories.\nMoving pictures.", 'cliff', 'Cliffs above the ocean at sunset', 'Stories in motion.', 'From the first idea to the final frame.'],
        ];
        foreach ($services as $i => [$title, $desc, $file, $alt, $ct, $cd]) {
            Service::create([
                'title' => $title,
                'description' => $desc,
                'image' => $put($file.'.jpg', 'services'),
                'alt' => $alt,
                'caption_title' => $ct,
                'caption_text' => $cd,
                'sort_order' => $i + 1,
            ]);
        }

        SocialLink::query()->delete();
        foreach (['Instagram', 'YouTube', 'LinkedIn'] as $i => $name) {
            SocialLink::create(['name' => $name, 'url' => '/contact', 'sort_order' => $i + 1]);
        }
    }
}

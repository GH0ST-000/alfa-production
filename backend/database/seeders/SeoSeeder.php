<?php

namespace Database\Seeders;

use App\Models\SeoPage;
use App\Models\SiteSetting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

/** Default SEO texts (EN + KA) and share images. Safe to re-run: never overwrites filled fields. */
class SeoSeeder extends Seeder
{
    /** key => [en title, en description, ka title, ka description] */
    private const PAGES = [
        'home' => [
            'Photo / Film Production — Independent Photo & Film Studio',
            'Independent photo & film studio: campaign films, commercial and portrait photography, editing and colour grading — from the first idea to the final frame.',
            'ფოტო და ვიდეო პროდაქშენი — დამოუკიდებელი სტუდია',
            'დამოუკიდებელი ფოტო და ვიდეო სტუდია: სარეკლამო ფილმები, კომერციული და პორტრეტული ფოტოგრაფია, მონტაჟი და ფერის კორექცია — იდეიდან ბოლო კადრამდე.',
        ],
        'work' => [
            'Selected Work — Photography & Film',
            'Campaign films, movement studies, portraits, architecture and still life — a selection of recent photography and film projects from the studio.',
            'ნამუშევრები — ფოტო და ვიდეო',
            'სარეკლამო ფილმები, მოძრაობის ეტიუდები, პორტრეტები, არქიტექტურა და ნატურმორტი — სტუდიის ბოლოდროინდელი ფოტო და ვიდეო პროექტები.',
        ],
        'services' => [
            'Services — Photo, Film, Commercial & Post-production',
            'Photo production, film production, commercial campaigns and post-production (editing and colour grading). Four disciplines, one shared vision.',
            'სერვისები — ფოტო, ვიდეო, კომერციული და პოსტ-პროდაქშენი',
            'ფოტო პროდაქშენი, კინო პროდაქშენი, სარეკლამო კამპანიები და პოსტ-პროდაქშენი (მონტაჟი და ფერის კორექცია). ოთხი მიმართულება, ერთი ხედვა.',
        ],
        'about' => [
            'About the Studio — Photo / Film Production',
            'An independent creative studio working across photography and film, bringing a thoughtful eye and a hands-on approach to every story we tell.',
            'სტუდიის შესახებ — ფოტო და ვიდეო პროდაქშენი',
            'დამოუკიდებელი შემოქმედებითი სტუდია, რომელიც ფოტოგრაფიასა და კინოში მუშაობს — დაკვირვებული თვალით და პრაქტიკული მიდგომით.',
        ],
        'contact' => [
            'Contact — Start a Project with Photo / Film Production',
            'Tell us what you’re imagining. Send an inquiry for a photo shoot, campaign film or post-production project and we’ll get back to you soon.',
            'კონტაქტი — დავიწყოთ პროექტი',
            'გვიამბეთ, რას წარმოიდგენთ. გამოგვიგზავნეთ მოთხოვნა ფოტოგადაღებაზე, სარეკლამო ფილმზე ან პოსტ-პროდაქშენზე — მალე დაგიკავშირდებით.',
        ],
    ];

    public function run(): void
    {
        $i = 0;
        foreach (SeoPage::KEYS as $key => $label) {
            [$t, $d, $tka, $dka] = self::PAGES[$key];
            $p = SeoPage::firstOrNew(['key' => $key]);
            $p->label = $label;
            $p->sort_order = ++$i;
            $p->title = $p->title ?: $t;
            $p->description = $p->description ?: $d;
            $tr = $p->translations ?? [];
            $tr['ka']['title'] = ($tr['ka']['title'] ?? null) ?: $tka;
            $tr['ka']['description'] = ($tr['ka']['description'] ?? null) ?: $dka;
            $p->translations = $tr;
            $p->save();
        }

        if ($s = SiteSetting::query()->first()) {
            $s->site_name = $s->site_name ?: 'Photo / Film Production';
            $tr = $s->translations ?? [];
            $tr['ka']['site_name'] = ($tr['ka']['site_name'] ?? null) ?: 'ფოტო / ვიდეო პროდაქშენი';
            $s->translations = $tr;
            $s->address_city = $s->address_city ?: 'Tbilisi';
            $s->address_country = $s->address_country ?: 'GE';
            foreach (['og_image' => 'og-default.jpg', 'og_image_ka' => 'og-default-ka.jpg'] as $field => $file) {
                $src = database_path('seeders/media/'.$file);
                if (! $s->{$field} && File::exists($src)) {
                    Storage::disk('public')->put('site/'.$file, File::get($src));
                    $s->{$field} = 'site/'.$file;
                }
            }
            $s->save();
        }
    }
}

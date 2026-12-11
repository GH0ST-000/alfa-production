<?php

namespace Database\Seeders;

use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\UiString;
use App\Models\WorkItem;
use Illuminate\Database\Seeder;

/**
 * Interface strings + Georgian drafts of the prototype content.
 * Safe to re-run: it never overwrites text that already exists, and only translates
 * content whose English is still the prototype's original.
 */
class TranslationsSeeder extends Seeder
{
    /** key => [group, en, ka] */
    public const UI = [
        'brand.line1' => ['Brand', 'PHOTO / FILM', 'ფოტო / ვიდეო'],
        'brand.line2' => ['Brand', 'PRODUCTION', 'პროდაქშენი'],
        'nav.home' => ['Menu', 'Home', 'მთავარი'],
        'nav.work' => ['Menu', 'Work', 'ნამუშევრები'],
        'nav.services' => ['Menu', 'Services', 'სერვისები'],
        'nav.about' => ['Menu', 'About', 'ჩვენ შესახებ'],
        'nav.contact' => ['Menu', 'Contact', 'კონტაქტი'],
        'menu.start_project' => ['Menu', 'Start a project', 'დავიწყოთ პროექტი'],
        'menu.language' => ['Menu', 'Language', 'ენა'],
        'hero.sound_on' => ['Hero', 'Sound on', 'ხმის ჩართვა'],
        'hero.sound_off' => ['Hero', 'Sound off', 'ხმის გამორთვა'],
        'home.work_title' => ['Home', 'Selected work.', 'რჩეული ნამუშევრები.'],
        'home.view_all' => ['Home', 'View all work', 'ყველა ნამუშევარი'],
        'home.services_title' => ['Home', "Good ideas.\nPowerful images.", "კარგი იდეები.\nძლიერი კადრები."],
        'home.services_lede' => ['Home', 'From the first idea to the final frame.', 'პირველი იდეიდან ბოლო კადრამდე.'],
        'home.all_services' => ['Home', 'All services', 'ყველა სერვისი'],
        'home.contact_page' => ['Home', 'Contact page', 'კონტაქტის გვერდი'],
        'home.open_collab' => ['Home', 'Open to new collaborations', 'ღია ვართ ახალი თანამშრომლობისთვის'],
        'home.about_caption' => ['Home', 'Photography & film / a different way of seeing', 'ფოტო და კინო / ხედვის სხვა გზა'],
        'home.about_link' => ['Home', 'About the studio', 'სტუდიის შესახებ'],
        'gallery.video' => ['Work gallery', 'Video', 'ვიდეო'],
        'gallery.photo' => ['Work gallery', 'Photo', 'ფოტო'],
        'gallery.video_projects' => ['Work gallery', 'Video projects', 'ვიდეო პროექტი'],
        'gallery.photo_projects' => ['Work gallery', 'Photo projects', 'ფოტო პროექტი'],
        'gallery.tagline' => ['Work gallery', 'Made to move you.', 'შექმნილია, რომ შეგძრას.'],
        'gallery.open' => ['Work gallery', 'Open', 'გახსნა'],
        'viewer.label' => ['Media viewer', 'Media viewer', 'მედია ნახვა'],
        'viewer.zoom_hint' => ['Media viewer', 'Click to zoom', 'დააწკაპუნეთ გასადიდებლად'],
        'viewer.close' => ['Media viewer', 'Close', 'დახურვა'],
        'viewer.prev' => ['Media viewer', 'Previous', 'წინა'],
        'viewer.next' => ['Media viewer', 'Next', 'შემდეგი'],
        'theme.to_dark' => ['Menu', 'Switch to dark mode', 'მუქ რეჟიმზე გადართვა'],
        'theme.to_light' => ['Menu', 'Switch to light mode', 'ღია რეჟიმზე გადართვა'],
        'work.lede' => ['Work page', "Photography & film.\nA different way of seeing.", "ფოტო და კინო.\nხედვის სხვა გზა."],
        'services.what_we_do' => ['Services', 'What we do', 'რას ვაკეთებთ'],
        'services.page_lede' => ['Services', "From the first idea to the final frame.\nFour disciplines. One shared vision.", "პირველი იდეიდან ბოლო კადრამდე.\nოთხი მიმართულება. ერთი საერთო ხედვა."],
        'about.caption' => ['About', 'Behind the frame / an independent point of view', 'კადრს მიღმა / დამოუკიდებელი ხედვა'],
        'about.image_alt' => ['About', 'Behind the scenes on set: a camera operator and crew shooting a studio scene', 'კადრს მიღმა: ოპერატორი და გადამღები ჯგუფი სტუდიაში სცენას იღებენ'],
        'discip.idea' => ['About', 'IDEA', 'იდეა'],
        'discip.image' => ['About', 'IMAGE', 'კადრი'],
        'discip.impact' => ['About', 'IMPACT', 'შთაბეჭდილება'],
        'form.name_label' => ['Contact form', 'Your name', 'თქვენი სახელი'],
        'form.name_ph' => ['Contact form', 'Your name', 'თქვენი სახელი'],
        'form.email_label' => ['Contact form', 'Email address', 'ელფოსტა'],
        'form.email_ph' => ['Contact form', 'Your email address', 'თქვენი ელფოსტა'],
        'form.note_label' => ['Contact form', 'Project note (optional)', 'პროექტის აღწერა (არასავალდებულო)'],
        'form.note_ph' => ['Contact form', 'A little about your project', 'მოგვიყევით პროექტზე'],
        'form.send' => ['Contact form', 'Send an inquiry', 'მოთხოვნის გაგზავნა'],
        'form.invalid' => ['Contact form', 'Please add your name and a valid email.', 'გთხოვთ, მიუთითოთ სახელი და სწორი ელფოსტა.'],
        'form.sending' => ['Contact form', 'Sending…', 'იგზავნება…'],
        'form.thanks' => ['Contact form', 'Thanks, {name}. We’ll be in touch soon.', 'გმადლობთ, {name}. მალე დაგიკავშირდებით.'],
        'form.error' => ['Contact form', 'Could not send right now. Please try again in a moment.', 'გაგზავნა ვერ მოხერხდა. სცადეთ ცოტა ხანში.'],
        'footer.contact' => ['Footer', 'Contact', 'კონტაქტი'],
        'footer.social' => ['Footer', 'Social', 'სოციალური ქსელები'],
        'footer.rights' => ['Footer', 'Photography & Film. All rights reserved.', 'ფოტო და კინო. ყველა უფლება დაცულია.'],
    ];

    /** English original => Georgian draft */
    private const SETTINGS_KA = [
        'hero_title' => ["Stories\nin motion.", "ისტორიები\nმოძრაობაში."],
        'hero_subtitle' => ["Photography & film.\nMade to move you.", "ფოტო და კინო.\nშექმნილია, რომ შეგძრას."],
        'hero_foot_left' => ['INDEPENDENT PHOTOGRAPHY & FILM', 'დამოუკიდებელი ფოტო და კინო'],
        'hero_foot_right' => ['A DIFFERENT WAY OF SEEING', 'ხედვის სხვა გზა'],
        'about_title' => ["Curious minds.\nA shared vision.", "ცნობისმოყვარე გონება.\nსაერთო ხედვა."],
        'about_text' => ['We’re an independent creative studio working across photography and film. We bring a thoughtful eye and a hands-on approach to every story we tell.', 'ჩვენ ვართ დამოუკიდებელი შემოქმედებითი სტუდია, რომელიც ფოტოგრაფიასა და კინოში მუშაობს. ყოველ ისტორიას დაკვირვებული თვალით და პრაქტიკული მიდგომით ვყვებით.'],
        'about_close' => ["From a small spark to the big picture,\nwe make things worth looking at.", "პატარა ნაპერწკლიდან დიდ სურათამდე —\nვქმნით იმას, რაც ყურადღებას იმსახურებს."],
        'contact_title' => ["Something\nin mind?", "იდეა\nგაქვთ?"],
        'contact_intro' => ["Tell us what you’re imagining.\nLet’s make it happen.", "გვიამბეთ, რას წარმოიდგენთ.\nერთად განვახორციელოთ."],
        'footer_tagline' => ['A different way of seeing.', 'ხედვის სხვა გზა.'],
    ];

    private const WORK_KA = [
        'Campaign film' => 'სარეკლამო ფილმი',
        'Movement study' => 'მოძრაობის ეტიუდი',
        'After hours' => 'სამუშაო საათების შემდეგ',
        'Spaces & places' => 'სივრცეები და ადგილები',
        'Portrait study' => 'პორტრეტის ეტიუდი',
        'Still life' => 'ნატურმორტი',
        'Product spot' => 'პროდუქტის კლიპი',
        'On set' => 'გადასაღებ მოედანზე',
        'Concrete lines' => 'ბეტონის ხაზები',
        'Golden hour' => 'ოქროს საათი',
        'In the edit' => 'სამონტაჟოში',
    ];

    /** English alt text => Georgian (work items and services) */
    private const ALT_KA = [
        'Slow push-in on a figure standing on a sea cliff at sunset' => 'ნელი მიახლოება ზღვის კლდეზე მდგარ ადამიანთან მზის ჩასვლისას',
        'Camera drifting across a portrait of a woman in a blue dress' => 'კამერა ნელა მიუყვება ლურჯკაბიანი ქალის პორტრეტს',
        'Dusky, cool-toned drift over coastal cliffs' => 'ბინდისფერი, ცივი ტონის კადრი სანაპირო კლდეებზე',
        'Gentle push-in on orange glass and a chrome sphere' => 'ნელი მიახლოება ნარინჯისფერ ჭიქასა და ქრომის სფეროზე',
        'Camera drifting over a film crew at work in a studio' => 'კამერა სტუდიაში მომუშავე გადამღებ ჯგუფს მიუყვება',
        'Slow drift across curved concrete architecture under a blue sky' => 'ნელი კადრი მოხრილ ბეტონის არქიტექტურაზე ლურჯი ცის ქვეშ',
        'Curved concrete architecture under a deep blue sky' => 'მოხრილი ბეტონის არქიტექტურა მუქ ლურჯ ცაზე',
        'Portrait of a woman in a blue dress' => 'ლურჯკაბიანი ქალის პორტრეტი',
        'Orange glass and a chrome sphere on peach satin' => 'ნარინჯისფერი ჭიქა და ქრომის სფერო ატმისფერ ატლასზე',
        'Cliffs above the sea at sunset' => 'კლდეები ზღვის თავზე მზის ჩასვლისას',
        'Film crew preparing a shot in a sunlit studio' => 'გადამღები ჯგუფი მზით განათებულ სტუდიაში კადრს ამზადებს',
        'Editor grading footage at a workstation' => 'მემონტაჟე სამუშაო მაგიდასთან კადრების ფერს ასწორებს',
        'Fashion portrait in a blue dress' => 'მოდის პორტრეტი ლურჯ კაბაში',
        'Editor color grading footage at a workstation' => 'მემონტაჟე სამუშაო მაგიდასთან კადრების ფერს ასწორებს',
        'Product still life with orange glass and chrome sphere' => 'პროდუქტის ნატურმორტი ნარინჯისფერი ჭიქით და ქრომის სფეროთი',
        'Cliffs above the ocean at sunset' => 'კლდეები ოკეანის თავზე მზის ჩასვლისას',
    ];

    /** English title => [title, description, caption_title, caption_text] */
    private const SERVICES_KA = [
        "Photo\nproduction" => ["ფოტო\nპროდაქშენი", "უძრავი კადრები.\nხანგრძლივი შთაბეჭდილება.", 'ყოველი კადრი გააზრებულია.', 'ფოტოგრაფია პირველი იდეიდან საბოლოო კადრამდე.'],
        "Post-\nproduction" => ["პოსტ-\nპროდაქშენი", "საბოლოო მონტაჟი.\nსწორი განწყობა.", 'მონტაჟი. ფერი. დასრულება.', 'მონტაჟი და ფერის კორექცია, რომელიც ისტორიას ერთად კრავს.'],
        "Commercial\nproduction" => ["კომერციული\nპროდაქშენი", "თქვენი ბრენდი.\nახალი პერსპექტივა.", 'შექმნილია შთაბეჭდილებისთვის.', 'კამპანიები და პროდუქტის ფილმები საკუთარი ხედვით.'],
        "Film\nproduction" => ["კინო\nპროდაქშენი", "რეალური ისტორიები.\nმოძრავი კადრები.", 'ისტორიები მოძრაობაში.', 'პირველი იდეიდან ბოლო კადრამდე.'],
    ];

    public function run(): void
    {
        $i = 0;
        foreach (self::UI as $key => [$group, $en, $ka]) {
            $s = UiString::firstOrNew(['key' => $key]);
            if (! $s->exists) {
                $s->fill(['group' => $group, 'en' => $en, 'sort_order' => ++$i]);
            }
            if (blank($s->ka)) {
                $s->ka = $ka;
            }
            $s->save();
        }

        $norm = fn ($v) => str_replace("\r\n", "\n", trim((string) $v));
        $fill = function ($model, string $field, string $en, string $ka) use ($norm) {
            $tr = $model->translations ?? [];
            if (blank($tr['ka'][$field] ?? null) && $norm($model->{$field}) === $norm($en)) {
                $tr['ka'][$field] = $ka;
                $model->translations = $tr;
            }
        };

        if ($settings = SiteSetting::query()->first()) {
            foreach (self::SETTINGS_KA as $field => [$en, $ka]) {
                $fill($settings, $field, $en, $ka);
            }
            $settings->save();
        }

        foreach (WorkItem::all() as $w) {
            if (isset(self::WORK_KA[$w->title])) {
                $fill($w, 'title', $w->title, self::WORK_KA[$w->title]);
            }
            if (isset(self::ALT_KA[trim((string) $w->alt)])) {
                $fill($w, 'alt', $w->alt, self::ALT_KA[trim((string) $w->alt)]);
            }
            $w->save();
        }

        foreach (Service::all() as $s) {
            $key = $norm($s->title);
            if (isset(self::SERVICES_KA[$key])) {
                [$t, $d, $ct, $cd] = self::SERVICES_KA[$key];
                $fill($s, 'title', $s->title, $t);
                $fill($s, 'description', $s->description, $d);
                $fill($s, 'caption_title', $s->caption_title, $ct);
                $fill($s, 'caption_text', $s->caption_text, $cd);
            }
            if (isset(self::ALT_KA[trim((string) $s->alt)])) {
                $fill($s, 'alt', $s->alt, self::ALT_KA[trim((string) $s->alt)]);
            }
            $s->save();
        }
    }
}

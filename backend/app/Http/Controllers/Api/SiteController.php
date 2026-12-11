<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SeoPage;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\SocialLink;
use App\Models\UiString;
use App\Models\WorkItem;
use App\Support\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SiteController extends Controller
{
    public const LOCALES = ['en', 'ka'];

    /** Everything the Next.js frontend renders, in one response. ?lang=ka returns Georgian (English where empty). */
    public function __invoke(Request $request): JsonResponse
    {
        $l = in_array($request->query('lang'), self::LOCALES, true) ? $request->query('lang') : 'en';
        $s = SiteSetting::current();

        $work = WorkItem::published()->get()->map(fn (WorkItem $w) => [
            'title' => $w->tr('title', $l),
            'type' => $w->type,
            'orientation' => $w->orientation ?: 'landscape',
            'image' => Media::url($w->image),
            'video' => $w->type === 'video' ? Media::url($w->video) : null,
            'alt' => (string) $w->tr('alt', $l),
            'updated_at' => $w->updated_at?->toIso8601String(),
        ]);

        $pages = SeoPage::orderBy('sort_order')->get()->mapWithKeys(fn (SeoPage $p) => [$p->key => [
            'title' => $p->tr('title', $l),
            'description' => $p->tr('description', $l),
            'og_image' => Media::url($p->og_image),
            'noindex' => $p->noindex,
            'updated_at' => $p->updated_at?->toIso8601String(),
        ]]);

        return response()->json([
            'lang' => $l,
            'settings' => [
                'hero_title' => Media::lines($s->tr('hero_title', $l)),
                'hero_subtitle' => Media::lines($s->tr('hero_subtitle', $l)),
                'hero_video' => Media::url($s->hero_video),
                'hero_poster' => Media::url($s->hero_poster),
                'hero_foot_left' => $s->tr('hero_foot_left', $l),
                'hero_foot_right' => $s->tr('hero_foot_right', $l),
                'about_image' => Media::url($s->about_image),
                'about_title' => Media::lines($s->tr('about_title', $l)),
                'about_text' => $s->tr('about_text', $l),
                'about_close' => Media::lines($s->tr('about_close', $l)),
                'contact_title' => Media::lines($s->tr('contact_title', $l)),
                'contact_intro' => Media::lines($s->tr('contact_intro', $l)),
                'footer_tagline' => $s->tr('footer_tagline', $l),
                'contact_email' => $s->contact_email,
                'contact_phone' => $s->contact_phone,
            ],
            'ui' => (object) UiString::map($l),
            'seo' => [
                'site_name' => $s->tr('site_name', $l),
                'og_image' => Media::url(($l !== 'en' ? $s->{'og_image_'.$l} : null) ?: $s->og_image),
                'twitter_handle' => $s->twitter_handle ? '@'.ltrim($s->twitter_handle, '@') : null,
                'google_verification' => $s->google_verification,
                'bing_verification' => $s->bing_verification,
                'address' => array_filter([
                    'street' => $s->address_street,
                    'city' => $s->address_city,
                    'postal_code' => $s->postal_code,
                    'country' => $s->address_country,
                ]),
                'geo' => $s->latitude !== null && $s->longitude !== null ? ['lat' => (float) $s->latitude, 'lng' => (float) $s->longitude] : null,
                'opening_hours' => array_values(array_filter((array) $s->opening_hours, fn ($h) => ! empty($h['days']) && ! empty($h['opens']) && ! empty($h['closes']))),
                'price_range' => $s->price_range,
                'pages' => (object) $pages->all(),
                // newest content change, for sitemap <lastmod>
                'updated_at' => collect([
                    $s->updated_at, WorkItem::max('updated_at'), Service::max('updated_at'), SeoPage::max('updated_at'),
                ])->filter()->map(fn ($d) => \Illuminate\Support\Carbon::parse($d))->max()?->toIso8601String(),
            ],
            'socials' => SocialLink::where('is_active', true)->orderBy('sort_order')->get(['name', 'url']),
            'work' => [
                'video' => $work->where('type', 'video')->values(),
                'photo' => $work->where('type', 'photo')->values(),
            ],
            'services' => Service::published()->get()->map(fn (Service $x) => [
                'title' => Media::lines($x->tr('title', $l)),
                'description' => Media::lines($x->tr('description', $l)),
                'caption_title' => (string) $x->tr('caption_title', $l),
                'caption_text' => (string) $x->tr('caption_text', $l),
                'image' => Media::url($x->image),
                'alt' => (string) $x->tr('alt', $l),
            ]),
        ]);
    }
}

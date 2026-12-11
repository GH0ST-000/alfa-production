<?php

namespace Database\Seeders;

use App\Models\WorkItem;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

/**
 * Work items of the updated design (6 videos + 6 photos).
 * Adds only the ones that are missing (matched by title + type) and marks the vertical frames.
 */
class WorkItemsV2Seeder extends Seeder
{
    /** [title, type, media file (no extension), alt, orientation] */
    public const ITEMS = [
        ['Campaign film', 'video', 'work-campaign', 'Slow push-in on a figure standing on a sea cliff at sunset', 'landscape'],
        ['Movement study', 'video', 'work-movement', 'Camera drifting across a portrait of a woman in a blue dress', 'vertical'],
        ['After hours', 'video', 'work-afterhours', 'Dusky, cool-toned drift over coastal cliffs', 'landscape'],
        ['Product spot', 'video', 'work-product', 'Gentle push-in on orange glass and a chrome sphere', 'landscape'],
        ['On set', 'video', 'work-bts', 'Camera drifting over a film crew at work in a studio', 'landscape'],
        ['Concrete lines', 'video', 'work-arch', 'Slow drift across curved concrete architecture under a blue sky', 'vertical'],
        ['Spaces & places', 'photo', 'arch', 'Curved concrete architecture under a deep blue sky', 'landscape'],
        ['Portrait study', 'photo', 'portrait', 'Portrait of a woman in a blue dress', 'landscape'],
        ['Still life', 'photo', 'glass', 'Orange glass and a chrome sphere on peach satin', 'landscape'],
        ['Golden hour', 'photo', 'cliff', 'Cliffs above the sea at sunset', 'landscape'],
        ['On set', 'photo', 'bts', 'Film crew preparing a shot in a sunlit studio', 'landscape'],
        ['In the edit', 'photo', 'edit', 'Editor grading footage at a workstation', 'landscape'],
    ];

    public static function put(string $file): ?string
    {
        $src = database_path('seeders/media/'.$file);
        if (! File::exists($src)) {
            return null;
        }
        $path = 'work/'.$file;
        if (! Storage::disk('public')->exists($path)) {
            Storage::disk('public')->put($path, File::get($src));
        }

        return $path;
    }

    public function run(): void
    {
        foreach (self::ITEMS as $i => [$title, $type, $file, $alt, $orientation]) {
            $existing = WorkItem::where('title', $title)->where('type', $type)->first();
            if ($existing) {
                // only the frame shape is new; everything else stays as edited in the admin
                if ($orientation === 'vertical' && $existing->orientation !== 'vertical') {
                    $existing->update(['orientation' => $orientation]);
                }

                continue;
            }
            $image = self::put($file.'.jpg');
            if (! $image) {
                continue;
            }
            WorkItem::create([
                'title' => $title,
                'type' => $type,
                'orientation' => $orientation,
                'image' => $image,
                'video' => $type === 'video' ? self::put($file.'.mp4') : null,
                'alt' => $alt,
                'sort_order' => $i + 1,
            ]);
        }
    }
}

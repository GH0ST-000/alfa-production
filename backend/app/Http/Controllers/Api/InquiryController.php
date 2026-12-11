<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InquiryController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190'],
            'note' => ['nullable', 'string', 'max:5000'],
        ]);

        $ip = trim(explode(',', (string) $request->header('X-Forwarded-For'))[0]) ?: $request->ip();
        Inquiry::create($data + ['ip' => $ip]);

        return response()->json(['message' => 'Thanks — we’ll be in touch soon.'], 201);
    }
}

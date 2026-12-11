<?php

use App\Http\Controllers\Api\InquiryController;
use App\Http\Controllers\Api\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/site', SiteController::class);
Route::post('/inquiries', [InquiryController::class, 'store'])->middleware('throttle:5,1');

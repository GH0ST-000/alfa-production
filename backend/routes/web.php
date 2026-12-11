<?php

use Illuminate\Support\Facades\Route;

// The public site is the Next.js app; Laravel serves the admin (/admin) and the API (/api).
Route::redirect('/', '/admin');

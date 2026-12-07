<?php

use Illuminate\Support\Facades\Route;

// This app is an API only — the website itself is the Next.js frontend.
// Opening http://localhost:8000 just confirms the API is running.
Route::get('/', fn () => response()->json([
    'name' => config('app.name').' API',
    'status' => 'ok',
    'website' => config('alvador.frontend_url'),
]));

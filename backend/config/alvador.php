<?php

/*
| Project-specific settings for the Alvador Eagle API.
| Values come from .env so they can differ between local and production.
*/

return [

    // Where new-lead notifications are delivered.
    'owner_email' => env('OWNER_EMAIL', 'muddasirbalouch89@gmail.com'),

    // The Next.js website. Used for CORS and links inside emails.
    'frontend_url' => env('FRONTEND_URL', 'http://localhost:3000'),

    // First admin account, created by `php artisan db:seed`.
    'admin' => [
        'name' => env('ADMIN_NAME', 'Muddasir'),
        'email' => env('ADMIN_EMAIL', 'muddasirbalouch89@gmail.com'),
        'password' => env('ADMIN_PASSWORD'),
    ],

];

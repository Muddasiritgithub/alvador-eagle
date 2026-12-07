<?php

/*
| Only the Next.js frontend may call this API from a browser.
| Add more origins (comma-separated) in FRONTEND_URL for staging domains.
*/

return [

    'paths' => ['api/*'],

    'allowed_methods' => ['*'],

    'allowed_origins' => array_map('trim', explode(',', env('FRONTEND_URL', 'http://localhost:3000'))),

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 3600,

    // Auth uses Bearer tokens, not cookies, so credentials are not needed.
    'supports_credentials' => false,

];

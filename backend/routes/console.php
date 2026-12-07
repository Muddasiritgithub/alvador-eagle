<?php

use Illuminate\Support\Facades\Schedule;

/*
| Scheduled tasks. On the server, add one cron entry that runs every minute:
|   * * * * * cd /path/to/backend && php artisan schedule:run >> /dev/null 2>&1
*/

// Delete enquiries older than 24 months (Lead::prunable) — matches the Privacy Policy.
Schedule::command('model:prune')->daily();

// Remove expired admin login tokens.
Schedule::command('sanctum:prune-expired --hours=24')->daily();

<?php

use App\Models\User;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

/*
| Scheduled tasks. On the server, add one cron entry that runs every minute:
|   * * * * * cd /path/to/backend && php artisan schedule:run >> /dev/null 2>&1
*/

// Delete enquiries older than 24 months (Lead::prunable) — matches the Privacy Policy.
Schedule::command('model:prune')->daily();

// Remove expired admin login tokens.
Schedule::command('sanctum:prune-expired --hours=24')->daily();

/*
| Used by the production start script: seeds the admin account and portfolio
| only on a brand-new database, so restarts never overwrite edits made in the
| admin panel.
*/
Artisan::command('app:seed-if-empty', function () {
    if (User::query()->exists()) {
        $this->info('Database already has data — skipping seeders.');

        return;
    }

    $this->call('db:seed', ['--force' => true]);
})->purpose('Seed the database only if it is empty');

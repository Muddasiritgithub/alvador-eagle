<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class DatabaseSeeder extends Seeder
{
    /**
     * php artisan db:seed — creates the admin account and the portfolio projects.
     * Safe to run more than once (it updates instead of duplicating).
     */
    public function run(): void
    {
        $admin = config('alvador.admin');

        if (blank($admin['password'])) {
            throw new RuntimeException('Set ADMIN_PASSWORD in backend/.env before seeding.');
        }

        $user = User::firstOrNew(['email' => $admin['email']]);
        $user->forceFill([
            'name' => $admin['name'],
            'password' => $admin['password'], // hashed automatically by the model cast
            'role' => UserRole::Admin,
            'email_verified_at' => now(),
        ])->save();

        $this->call(ProjectSeeder::class);
    }
}

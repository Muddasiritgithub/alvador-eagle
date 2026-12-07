<?php

namespace Tests\Feature;

use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SeedIfEmptyTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_seeds_a_fresh_database_once_and_never_overwrites_admin_edits(): void
    {
        config(['alvador.admin.password' => 'a-strong-test-password']);

        $this->artisan('app:seed-if-empty')->assertSuccessful();
        $this->assertSame(1, User::count());
        $seeded = Project::count();
        $this->assertGreaterThan(0, $seeded);

        // An admin edits a project, then the server restarts and runs the command again.
        Project::where('slug', 'harbourline')->update(['title' => 'Edited in the admin panel']);
        $this->artisan('app:seed-if-empty')->assertSuccessful();

        $this->assertSame($seeded, Project::count());
        $this->assertSame('Edited in the admin panel', Project::where('slug', 'harbourline')->value('title'));
    }
}

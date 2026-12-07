<?php

namespace Tests\Feature;

use App\Models\Project;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProjectApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_lists_published_projects_in_display_order(): void
    {
        Project::factory()->create(['slug' => 'second', 'sort_order' => 2]);
        Project::factory()->create(['slug' => 'first', 'sort_order' => 1]);
        Project::factory()->draft()->create(['slug' => 'hidden']);

        $response = $this->getJson('/api/projects')->assertOk();

        $this->assertSame(['first', 'second'], array_column($response->json('data'), 'slug'));
        $response->assertJsonStructure([
            'data' => [['slug', 'name', 'category', 'year', 'title', 'description', 'features', 'stack', 'mockup', 'cover']],
        ]);
        // Admin-only fields never leak to the public site.
        $response->assertJsonMissingPath('data.0.is_published');
    }

    public function test_it_shows_a_single_project_by_slug(): void
    {
        Project::factory()->create(['slug' => 'harbourline', 'name' => 'Harbourline']);

        $this->getJson('/api/projects/harbourline')
            ->assertOk()
            ->assertJsonPath('data.name', 'Harbourline');
    }

    public function test_draft_projects_are_not_public(): void
    {
        Project::factory()->draft()->create(['slug' => 'secret']);

        $this->getJson('/api/projects/secret')->assertNotFound();
    }
}

<?php

namespace Tests\Feature;

use App\Models\Lead;
use App\Models\Project;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AdminApiTest extends TestCase
{
    use RefreshDatabase;

    private function actingAsAdmin(): void
    {
        Sanctum::actingAs(User::factory()->admin()->create());
    }

    public function test_guests_get_401_and_clients_get_403(): void
    {
        $this->getJson('/api/admin/leads')->assertUnauthorized();

        Sanctum::actingAs(User::factory()->create());
        $this->getJson('/api/admin/leads')->assertForbidden();
    }

    public function test_admin_can_list_and_filter_leads(): void
    {
        $this->actingAsAdmin();
        Lead::factory()->count(2)->create();
        Lead::factory()->create(['status' => 'won', 'company' => 'Acme Corp']);

        $this->getJson('/api/admin/leads')->assertOk()->assertJsonCount(3, 'data');
        $this->getJson('/api/admin/leads?status=won')->assertOk()->assertJsonCount(1, 'data');
        $this->getJson('/api/admin/leads?search=acme')->assertOk()->assertJsonPath('data.0.company', 'Acme Corp');
    }

    public function test_admin_can_update_a_lead_status(): void
    {
        $this->actingAsAdmin();
        $lead = Lead::factory()->create();

        $this->patchJson("/api/admin/leads/{$lead->id}", ['status' => 'qualified', 'notes' => 'Call on Monday'])
            ->assertOk()
            ->assertJsonPath('data.status', 'qualified');

        $this->patchJson("/api/admin/leads/{$lead->id}", ['status' => 'not-a-status'])
            ->assertUnprocessable();
    }

    public function test_admin_can_create_update_and_delete_projects(): void
    {
        $this->actingAsAdmin();

        $payload = [
            'slug' => 'orbit-crm',
            'name' => 'Orbit CRM',
            'category' => 'Web',
            'year' => '2026',
            'title' => 'A CRM for small agencies',
            'description' => 'Pipeline, invoices and client portal in one place.',
            'features' => ['Pipeline board', 'Invoices'],
            'stack' => ['Next.js', 'Laravel'],
            'mockup' => 'finance',
            'cover' => ['variant' => 'dots', 'seed' => 3, 'palette' => ['#000000', '#FFFFFF', '#E8352B']],
        ];

        $this->postJson('/api/admin/projects', $payload)->assertCreated()->assertJsonPath('data.slug', 'orbit-crm');
        $this->postJson('/api/admin/projects', $payload)->assertUnprocessable()->assertJsonValidationErrors('slug');

        $this->patchJson('/api/admin/projects/orbit-crm', ['is_published' => false])
            ->assertOk()
            ->assertJsonPath('data.is_published', false);

        $this->deleteJson('/api/admin/projects/orbit-crm')->assertNoContent();
        $this->assertDatabaseCount('projects', 0);
    }

    public function test_admin_sees_dashboard_stats(): void
    {
        $this->actingAsAdmin();
        Lead::factory()->count(2)->create();
        Lead::factory()->create(['status' => 'won']);
        Project::factory()->create();
        Project::factory()->draft()->create();

        $this->getJson('/api/admin/stats')
            ->assertOk()
            ->assertJsonPath('data.leads.total', 3)
            ->assertJsonPath('data.leads.by_status.new', 2)
            ->assertJsonPath('data.leads.by_status.won', 1)
            ->assertJsonPath('data.leads.by_status.lost', 0)
            ->assertJsonPath('data.projects.total', 2)
            ->assertJsonPath('data.projects.published', 1)
            ->assertJsonCount(3, 'data.recent_leads');
    }

    public function test_project_payload_is_validated(): void
    {
        $this->actingAsAdmin();

        $this->postJson('/api/admin/projects', [
            'slug' => 'bad slug!',
            'category' => 'Sports',
            'mockup' => 'unknown',
            'cover' => ['variant' => 'orbits', 'seed' => 1, 'palette' => ['red']],
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['slug', 'name', 'category', 'mockup', 'cover.palette']);

        $this->assertSame(0, Project::count());
    }
}

<?php

namespace Tests\Feature;

use App\Mail\LeadConfirmation;
use App\Mail\NewLeadReceived;
use App\Models\Lead;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class LeadApiTest extends TestCase
{
    use RefreshDatabase;

    private function validPayload(array $overrides = []): array
    {
        return [
            'name' => 'Jane Smith',
            'email' => 'jane@example.com',
            'company' => 'Acme',
            'service' => 'web',
            'budget' => '$10k – $25k',
            'message' => 'We need a customer portal for our logistics business.',
            ...$overrides,
        ];
    }

    public function test_a_visitor_can_submit_the_contact_form(): void
    {
        Mail::fake();

        $this->postJson('/api/leads', $this->validPayload())
            ->assertCreated()
            ->assertJsonStructure(['message']);

        $this->assertDatabaseHas('leads', [
            'email' => 'jane@example.com',
            'service' => 'web',
            'status' => 'new',
        ]);

        Mail::assertSent(NewLeadReceived::class, fn ($mail) => $mail->hasTo(config('alvador.owner_email')));
        Mail::assertSent(LeadConfirmation::class, fn ($mail) => $mail->hasTo('jane@example.com'));
    }

    public function test_the_admin_can_see_that_the_owner_email_was_sent(): void
    {
        Mail::fake();

        $this->postJson('/api/leads', $this->validPayload())->assertCreated();

        $lead = Lead::firstOrFail();
        $this->assertNotNull($lead->notified_at);
        $this->assertNull($lead->notification_error);
    }

    public function test_the_admin_can_see_why_an_email_was_not_sent(): void
    {
        config(['mail.default' => 'log']); // email not configured on the server

        $this->postJson('/api/leads', $this->validPayload())->assertCreated();

        $lead = Lead::firstOrFail();
        $this->assertNull($lead->notified_at);
        $this->assertStringContainsString('not configured', $lead->notification_error);
    }

    public function test_invalid_input_returns_field_errors(): void
    {
        $this->postJson('/api/leads', [
            'name' => '',
            'email' => 'not-an-email',
            'service' => 'plumbing',
            'message' => 'too short',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email', 'service', 'message']);

        $this->assertDatabaseCount('leads', 0);
    }

    public function test_honeypot_submissions_are_silently_ignored(): void
    {
        Mail::fake();

        $this->postJson('/api/leads', $this->validPayload(['website' => 'http://spam.example']))
            ->assertCreated();

        $this->assertDatabaseCount('leads', 0);
        Mail::assertNothingSent();
    }

    public function test_leads_older_than_24_months_are_pruned(): void
    {
        $old = Lead::factory()->create(['created_at' => now()->subMonths(25)]);
        $recent = Lead::factory()->create(['created_at' => now()->subMonths(23)]);

        $this->artisan('model:prune', ['--model' => [Lead::class]])->assertSuccessful();

        $this->assertModelMissing($old);
        $this->assertModelExists($recent);
    }

    public function test_the_form_is_rate_limited(): void
    {
        Mail::fake();

        for ($i = 0; $i < 3; $i++) {
            $this->postJson('/api/leads', $this->validPayload())->assertCreated();
        }

        $this->postJson('/api/leads', $this->validPayload())->assertTooManyRequests();
        $this->assertSame(3, Lead::count());
    }
}

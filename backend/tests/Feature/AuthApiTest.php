<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_an_admin_can_log_in_and_receive_a_token(): void
    {
        $admin = User::factory()->admin()->create(['password' => 'secret-pass-123']);

        $this->postJson('/api/auth/login', ['email' => $admin->email, 'password' => 'secret-pass-123'])
            ->assertOk()
            ->assertJsonStructure(['token', 'user' => ['id', 'name', 'email', 'role']])
            ->assertJsonPath('user.role', 'admin');
    }

    public function test_wrong_credentials_are_rejected(): void
    {
        $user = User::factory()->create(['password' => 'right-password']);

        $this->postJson('/api/auth/login', ['email' => $user->email, 'password' => 'wrong-password'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email');
    }

    public function test_a_token_can_fetch_the_current_user_and_log_out(): void
    {
        $admin = User::factory()->admin()->create(['password' => 'secret-pass-123']);
        $token = $this->postJson('/api/auth/login', [
            'email' => $admin->email,
            'password' => 'secret-pass-123',
        ])->json('token');

        $this->withToken($token)->getJson('/api/auth/me')->assertOk()->assertJsonPath('user.email', $admin->email);
        $this->withToken($token)->postJson('/api/auth/logout')->assertOk();

        $this->assertDatabaseCount('personal_access_tokens', 0);
    }

    public function test_guests_cannot_reach_protected_routes(): void
    {
        $this->getJson('/api/auth/me')->assertUnauthorized();
    }
}

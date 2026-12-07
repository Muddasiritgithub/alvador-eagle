<?php

namespace Database\Factories;

use App\Enums\LeadStatus;
use App\Enums\Service;
use App\Models\Lead;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Lead>
 */
class LeadFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'company' => fake()->optional()->company(),
            'service' => fake()->randomElement(Service::cases()),
            'budget' => fake()->randomElement(['Under $10k', '$10k – $25k', '$25k – $75k', '$75k+']),
            'message' => fake()->paragraph(3),
            'status' => LeadStatus::New,
            'source' => 'contact_form',
        ];
    }
}

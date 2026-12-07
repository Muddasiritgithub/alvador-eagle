<?php

namespace Database\Factories;

use App\Enums\ProjectCategory;
use App\Http\Requests\Admin\ProjectRequest;
use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->unique()->word();

        return [
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(1, 9999),
            'name' => Str::title($name),
            'category' => fake()->randomElement(ProjectCategory::cases()),
            'year' => (string) fake()->numberBetween(2022, 2026),
            'title' => fake()->sentence(5),
            'description' => fake()->paragraph(),
            'features' => fake()->words(3),
            'stack' => ['Next.js', 'Laravel', 'MySQL'],
            'mockup' => fake()->randomElement(ProjectRequest::MOCKUPS),
            'cover' => ['variant' => 'orbits', 'seed' => fake()->numberBetween(1, 100), 'palette' => ['#0B1A33', '#2F7FE8', '#1FA55B']],
            'is_published' => true,
            'sort_order' => 0,
        ];
    }

    public function draft(): static
    {
        return $this->state(['is_published' => false]);
    }
}

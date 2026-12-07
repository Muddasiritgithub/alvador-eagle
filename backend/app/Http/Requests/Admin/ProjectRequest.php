<?php

namespace App\Http\Requests\Admin;

use App\Enums\ProjectCategory;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * Used for both creating (POST) and updating (PUT/PATCH) portfolio projects.
 * On update every field is optional, so partial edits are allowed.
 */
class ProjectRequest extends FormRequest
{
    public const MOCKUPS = ['map', 'health', 'finance', 'chat', 'menu', 'inbox', 'game', 'growth'];

    public const COVER_VARIANTS = ['orbits', 'waves', 'dots', 'bars'];

    public function authorize(): bool
    {
        return (bool) $this->user()?->isAdmin();
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $required = $this->isMethod('POST') ? 'required' : 'sometimes';
        $project = $this->route('project');

        return [
            'slug' => [$required, 'string', 'max:80', 'alpha_dash:ascii', Rule::unique('projects', 'slug')->ignore($project)],
            'name' => [$required, 'string', 'max:80'],
            'category' => [$required, Rule::enum(ProjectCategory::class)],
            'year' => [$required, 'digits:4'],
            'title' => [$required, 'string', 'max:160'],
            'description' => [$required, 'string', 'max:2000'],
            'features' => [$required, 'array', 'min:1', 'max:6'],
            'features.*' => ['string', 'max:60'],
            'stack' => [$required, 'array', 'min:1', 'max:8'],
            'stack.*' => ['string', 'max:40'],
            'mockup' => [$required, Rule::in(self::MOCKUPS)],
            'cover' => [$required, 'array'],
            'cover.variant' => ['required_with:cover', Rule::in(self::COVER_VARIANTS)],
            'cover.seed' => ['required_with:cover', 'integer', 'min:0'],
            'cover.palette' => ['required_with:cover', 'array', 'size:3'],
            'cover.palette.*' => ['string', 'regex:/^#[0-9A-Fa-f]{6}$/'],
            'is_published' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:65535'],
        ];
    }
}

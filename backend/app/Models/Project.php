<?php

namespace App\Models;

use App\Enums\ProjectCategory;
use Database\Factories\ProjectFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    /** @use HasFactory<ProjectFactory> */
    use HasFactory;

    /**
     * @var list<string>
     */
    protected $fillable = [
        'slug',
        'name',
        'category',
        'year',
        'title',
        'description',
        'features',
        'stack',
        'mockup',
        'cover',
        'is_published',
        'sort_order',
    ];

    /**
     * @return array<string, string|class-string>
     */
    protected function casts(): array
    {
        return [
            'category' => ProjectCategory::class,
            'features' => 'array',
            'stack' => 'array',
            'cover' => 'array',
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    /** Use the slug in URLs: /api/projects/harbourline */
    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /** Only projects visible on the public website, in display order. */
    public function scopePublished(Builder $query): void
    {
        $query->where('is_published', true)->orderBy('sort_order')->orderByDesc('id');
    }
}

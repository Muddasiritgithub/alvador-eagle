<?php

namespace App\Http\Resources;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Shape matches the `Project` type in the Next.js app (lib/site-data.ts),
 * so the frontend can render API data and local fallback data the same way.
 *
 * @mixin Project
 */
class ProjectResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'slug' => $this->slug,
            'name' => $this->name,
            'category' => $this->category->value,
            'year' => $this->year,
            'title' => $this->title,
            'description' => $this->description,
            'features' => $this->features,
            'stack' => $this->stack,
            'mockup' => $this->mockup,
            'cover' => $this->cover,
            // Admin-only fields
            $this->mergeWhen((bool) $request->user()?->isAdmin(), [
                'id' => $this->id,
                'is_published' => $this->is_published,
                'sort_order' => $this->sort_order,
                'updated_at' => $this->updated_at?->toIso8601String(),
            ]),
        ];
    }
}

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

/**
 * Public, read-only portfolio endpoints used by the website.
 */
class ProjectController extends Controller
{
    /** GET /api/projects */
    public function index(): AnonymousResourceCollection
    {
        return ProjectResource::collection(Project::published()->get());
    }

    /** GET /api/projects/{slug} */
    public function show(Project $project): ProjectResource
    {
        abort_unless($project->is_published, 404);

        return new ProjectResource($project);
    }
}

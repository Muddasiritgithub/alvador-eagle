<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProjectRequest;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

/**
 * Admin portfolio management. Unlike the public endpoint, this lists drafts too.
 */
class ProjectController extends Controller
{
    /** GET /api/admin/projects */
    public function index(): AnonymousResourceCollection
    {
        return ProjectResource::collection(
            Project::orderBy('sort_order')->orderByDesc('id')->get()
        );
    }

    /** POST /api/admin/projects */
    public function store(ProjectRequest $request): JsonResponse
    {
        $project = Project::create($request->validated());

        return (new ProjectResource($project))->response()->setStatusCode(201);
    }

    /** GET /api/admin/projects/{slug} */
    public function show(Project $project): ProjectResource
    {
        return new ProjectResource($project);
    }

    /** PUT/PATCH /api/admin/projects/{slug} */
    public function update(ProjectRequest $request, Project $project): ProjectResource
    {
        $project->update($request->validated());

        return new ProjectResource($project);
    }

    /** DELETE /api/admin/projects/{slug} */
    public function destroy(Project $project): Response
    {
        $project->delete();

        return response()->noContent();
    }
}

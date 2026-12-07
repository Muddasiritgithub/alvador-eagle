<?php

namespace App\Http\Controllers\Api\Admin;

use App\Enums\LeadStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateLeadRequest;
use App\Http\Resources\LeadResource;
use App\Models\Lead;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Validation\Rule;

/**
 * Admin lead management (the mini-CRM).
 */
class LeadController extends Controller
{
    /**
     * GET /api/admin/leads?status=new&search=acme&per_page=20
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $filters = $request->validate([
            'status' => ['nullable', Rule::enum(LeadStatus::class)],
            'search' => ['nullable', 'string', 'max:100'],
            'per_page' => ['nullable', 'integer', 'min:1', 'max:100'],
        ]);

        $leads = Lead::query()
            ->when($filters['status'] ?? null, fn ($q, $status) => $q->where('status', $status))
            ->when($filters['search'] ?? null, function ($q, $search) {
                $q->where(fn ($q) => $q
                    // whereLike is case-insensitive on MySQL, PostgreSQL and SQLite alike
                    ->whereLike('name', "%{$search}%")
                    ->orWhereLike('email', "%{$search}%")
                    ->orWhereLike('company', "%{$search}%"));
            })
            ->latest()
            ->paginate($filters['per_page'] ?? 20)
            ->withQueryString();

        return LeadResource::collection($leads);
    }

    /** GET /api/admin/leads/{lead} */
    public function show(Lead $lead): LeadResource
    {
        return new LeadResource($lead);
    }

    /** PATCH /api/admin/leads/{lead} — change status or add notes */
    public function update(UpdateLeadRequest $request, Lead $lead): LeadResource
    {
        $lead->update($request->validated());

        return new LeadResource($lead);
    }

    /** DELETE /api/admin/leads/{lead} */
    public function destroy(Lead $lead): Response
    {
        $lead->delete();

        return response()->noContent();
    }
}

<?php

namespace App\Http\Controllers\Api\Admin;

use App\Enums\LeadStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\LeadResource;
use App\Models\Lead;
use App\Models\Project;
use Illuminate\Http\JsonResponse;

/**
 * Numbers for the admin dashboard home screen.
 */
class StatsController extends Controller
{
    /** GET /api/admin/stats */
    public function __invoke(): JsonResponse
    {
        $byStatus = Lead::query()
            ->selectRaw('status, COUNT(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        return response()->json([
            'data' => [
                'leads' => [
                    'total' => (int) $byStatus->sum(),
                    'last_30_days' => Lead::where('created_at', '>=', now()->subDays(30))->count(),
                    // Every status is present (0 when empty) so the UI never has gaps.
                    'by_status' => collect(LeadStatus::cases())
                        ->mapWithKeys(fn (LeadStatus $s) => [$s->value => (int) ($byStatus[$s->value] ?? 0)]),
                ],
                'projects' => [
                    'total' => Project::count(),
                    'published' => Project::where('is_published', true)->count(),
                ],
                'recent_leads' => LeadResource::collection(Lead::latest()->limit(5)->get()),
            ],
        ]);
    }
}

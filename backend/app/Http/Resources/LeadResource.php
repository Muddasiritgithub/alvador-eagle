<?php

namespace App\Http\Resources;

use App\Models\Lead;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Lead
 */
class LeadResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'company' => $this->company,
            'service' => $this->service?->value,
            'service_label' => $this->service?->label(),
            'budget' => $this->budget,
            'message' => $this->message,
            'status' => $this->status->value,
            'source' => $this->source,
            'notes' => $this->notes,
            // Did the "new enquiry" email reach the owner?
            'notified_at' => $this->notified_at?->toIso8601String(),
            'notification_error' => $this->notification_error,
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}

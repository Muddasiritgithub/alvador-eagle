<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreLeadRequest;
use App\Mail\LeadConfirmation;
use App\Mail\NewLeadReceived;
use App\Models\Lead;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use RuntimeException;
use Throwable;

class LeadController extends Controller
{
    /**
     * POST /api/leads — store a contact-form enquiry and send emails.
     */
    public function store(StoreLeadRequest $request): JsonResponse
    {
        $response = response()->json(['message' => 'Thanks! We will reply within one business day.'], 201);

        // Bots fill the hidden honeypot field. Pretend it worked so they don't retry.
        if ($request->isSpam()) {
            return $response;
        }

        $lead = Lead::create([
            ...$request->safe()->except('website'),
            'ip_address' => $request->ip(),
        ]);

        // The lead is already saved; a mail outage must never lose it or show the visitor an error.
        $this->notifyOwner($lead);

        try {
            Mail::to($lead->email)->send(new LeadConfirmation($lead));
        } catch (Throwable $e) {
            Log::error('Lead confirmation email failed', ['lead_id' => $lead->id, 'error' => $e->getMessage()]);
        }

        return $response;
    }

    /**
     * Email the site owner and record the outcome on the lead, so the admin
     * panel can show "Email sent" or the reason it failed.
     */
    private function notifyOwner(Lead $lead): void
    {
        try {
            if (config('mail.default') === 'log') {
                throw new RuntimeException('Email is not configured on the server (MAIL_MAILER=log).');
            }

            Mail::to(config('alvador.owner_email'))->send(new NewLeadReceived($lead));
            $lead->forceFill(['notified_at' => now(), 'notification_error' => null])->save();
        } catch (Throwable $e) {
            $lead->forceFill(['notification_error' => Str::limit($e->getMessage(), 250)])->save();
            Log::error('Lead notification email failed', ['lead_id' => $lead->id, 'error' => $e->getMessage()]);
        }
    }
}

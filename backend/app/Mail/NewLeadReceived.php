<?php

namespace App\Mail;

use App\Models\Lead;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * Sent to the site owner whenever someone submits the contact form.
 */
class NewLeadReceived extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Lead $lead) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            // "Reply" in your inbox goes straight to the person who enquired.
            replyTo: [new Address($this->lead->email, $this->lead->name)],
            subject: "New enquiry from {$this->lead->name}",
        );
    }

    public function content(): Content
    {
        return new Content(markdown: 'mail.leads.new');
    }
}

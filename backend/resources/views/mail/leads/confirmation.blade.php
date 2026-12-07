<x-mail::message>
# Thanks, {{ $lead->name }}!

We've received your message and a member of our engineering team will reply
within one business day with next steps.

**What you sent us**

{{ $lead->message }}

If you'd like to add anything — links, documents or a deadline — simply reply to this email.

<x-mail::button :url="config('alvador.frontend_url')">
Visit Alvador Eagle
</x-mail::button>

Best regards,<br>
The Alvador Eagle team
</x-mail::message>

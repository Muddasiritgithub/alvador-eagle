<x-mail::message>
# New project enquiry

**{{ $lead->name }}** ({{ $lead->email }}) just got in touch through the website.

<x-mail::table>
| Field   | Details |
|:--------|:--------|
| Company | {{ $lead->company ?? '—' }} |
| Service | {{ $lead->service?->label() ?? '—' }} |
| Budget  | {{ $lead->budget ?? '—' }} |
</x-mail::table>

**Message**

{{ $lead->message }}

<x-mail::button :url="'mailto:' . $lead->email">
Reply to {{ $lead->name }}
</x-mail::button>

Received {{ $lead->created_at->toDayDateTimeString() }}
</x-mail::message>

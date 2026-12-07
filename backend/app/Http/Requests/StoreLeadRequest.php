<?php

namespace App\Http\Requests;

use App\Enums\Service;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * Validates the public contact form.
 * Mirrors the zod schema in components/sections/contact.tsx — keep both in sync.
 */
class StoreLeadRequest extends FormRequest
{
    public const BUDGETS = ['Under $10k', '$10k – $25k', '$25k – $75k', '$75k+'];

    public function authorize(): bool
    {
        return true; // public endpoint
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'string', 'email:rfc', 'max:255'],
            'company' => ['nullable', 'string', 'max:120'],
            'service' => ['nullable', Rule::enum(Service::class)],
            'budget' => ['nullable', Rule::in(self::BUDGETS)],
            'message' => ['required', 'string', 'min:20', 'max:5000'],
            // Honeypot: a hidden field real visitors never fill in.
            'website' => ['nullable', 'string', 'max:255'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Please enter your name.',
            'email.email' => 'Please enter a valid email.',
            'message.min' => 'Tell us a little more (20+ characters).',
        ];
    }

    /** Trim text inputs and turn empty strings into null before validating. */
    protected function prepareForValidation(): void
    {
        $clean = fn ($v) => is_string($v) && trim($v) !== '' ? trim($v) : null;

        $this->merge([
            'name' => $clean($this->input('name')),
            'email' => $clean($this->input('email')),
            'company' => $clean($this->input('company')),
            'service' => $clean($this->input('service')),
            'budget' => $clean($this->input('budget')),
            'message' => $clean($this->input('message')),
        ]);
    }

    public function isSpam(): bool
    {
        return filled($this->input('website'));
    }
}

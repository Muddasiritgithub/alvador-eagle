<?php

namespace App\Models;

use App\Enums\LeadStatus;
use App\Enums\Service;
use Database\Factories\LeadFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Prunable;

class Lead extends Model
{
    /** @use HasFactory<LeadFactory> */
    use HasFactory, Prunable;

    /**
     * Enquiries older than 24 months are deleted automatically (see routes/console.php),
     * as promised in the website's Privacy Policy.
     */
    public function prunable(): Builder
    {
        return static::where('created_at', '<', now()->subMonths(24));
    }

    /**
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'company',
        'service',
        'budget',
        'message',
        'status',
        'source',
        'ip_address',
        'notes',
    ];

    /**
     * @var list<string>
     */
    protected $hidden = [
        'ip_address',
    ];

    /**
     * @return array<string, class-string>
     */
    protected function casts(): array
    {
        return [
            'status' => LeadStatus::class,
            'service' => Service::class,
            'notified_at' => 'datetime',
        ];
    }
}

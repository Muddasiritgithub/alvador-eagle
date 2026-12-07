<?php

namespace App\Enums;

/**
 * Services a visitor can pick on the contact form.
 * Values must match the `key`s in the frontend's lib/site-data.ts.
 */
enum Service: string
{
    case Web = 'web';
    case Mobile = 'mobile';
    case Games = 'games';
    case AI = 'ai';
    case Design = 'design';
    case Seo = 'seo';
    case Ads = 'ads';
    case Content = 'content';
    case Ecommerce = 'ecommerce';
    case Cloud = 'cloud';

    /** Human-friendly name, used in emails. */
    public function label(): string
    {
        return match ($this) {
            self::Web => 'Website development',
            self::Mobile => 'Mobile apps',
            self::Games => 'Game development',
            self::AI => 'AI & automation',
            self::Design => 'UI/UX & graphic design',
            self::Seo => 'SEO',
            self::Ads => 'Digital ads',
            self::Content => 'Content writing',
            self::Ecommerce => 'E-commerce stores',
            self::Cloud => 'Hosting & maintenance',
        };
    }
}

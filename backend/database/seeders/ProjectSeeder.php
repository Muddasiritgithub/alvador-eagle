<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

/**
 * Portfolio projects shown on the website. These are SAMPLE concept builds —
 * replace them with real work (via the admin API or by editing this file).
 * Kept in sync with the fallback list in the frontend's lib/site-data.ts.
 */
class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'slug' => 'harbourline',
                'name' => 'Harbourline',
                'category' => 'Web',
                'year' => '2026',
                'title' => 'Live freight & fleet tracking platform',
                'description' => 'A dispatch control room for logistics teams: every truck on one live map, smart ETAs and a single hub for carrier APIs.',
                'features' => ['Live vehicle map', 'ETA predictions', 'Carrier API hub'],
                'stack' => ['Next.js', 'Laravel', 'MySQL', 'WebSockets'],
                'mockup' => 'map',
                'cover' => ['variant' => 'orbits', 'seed' => 7, 'palette' => ['#0B1A33', '#2F7FE8', '#1FA55B']],
            ],
            [
                'slug' => 'sky-courier',
                'name' => 'Sky Courier',
                'category' => 'Games',
                'year' => '2026',
                'title' => 'Casual arcade game for iOS & Android',
                'description' => 'Guide a courier eagle through storms, collect coins and deliver parcels across 60 hand-crafted sky levels.',
                'features' => ['60 levels', 'Daily challenges', 'Global leaderboards'],
                'stack' => ['Unity', 'C#', 'Laravel'],
                'mockup' => 'game',
                'cover' => ['variant' => 'dots', 'seed' => 64, 'palette' => ['#0A1A3A', '#2F7FE8', '#FFC94D']],
            ],
            [
                'slug' => 'medora',
                'name' => 'Medora',
                'category' => 'Mobile',
                'year' => '2026',
                'title' => 'Telehealth app with 90-second onboarding',
                'description' => 'Book a doctor, join a secure video visit and receive prescriptions — all from one calm, accessible mobile app.',
                'features' => ['Video visits', 'E-prescriptions', 'Smart booking'],
                'stack' => ['React Native', 'Laravel', 'WebRTC'],
                'mockup' => 'health',
                'cover' => ['variant' => 'waves', 'seed' => 21, 'palette' => ['#062B1C', '#1FA55B', '#FFC94D']],
            ],
            [
                'slug' => 'kestrel',
                'name' => 'Kestrel',
                'category' => 'Web',
                'year' => '2025',
                'title' => 'Multi-currency finance dashboard',
                'description' => 'Balances, cash flow and FX exposure across every account in real time, with exportable audit trails.',
                'features' => ['Multi-currency ledger', 'Cash-flow forecasts', 'Audit export'],
                'stack' => ['Next.js', 'TypeScript', 'MySQL'],
                'mockup' => 'finance',
                'cover' => ['variant' => 'dots', 'seed' => 42, 'palette' => ['#1F1300', '#F5A623', '#FF7A1A']],
            ],
            [
                'slug' => 'brightsmile',
                'name' => 'BrightSmile Clinics',
                'category' => 'Marketing',
                'year' => '2026',
                'title' => 'SEO, ads & content growth campaign',
                'description' => 'A full growth engine for a dental clinic chain: technical SEO, local search, Google Ads and a weekly blog.',
                'features' => ['Local SEO', 'Google Ads', 'Content calendar'],
                'stack' => ['Search Console', 'Google Ads', 'WordPress'],
                'mockup' => 'growth',
                'cover' => ['variant' => 'bars', 'seed' => 19, 'palette' => ['#062B1C', '#1FA55B', '#2F7FE8']],
            ],
            [
                'slug' => 'verdant',
                'name' => 'Verdant Tutor',
                'category' => 'AI',
                'year' => '2026',
                'title' => 'AI tutor that gives feedback in seconds',
                'description' => 'Students submit essays and get rubric-based feedback instantly, while teachers review and approve with one click.',
                'features' => ['Rubric-aware AI', 'Teacher review loop', 'Progress reports'],
                'stack' => ['LLM APIs', 'Laravel', 'Python'],
                'mockup' => 'chat',
                'cover' => ['variant' => 'bars', 'seed' => 5, 'palette' => ['#2A0B08', '#E8352B', '#FFC94D']],
            ],
            [
                'slug' => 'saffron',
                'name' => 'Saffron',
                'category' => 'Mobile',
                'year' => '2025',
                'title' => 'Restaurant ordering & loyalty app',
                'description' => 'Browse the menu, customise dishes and reorder favourites in two taps — with rewards that bring customers back.',
                'features' => ['One-tap reorder', 'Loyalty rewards', 'Live order status'],
                'stack' => ['React Native', 'Laravel', 'MySQL'],
                'mockup' => 'menu',
                'cover' => ['variant' => 'waves', 'seed' => 88, 'palette' => ['#2B1100', '#FF7A1A', '#F5A623']],
            ],
            [
                'slug' => 'beacon',
                'name' => 'Beacon',
                'category' => 'AI',
                'year' => '2026',
                'title' => 'AI-powered support inbox',
                'description' => 'Every email, chat and ticket in one inbox. AI drafts replies, tags urgency and routes each issue to the right person.',
                'features' => ['AI reply drafts', 'Auto-triage', 'Shared inbox'],
                'stack' => ['Next.js', 'Laravel', 'LLM APIs'],
                'mockup' => 'inbox',
                'cover' => ['variant' => 'orbits', 'seed' => 31, 'palette' => ['#0A1330', '#2F7FE8', '#E8352B']],
            ],
        ];

        foreach ($projects as $order => $data) {
            Project::updateOrCreate(
                ['slug' => $data['slug']],
                [...$data, 'sort_order' => $order, 'is_published' => true],
            );
        }
    }
}

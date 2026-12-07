<?php

namespace App\Enums;

/**
 * Portfolio filter categories. Values match the frontend filter labels.
 */
enum ProjectCategory: string
{
    case Web = 'Web';
    case Mobile = 'Mobile';
    case AI = 'AI';
    case Games = 'Games';
    case Marketing = 'Marketing';
}

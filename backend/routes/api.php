<?php

use App\Http\Controllers\Api\Admin\LeadController as AdminLeadController;
use App\Http\Controllers\Api\Admin\ProjectController as AdminProjectController;
use App\Http\Controllers\Api\Admin\StatsController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\LeadController;
use App\Http\Controllers\Api\ProjectController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API routes — every URL here is prefixed with /api
|--------------------------------------------------------------------------
*/

// ---- Public (used by the website) ----------------------------------------
Route::post('/leads', [LeadController::class, 'store'])->middleware('throttle:leads');
Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{project}', [ProjectController::class, 'show']);

// ---- Auth (admin panel) ---------------------------------------------------
Route::post('/auth/login', [AuthController::class, 'login'])->middleware('throttle:login');

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // ---- Admin only -------------------------------------------------------
    Route::middleware('admin')->prefix('admin')->name('admin.')->group(function () {
        Route::get('stats', StatsController::class)->name('stats');
        Route::apiResource('leads', AdminLeadController::class)->except('store');
        Route::apiResource('projects', AdminProjectController::class);
    });
});

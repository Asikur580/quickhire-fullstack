<?php

use App\Http\Controllers\Api\ApplicationController;
use App\Http\Controllers\Api\JobController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| QuickHire API Routes
|--------------------------------------------------------------------------
|
| All routes are prefixed with /api (set in bootstrap/app.php).
| Admin routes are grouped under /api/admin — in production you would
| protect these with middleware('auth:sanctum') or a custom admin gate.
|
*/

// ── Public Job Endpoints ─────────────────────────────────────────────────
Route::prefix('jobs')->group(function () {
    // GET /api/jobs             — List/search/filter jobs
    Route::get('/', [JobController::class, 'index']);

    // GET /api/jobs/featured    — Featured jobs for home page
    Route::get('/featured', [JobController::class, 'featured']);

    // GET /api/jobs/categories  — Category counts
    Route::get('/categories', [JobController::class, 'categories']);

    // GET /api/jobs/{id}        — Single job detail
    Route::get('/{job}', [JobController::class, 'show']);
});

// ── Public Application Endpoint ──────────────────────────────────────────
// POST /api/applications       — Submit a job application
Route::post('/applications', [ApplicationController::class, 'store']);

// ── Admin Endpoints ──────────────────────────────────────────────────────
// In a production app, wrap these in: ->middleware('auth:sanctum', 'admin')
Route::prefix('admin')->group(function () {

    // Jobs management
    Route::prefix('jobs')->group(function () {
        // GET  /api/admin/jobs          — List all jobs (inc. inactive)
        Route::get('/', [JobController::class, 'adminIndex']);

        // POST /api/admin/jobs          — Create a new job
        Route::post('/', [JobController::class, 'store']);

        // PUT  /api/admin/jobs/{id}     — Update a job
        Route::put('/{job}', [JobController::class, 'update']);

        // DELETE /api/admin/jobs/{id}   — Delete a job
        Route::delete('/{job}', [JobController::class, 'destroy']);

        // PATCH /api/admin/jobs/{id}/toggle — Toggle active status
        Route::patch('/{job}/toggle', [JobController::class, 'toggleActive']);
    });

    // Applications management
    Route::prefix('applications')->group(function () {
        // GET  /api/admin/applications       — List all applications
        Route::get('/', [ApplicationController::class, 'index']);

        // GET  /api/admin/applications/{id}  — View single application
        Route::get('/{application}', [ApplicationController::class, 'show']);

        // DELETE /api/admin/applications/{id} — Delete application
        Route::delete('/{application}', [ApplicationController::class, 'destroy']);
    });
});

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreJobRequest;
use App\Models\Job;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class JobController extends Controller
{
    /**
     * GET /api/jobs
     * List all jobs with optional search and filtering.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Job::active()->latest();

        // Keyword search
        if ($request->filled('search')) {
            $query->search($request->search);
        }

        // Filter by category
        if ($request->filled('category') && $request->category !== 'All') {
            $query->category($request->category);
        }

        // Filter by location
        if ($request->filled('location')) {
            $query->location($request->location);
        }

        // Filter by job type
        if ($request->filled('type')) {
            $query->type($request->type);
        }

        // Pagination (default 20 per page)
        $perPage = min((int) $request->get('per_page', 20), 100);
        $jobs = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data'    => $jobs->items(),
            'meta'    => [
                'current_page' => $jobs->currentPage(),
                'last_page'    => $jobs->lastPage(),
                'per_page'     => $jobs->perPage(),
                'total'        => $jobs->total(),
            ],
        ]);
    }

    /**
     * GET /api/jobs/featured
     * Get featured jobs (used for home page spotlight).
     */
    public function featured(): JsonResponse
    {
        $jobs = Job::active()->featured()->latest()->take(8)->get();

        return response()->json([
            'success' => true,
            'data'    => $jobs,
        ]);
    }

    /**
     * GET /api/jobs/categories
     * Get job counts per category for the explore section.
     */
    public function categories(): JsonResponse
    {
        $counts = Job::active()
            ->selectRaw('category, COUNT(*) as count')
            ->groupBy('category')
            ->pluck('count', 'category');

        return response()->json([
            'success' => true,
            'data'    => $counts,
        ]);
    }

    /**
     * GET /api/jobs/{id}
     * Show a single job with its application count.
     */
    public function show(Job $job): JsonResponse
    {
        // Load related jobs in the same category (max 3)
        $related = Job::active()
            ->where('id', '!=', $job->id)
            ->where('category', $job->category)
            ->latest()
            ->take(3)
            ->get(['id', 'title', 'company', 'company_color', 'location', 'type', 'category', 'salary', 'created_at']);

        return response()->json([
            'success' => true,
            'data'    => $job,
            'related' => $related,
        ]);
    }

    /**
     * POST /api/jobs
     * Create a new job listing (Admin).
     */
    public function store(StoreJobRequest $request): JsonResponse
    {
        $job = Job::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Job listing created successfully.',
            'data'    => $job,
        ], 201);
    }

    /**
     * PUT /api/jobs/{id}
     * Update an existing job listing (Admin).
     */
    public function update(StoreJobRequest $request, Job $job): JsonResponse
    {
        $job->update($request->validated());

        return response()->json([
            'success' => true,
            'message' => 'Job listing updated successfully.',
            'data'    => $job->fresh(),
        ]);
    }

    /**
     * DELETE /api/jobs/{id}
     * Delete a job listing and its applications (Admin).
     */
    public function destroy(Job $job): JsonResponse
    {
        // Delete associated applications first
        $job->applications()->delete();
        $job->delete();

        return response()->json([
            'success' => true,
            'message' => 'Job listing deleted successfully.',
        ]);
    }

    /**
     * GET /api/admin/jobs
     * Admin: list all jobs (including inactive) with application counts.
     */
    public function adminIndex(): JsonResponse
    {
        $jobs = Job::withCount('applications')
            ->latest()
            ->paginate(50);

        return response()->json([
            'success' => true,
            'data'    => $jobs->items(),
            'meta'    => [
                'current_page' => $jobs->currentPage(),
                'last_page'    => $jobs->lastPage(),
                'total'        => $jobs->total(),
            ],
        ]);
    }

    /**
     * PATCH /api/admin/jobs/{id}/toggle
     * Admin: toggle a job's active status.
     */
    public function toggleActive(Job $job): JsonResponse
    {
        $job->update(['is_active' => !$job->is_active]);

        return response()->json([
            'success' => true,
            'message' => $job->is_active ? 'Job activated.' : 'Job deactivated.',
            'data'    => $job,
        ]);
    }
}

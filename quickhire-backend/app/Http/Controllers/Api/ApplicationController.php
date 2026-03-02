<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreApplicationRequest;
use App\Models\Application;
use App\Models\Job;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    /**
     * POST /api/applications
     * Submit a job application.
     */
    public function store(StoreApplicationRequest $request): JsonResponse
    {
        // Ensure the job exists and is active
        $job = Job::active()->findOrFail($request->job_id);

        // Prevent duplicate applications from same email for same job
        $exists = Application::where('job_id', $request->job_id)
            ->where('email', $request->email)
            ->exists();

        if ($exists) {
            return response()->json([
                'success' => false,
                'message' => 'You have already applied to this position.',
            ], 422);
        }

        $application = Application::create($request->validated());

        return response()->json([
            'success' => true,
            'message' => "Your application for \"{$job->title}\" has been submitted successfully. We'll be in touch!",
            'data'    => [
                'id'         => $application->id,
                'job_title'  => $job->title,
                'company'    => $job->company,
                'created_at' => $application->created_at,
            ],
        ], 201);
    }

    /**
     * GET /api/admin/applications
     * Admin: list all applications with job details.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Application::with('job:id,title,company,category')
            ->latest();

        // Filter by job
        if ($request->filled('job_id')) {
            $query->where('job_id', $request->job_id);
        }

        $applications = $query->paginate(50);

        return response()->json([
            'success' => true,
            'data'    => $applications->items(),
            'meta'    => [
                'current_page' => $applications->currentPage(),
                'last_page'    => $applications->lastPage(),
                'total'        => $applications->total(),
            ],
        ]);
    }

    /**
     * GET /api/admin/applications/{id}
     * Admin: view a single application.
     */
    public function show(Application $application): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data'    => $application->load('job:id,title,company,category,location,type'),
        ]);
    }

    /**
     * DELETE /api/admin/applications/{id}
     * Admin: delete an application.
     */
    public function destroy(Application $application): JsonResponse
    {
        $application->delete();

        return response()->json([
            'success' => true,
            'message' => 'Application deleted.',
        ]);
    }
}

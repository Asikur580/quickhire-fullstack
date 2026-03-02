<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     * Creates the job_listings table.
     * We use 'job_listings' instead of 'jobs' because Laravel uses
     * 'jobs' internally for its queue system.
     */
    public function up(): void
    {
        Schema::create('job_listings', function (Blueprint $table) {
            $table->id();

            // Core job info
            $table->string('title');
            $table->string('company');
            $table->string('company_color', 20)->default('#4F46E5');

            // Location and classification
            $table->string('location');
            $table->string('category');   // Design, Engineering, Marketing, etc.
            $table->string('type');       // Full Time, Part Time, Contract, Remote, Internship
            $table->string('salary', 100)->nullable();

            // Rich content (stored as JSON for arrays)
            $table->text('description');
            $table->json('responsibilities');
            $table->json('requirements');
            $table->json('nice_to_have')->nullable();

            // Status flags
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_active')->default(true);

            $table->timestamps();

            // Indexes for common queries
            $table->index('category');
            $table->index('location');
            $table->index('type');
            $table->index('is_active');
            $table->index('is_featured');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_listings');
    }
};

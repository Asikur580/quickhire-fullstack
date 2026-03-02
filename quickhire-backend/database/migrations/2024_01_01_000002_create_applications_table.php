<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     * Creates the applications table with a FK to job_listings.
     */
    public function up(): void
    {
        Schema::create('applications', function (Blueprint $table) {
            $table->id();

            // Foreign key to the job being applied to
            $table->foreignId('job_id')
                  ->constrained('job_listings')
                  ->onDelete('cascade');

            // Applicant details
            $table->string('name');
            $table->string('email');
            $table->string('resume_link', 2048);  // URL — longer max
            $table->text('cover_note');

            $table->timestamps();

            // Index for lookups by job or email
            $table->index('job_id');
            $table->index('email');

            // Prevent duplicate applications
            $table->unique(['job_id', 'email'], 'unique_application_per_job');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('applications');
    }
};

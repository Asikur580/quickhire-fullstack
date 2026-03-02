<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\Job;
use Illuminate\Database\Seeder;

class ApplicationSeeder extends Seeder
{
    public function run(): void
    {
        $jobs = Job::all();

        if ($jobs->isEmpty()) {
            $this->command->warn('No jobs found — skipping application seed.');
            return;
        }

        $sampleApplicants = [
            ['name' => 'Alice Johnson',  'email' => 'alice@example.com',   'resume_link' => 'https://drive.google.com/file/d/alice-resume'],
            ['name' => 'Bob Smith',      'email' => 'bob@example.com',     'resume_link' => 'https://linkedin.com/in/bobsmith'],
            ['name' => 'Clara Davis',    'email' => 'clara@example.com',   'resume_link' => 'https://claradavis.com/resume.pdf'],
            ['name' => 'David Chen',     'email' => 'david@example.com',   'resume_link' => 'https://github.com/davidchen/resume'],
            ['name' => 'Eva Martinez',   'email' => 'eva@example.com',     'resume_link' => 'https://dropbox.com/sh/eva-resume'],
        ];

        $coverNotes = [
            'I am excited to apply for this role. My background in the industry aligns perfectly with what you are looking for, and I believe I can contribute significantly to your team\'s success from day one.',
            'Having followed your company for years, I know this is where I want to grow my career. My skills and passion make me a strong candidate, and I look forward to discussing how I can add value.',
            'This opportunity resonates deeply with my professional goals. I have spent the last several years building expertise in this domain and am ready to bring that experience to a forward-thinking company like yours.',
        ];

        $count = 0;
        foreach ($jobs->take(6) as $job) {
            // Add 1-3 applications per job
            $numApps = rand(1, 3);
            $used = [];
            for ($i = 0; $i < $numApps; $i++) {
                $applicant = $sampleApplicants[($count + $i) % count($sampleApplicants)];
                if (in_array($applicant['email'], $used)) continue;
                $used[] = $applicant['email'];

                Application::create([
                    'job_id'     => $job->id,
                    'name'       => $applicant['name'],
                    'email'      => $applicant['email'],
                    'resume_link'=> $applicant['resume_link'],
                    'cover_note' => $coverNotes[$i % count($coverNotes)],
                ]);
                $count++;
            }
        }

        $this->command->info("✅ Seeded {$count} sample applications.");
    }
}

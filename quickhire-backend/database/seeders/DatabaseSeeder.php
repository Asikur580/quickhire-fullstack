<?php

namespace Database\Seeders;

use App\Models\Job;
use App\Models\Application;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            JobSeeder::class,
            ApplicationSeeder::class,
        ]);
    }
}

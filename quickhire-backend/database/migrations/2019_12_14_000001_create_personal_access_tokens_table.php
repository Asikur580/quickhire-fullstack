<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('personal_access_tokens', function (Blueprint $row) {
            $row->id();
            $row->morphs('tokenable');
            $row->string('name');
            $row->string('token', 64)->unique();
            $row->text('abilities')->nullable();
            $row->timestamp('last_used_at')->nullable();
            $row->timestamp('expires_at')->nullable();
            $row->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('personal_access_tokens');
    }
};

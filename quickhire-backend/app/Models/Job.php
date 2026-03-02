<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Job extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     * Override default because 'jobs' is a reserved Laravel table name.
     */
    protected $table = 'job_listings';

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'title',
        'company',
        'company_color',
        'location',
        'category',
        'type',
        'salary',
        'description',
        'responsibilities',
        'requirements',
        'nice_to_have',
        'is_featured',
        'is_active',
    ];

    /**
     * The attributes that should be cast.
     */
    protected $casts = [
        'responsibilities' => 'array',
        'requirements'     => 'array',
        'nice_to_have'     => 'array',
        'is_featured'      => 'boolean',
        'is_active'        => 'boolean',
    ];

    /**
     * The attributes that should be appended to the model's array form.
     */
    protected $appends = ['applications_count'];

    /**
     * Get all applications for this job.
     */
    public function applications(): HasMany
    {
        return $this->hasMany(Application::class);
    }

    /**
     * Get the total number of applications.
     */
    public function getApplicationsCountAttribute(): int
    {
        return $this->applications()->count();
    }

    /**
     * Scope to only active listings.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope to featured listings.
     */
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    /**
     * Scope to search by keyword (title, company, description).
     */
    public function scopeSearch($query, string $keyword)
    {
        return $query->where(function ($q) use ($keyword) {
            $q->where('title', 'like', "%{$keyword}%")
              ->orWhere('company', 'like', "%{$keyword}%")
              ->orWhere('description', 'like', "%{$keyword}%");
        });
    }

    /**
     * Scope to filter by category.
     */
    public function scopeCategory($query, string $category)
    {
        return $query->where('category', $category);
    }

    /**
     * Scope to filter by location.
     */
    public function scopeLocation($query, string $location)
    {
        return $query->where('location', 'like', "%{$location}%");
    }

    /**
     * Scope to filter by job type.
     */
    public function scopeType($query, string $type)
    {
        return $query->where('type', $type);
    }
}

<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;

class StoreJobRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     * In a production app you'd check for admin role/token here.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        return [
            'title'            => ['required', 'string', 'min:3', 'max:255'],
            'company'          => ['required', 'string', 'min:2', 'max:255'],
            'company_color'    => ['nullable', 'string', 'regex:/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/'],
            'location'         => ['required', 'string', 'max:255'],
            'category'         => ['required', 'string', 'in:Design,Engineering,Marketing,Sales,Finance,Technology,Business,Human Resource'],
            'type'             => ['required', 'string', 'in:Full Time,Part Time,Contract,Remote,Internship'],
            'salary'           => ['nullable', 'string', 'max:100'],
            'description'      => ['required', 'string', 'min:50'],
            'responsibilities' => ['required', 'array', 'min:1'],
            'responsibilities.*' => ['required', 'string', 'max:500'],
            'requirements'     => ['required', 'array', 'min:1'],
            'requirements.*'   => ['required', 'string', 'max:500'],
            'nice_to_have'     => ['nullable', 'array'],
            'nice_to_have.*'   => ['string', 'max:500'],
            'is_featured'      => ['boolean'],
            'is_active'        => ['boolean'],
        ];
    }

    /**
     * Custom human-readable validation messages.
     */
    public function messages(): array
    {
        return [
            'title.required'            => 'Job title is required.',
            'title.min'                 => 'Job title must be at least 3 characters.',
            'company.required'          => 'Company name is required.',
            'location.required'         => 'Location is required.',
            'category.required'         => 'Please select a category.',
            'category.in'               => 'Invalid category selected.',
            'type.required'             => 'Please select a job type.',
            'type.in'                   => 'Invalid job type selected.',
            'description.required'      => 'Job description is required.',
            'description.min'           => 'Description must be at least 50 characters.',
            'responsibilities.required' => 'At least one responsibility is required.',
            'responsibilities.min'      => 'At least one responsibility is required.',
            'requirements.required'     => 'At least one requirement is required.',
            'requirements.min'          => 'At least one requirement is required.',
            'company_color.regex'       => 'Company color must be a valid hex color (e.g. #4F46E5).',
        ];
    }

    /**
     * Return JSON error responses instead of redirects.
     */
    protected function failedValidation(Validator $validator): never
    {
        throw new HttpResponseException(
            response()->json([
                'success' => false,
                'message' => 'Validation failed.',
                'errors'  => $validator->errors(),
            ], 422)
        );
    }
}

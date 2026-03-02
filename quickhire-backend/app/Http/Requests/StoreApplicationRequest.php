<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;

class StoreApplicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'job_id'     => ['required', 'integer', 'exists:job_listings,id'],
            'name'       => ['required', 'string', 'min:2', 'max:255'],
            'email'      => ['required', 'string', 'email:rfc,dns', 'max:255'],
            'resume_link'=> ['required', 'url', 'max:2048'],
            'cover_note' => ['required', 'string', 'min:50', 'max:5000'],
        ];
    }

    public function messages(): array
    {
        return [
            'job_id.required'      => 'Job reference is required.',
            'job_id.exists'        => 'The selected job no longer exists.',
            'name.required'        => 'Your full name is required.',
            'name.min'             => 'Name must be at least 2 characters.',
            'email.required'       => 'Email address is required.',
            'email.email'          => 'Please enter a valid email address.',
            'resume_link.required' => 'Resume link is required.',
            'resume_link.url'      => 'Resume link must be a valid URL (e.g. https://drive.google.com/...).',
            'cover_note.required'  => 'Cover note is required.',
            'cover_note.min'       => 'Cover note must be at least 50 characters.',
            'cover_note.max'       => 'Cover note may not exceed 5000 characters.',
        ];
    }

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

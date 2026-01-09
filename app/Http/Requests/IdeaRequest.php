<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class IdeaRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // All authenticated users can submit ideas
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'problem_opportunity' => 'required|string',
            'ai_benefits' => 'required|string',
            'beneficiaries' => 'required|string',
            'proposed_solution' => 'required|string',
            'deployment_scope' => 'required|string',
            'implementation_timeline' => 'required|string',
            'status' => 'required|in:draft,submitted,in_sharpening',
            'attachments' => 'nullable|array',
            'attachments.*' => 'file|max:10240|mimes:pdf,png,jpg,jpeg,svg,csv,xlsx', // 10MB max
        ];
    }
}

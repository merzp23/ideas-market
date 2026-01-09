<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Idea extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'proposer_id',
        'problem_opportunity',
        'ai_benefits',
        'beneficiaries',
        'proposed_solution',
        'deployment_scope',
        'implementation_timeline',
        'status',
        'assigned_sharpener_id',
        'committee_decision',
        'committee_notes',
        'claimed_by',
        'poc_status',
    ];

    protected $casts = ['created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function proposer()
    {
        return $this->belongsTo(User::class, 'proposer_id');
    }
    public function sharpener()
    {
        return $this->belongsTo(User::class, 'assigned_sharpener_id');
    }
    public function claimedBy()
    {
        return $this->belongsTo(User::class, 'claimed_by');
    }
    public function attachments()
    {
        return $this->hasMany(Attachment::class);
    }
    public function comments()
    {
        return $this->hasMany(Comment::class);
    }
    public function evaluations()
    {
        return $this->hasMany(Evaluation::class);
    }
    public function judgeAssignments()
    {
        return $this->hasMany(JudgeAssignment::class);
    }

    public function committeeAssignments()
    {
        return $this->hasMany(CommitteeAssignment::class);
    }

    public function assignedJudges()
    {
        return $this->belongsToMany(User::class, 'judge_assignments', 'idea_id', 'judge_id')
            ->withTimestamps();
    }

    public function assignedCommitteeMembers()
    {
        return $this->belongsToMany(User::class, 'committee_assignments', 'idea_id', 'committee_member_id')
            ->withTimestamps();
    }

    public function scopeByStatus($query, $status)
    {
        return $query->where('status', $status);
    }
    public function scopeMyIdeas($query, $userId)
    {
        return $query->where('proposer_id', $userId);
    }
    public function scopeDrafts($query)
    {
        return $query->where('status', 'draft');
    }
    public function scopeSubmitted($query)
    {
        return $query->where('status', 'submitted');
    }
    public function scopeForSharpening($query)
    {
        return $query->whereIn('status', ['submitted', 'in_sharpening']);
    }

    public function getStatusLabelAttribute()
    {
        $labels = [
            'draft' => 'Draft',
            'submitted' => 'Submitted',
            'in_sharpening' => 'In Sharpening',
            'approved' => 'Approved (GO)',
            'rejected' => 'Rejected (KILL)'
        ];
        return $labels[$this->status] ?? $this->status;
    }

    public function getStatusColorAttribute()
    {
        $colors = ['draft' => 'gray', 'submitted' => 'blue', 'approved' => 'green', 'rejected' => 'red'];
        return $colors[$this->status] ?? 'gray';
    }

    public function getTitleAttribute()
    {
        return \Str::limit($this->problem_opportunity, 100);
    }
}

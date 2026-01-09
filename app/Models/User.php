<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'department',
        'is_admin',
        'can_propose',
        'can_sharpen',
        'can_judge',
        'can_decide',
        'can_orchestrate',
        'is_it_team',
        'avatar',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_admin' => 'boolean',
            'can_propose' => 'boolean',
            'can_sharpen' => 'boolean',
            'can_judge' => 'boolean',
            'can_decide' => 'boolean',
            'can_orchestrate' => 'boolean',
            'is_it_team' => 'boolean',
        ];
    }

    /**
     * Get the ideas created by this user.
     */
    public function ideas()
    {
        return $this->hasMany(Idea::class, 'created_by');
    }

    /**
     * Get the ideas assigned to this user for sharpening.
     */
    public function assignedIdeas()
    {
        return $this->hasMany(Idea::class, 'assigned_sharpener_id');
    }

    /**
     * Get the evaluations made by this user.
     */
    public function evaluations()
    {
        return $this->hasMany(Evaluation::class, 'judge_id');
    }

    /**
     * Get the comments made by this user.
     */
    public function comments()
    {
        return $this->hasMany(Comment::class);
    }

    /**
     * Get the ideas claimed by this user (IT team).
     */
    public function claimedIdeas()
    {
        return $this->hasMany(Idea::class, 'claimed_by_id');
    }

    /**
     * Get ideas assigned to this user as a judge.
     */
    public function assignedIdeasAsJudge()
    {
        return $this->belongsToMany(Idea::class, 'judge_assignments', 'judge_id', 'idea_id')
            ->withTimestamps();
    }

    /**
     * Get ideas assigned to this user as a committee member.
     */
    public function assignedIdeasAsCommitteeMember()
    {
        return $this->belongsToMany(Idea::class, 'committee_assignments', 'committee_member_id', 'idea_id')
            ->withTimestamps();
    }

    /**
     * Scope a query to only include users who can sharpen.
     */
    public function scopeSharpeners($query)
    {
        return $query->where('can_sharpen', true);
    }

    /**
     * Scope a query to only include users who can judge.
     */
    public function scopeJudges($query)
    {
        return $query->where('can_judge', true);
    }

    /**
     * Scope a query to only include committee members.
     */
    public function scopeCommitteeMembers($query)
    {
        return $query->where('can_decide', true);
    }

    /**
     * Scope a query to only include IT team members.
     */
    public function scopeItTeam($query)
    {
        return $query->where('is_it_team', true);
    }

    /**
     * Check if the user has any permission.
     */
    public function hasAnyPermission(): bool
    {
        return $this->is_admin
            || $this->can_propose
            || $this->can_sharpen
            || $this->can_judge
            || $this->can_decide
            || $this->can_orchestrate
            || $this->is_it_team;
    }

    /**
     * Get user's role labels.
     */
    public function getRoleLabelsAttribute(): array
    {
        $roles = [];

        if ($this->is_admin)
            $roles[] = 'Admin';
        if ($this->can_propose)
            $roles[] = 'Proposer';
        if ($this->can_sharpen)
            $roles[] = 'Sharpener';
        if ($this->can_judge)
            $roles[] = 'Judge';
        if ($this->can_decide)
            $roles[] = 'Committee';
        if ($this->can_orchestrate)
            $roles[] = 'Orchestrator';
        if ($this->is_it_team)
            $roles[] = 'IT Team';

        return $roles;
    }
}

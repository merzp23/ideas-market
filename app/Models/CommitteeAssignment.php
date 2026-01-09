<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CommitteeAssignment extends Model
{
    use HasFactory;

    protected $fillable = ['idea_id', 'committee_member_id', 'assigned_by'];

    public function idea(): BelongsTo
    {
        return $this->belongsTo(Idea::class);
    }

    public function committeeMember(): BelongsTo
    {
        return $this->belongsTo(User::class, 'committee_member_id');
    }

    public function assignedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_by');
    }
}

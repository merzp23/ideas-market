<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Evaluation extends Model
{
    use HasFactory;

    protected $fillable = [
        'idea_id',
        'user_id',
        'score_market_need',
        'comment_market_need',
        'score_expected_benefits',
        'comment_expected_benefits',
        'score_strategic_fit',
        'comment_strategic_fit',
        'score_technical_feasibility',
        'comment_technical_feasibility',
        'score_resource_sponsor',
        'comment_resource_sponsor',
        'score_risk_assessment',
        'comment_risk_assessment',
        'score_scalability',
        'comment_scalability',
        'total_score',
        'comment',
    ];

    public function idea(): BelongsTo
    {
        return $this->belongsTo(Idea::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}

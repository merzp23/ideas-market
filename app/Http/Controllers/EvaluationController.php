<?php

namespace App\Http\Controllers;

use App\Models\Evaluation;
use App\Models\Idea;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class EvaluationController extends Controller
{
    public function index()
    {
        if (!auth()->user()->can_judge) {
            abort(403, 'Only judges can access this area.');
        }

        // Show only ideas assigned to this judge that they haven't evaluated yet
        $ideas = Idea::whereHas('judgeAssignments', function ($query) {
            $query->where('judge_id', auth()->id());
        })
            ->whereDoesntHave('evaluations', function ($query) {
                $query->where('user_id', auth()->id());
            })
            ->with(['proposer', 'assignedJudges'])
            ->latest()
            ->get();

        return inertia('Evaluation/Index', [
            'ideas' => $ideas
        ]);
    }

    public function create(Idea $idea)
    {
        if (!auth()->user()->can_judge) {
            abort(403);
        }

        // Check if this judge is assigned to evaluate this idea
        if (!$idea->assignedJudges()->where('users.id', auth()->id())->exists()) {
            abort(403, 'You are not assigned to evaluate this idea.');
        }

        if ($idea->evaluations()->where('user_id', auth()->id())->exists()) {
            return redirect()->route('evaluation.index')->with('error', 'You have already evaluated this idea.');
        }

        return inertia('Evaluation/Create', [
            'idea' => $idea->load(['proposer', 'attachments']),
        ]);
    }

    public function store(Request $request, Idea $idea)
    {
        if (!auth()->user()->can_judge) {
            abort(403);
        }

        if ($idea->evaluations()->where('user_id', auth()->id())->exists()) {
            return redirect()->route('evaluation.index')->with('error', 'You have already evaluated this idea.');
        }

        $validated = $request->validate([
            'score_market_need' => 'required|integer|min:1|max:5',
            'comment_market_need' => 'nullable|string',
            'score_expected_benefits' => 'required|integer|min:1|max:5',
            'comment_expected_benefits' => 'nullable|string',
            'score_strategic_fit' => 'required|integer|min:1|max:5',
            'comment_strategic_fit' => 'nullable|string',
            'score_technical_feasibility' => 'required|integer|min:1|max:5',
            'comment_technical_feasibility' => 'nullable|string',
            'score_resource_sponsor' => 'required|integer|min:1|max:5',
            'comment_resource_sponsor' => 'nullable|string',
            'score_risk_assessment' => 'required|integer|min:1|max:5',
            'comment_risk_assessment' => 'nullable|string',
            'score_scalability' => 'required|integer|min:1|max:5',
            'comment_scalability' => 'nullable|string',
            'comment' => 'nullable|string',
        ]);

        // Calculate weighted score
        // Strategic (50%) - 3 items
        $avgStrategic = ($validated['score_market_need'] + $validated['score_expected_benefits'] + $validated['score_strategic_fit']) / 3;

        // Feasibility (40%) - 3 items
        $avgFeasibility = ($validated['score_technical_feasibility'] + $validated['score_resource_sponsor'] + $validated['score_risk_assessment']) / 3;

        // Growth (10%) - 1 item
        $avgGrowth = $validated['score_scalability'];

        $totalScore = ($avgStrategic * 0.5) + ($avgFeasibility * 0.4) + ($avgGrowth * 0.1);

        Evaluation::create([
            'idea_id' => $idea->id,
            'user_id' => auth()->id(),
            ...$validated,
            'total_score' => $totalScore,
        ]);

        // Check if all assigned judges have completed their evaluations
        $totalAssigned = $idea->judgeAssignments()->count();
        $totalCompleted = $idea->evaluations()->count();

        if ($totalCompleted >= $totalAssigned) {
            // All evaluations complete, ready for committee assignment
            $idea->update(['status' => 'ready_for_committee_assignment']);
        } else {
            // Keep in evaluation phase
            $idea->update(['status' => 'evaluators_assigned']);
        }

        ActivityLog::create([
            'user_id' => auth()->id(),
            'idea_id' => $idea->id,
            'action' => 'evaluated',
            'description' => 'đã đánh giá ý tưởng với tổng điểm ' . number_format($totalScore, 1),
        ]);

        return redirect()->route('evaluation.index')->with('success', 'Evaluation submitted successfully.');
    }
}

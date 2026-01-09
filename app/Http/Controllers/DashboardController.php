<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\Idea;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        // 1. Overview Stats
        $stats = [
            'my_ideas' => Idea::where('proposer_id', $user->id)->count(),
            'in_review' => Idea::where('proposer_id', $user->id)->whereIn('status', ['submitted', 'in_sharpening', 'ready_for_evaluation'])->count(),
            'approved' => Idea::where('proposer_id', $user->id)->where('status', 'approved')->count(),
            'in_progress' => Idea::where('proposer_id', $user->id)->whereNotNull('claimed_by')->count(),
        ];

        // 2. My Ideas with Progress
        $myIdeas = Idea::where('proposer_id', $user->id)
            ->latest()
            ->get()
            ->map(function ($idea) {
                $stages = ['Submission', 'Sharpening', 'Evaluation', 'Committee', 'POC'];
                $statusMap = [
                    'submitted' => 0,
                    'in_sharpening' => 1,
                    'ready_for_evaluation' => 2,
                    'evaluated' => 3,
                    'approved' => 4,
                    'rejected' => 3, // Stays at committee if rejected
                ];
                
                $currentStageIndex = $statusMap[$idea->status] ?? -1;
                
                return [
                    'id' => $idea->id,
                    'title' => $idea->problem_opportunity,
                    'status' => $idea->status,
                    'current_stage_index' => $currentStageIndex,
                    'percentage' => $currentStageIndex >= 0 ? (($currentStageIndex + 1) / count($stages)) * 100 : 0,
                    'stages' => $stages,
                ];
            });

        // 3. Recent Activity
        $activities = ActivityLog::with(['user', 'idea'])
            ->latest()
            ->limit(10)
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'activities' => $activities,
            'myIdeasProgress' => $myIdeas,
        ]);
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\Idea;
use App\Models\User;
use App\Models\JudgeAssignment;
use App\Models\CommitteeAssignment;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class OrchestratorController extends Controller
{
    public function index()
    {
        // Ideas ready for evaluator assignment
        $ideasNeedingEvaluators = Idea::where('status', 'ready_for_orchestration')
            ->with(['proposer', 'assignedJudges'])
            ->latest()
            ->get();

        // Ideas ready for committee assignment
        $ideasNeedingCommittee = Idea::where('status', 'ready_for_committee_assignment')
            ->with(['proposer', 'evaluations.user'])
            ->latest()
            ->get();

        return inertia('Orchestrator/Index', [
            'ideasNeedingEvaluators' => $ideasNeedingEvaluators,
            'ideasNeedingCommittee' => $ideasNeedingCommittee,
        ]);
    }

    public function showEvaluatorAssignment(Idea $idea)
    {
        // Load idea with related data
        $idea->load(['proposer', 'assignedJudges', 'attachments']);

        // Get all available judges
        $availableJudges = User::where('can_judge', true)->get();

        return inertia('Orchestrator/AssignEvaluators', [
            'idea' => $idea,
            'availableJudges' => $availableJudges,
        ]);
    }

    public function assignEvaluators(Request $request, Idea $idea)
    {
        $validated = $request->validate([
            'judge_ids' => 'required|array|min:1',
            'judge_ids.*' => 'exists:users,id',
        ]);

        // Remove existing assignments
        $idea->judgeAssignments()->delete();

        // Create new assignments
        foreach ($validated['judge_ids'] as $judgeId) {
            JudgeAssignment::create([
                'idea_id' => $idea->id,
                'judge_id' => $judgeId,
                'assigned_by' => auth()->id(),
            ]);
        }

        // Update idea status
        $idea->update(['status' => 'evaluators_assigned']);

        // Create activity log
        ActivityLog::create([
            'user_id' => auth()->id(),
            'idea_id' => $idea->id,
            'action' => 'assigned_evaluators',
            'description' => 'đã phân công ' . count($validated['judge_ids']) . ' người đánh giá cho ý tưởng này.',
        ]);

        // TODO: Send notifications to assigned judges

        return redirect()->route('orchestrator.index')
            ->with('success', 'Đã phân công người đánh giá thành công!');
    }

    public function showCommitteeAssignment(Idea $idea)
    {
        // Load idea with evaluations
        $idea->load(['proposer', 'evaluations.user', 'assignedCommitteeMembers', 'attachments']);

        // Get all available committee members
        $availableCommitteeMembers = User::where('can_decide', true)->get();

        // Calculate average score
        $averageScore = $idea->evaluations->avg('total_score');

        return inertia('Orchestrator/AssignCommittee', [
            'idea' => $idea,
            'availableCommitteeMembers' => $availableCommitteeMembers,
            'averageScore' => round($averageScore, 1),
        ]);
    }

    public function assignCommittee(Request $request, Idea $idea)
    {
        $validated = $request->validate([
            'committee_member_ids' => 'required|array|size:2',
            'committee_member_ids.*' => 'exists:users,id',
        ], [
            'committee_member_ids.size' => 'Vui lòng chọn đúng 2 thành viên hội đồng.',
        ]);

        // Remove existing assignments
        $idea->committeeAssignments()->delete();

        // Create new assignments
        foreach ($validated['committee_member_ids'] as $memberId) {
            CommitteeAssignment::create([
                'idea_id' => $idea->id,
                'committee_member_id' => $memberId,
                'assigned_by' => auth()->id(),
            ]);
        }

        // Update idea status
        $idea->update(['status' => 'committee_assigned']);

        // Create activity log
        ActivityLog::create([
            'user_id' => auth()->id(),
            'idea_id' => $idea->id,
            'action' => 'assigned_committee',
            'description' => 'đã phân công 2 thành viên hội đồng phê duyệt cho ý tưởng này.',
        ]);

        // TODO: Send notifications to assigned committee members

        return redirect()->route('orchestrator.index')
            ->with('success', 'Đã phân công hội đồng thành công!');
    }
}

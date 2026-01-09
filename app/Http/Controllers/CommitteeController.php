<?php

namespace App\Http\Controllers;

use App\Models\Idea;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class CommitteeController extends Controller
{
    public function index()
    {
        if (!auth()->user()->can_decide) {
            abort(403, 'Only committee members can access this area.');
        }

        // Show only ideas assigned to this committee member
        $ideas = Idea::whereHas('committeeAssignments', function ($query) {
            $query->where('committee_member_id', auth()->id());
        })
            ->where('status', 'committee_assigned')
            ->with(['proposer', 'evaluations.user', 'assignedCommitteeMembers'])
            ->latest()
            ->get();

        return inertia('Committee/Index', [
            'ideas' => $ideas
        ]);
    }

    public function show(Idea $idea)
    {
        if (!auth()->user()->can_decide) {
            abort(403);
        }

        // Check if this committee member is assigned to this idea
        if (!$idea->assignedCommitteeMembers()->where('users.id', auth()->id())->exists()) {
            abort(403, 'You are not assigned to decide on this idea.');
        }

        $idea->load(['proposer', 'evaluations', 'evaluations.user', 'attachments']);

        return inertia('Committee/Show', [
            'idea' => $idea
        ]);
    }

    public function approve(Idea $idea)
    {
        if (!auth()->user()->can_decide) {
            abort(403);
        }

        $idea->update([
            'status' => 'approved',
            'committee_decision' => 'Approved',
            'committee_notes' => request('notes') // Optional
        ]);

        ActivityLog::create([
            'user_id' => auth()->id(),
            'idea_id' => $idea->id,
            'action' => 'approved',
            'description' => 'đã phê duyệt ý tưởng để triển khai.',
        ]);

        return redirect()->route('committee.index')->with('success', 'Idea approved successfully.');
    }

    public function reject(Idea $idea)
    {
        if (!auth()->user()->can_decide) {
            abort(403);
        }

        $idea->update([
            'status' => 'rejected',
            'committee_decision' => 'Rejected',
            'committee_notes' => request('notes') // Optional
        ]);

        ActivityLog::create([
            'user_id' => auth()->id(),
            'idea_id' => $idea->id,
            'action' => 'rejected',
            'description' => 'đã từ chối ý tưởng.',
        ]);

        return redirect()->route('committee.index')->with('success', 'Idea rejected.');
    }
}

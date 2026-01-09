<?php

namespace App\Http\Controllers;

use App\Models\Idea;
use App\Models\Comment;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class SharpeningController extends Controller
{
    public function index(Request $request)
    {
        if (!auth()->user()->can_sharpen) {
            abort(403, 'Only sharpeners can access this area.');
        }

        $query = Idea::forSharpening()->with('proposer')->latest();

        if ($request->has('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('problem_opportunity', 'like', '%' . $request->search . '%')
                    ->orWhere('proposed_solution', 'like', '%' . $request->search . '%');
            });
        }

        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        return inertia('Sharpening/Inbox', [
            'ideas' => $query->get(),
            'filters' => [
                'search' => $request->search ?? '',
                'status' => $request->status ?? 'all',
            ]
        ]);
    }

    public function show(Idea $idea)
    {
        // Allow sharpeners or the idea owner to view
        if (!auth()->user()->can_sharpen && $idea->proposer_id !== auth()->id()) {
            abort(403, 'You do not have permission to access this idea.');
        }

        if ($idea->status === 'submitted') {
            $idea->update(['status' => 'in_sharpening']);
            ActivityLog::create([
                'user_id' => auth()->id(),
                'idea_id' => $idea->id,
                'action' => 'sharpening_started',
                'description' => 'đã bắt đầu mài giũa ý tưởng.',
            ]);
        }

        return inertia('Sharpening/Show', [
            'idea' => $idea->load(['proposer', 'comments.user', 'attachments'])
        ]);
    }

    public function storeComment(Request $request, Idea $idea)
    {
        // Allow sharpeners or the idea owner to comment
        if (!auth()->user()->can_sharpen && $idea->proposer_id !== auth()->id()) {
            abort(403, 'You do not have permission to comment on this idea.');
        }

        $validated = $request->validate([
            'content' => 'required|string',
        ]);

        $comment = $idea->comments()->create([
            'user_id' => auth()->id(),
            'content' => $validated['content'],
        ]);

        ActivityLog::create([
            'user_id' => auth()->id(),
            'idea_id' => $idea->id,
            'action' => 'commented',
            'description' => 'đã thêm một bình luận cho ý tưởng.',
        ]);

        return back()->with('success', 'Comment added successfully.');
    }

    public function markReady(Idea $idea)
    {
        if (!auth()->user()->can_sharpen) {
            abort(403);
        }

        if ($idea->proposer_id === auth()->id()) {
            abort(403, 'You cannot mark your own idea as ready for evaluation.');
        }

        $idea->update(['status' => 'ready_for_orchestration']);

        ActivityLog::create([
            'user_id' => auth()->id(),
            'idea_id' => $idea->id,
            'action' => 'marked_ready',
            'description' => 'đã đánh dấu ý tưởng sẵn sàng cho việc phân công đánh giá.',
        ]);

        return redirect()->route('sharpening.index')->with('success', 'Đã chuyển ý tưởng đến điều phối viên.');
    }
}

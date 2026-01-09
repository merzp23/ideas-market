<?php

namespace App\Http\Controllers;

use App\Models\Idea;
use App\Models\Comment;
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
            $query->where(function($q) use ($request) {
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
        if (!auth()->user()->can_sharpen) {
            abort(403, 'Only sharpeners can access this area.');
        }

        if ($idea->status === 'submitted') {
            $idea->update(['status' => 'in_sharpening']);
        }

        return inertia('Sharpening/Show', [
            'idea' => $idea->load(['proposer', 'comments.user'])
        ]);
    }

    public function storeComment(Request $request, Idea $idea)
    {
        if (!auth()->user()->can_sharpen) {
            abort(403);
        }

        $validated = $request->validate([
            'content' => 'required|string',
        ]);

        $comment = $idea->comments()->create([
            'user_id' => auth()->id(),
            'content' => $validated['content'],
        ]);

        return back()->with('success', 'Comment added successfully.');
    }

    public function markReady(Idea $idea)
    {
        if (!auth()->user()->can_sharpen) {
            abort(403);
        }

        $idea->update(['status' => 'ready_for_evaluation']);

        return redirect()->route('sharpening.index')->with('success', 'Idea marked as ready for evaluation.');
    }
}

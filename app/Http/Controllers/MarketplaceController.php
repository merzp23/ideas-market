<?php

namespace App\Http\Controllers;

use App\Models\Idea;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class MarketplaceController extends Controller
{
    public function index()
    {
        $ideas = Idea::where('status', 'approved')
            ->with(['proposer'])
            ->latest('updated_at')
            ->get();

        return inertia('Marketplace/Index', [
            'ideas' => $ideas
        ]);
    }

    public function show(Idea $idea)
    {
        if ($idea->status !== 'approved') {
            return redirect()->route('marketplace.index')->with('error', 'Idea not available in marketplace.');
        }

        $idea->load(['proposer', 'attachments']);

        return inertia('Marketplace/Show', [
            'idea' => $idea
        ]);
    }

    public function claim(Idea $idea)
    {
        if ($idea->status !== 'approved') {
            return back()->with('error', 'Idea not available for claiming.');
        }

        if ($idea->claimed_by) {
            return back()->with('error', 'This idea has already been claimed.');
        }

        $idea->update([
            'claimed_by' => auth()->id()
        ]);

        ActivityLog::create([
            'user_id' => auth()->id(),
            'idea_id' => $idea->id,
            'action' => 'claimed',
            'description' => 'đã nhận triển khai ý tưởng này.',
        ]);

        return back()->with('success', 'You have successfully claimed this idea!');
    }
}

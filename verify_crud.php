<?php

use App\Models\User;
use App\Models\Idea;
use Illuminate\Support\Facades\Auth;

try {
    echo "--- Starting Ideas CRUD Verification ---\n";

    // 1. Login as Proposer
    $user = User::where('email', 'proposer@ideasmarket.com')->firstOrFail();
    Auth::login($user);
    echo "1. Logged in as: " . $user->name . "\n";

    // 2. Create Idea
    $ideaData = [
        'proposer_id' => $user->id,
        'problem_opportunity' => 'Test Problem',
        'ai_benefits' => 'Test Benefits',
        'beneficiaries' => 'Test Users',
        'proposed_solution' => 'Test Solution',
        'deployment_scope' => 'Test Scope',
        'implementation_timeline' => 'Q1 2025',
        'status' => 'draft',
    ];

    $idea = Idea::create($ideaData);
    echo "2. Created Idea ID: " . $idea->id . " (Title: " . $idea->title . ")\n";

    // 3. Read Idea (Index & Show)
    $myIdeas = Idea::myIdeas($user->id)->get();
    echo "3. My Ideas Count: " . $myIdeas->count() . "\n";

    if ($myIdeas->count() === 0) {
        throw new Exception("Index failed: No ideas found.");
    }

    $foundIdea = Idea::find($idea->id);
    if (!$foundIdea) {
        throw new Exception("Show failed: Idea not found.");
    }
    echo "   - Read verification passed.\n";

    // 4. Update Idea
    $foundIdea->update([
        'problem_opportunity' => 'Updated Problem',
        'status' => 'submitted'
    ]);

    $updatedIdea = Idea::find($idea->id);
    if ($updatedIdea->problem_opportunity !== 'Updated Problem' || $updatedIdea->status !== 'submitted') {
        throw new Exception("Update verification failed.");
    }
    echo "4. Updated Idea ID: " . $updatedIdea->id . " (New Status: " . $updatedIdea->status . ")\n";

    // 5. Delete Idea
    // Note: Can only delete drafts, so let's make it draft again for testing delete
    $updatedIdea->update(['status' => 'draft']);
    $updatedIdea->delete();

    $deletedIdea = Idea::find($idea->id);
    if ($deletedIdea) {
        throw new Exception("Delete verification failed. Idea still exists.");
    }

    // Check soft delete
    $softDeleted = Idea::withTrashed()->find($idea->id);
    if (!$softDeleted->trashed()) {
        throw new Exception("Soft delete verification failed.");
    }
    echo "5. Deleted Idea ID: " . $idea->id . " (Soft Deleted)\n";

    echo "--- CRUD Verification PASSED Successfully ---\n";

} catch (Exception $e) {
    echo "\n!!! VERIFICATION FAILED !!!\n";
    echo "Error: " . $e->getMessage() . "\n";
    echo "Trace: " . $e->getTraceAsString() . "\n";
}

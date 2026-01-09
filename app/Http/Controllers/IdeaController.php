<?php
namespace App\Http\Controllers;

use App\Models\Idea;
use App\Http\Requests\IdeaRequest;
use App\Models\ActivityLog;
use App\Models\Attachment;
use Illuminate\Http\Request;

class IdeaController extends Controller
{
    public function index(Request $request)
    {
        $query = Idea::myIdeas(auth()->id())->with('proposer')->latest();
        if ($request->has('status') && $request->status !== 'all') {
            $query->byStatus($request->status);
        }
        return inertia('Ideas/Index', [
            'ideas' => $query->get(),
            'filters' => ['status' => $request->status ?? 'all']
        ]);
    }

    public function create()
    {
        if (!auth()->user()->can_propose) {
            abort(403, 'Only users with proposal permission can create ideas.');
        }
        return inertia('Ideas/Create');
    }

    public function store(IdeaRequest $request)
    {
        $validated = $request->validated();

        // Remove attachments from validated data before creating idea
        $attachments = $validated['attachments'] ?? [];
        unset($validated['attachments']);

        $idea = Idea::create(array_merge(['proposer_id' => auth()->id()], $validated));

        // Handle file uploads
        if (!empty($attachments)) {
            foreach ($attachments as $file) {
                $path = $file->store('attachments/' . $idea->id, 'public');

                Attachment::create([
                    'idea_id' => $idea->id,
                    'file_path' => $path,
                    'original_name' => $file->getClientOriginalName(),
                    'mime_type' => $file->getMimeType(),
                    'size' => $file->getSize(),
                ]);
            }
        }

        ActivityLog::create([
            'user_id' => auth()->id(),
            'idea_id' => $idea->id,
            'action' => 'created',
            'description' => $idea->status === 'draft'
                ? 'đã lưu ý tưởng dưới dạng nháp'
                : 'đã gửi một ý tưởng mới',
        ]);

        return redirect()->route('ideas.index')->with('success', $idea->status === 'draft' ? 'Đã lưu ý tưởng dưới dạng nháp.' : 'Đã gửi ý tưởng!');
    }

    public function show(Idea $idea)
    {
        if ($idea->proposer_id !== auth()->id() && !auth()->user()->is_admin && !auth()->user()->can_sharpen && !auth()->user()->can_judge && !auth()->user()->can_decide) {
            abort(403);
        }

        $stages = ['Gửi', 'Sắc bén ý tưởng', 'Đánh giá ý tưởng', 'Hội đồng phê duyệt', 'POC'];
        $statusMap = [
            'draft' => -1,
            'submitted' => 0,
            'in_sharpening' => 1,
            'ready_for_evaluation' => 2,
            'evaluated' => 3,
            'approved' => 4,
            'rejected' => 3,
        ];

        $currentStageIndex = $statusMap[$idea->status] ?? -1;

        $progress = [
            'current_stage_index' => $currentStageIndex,
            'percentage' => $currentStageIndex >= 0 ? (($currentStageIndex + 1) / count($stages)) * 100 : 0,
            'stages' => $stages,
        ];

        $activities = ActivityLog::where('idea_id', $idea->id)
            ->with('user')
            ->latest()
            ->get();

        // Derive Contributors
        $contributorIds = collect([$idea->proposer_id])
            ->concat($idea->comments->pluck('user_id'))
            ->concat($activities->pluck('user_id'))
            ->unique();

        $contributors = \App\Models\User::whereIn('id', $contributorIds)
            ->get()
            ->map(function ($u) use ($idea) {
                return [
                    'id' => $u->id,
                    'name' => $u->name,
                    'is_owner' => $u->id === $idea->proposer_id,
                    'role' => $u->id === $idea->proposer_id ? 'Người đề xuất' : ($u->can_sharpen ? 'Người mài giũa' : ($u->can_judge ? 'Người đánh giá' : 'Người tham gia'))
                ];
            });

        return inertia('Ideas/Show', [
            'idea' => $idea->load(['proposer', 'comments.user', 'evaluations.user', 'attachments']),
            'activities' => $activities,
            'progress' => $progress,
            'contributors' => $contributors,
        ]);
    }

    public function edit(Idea $idea)
    {
        if ($idea->proposer_id !== auth()->id()) {
            abort(403);
        }
        if (!in_array($idea->status, ['draft', 'submitted', 'in_sharpening'])) {
            return redirect()->route('ideas.show', $idea)->with('error', 'Can only edit draft/submitted ideas.');
        }
        return inertia('Ideas/Edit', ['idea' => $idea->load('proposer')]);
    }

    public function update(IdeaRequest $request, Idea $idea)
    {
        if ($idea->proposer_id !== auth()->id()) {
            abort(403);
        }
        if (!in_array($idea->status, ['draft', 'submitted', 'in_sharpening'])) {
            return redirect()->route('ideas.show', $idea)->with('error', 'Cannot edit idea in this stage.');
        }

        $idea->update($request->validated());

        ActivityLog::create([
            'user_id' => auth()->id(),
            'idea_id' => $idea->id,
            'action' => 'updated',
            'description' => 'đã cập nhật chi tiết ý tưởng.',
        ]);

        $idea->comments()->create([
            'user_id' => auth()->id(),
            'content' => 'đã cập nhật chi tiết ý tưởng.',
            'type' => 'log',
        ]);

        return redirect()->route('ideas.show', $idea)->with('success', 'Đã cập nhật ý tưởng!');
    }

    public function destroy(Idea $idea)
    {
        if ($idea->proposer_id !== auth()->id())
            abort(403);
        if ($idea->status !== 'draft') {
            return redirect()->route('ideas.index')->with('error', 'Chỉ có thể xóa bản nháp.');
        }
        $idea->delete();
        return redirect()->route('ideas.index')->with('success', 'Đã xóa ý tưởng.');
    }
}
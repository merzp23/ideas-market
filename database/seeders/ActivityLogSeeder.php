<?php

namespace Database\Seeders;

use App\Models\ActivityLog;
use App\Models\Idea;
use App\Models\User;
use Illuminate\Database\Seeder;

class ActivityLogSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('email', 'admin@ideasmarket.com')->first();

        $ideas = Idea::all();
        if ($ideas->isEmpty()) return;

        $actions = [
            ['action' => 'created', 'description' => 'submitted a new idea.'],
            ['action' => 'sharpening_started', 'description' => 'started sharpening the idea.'],
            ['action' => 'marked_ready', 'description' => 'marked the idea ready for evaluation.'],
            ['action' => 'evaluated', 'description' => 'evaluated the idea.'],
            ['action' => 'approved', 'description' => 'approved the idea for implementation.'],
        ];

        foreach ($ideas as $index => $idea) {
            ActivityLog::create([
                'user_id' => $admin->id,
                'idea_id' => $idea->id,
                'action' => $actions[$index % count($actions)]['action'],
                'description' => $actions[$index % count($actions)]['description'],
                'created_at' => now()->subHours(rand(1, 48)),
            ]);
        }
    }
}

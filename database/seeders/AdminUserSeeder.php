<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        // Create admin user
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@ideasmarket.com',
            'password' => Hash::make('password'),
            'department' => 'Technology',
            'is_admin' => true,
            'can_propose' => true,
            'can_sharpen' => true,
            'can_judge' => true,
            'can_decide' => true,
            'is_it_team' => true,
        ]);

        // Create a regular proposer
        User::create([
            'name' => 'John Proposer',
            'email' => 'proposer@ideasmarket.com',
            'password' => Hash::make('password'),
            'department' => 'Business',
            'can_propose' => true,
        ]);

        // Create a sharpener
        User::create([
            'name' => 'Jane Sharpener',
            'email' => 'sharpener@ideasmarket.com',
            'password' => Hash::make('password'),
            'department' => 'Innovation',
            'can_sharpen' => true,
        ]);

        // Create a judge
        User::create([
            'name' => 'Judge Smith',
            'email' => 'judge@ideasmarket.com',
            'password' => Hash::make('password'),
            'department' => 'Strategy',
            'can_judge' => true,
        ]);

        // Create a committee member
        User::create([
            'name' => 'Committee Leader',
            'email' => 'committee@ideasmarket.com',
            'password' => Hash::make('password'),
            'department' => 'Executive',
            'can_decide' => true,
        ]);

        // Create an IT team member
        User::create([
            'name' => 'IT Developer',
            'email' => 'it@ideasmarket.com',
            'password' => Hash::make('password'),
            'department' => 'IT',
            'is_it_team' => true,
        ]);
    }
}

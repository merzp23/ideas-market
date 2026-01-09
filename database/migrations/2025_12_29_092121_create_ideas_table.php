<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('ideas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('proposer_id')->constrained('users');
            $table->text('problem_opportunity'); // 1. Why
            $table->text('ai_benefits'); // 2. What
            $table->text('beneficiaries'); // 3. Who
            $table->text('proposed_solution'); // 4. How
            $table->text('deployment_scope'); // 5. Where
            $table->text('implementation_timeline'); // 6. When
            $table->string('status')->default('draft');
            $table->foreignId('assigned_sharpener_id')->nullable()->constrained('users');
            $table->string('committee_decision')->nullable();
            $table->text('committee_notes')->nullable();
            $table->foreignId('claimed_by')->nullable()->constrained('users');
            $table->string('poc_status')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ideas');
    }
};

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
        Schema::table('evaluations', function (Blueprint $table) {
            $table->foreignId('idea_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            // Strategic & Business (50%)
            $table->tinyInteger('score_market_need')->nullable();
            $table->tinyInteger('score_expected_benefits')->nullable();
            $table->tinyInteger('score_strategic_fit')->nullable();

            // Feasibility & Risk (40%)
            $table->tinyInteger('score_technical_feasibility')->nullable();
            $table->tinyInteger('score_resource_sponsor')->nullable();
            $table->tinyInteger('score_risk_assessment')->nullable();

            // Growth & Continuity (10%)
            $table->tinyInteger('score_scalability')->nullable();

            $table->decimal('total_score', 8, 2)->nullable();
            $table->text('comment')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('evaluations', function (Blueprint $table) {
            $table->dropForeign(['idea_id']);
            $table->dropForeign(['user_id']);
            $table->dropColumn([
                'idea_id',
                'user_id',
                'score_market_need',
                'score_expected_benefits',
                'score_strategic_fit',
                'score_technical_feasibility',
                'score_resource_sponsor',
                'score_risk_assessment',
                'score_scalability',
                'total_score',
                'comment'
            ]);
        });
    }
};

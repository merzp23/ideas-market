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
            $table->text('comment_market_need')->nullable()->after('score_market_need');
            $table->text('comment_expected_benefits')->nullable()->after('score_expected_benefits');
            $table->text('comment_strategic_fit')->nullable()->after('score_strategic_fit');
            $table->text('comment_technical_feasibility')->nullable()->after('score_technical_feasibility');
            $table->text('comment_resource_sponsor')->nullable()->after('score_resource_sponsor');
            $table->text('comment_risk_assessment')->nullable()->after('score_risk_assessment');
            $table->text('comment_scalability')->nullable()->after('score_scalability');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('evaluations', function (Blueprint $table) {
            $table->dropColumn([
                'comment_market_need',
                'comment_expected_benefits',
                'comment_strategic_fit',
                'comment_technical_feasibility',
                'comment_resource_sponsor',
                'comment_risk_assessment',
                'comment_scalability',
            ]);
        });
    }
};

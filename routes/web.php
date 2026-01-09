<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Admin Routes
    Route::prefix('admin')->name('admin.')->group(function () {
        Route::resource('users', \App\Http\Controllers\Admin\UserController::class);
    });

    // Ideas Routes
    Route::resource('ideas', \App\Http\Controllers\IdeaController::class);

    // Sharpening Routes
    Route::prefix('sharpening')->name('sharpening.')->group(function () {
        Route::get('/', [\App\Http\Controllers\SharpeningController::class, 'index'])->name('index');
        Route::get('/{idea}', [\App\Http\Controllers\SharpeningController::class, 'show'])->name('show');
        Route::post('/{idea}/comments', [\App\Http\Controllers\SharpeningController::class, 'storeComment'])->name('comments.store');
        Route::post('/{idea}/mark-ready', [\App\Http\Controllers\SharpeningController::class, 'markReady'])->name('mark-ready');
    });

    // Orchestrator Routes
    Route::prefix('orchestrator')->name('orchestrator.')->group(function () {
        Route::get('/', [\App\Http\Controllers\OrchestratorController::class, 'index'])->name('index');
        Route::get('/evaluator-assignment/{idea}', [\App\Http\Controllers\OrchestratorController::class, 'showEvaluatorAssignment'])->name('evaluator-assignment');
        Route::post('/assign-evaluators/{idea}', [\App\Http\Controllers\OrchestratorController::class, 'assignEvaluators'])->name('assign-evaluators');
        Route::get('/committee-assignment/{idea}', [\App\Http\Controllers\OrchestratorController::class, 'showCommitteeAssignment'])->name('committee-assignment');
        Route::post('/assign-committee/{idea}', [\App\Http\Controllers\OrchestratorController::class, 'assignCommittee'])->name('assign-committee');
    });

    // Evaluation Routes
    Route::prefix('evaluation')->name('evaluation.')->group(function () {
        Route::get('/', [\App\Http\Controllers\EvaluationController::class, 'index'])->name('index');
        Route::get('/{idea}/rate', [\App\Http\Controllers\EvaluationController::class, 'create'])->name('create');
        Route::post('/{idea}', [\App\Http\Controllers\EvaluationController::class, 'store'])->name('store');
    });

    // Committee Routes
    Route::prefix('committee')->name('committee.')->group(function () {
        Route::get('/', [\App\Http\Controllers\CommitteeController::class, 'index'])->name('index');
        Route::get('/{idea}', [\App\Http\Controllers\CommitteeController::class, 'show'])->name('show');
        Route::post('/{idea}/approve', [\App\Http\Controllers\CommitteeController::class, 'approve'])->name('approve');
        Route::post('/{idea}/reject', [\App\Http\Controllers\CommitteeController::class, 'reject'])->name('reject');
    });

    // Marketplace Routes
    Route::prefix('marketplace')->name('marketplace.')->group(function () {
        Route::get('/', [\App\Http\Controllers\MarketplaceController::class, 'index'])->name('index');
        Route::get('/{idea}', [\App\Http\Controllers\MarketplaceController::class, 'show'])->name('show');
        Route::post('/{idea}/claim', [\App\Http\Controllers\MarketplaceController::class, 'claim'])->name('claim');
    });
});

require __DIR__ . '/auth.php';

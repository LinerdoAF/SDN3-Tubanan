<?php


use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\AchievementController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\FacilityController;
use Illuminate\Http\Request;
use App\Models\Category;
use App\Http\Controllers\Api\GuruController;
use App\Http\Controllers\GalleryController;


Route::post('/login', [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->get('/me', function (Request $request) {
    return $request->user();
});

Route::apiResource('posts', PostController::class);
Route::get('/posts/slug/{slug}', [PostController::class, 'showBySlug']);
Route::apiResource('achievements', AchievementController::class);

Route::get('/settings', [SettingController::class, 'index']);
Route::post('/settings', [SettingController::class, 'update']);

Route::apiResource('categories', CategoryController::class);


Route::apiResource('facilities', FacilityController::class);


Route::apiResource('galleries', GalleryController::class);

Route::get('/gallery', [GalleryController::class, 'index']);
Route::post('/gallery', [GalleryController::class, 'store']);


Route::apiResource('gurus', GuruController::class);
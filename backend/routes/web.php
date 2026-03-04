<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;


Route::get('/login', function () {
    return response()->json([
        'message' => 'Please login.'
    ], 401);
})->name('login');
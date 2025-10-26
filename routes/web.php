<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ImageController;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/images/{filename}', [ImageController::class, 'image'])->name('portfolio.image');

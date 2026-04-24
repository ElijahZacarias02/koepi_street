<?php

use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;

Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');

Route::view('/', 'app')->name('home');
Route::view('/about', 'app')->name('about');
Route::view('/menu', 'app')->name('menu');
Route::view('/contact', 'app')->name('contact.page');

<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;

Route::get('/', function () {
    return view('welcome');
});

Route::post('/login', [UserController::Class, 'login']);
Route::post('/signup', [UserController::Class, 'store']);
Route::get('/logout', [UserController::Class, 'logout']);

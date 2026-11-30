<?php

use App\Http\Controllers\Api\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Api\Admin\OrderManagementController;
use App\Http\Controllers\Api\Admin\ProductManagementController;
use App\Http\Controllers\Api\Admin\UserManagementController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\Customer\DashboardController as CustomerDashboardController;
use App\Http\Controllers\Api\InquiryController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\PromotionController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\UserProfileController;
use App\Http\Controllers\Api\WishlistController;
use App\Http\Middleware\RoleMiddleware;
use App\Http\Middleware\SecurityHeadersMiddleware;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - Mafioso Kopi Security Architecture & Pipeline
|--------------------------------------------------------------------------
*/

Route::middleware([SecurityHeadersMiddleware::class, 'throttle:api'])->group(function () {

    // Public Product & Catalog Routes
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{id}', [ProductController::class, 'show'])->where('id', '[0-9]+');
    Route::get('/products/slug/{slug}', [ProductController::class, 'bySlug']);
    Route::get('/categories', [CategoryController::class, 'index']);

    // Public Order Tracking & Checkout
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders/track/{orderCode}', [OrderController::class, 'track']);

    // Public Inquiries & Promotions
    Route::post('/wholesale/inquiry', [InquiryController::class, 'wholesale']);
    Route::post('/contact', [InquiryController::class, 'contact']);
    Route::post('/promotions/validate', [PromotionController::class, 'validatePromo']);

    // Public Auth Routes
    Route::post('/auth/register', [AuthController::class, 'register'])->middleware('throttle:auth-register');
    Route::post('/auth/login', [AuthController::class, 'login']);

    // Protected Auth Routes (Requires Sanctum Token)
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        // User Profile & Wishlist & Reviews
        Route::put('/user/profile', [UserProfileController::class, 'update']);
        Route::get('/orders', [OrderController::class, 'index']);
        Route::get('/orders/{id}', [OrderController::class, 'show']);
        Route::post('/reviews', [ReviewController::class, 'store']);
        Route::get('/customer/wishlist', [WishlistController::class, 'index']);
        Route::post('/customer/wishlist', [WishlistController::class, 'store']);
        Route::delete('/customer/wishlist/{productId}', [WishlistController::class, 'destroy']);

        // Admin Flow: Sanctum Auth -> Admin Middleware -> Admin Operations
        Route::middleware([RoleMiddleware::class . ':Super Admin,Admin'])->prefix('admin')->group(function () {
            Route::get('/dashboard', [AdminDashboardController::class, 'index']);
            
            // Product Catalog Management
            Route::post('/products', [ProductManagementController::class, 'store']);
            Route::put('/products/{id}', [ProductManagementController::class, 'update']);
            Route::delete('/products/{id}', [ProductManagementController::class, 'destroy']);

            // Order & Dispatch Management
            Route::get('/orders', [OrderManagementController::class, 'index']);
            Route::get('/orders/{id}', [OrderManagementController::class, 'show']);
            Route::patch('/orders/{id}/status', [OrderManagementController::class, 'updateStatus']);

            // User Management
            Route::get('/users', [UserManagementController::class, 'index']);
        });

        // Customer Flow: Sanctum Auth -> Customer Middleware -> Customer Dashboard
        Route::middleware([RoleMiddleware::class . ':Customer,Super Admin,Admin'])->prefix('customer')->group(function () {
            Route::get('/dashboard', [CustomerDashboardController::class, 'index']);
            Route::get('/orders', [OrderController::class, 'index']);
        });
    });
});

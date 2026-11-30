<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\StockAdjustment;
use App\Models\StockTransaction;
use App\Services\CacheService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductManagementController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'image' => 'nullable|string',
            'is_available' => 'boolean',
        ]);

        $product = Product::create($validated);
        CacheService::clearProductCache();
        CacheService::clearAdminDashboardCache();

        return response()->json([
            'status' => 'success',
            'message' => 'Product specimen created successfully.',
            'data' => $product->load('category'),
        ], 201);
    }

    public function update(Request $request, int|string $id): JsonResponse
    {
        $product = Product::findOrFail($id);

        $validated = $request->validate([
            'category_id' => 'sometimes|exists:categories,id',
            'name' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'price' => 'sometimes|numeric|min:0',
            'image' => 'nullable|string',
            'is_available' => 'sometimes|boolean',
        ]);

        $product->update($validated);
        CacheService::clearProductCache();
        CacheService::clearAdminDashboardCache();

        return response()->json([
            'status' => 'success',
            'message' => 'Product specimen updated successfully.',
            'data' => $product->load('category'),
        ]);
    }

    public function destroy(int|string $id): JsonResponse
    {
        $product = Product::findOrFail($id);
        $product->delete();

        CacheService::clearProductCache();
        CacheService::clearAdminDashboardCache();

        return response()->json([
            'status' => 'success',
            'message' => 'Product specimen deleted successfully.',
        ]);
    }
}

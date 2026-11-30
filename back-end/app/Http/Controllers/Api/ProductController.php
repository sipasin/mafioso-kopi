<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Services\CacheService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        // High-performance cached product catalog retrieval via Cache-Aside pattern
        if (!$request->has('category_id') && !$request->has('search') && !$request->has('sort')) {
            $products = CacheService::getAvailableProducts();
            return response()->json([
                'status' => 'success',
                'data' => $products,
            ]);
        }

        $query = Product::with(['category', 'options.values'])
            ->where('is_available', true);

        if ($request->has('category_id') && $request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->has('sort')) {
            switch ($request->sort) {
                case 'price_asc':
                    $query->orderBy('price', 'asc');
                    break;
                case 'price_desc':
                    $query->orderBy('price', 'desc');
                    break;
                case 'newest':
                    $query->orderBy('created_at', 'desc');
                    break;
                default:
                    $query->orderBy('name', 'asc');
                    break;
            }
        } else {
            $query->orderBy('category_id')->orderBy('name');
        }

        $products = $query->get();

        return response()->json([
            'status' => 'success',
            'data' => $products,
        ]);
    }

    public function show(int|string $id): JsonResponse
    {
        $product = Product::with(['category', 'options.values', 'reviews.user'])
            ->find($id);

        if (!$product) {
            return response()->json([
                'status' => 'error',
                'message' => 'Product not found.',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $product,
        ]);
    }

    public function bySlug(string $slug): JsonResponse
    {
        $products = Product::with(['category', 'options.values', 'reviews.user'])->get();

        $matched = $products->first(function ($prod) use ($slug) {
            return Str::slug($prod->name) === Str::slug($slug);
        });

        if (!$matched) {
            // Fallback match by substring or ID
            $matched = $products->first(function ($prod) use ($slug) {
                return Str::contains(Str::slug($prod->name), Str::slug($slug)) || (string)$prod->id === $slug;
            });
        }

        if (!$matched) {
            return response()->json([
                'status' => 'error',
                'message' => 'Product not found for slug: ' . $slug,
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $matched,
        ]);
    }
}

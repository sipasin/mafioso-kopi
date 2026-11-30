<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Services\CacheService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        // Cached per-customer dashboard stats & profile metadata
        $cachedData = CacheService::getCustomerDashboardData($user);

        // Fresh dynamic Recent Orders (always realtime)
        $recentOrders = Order::where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'customer' => $cachedData['customer'],
                'stats' => $cachedData['stats'],
                'recent_orders' => $recentOrders,
            ]
        ]);
    }
}

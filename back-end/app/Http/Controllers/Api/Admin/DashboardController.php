<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Services\CacheService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        // Cached Admin Dashboard Summary Statistics (COUNT aggregations)
        $summary = CacheService::getAdminDashboardSummary();

        // Fresh dynamic Recent Orders (always realtime)
        $recentOrders = Order::with(['user:id,name,email', 'table:id,table_code'])
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'summary' => $summary,
                'recent_orders' => $recentOrders,
            ]
        ]);
    }
}

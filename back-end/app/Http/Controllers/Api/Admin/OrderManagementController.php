<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderStatusLog;
use App\Services\CacheService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderManagementController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Order::with(['items.product', 'deliveries', 'payments.paymentMethod', 'statusLogs', 'user'])
            ->orderBy('created_at', 'desc');

        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }

        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('order_code', 'like', "%{$search}%")
                  ->orWhereHas('user', function ($uq) use ($search) {
                      $uq->where('name', 'like', "%{$search}%")
                         ->orWhere('email', 'like', "%{$search}%");
                  });
            });
        }

        $orders = $query->get();

        return response()->json([
            'status' => 'success',
            'data' => $orders,
        ]);
    }

    public function show(int|string $id): JsonResponse
    {
        $order = Order::with(['items.product', 'deliveries', 'payments.paymentMethod', 'statusLogs', 'user'])
            ->findOrFail($id);

        return response()->json([
            'status' => 'success',
            'data' => $order,
        ]);
    }

    public function updateStatus(Request $request, int|string $id): JsonResponse
    {
        $order = Order::findOrFail($id);

        $validated = $request->validate([
            'status' => 'required|string|in:pending,confirmed,processing,ready,completed,cancelled,shipped,delivered',
            'note' => 'nullable|string|max:500',
            'payment_status' => 'nullable|string|in:unpaid,paid,failed,refunded',
        ]);

        $oldStatus = $order->status;
        $order->status = $validated['status'];

        if (!empty($validated['payment_status'])) {
            $order->payment_status = $validated['payment_status'];
        } elseif (in_array($validated['status'], ['processing', 'shipped', 'delivered', 'completed'])) {
            $order->payment_status = 'paid';
        }

        $order->save();

        // Create status log entry
        OrderStatusLog::create([
            'order_id' => $order->id,
            'status' => $validated['status'],
            'note' => $validated['note'] ?? "Order status updated from {$oldStatus} to {$validated['status']}",
            'changed_at' => now(),
            'changed_by' => $request->user()?->id,
        ]);

        // Invalidate cache
        CacheService::clearAdminDashboardCache();
        if ($order->user_id) {
            CacheService::clearCustomerDashboardCache($order->user_id);
        }

        return response()->json([
            'status' => 'success',
            'message' => "Order #{$order->order_code} status updated to {$validated['status']}.",
            'data' => $order->fresh(['items.product', 'deliveries', 'payments.paymentMethod', 'statusLogs']),
        ]);
    }
}

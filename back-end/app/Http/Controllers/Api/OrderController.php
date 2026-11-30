<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Delivery;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderStatusLog;
use App\Models\Payment;
use App\Models\PaymentMethod;
use App\Models\Product;
use App\Models\User;
use App\Services\CacheService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'nullable|email|max:255',
            'customer_phone' => 'required|string|max:50',
            'shipping_address' => 'required|string|max:500',
            'courier_name' => 'nullable|string|max:100',
            'shipping_fee' => 'nullable|numeric|min:0',
            'payment_method_code' => 'nullable|string|max:50',
            'discount_amount' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string|max:500',
            'order_type' => 'nullable|string|in:delivery,takeaway,dine_in,wholesale',
        ]);

        return DB::transaction(function () use ($validated, $request) {
            $user = $request->user();
            if (!$user && !empty($validated['customer_email'])) {
                $user = User::where('email', $validated['customer_email'])->first();
            }

            // Generate unique order code
            $orderCode = 'MAF-' . date('Y') . '-' . strtoupper(Str::random(6));

            // Calculate item subtotals
            $subtotal = 0;
            $itemsData = [];

            foreach ($validated['items'] as $item) {
                $product = Product::findOrFail($item['product_id']);
                $qty = (int)$item['quantity'];
                $itemTotal = (float)$product->price * $qty;
                $subtotal += $itemTotal;

                $itemsData[] = [
                    'product_id' => $product->id,
                    'quantity' => $qty,
                    'price' => $product->price,
                    'total_price' => $itemTotal,
                ];
            }

            $discount = (float)($validated['discount_amount'] ?? 0);
            $tax = round(($subtotal - $discount) * 0.11, 2);
            $shippingFee = (float)($validated['shipping_fee'] ?? 45000);
            $total = max(0, $subtotal - $discount + $tax + $shippingFee);

            // Create Order
            $order = Order::create([
                'user_id' => $user?->id,
                'order_code' => $orderCode,
                'order_type' => $validated['order_type'] ?? 'delivery',
                'status' => 'pending',
                'subtotal' => $subtotal,
                'discount' => $discount,
                'tax' => $tax,
                'total' => $total,
                'payment_status' => 'unpaid',
            ]);

            // Create Order Items
            foreach ($itemsData as $data) {
                $data['order_id'] = $order->id;
                OrderItem::create($data);
            }

            // Create Delivery Record
            $courier = $validated['courier_name'] ?? 'JNE Trucking';
            $fullAddress = "[Courier: {$courier}] " . $validated['shipping_address'] . (!empty($validated['notes']) ? " (Notes: {$validated['notes']})" : '');
            
            Delivery::create([
                'order_id' => $order->id,
                'delivery_type' => ($validated['order_type'] ?? 'delivery') === 'takeaway' ? 'pickup' : 'delivery',
                'customer_name' => $validated['customer_name'],
                'phone' => $validated['customer_phone'],
                'address' => $fullAddress,
                'delivery_fee' => $shippingFee,
                'status' => 'pending',
            ]);

            // Create Payment Record
            $paymentCode = $validated['payment_method_code'] ?? 'qris';
            $paymentMethod = PaymentMethod::where('type', $paymentCode)
                ->orWhere('name', 'like', "%{$paymentCode}%")
                ->first() ?? PaymentMethod::first();

            Payment::create([
                'order_id' => $order->id,
                'payment_method_id' => $paymentMethod?->id,
                'amount' => $total,
                'status' => 'pending',
                'reference_no' => 'PAY-' . strtoupper(Str::random(10)),
            ]);

            // Create Initial Order Status Log
            OrderStatusLog::create([
                'order_id' => $order->id,
                'status' => 'pending',
                'note' => 'Order created and waiting for payment verification.',
                'changed_at' => now(),
                'changed_by' => $user?->id,
            ]);

            // Flush cache
            CacheService::clearAdminDashboardCache();
            if ($user) {
                CacheService::clearCustomerDashboardCache($user->id);
            }

            // Return full loaded order
            $order->load(['items.product', 'deliveries', 'payments.paymentMethod', 'statusLogs']);

            return response()->json([
                'status' => 'success',
                'message' => 'Order created successfully.',
                'data' => $order,
            ], 201);
        });
    }

    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user) {
            return response()->json([
                'status' => 'error',
                'message' => 'Unauthorized.',
            ], 401);
        }

        $query = Order::with(['items.product', 'deliveries', 'payments.paymentMethod', 'statusLogs'])
            ->orderBy('created_at', 'desc');

        if ($user->role && ($user->role->name === 'Super Admin' || $user->role->name === 'Admin')) {
            // Admin sees all
        } else {
            $query->where('user_id', $user->id);
        }

        $orders = $query->get();

        return response()->json([
            'status' => 'success',
            'data' => $orders,
        ]);
    }

    public function show(int|string $id, Request $request): JsonResponse
    {
        $order = Order::with(['items.product', 'deliveries', 'payments.paymentMethod', 'statusLogs', 'user'])
            ->where('id', $id)
            ->orWhere('order_code', $id)
            ->first();

        if (!$order) {
            return response()->json([
                'status' => 'error',
                'message' => 'Order not found.',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $order,
        ]);
    }

    public function track(string $orderCode): JsonResponse
    {
        $order = Order::with(['items.product', 'deliveries', 'payments.paymentMethod', 'statusLogs'])
            ->where('order_code', $orderCode)
            ->first();

        if (!$order) {
            return response()->json([
                'status' => 'error',
                'message' => 'Order with code ' . $orderCode . ' not found.',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $order,
        ]);
    }
}

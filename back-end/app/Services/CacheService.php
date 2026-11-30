<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Cache;

class CacheService
{
    // Cache Key Constants
    public const KEY_PRODUCTS_CATALOG = 'mafioso:products:catalog';
    public const KEY_ADMIN_DASHBOARD_SUMMARY = 'mafioso:admin:dashboard:summary';
    public const KEY_CUSTOMER_DASHBOARD_PREFIX = 'mafioso:customer:dashboard:';

    // TTL Constants (in seconds)
    public const TTL_CATALOG = 3600;              // 1 Hour for read-heavy public product menu
    public const TTL_ADMIN_DASHBOARD = 60;        // 60 Seconds for admin summary aggregations
    public const TTL_CUSTOMER_DASHBOARD = 60;     // 60 Seconds for customer specific dashboard stats

    /**
     * Get available products with category eagerly loaded, cached via Cache-Aside pattern.
     *
     * @return Collection
     */
    public static function getAvailableProducts(): Collection
    {
        return Cache::remember(self::KEY_PRODUCTS_CATALOG, self::TTL_CATALOG, function () {
            return Product::with('category')
                ->where('is_available', true)
                ->orderBy('category_id')
                ->get();
        });
    }

    /**
     * Get admin dashboard summary statistics with caching.
     *
     * @return array
     */
    public static function getAdminDashboardSummary(): array
    {
        return Cache::remember(self::KEY_ADMIN_DASHBOARD_SUMMARY, self::TTL_ADMIN_DASHBOARD, function () {
            return [
                'total_orders' => Order::count(),
                'pending_orders' => Order::where('status', 'pending')->count(),
                'available_products' => Product::where('is_available', true)->count(),
                'total_customers' => User::whereHas('role', function ($query) {
                    $query->where('name', 'Customer');
                })->count(),
            ];
        });
    }

    /**
     * Get customer dashboard data with caching per user.
     *
     * @param User $user
     * @return array
     */
    public static function getCustomerDashboardData(User $user): array
    {
        $cacheKey = self::KEY_CUSTOMER_DASHBOARD_PREFIX . $user->id;

        return Cache::remember($cacheKey, self::TTL_CUSTOMER_DASHBOARD, function () use ($user) {
            $activeOrdersCount = Order::where('user_id', $user->id)
                ->whereIn('status', ['pending', 'confirmed', 'processing', 'ready'])
                ->count();

            $completedOrdersCount = Order::where('user_id', $user->id)
                ->where('status', 'completed')
                ->count();

            return [
                'customer' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                ],
                'stats' => [
                    'active_orders' => $activeOrdersCount,
                    'completed_orders' => $completedOrdersCount,
                ],
            ];
        });
    }

    /**
     * Clear product catalog cache.
     */
    public static function clearProductCache(): void
    {
        Cache::forget(self::KEY_PRODUCTS_CATALOG);
    }

    /**
     * Clear admin dashboard summary cache.
     */
    public static function clearAdminDashboardCache(): void
    {
        Cache::forget(self::KEY_ADMIN_DASHBOARD_SUMMARY);
    }

    /**
     * Clear customer dashboard cache for a specific user.
     *
     * @param int|string|null $userId
     */
    public static function clearCustomerDashboardCache(int|string|null $userId): void
    {
        if ($userId !== null) {
            Cache::forget(self::KEY_CUSTOMER_DASHBOARD_PREFIX . $userId);
        }
    }

    /**
     * Flush all Mafioso Kopi cache entries.
     */
    public static function flushAllMafiosoCache(): void
    {
        self::clearProductCache();
        self::clearAdminDashboardCache();
    }
}

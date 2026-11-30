<?php

namespace App\Observers;

use App\Models\Order;
use App\Services\CacheService;

class OrderObserver
{
    /**
     * Handle the Order "saved" event.
     */
    public function saved(Order $order): void
    {
        CacheService::clearAdminDashboardCache();
        CacheService::clearCustomerDashboardCache($order->user_id);
    }

    /**
     * Handle the Order "deleted" event.
     */
    public function deleted(Order $order): void
    {
        CacheService::clearAdminDashboardCache();
        CacheService::clearCustomerDashboardCache($order->user_id);
    }
}

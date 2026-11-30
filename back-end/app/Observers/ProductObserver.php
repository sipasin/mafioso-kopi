<?php

namespace App\Observers;

use App\Models\Product;
use App\Services\CacheService;

class ProductObserver
{
    /**
     * Handle the Product "saved" event (covers created and updated).
     */
    public function saved(Product $product): void
    {
        CacheService::clearProductCache();
        CacheService::clearAdminDashboardCache();
    }

    /**
     * Handle the Product "deleted" event.
     */
    public function deleted(Product $product): void
    {
        CacheService::clearProductCache();
        CacheService::clearAdminDashboardCache();
    }

    /**
     * Handle the Product "restored" event.
     */
    public function restored(Product $product): void
    {
        CacheService::clearProductCache();
        CacheService::clearAdminDashboardCache();
    }
}

<?php

namespace Tests\Feature\Cache;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\Role;
use App\Models\User;
use App\Services\CacheService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Tests\TestCase;

class CachingStrategyTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Cache::flush();

        Role::create(['name' => 'Super Admin', 'description' => 'Super Administrator']);
        Role::create(['name' => 'Admin', 'description' => 'Administrator']);
        Role::create(['name' => 'Customer', 'description' => 'End Customer']);
    }

    public function test_product_catalog_is_cached_on_first_request_and_retrieved_from_cache(): void
    {
        $category = Category::create([
            'name' => 'Signature Blend',
            'description' => 'Mafioso House Blend',
            'type' => 'product',
        ]);

        Product::create([
            'category_id' => $category->id,
            'name' => 'Capo Espresso',
            'description' => 'Strong and rich',
            'price' => 30000.00,
            'is_available' => true,
        ]);

        $this->assertFalse(Cache::has(CacheService::KEY_PRODUCTS_CATALOG));

        // First Request - Populates Cache
        $response1 = $this->getJson('/api/products');
        $response1->assertStatus(200)
            ->assertJson([
                'status' => 'success',
            ])
            ->assertJsonFragment([
                'name' => 'Capo Espresso',
            ]);

        $this->assertTrue(Cache::has(CacheService::KEY_PRODUCTS_CATALOG));

        // Second Request - Served from Cache
        $response2 = $this->getJson('/api/products');
        $response2->assertStatus(200)
            ->assertJsonFragment([
                'name' => 'Capo Espresso',
            ]);
    }

    public function test_product_observer_invalidates_cache_on_create_update_and_delete(): void
    {
        $category = Category::create([
            'name' => 'Cold Brew',
            'description' => 'Slow dripped cold coffee',
            'type' => 'product',
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Omerta Cold Brew',
            'description' => 'Smooth cold drip',
            'price' => 35000.00,
            'is_available' => true,
        ]);

        // Prime cache
        $this->getJson('/api/products');
        $this->assertTrue(Cache::has(CacheService::KEY_PRODUCTS_CATALOG));

        // Update product -> Observer clears cache
        $product->update(['name' => 'Omerta Cold Brew V2']);
        $this->assertFalse(Cache::has(CacheService::KEY_PRODUCTS_CATALOG));

        // Prime cache again
        $this->getJson('/api/products');
        $this->assertTrue(Cache::has(CacheService::KEY_PRODUCTS_CATALOG));

        // Delete product -> Observer clears cache
        $product->delete();
        $this->assertFalse(Cache::has(CacheService::KEY_PRODUCTS_CATALOG));
    }

    public function test_category_observer_invalidates_product_cache(): void
    {
        $category = Category::create([
            'name' => 'Pastries',
            'description' => 'Fresh bakes',
            'type' => 'product',
        ]);

        // Prime cache
        $this->getJson('/api/products');
        $this->assertTrue(Cache::has(CacheService::KEY_PRODUCTS_CATALOG));

        // Update Category -> Observer clears cache
        $category->update(['name' => 'Artisan Pastries']);
        $this->assertFalse(Cache::has(CacheService::KEY_PRODUCTS_CATALOG));
    }

    public function test_admin_dashboard_summary_is_cached_and_invalidated_on_order_created(): void
    {
        $adminRole = Role::where('name', 'Admin')->first();
        $customerRole = Role::where('name', 'Customer')->first();

        $admin = User::create([
            'name' => 'Michael Corleone',
            'email' => 'michael@mafioso.test',
            'password' => bcrypt('Password123#'),
            'role_id' => $adminRole->id,
            'status' => 'active',
        ]);

        $customer = User::create([
            'name' => 'Peter Clemenza',
            'email' => 'clemenza@mafioso.test',
            'password' => bcrypt('Password123#'),
            'role_id' => $customerRole->id,
            'status' => 'active',
        ]);

        $this->assertFalse(Cache::has(CacheService::KEY_ADMIN_DASHBOARD_SUMMARY));

        // Admin requests dashboard -> populates summary cache
        $response = $this->actingAs($admin, 'sanctum')->getJson('/api/admin/dashboard');
        $response->assertStatus(200)
            ->assertJson([
                'status' => 'success',
                'data' => [
                    'summary' => [
                        'total_orders' => 0,
                        'pending_orders' => 0,
                        'total_customers' => 1,
                    ]
                ]
            ]);

        $this->assertTrue(Cache::has(CacheService::KEY_ADMIN_DASHBOARD_SUMMARY));

        // Creating an order -> OrderObserver should clear admin dashboard cache
        Order::create([
            'user_id' => $customer->id,
            'order_code' => 'ORD-TEST-001',
            'order_type' => 'dine_in',
            'status' => 'pending',
            'subtotal' => 50000.00,
            'discount' => 0.00,
            'tax' => 5500.00,
            'total' => 55500.00,
            'payment_status' => 'unpaid',
        ]);

        $this->assertFalse(Cache::has(CacheService::KEY_ADMIN_DASHBOARD_SUMMARY));

        // Next call fetches fresh counts into cache
        $responseAfter = $this->actingAs($admin, 'sanctum')->getJson('/api/admin/dashboard');
        $responseAfter->assertStatus(200)
            ->assertJson([
                'status' => 'success',
                'data' => [
                    'summary' => [
                        'total_orders' => 1,
                        'pending_orders' => 1,
                    ]
                ]
            ]);
        $this->assertTrue(Cache::has(CacheService::KEY_ADMIN_DASHBOARD_SUMMARY));
    }

    public function test_customer_dashboard_is_cached_per_user_and_invalidated_on_order_mutation(): void
    {
        $customerRole = Role::where('name', 'Customer')->first();

        $customer1 = User::create([
            'name' => 'Santino',
            'email' => 'santino@mafioso.test',
            'password' => bcrypt('Password123#'),
            'role_id' => $customerRole->id,
            'status' => 'active',
        ]);

        $customer2 = User::create([
            'name' => 'Fredo',
            'email' => 'fredo2@mafioso.test',
            'password' => bcrypt('Password123#'),
            'role_id' => $customerRole->id,
            'status' => 'active',
        ]);

        $cacheKeyUser1 = CacheService::KEY_CUSTOMER_DASHBOARD_PREFIX . $customer1->id;
        $cacheKeyUser2 = CacheService::KEY_CUSTOMER_DASHBOARD_PREFIX . $customer2->id;

        // Customer 1 requests dashboard -> cached for customer 1
        $this->actingAs($customer1, 'sanctum')->getJson('/api/customer/dashboard')->assertStatus(200);
        $this->assertTrue(Cache::has($cacheKeyUser1));
        $this->assertFalse(Cache::has($cacheKeyUser2));

        // Customer 2 requests dashboard -> cached for customer 2
        $this->actingAs($customer2, 'sanctum')->getJson('/api/customer/dashboard')->assertStatus(200);
        $this->assertTrue(Cache::has($cacheKeyUser2));

        // Create order for Customer 1 -> only Customer 1 cache is invalidated
        $order = Order::create([
            'user_id' => $customer1->id,
            'order_code' => 'ORD-CUST1-001',
            'order_type' => 'takeaway',
            'status' => 'processing',
            'subtotal' => 25000.00,
            'discount' => 0.00,
            'tax' => 2750.00,
            'total' => 27750.00,
            'payment_status' => 'paid',
        ]);

        $this->assertFalse(Cache::has($cacheKeyUser1));
        $this->assertTrue(Cache::has($cacheKeyUser2)); // Customer 2 cache untouched
    }
}

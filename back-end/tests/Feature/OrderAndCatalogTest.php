<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Order;
use App\Models\PaymentMethod;
use App\Models\Product;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class OrderAndCatalogTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Role::create(['name' => 'Super Admin', 'description' => 'Super Administrator']);
        Role::create(['name' => 'Admin', 'description' => 'Administrator']);
        $customerRole = Role::create(['name' => 'Customer', 'description' => 'Customer']);

        PaymentMethod::create([
            'name' => 'BCA Virtual Account',
            'type' => 'qris',
            'is_active' => true,
        ]);
    }

    public function test_can_fetch_categories_and_products(): void
    {
        $category = Category::create([
            'name' => 'Sumatra Green Beans',
            'description' => 'Highland lots',
            'type' => 'product',
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Gayo Highland Washed',
            'description' => 'Crisp citrus and cocoa',
            'price' => 125000.00,
            'is_available' => true,
        ]);

        $resCat = $this->getJson('/api/categories');
        $resCat->assertStatus(200)
            ->assertJsonFragment(['name' => 'Sumatra Green Beans']);

        $resProd = $this->getJson('/api/products');
        $resProd->assertStatus(200)
            ->assertJsonFragment(['name' => 'Gayo Highland Washed']);

        $resSlug = $this->getJson('/api/products/slug/gayo-highland-washed');
        $resSlug->assertStatus(200)
            ->assertJsonFragment(['name' => 'Gayo Highland Washed']);
    }

    public function test_can_place_order_and_track(): void
    {
        $category = Category::create([
            'name' => 'Sumatra Green Beans',
            'type' => 'product',
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Mandheling Reserve',
            'price' => 135000.00,
            'is_available' => true,
        ]);

        $payload = [
            'items' => [
                [
                    'product_id' => $product->id,
                    'quantity' => 2,
                ]
            ],
            'customer_name' => 'Vito Corleone',
            'customer_email' => 'vito@corleone.test',
            'customer_phone' => '081299998888',
            'shipping_address' => 'Jl. Sindikat Kopi No. 99, Jakarta',
            'courier_name' => 'JNE Trucking',
            'shipping_fee' => 45000,
            'payment_method_code' => 'bca_va',
            'discount_amount' => 10000,
            'notes' => 'Handle with care GrainPro',
        ];

        $resOrder = $this->postJson('/api/orders', $payload);
        $resOrder->assertStatus(201)
            ->assertJson([
                'status' => 'success',
            ])
            ->assertJsonStructure([
                'data' => [
                    'id',
                    'order_code',
                    'total',
                    'items',
                    'deliveries',
                    'payments',
                    'status_logs',
                ]
            ]);

        $orderCode = $resOrder->json('data.order_code');
        $this->assertNotEmpty($orderCode);

        // Track Order
        $resTrack = $this->getJson("/api/orders/track/{$orderCode}");
        $resTrack->assertStatus(200)
            ->assertJsonFragment(['order_code' => $orderCode]);
    }

    public function test_admin_can_update_order_status_and_logs(): void
    {
        $adminRole = Role::where('name', 'Admin')->first();
        $admin = User::create([
            'name' => 'Consigliere Tom',
            'email' => 'tom@mafioso.test',
            'password' => bcrypt('AdminPass123#'),
            'role_id' => $adminRole->id,
            'status' => 'active',
        ]);

        $order = Order::create([
            'order_code' => 'MAF-2026-TEST01',
            'order_type' => 'delivery',
            'status' => 'pending',
            'subtotal' => 270000,
            'discount' => 0,
            'tax' => 29700,
            'total' => 299700,
            'payment_status' => 'unpaid',
        ]);

        $resUpdate = $this->actingAs($admin, 'sanctum')
            ->patchJson("/api/admin/orders/{$order->id}/status", [
                'status' => 'processing',
                'note' => 'Beans packed into GrainPro hermetic sack.',
            ]);

        $resUpdate->assertStatus(200)
            ->assertJsonFragment(['status' => 'processing']);

        $this->assertDatabaseHas('order_status_logs', [
            'order_id' => $order->id,
            'status' => 'processing',
        ]);
    }

    public function test_validate_promo_code(): void
    {
        $resPromo = $this->postJson('/api/promotions/validate', [
            'code' => 'OMERTA10',
            'subtotal' => 500000,
        ]);

        $resPromo->assertStatus(200)
            ->assertJson([
                'status' => 'success',
                'data' => [
                    'code' => 'OMERTA10',
                    'discount_amount' => 50000,
                ]
            ]);
    }

    public function test_submit_wholesale_inquiry(): void
    {
        $resInquiry = $this->postJson('/api/wholesale/inquiry', [
            'business_name' => 'Black Godfather Roastery',
            'contact_name' => 'Michael',
            'email' => 'michael@roastery.test',
            'phone' => '081233344455',
            'monthly_volume' => '500kg - 1 Ton',
            'message' => 'Need 60kg GrainPro bags of Gayo Washed and Toraja Sapan.',
        ]);

        $resInquiry->assertStatus(201)
            ->assertJson([
                'status' => 'success',
            ]);
    }
}

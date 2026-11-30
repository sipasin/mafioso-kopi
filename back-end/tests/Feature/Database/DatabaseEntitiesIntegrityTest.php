<?php

namespace Tests\Feature\Database;

use App\Models\Category;
use App\Models\Delivery;
use App\Models\MerchItem;
use App\Models\Notification;
use App\Models\OptionValue;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderItemOption;
use App\Models\OrderStatusLog;
use App\Models\Payment;
use App\Models\PaymentMethod;
use App\Models\Product;
use App\Models\ProductOption;
use App\Models\PromoApplication;
use App\Models\Promotion;
use App\Models\RawMaterial;
use App\Models\Review;
use App\Models\Role;
use App\Models\StockAdjustment;
use App\Models\StockTransaction;
use App\Models\Supplier;
use App\Models\Table;
use App\Models\User;
use App\Models\UserProfile;
use App\Models\Wishlist;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DatabaseEntitiesIntegrityTest extends TestCase
{
    use RefreshDatabase;

    public function test_all_25_entities_can_be_created_and_queried_via_eloquent(): void
    {
        // 1. Role
        $role = Role::create(['name' => 'Admin', 'description' => 'Administrator']);
        $this->assertDatabaseHas('roles', ['id' => $role->id]);

        // 2. User
        $user = User::create([
            'name' => 'Michael Corleone',
            'email' => 'michael@mafioso.test',
            'password' => bcrypt('Godfather123!'),
            'role_id' => $role->id,
            'status' => 'active',
        ]);
        $this->assertDatabaseHas('users', ['id' => $user->id]);

        // 3. UserProfile
        $profile = UserProfile::create([
            'user_id' => $user->id,
            'address' => 'Long Beach, NY',
            'avatar' => 'avatars/don.png',
        ]);
        $this->assertDatabaseHas('user_profiles', ['id' => $profile->id]);

        // 4. Category
        $cat = Category::create([
            'name' => 'Signature Blend',
            'description' => 'House beans',
            'type' => 'product',
        ]);
        $this->assertDatabaseHas('categories', ['id' => $cat->id]);

        // 5. Product
        $product = Product::create([
            'category_id' => $cat->id,
            'name' => 'Mafioso Roast',
            'description' => 'Strong dark brew',
            'price' => 35000,
            'is_available' => true,
        ]);
        $this->assertDatabaseHas('products', ['id' => $product->id]);

        // 6. ProductOption
        $opt = ProductOption::create([
            'product_id' => $product->id,
            'name' => 'Milk Type',
            'type' => 'variant',
            'is_required' => false,
        ]);
        $this->assertDatabaseHas('product_options', ['id' => $opt->id]);

        // 7. OptionValue
        $optVal = OptionValue::create([
            'option_id' => $opt->id,
            'value' => 'Oat Milk',
            'price_addon' => 5000,
        ]);
        $this->assertDatabaseHas('option_values', ['id' => $optVal->id]);

        // 8. MerchItem
        $merch = MerchItem::create([
            'category_id' => $cat->id,
            'name' => 'Mafioso Vintage Mug',
            'price' => 75000,
            'stock' => 20,
            'is_available' => true,
        ]);
        $this->assertDatabaseHas('merch_items', ['id' => $merch->id]);

        // 9. Table
        $table = Table::create([
            'table_code' => 'T-01',
            'capacity' => 4,
            'status' => 'available',
        ]);
        $this->assertDatabaseHas('tables', ['id' => $table->id]);

        // 10. Order
        $order = Order::create([
            'order_code' => 'ORD-TEST-001',
            'user_id' => $user->id,
            'table_id' => $table->id,
            'order_type' => 'dine_in',
            'status' => 'pending',
            'subtotal' => 35000,
            'discount' => 0,
            'tax' => 5000,
            'total' => 40000,
            'payment_status' => 'unpaid',
        ]);
        $this->assertDatabaseHas('orders', ['id' => $order->id]);

        // 11. OrderItem
        $item = OrderItem::create([
            'order_id' => $order->id,
            'item_type' => 'product',
            'item_id' => $product->id,
            'quantity' => 1,
            'price' => 35000,
            'subtotal' => 40000,
        ]);
        $this->assertDatabaseHas('order_items', ['id' => $item->id]);

        // 12. OrderItemOption
        $itemOpt = OrderItemOption::create([
            'order_item_id' => $item->id,
            'option_value_id' => $optVal->id,
            'price_addon' => 5000,
            'created_at' => now(),
        ]);
        $this->assertDatabaseHas('order_item_options', ['id' => $itemOpt->id]);

        // 13. PaymentMethod
        $pm = PaymentMethod::create([
            'name' => 'QRIS Static',
            'type' => 'qris',
            'is_active' => true,
        ]);
        $this->assertDatabaseHas('payment_methods', ['id' => $pm->id]);

        // 14. Payment
        $payment = Payment::create([
            'order_id' => $order->id,
            'payment_method_id' => $pm->id,
            'amount' => 40000,
            'paid_at' => now(),
            'status' => 'paid',
            'reference_no' => 'QRIS-12345',
        ]);
        $this->assertDatabaseHas('payments', ['id' => $payment->id]);

        // 15. Delivery
        $del = Delivery::create([
            'order_id' => $order->id,
            'delivery_type' => 'pickup',
            'customer_name' => 'Michael',
            'phone' => '081234567890',
            'delivery_fee' => 0,
            'status' => 'pending',
        ]);
        $this->assertDatabaseHas('deliveries', ['id' => $del->id]);

        // 16. OrderStatusLog
        $log = OrderStatusLog::create([
            'order_id' => $order->id,
            'status' => 'pending',
            'note' => 'Order created',
            'changed_at' => now(),
            'changed_by' => $user->id,
        ]);
        $this->assertDatabaseHas('order_status_logs', ['id' => $log->id]);

        // 17. Supplier
        $supplier = Supplier::create([
            'name' => 'Sicilian Roast Supplier Co.',
            'phone' => '021-998877',
            'address' => 'Palermo Ave',
        ]);
        $this->assertDatabaseHas('suppliers', ['id' => $supplier->id]);

        // 18. RawMaterial
        $material = RawMaterial::create([
            'supplier_id' => $supplier->id,
            'name' => 'Arabica Gayo Whole Bean',
            'unit' => 'kg',
            'min_stock' => 10.00,
        ]);
        $this->assertDatabaseHas('raw_materials', ['id' => $material->id]);

        // 19. StockTransaction
        $stockTx = StockTransaction::create([
            'raw_material_id' => $material->id,
            'type' => 'in',
            'quantity' => 25.00,
            'reference' => 'PO-001',
            'created_at' => now(),
            'created_by' => $user->id,
        ]);
        $this->assertDatabaseHas('stock_transactions', ['id' => $stockTx->id]);

        // 20. StockAdjustment
        $stockAdj = StockAdjustment::create([
            'raw_material_id' => $material->id,
            'adjustment_type' => 'reduce',
            'quantity' => 1.50,
            'reason' => 'Spillage during calibration',
            'created_at' => now(),
            'created_by' => $user->id,
        ]);
        $this->assertDatabaseHas('stock_adjustments', ['id' => $stockAdj->id]);

        // 21. Promotion
        $promo = Promotion::create([
            'name' => 'Family Discount',
            'discount_type' => 'percent',
            'discount_value' => 10.00,
            'is_active' => true,
        ]);
        $this->assertDatabaseHas('promotions', ['id' => $promo->id]);

        // 22. PromoApplication
        $promoApp = PromoApplication::create([
            'promotion_id' => $promo->id,
            'order_id' => $order->id,
            'discount_amount' => 4000.00,
            'created_at' => now(),
        ]);
        $this->assertDatabaseHas('promo_applications', ['id' => $promoApp->id]);

        // 23. Review
        $review = Review::create([
            'user_id' => $user->id,
            'product_id' => $product->id,
            'rating' => 5,
            'review' => 'An offer you cannot refuse. Superb coffee!',
        ]);
        $this->assertDatabaseHas('reviews', ['id' => $review->id]);

        // 24. Wishlist
        $wish = Wishlist::create([
            'user_id' => $user->id,
            'product_id' => $product->id,
            'created_at' => now(),
        ]);
        $this->assertDatabaseHas('wishlist', ['id' => $wish->id]);

        // 25. Notification
        $notif = Notification::create([
            'user_id' => $user->id,
            'title' => 'Welcome to the Family',
            'message' => 'Your account is active.',
            'is_read' => false,
            'created_at' => now(),
        ]);
        $this->assertDatabaseHas('notifications', ['id' => $notif->id]);
    }
}

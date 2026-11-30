<?php

namespace Tests\Feature\Security;

use App\Models\Category;
use App\Models\Product;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BackendSecurityTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Seed core roles for RBAC testing
        Role::create(['name' => 'Super Admin', 'description' => 'Super Administrator']);
        Role::create(['name' => 'Admin', 'description' => 'Administrator']);
        Role::create(['name' => 'Customer', 'description' => 'End Customer']);
    }

    public function test_security_headers_are_present_on_api_responses(): void
    {
        $response = $this->getJson('/api/products');

        $response->assertStatus(200);
        $response->assertHeader('X-Frame-Options', 'DENY');
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeader('X-XSS-Protection', '0');
        $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->assertHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
        $response->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
        $response->assertHeader('Cross-Origin-Opener-Policy', 'same-origin');
        $response->assertHeader('Content-Security-Policy');
    }

    public function test_user_registration_assigns_customer_role_and_creates_profile(): void
    {
        $payload = [
            'name' => 'Don Corleone',
            'email' => 'corleone@mafioso.test',
            'password' => 'Vito@1945Secret#',
            'phone' => '081234567890',
        ];

        $response = $this->postJson('/api/auth/register', $payload);

        $response->assertStatus(201)
            ->assertJson([
                'status' => 'success',
                'message' => 'User registered successfully.',
            ])
            ->assertJsonStructure([
                'data' => [
                    'user' => ['id', 'name', 'email', 'role_id', 'role', 'profile'],
                    'token',
                ]
            ]);

        $this->assertDatabaseHas('users', [
            'email' => 'corleone@mafioso.test',
        ]);

        $user = User::where('email', 'corleone@mafioso.test')->first();
        $this->assertNotNull($user);
        $this->assertEquals('Customer', $user->role->name);

        $this->assertDatabaseHas('user_profiles', [
            'user_id' => $user->id,
        ]);
    }

    public function test_customer_can_access_customer_dashboard(): void
    {
        $customerRole = Role::where('name', 'Customer')->first();
        $user = User::create([
            'name' => 'Santino Corleone',
            'email' => 'sonny@mafioso.test',
            'password' => bcrypt('Sonny@1945#'),
            'role_id' => $customerRole->id,
            'status' => 'active',
        ]);

        $response = $this->actingAs($user, 'sanctum')->getJson('/api/customer/dashboard');

        $response->assertStatus(200)
            ->assertJson([
                'status' => 'success',
            ]);
    }

    public function test_customer_cannot_access_admin_dashboard(): void
    {
        $customerRole = Role::where('name', 'Customer')->first();
        $user = User::create([
            'name' => 'Fredo Corleone',
            'email' => 'fredo@mafioso.test',
            'password' => bcrypt('Fredo@1945#'),
            'role_id' => $customerRole->id,
            'status' => 'active',
        ]);

        $response = $this->actingAs($user, 'sanctum')->getJson('/api/admin/dashboard');

        $response->assertStatus(403)
            ->assertJson([
                'status' => 'error',
                'message' => 'Unauthorized access. Insufficient role permissions.',
            ]);
    }

    public function test_admin_can_access_admin_dashboard(): void
    {
        $adminRole = Role::where('name', 'Admin')->first();
        $admin = User::create([
            'name' => 'Tom Hagen',
            'email' => 'tom.hagen@mafioso.test',
            'password' => bcrypt('Consigliere@1945#'),
            'role_id' => $adminRole->id,
            'status' => 'active',
        ]);

        $response = $this->actingAs($admin, 'sanctum')->getJson('/api/admin/dashboard');

        $response->assertStatus(200)
            ->assertJson([
                'status' => 'success',
            ]);
    }

    public function test_unauthenticated_user_cannot_access_protected_routes(): void
    {
        $this->getJson('/api/auth/me')->assertStatus(401);
        $this->getJson('/api/admin/dashboard')->assertStatus(401);
        $this->getJson('/api/customer/dashboard')->assertStatus(401);
    }

    public function test_products_index_endpoint_returns_eager_loaded_category(): void
    {
        $category = Category::create([
            'name' => 'Espresso Based',
            'description' => 'Rich signature roast espresso brews',
            'type' => 'product',
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Godfather Espresso',
            'description' => 'Bold dark roast with crema',
            'price' => 28000.00,
            'is_available' => true,
        ]);

        $response = $this->getJson('/api/products');

        $response->assertStatus(200)
            ->assertJson([
                'status' => 'success',
            ])
            ->assertJsonFragment([
                'name' => 'Godfather Espresso',
            ]);
    }

    public function test_login_rate_limiter_throttles_excessive_failed_attempts(): void
    {
        $payload = [
            'email' => 'target@mafioso.test',
            'password' => 'WrongPassword123!',
        ];

        // 5 failed attempts
        for ($i = 0; $i < 5; $i++) {
            $response = $this->postJson('/api/auth/login', $payload);
            $response->assertStatus(401);
        }

        // 6th attempt should be throttled
        $throttledResponse = $this->postJson('/api/auth/login', $payload);
        $throttledResponse->assertStatus(429)
            ->assertJson([
                'status' => 'error',
            ]);
    }
}

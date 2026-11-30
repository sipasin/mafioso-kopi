<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::where('name', 'Admin')->first();
        $customerRole = Role::where('name', 'Customer')->first();

        // 1. Create Default Admin
        if ($adminRole) {
            User::firstOrCreate(
                ['email' => 'admin@mafiosokopi.com'],
                [
                    'name' => 'Admin Mafioso',
                    'password' => Hash::make('AdminPassword123!'),
                    'phone' => '081234567890',
                    'role_id' => $adminRole->id,
                    'status' => 'active',
                ]
            );
        }

        // 2. Create Default Customer
        if ($customerRole) {
            User::firstOrCreate(
                ['email' => 'customer@mafiosokopi.com'],
                [
                    'name' => 'John Customer',
                    'password' => Hash::make('CustomerPassword123!'),
                    'phone' => '089876543210',
                    'role_id' => $customerRole->id,
                    'status' => 'active',
                ]
            );
        }
    }
}

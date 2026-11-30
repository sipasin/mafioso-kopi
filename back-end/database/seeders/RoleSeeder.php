<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            ['name' => 'Super Admin', 'description' => 'System Super Administrator with full permissions'],
            ['name' => 'Admin', 'description' => 'Store Administrator managing operations, products, and orders'],
            ['name' => 'Customer', 'description' => 'Registered Customer making purchases and managing profile'],
        ];

        foreach ($roles as $role) {
            Role::firstOrCreate(['name' => $role['name']], $role);
        }
    }
}

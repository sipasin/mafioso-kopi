<?php

namespace Database\Seeders;

use App\Models\Supplier;
use Illuminate\Database\Seeder;

class SupplierSeeder extends Seeder
{
    public function run(): void
    {
        $suppliers = [
            ['name' => 'PT Kopi Nusantara Gayo', 'phone' => '081122334455', 'address' => 'Aceh Tengah, Sumatra'],
            ['name' => 'CV Fresh Dairy Milk', 'phone' => '081987654321', 'address' => 'Pengalengan, Bandung'],
        ];

        foreach ($suppliers as $supplier) {
            Supplier::firstOrCreate(['name' => $supplier['name']], $supplier);
        }
    }
}

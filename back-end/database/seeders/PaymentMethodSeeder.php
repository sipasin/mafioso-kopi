<?php

namespace Database\Seeders;

use App\Models\PaymentMethod;
use Illuminate\Database\Seeder;

class PaymentMethodSeeder extends Seeder
{
    public function run(): void
    {
        $methods = [
            ['name' => 'Cash / Tunai', 'type' => 'cash', 'description' => 'Pembayaran tunai di kasir', 'is_active' => true],
            ['name' => 'QRIS GPN', 'type' => 'qris', 'description' => 'Scan QRIS GoPay, OVO, ShopeePay, Dana, BCA', 'is_active' => true],
            ['name' => 'Debit / Credit Card', 'type' => 'card', 'description' => 'Visa, MasterCard, JCB card terminal', 'is_active' => true],
            ['name' => 'GoPay / E-Wallet', 'type' => 'ewallet', 'description' => 'Direct E-Wallet transfer', 'is_active' => true],
        ];

        foreach ($methods as $method) {
            PaymentMethod::firstOrCreate(['name' => $method['name']], $method);
        }
    }
}
